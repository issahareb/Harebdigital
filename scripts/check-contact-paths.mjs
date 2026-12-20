/** Run against a local preview only. All form submissions are intercepted in the browser. */
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = new URL(process.env.SEO_BASE_URL || 'http://localhost:3000')
assert(['localhost', '127.0.0.1', '[::1]'].includes(base.hostname), 'Use a local preview for form tests')

const topics = [
  ['', 'L.U.K.A.S.-Pilot', /Ablauf/, 'Technische Zusammenarbeit', /Plattform/],
  ['/en', 'L.U.K.A.S. pilot', /workflow/, 'Technology partnership', /platform/],
  ['/es', 'Piloto de L.U.K.A.S.', /proceso/, 'Colaboración tecnológica', /plataforma/],
]
const name = 'Testperson'
const email = 'pilot@example.invalid'
const text = 'Test & Prüfung + 2\nPrueba de integración'
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce',
  })
  const submissions = []
  let status = 200
  await page.context().route('**/*', async route => {
    const req = route.request()
    const url = new URL(req.url())
    if (url.origin !== base.origin) return route.abort()
    if (req.method() === 'POST' && url.pathname === '/api/kontakt/') {
      submissions.push(req.postDataJSON())
      return route.fulfill({ status, json: { ok: status === 200 } })
    }
    if (req.method() !== 'GET' || url.pathname.startsWith('/api/')) return route.abort()
    return route.continue()
  })

  const form = page.locator('form[data-track-id="project-enquiry"]')
  const selection = form.locator('input[name=leistung]')
  const message = form.locator('#nachricht')
  const send = form.locator('button[type=submit]')
  const alert = form.locator('[role=alert]')
  const success = page.locator('[role=status] h2')

  async function visit(locale, query, expected) {
    await page.goto(base.origin + locale + '/kontakt/?' + query)
    assert.equal(await selection.inputValue(), expected)
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://hareb.digital' + locale + '/kontakt/')
  }

  for (const [locale, pilot, pilotHint, partner, partnerHint] of topics) {
    await visit(locale, 'leistung=automatisierung&angebot=ki-telefonie', 'automatisierung')
    assert.match(await message.inputValue(), /Dashboard|dashboard|panel propio/)
    await visit(locale, 'leistung=unknown', '')
    assert.equal(await message.inputValue(), '')
    for (const [slug, label, hint] of [['lukas-pilot', pilot, pilotHint], ['technologie', partner, partnerHint]]) {
      await visit(locale, 'leistung=' + slug, slug)
      assert.equal(await form.locator('#leistung').textContent(), label)
      assert.match(await message.getAttribute('placeholder'), hint)
      assert.equal(await message.inputValue(), '')
      await form.locator('#name').fill(name)
      await form.locator('#epost').fill(email)
      await message.fill(text)

      // An unconfirmed request must keep the draft, with the selected topic in both mail paths.
      status = slug === 'technologie' ? 429 : 502
      const before = submissions.length
      await form.evaluate(el => { el.requestSubmit(); el.requestSubmit() })
      await alert.waitFor()
      assert.equal(submissions.length, before + 1)
      const request = submissions.at(-1)
      assert.equal(request.service, label)
      assert.equal(request.message, text)
      assert.equal(await success.count(), 0)
      assert.equal(await message.inputValue(), text)
      assert.equal(await form.locator('#name').inputValue(), name)
      assert.equal(await form.locator('#epost').inputValue(), email)
      const fallback = new URL(await alert.locator('a').getAttribute('href'))
      assert.equal(fallback.protocol, 'mailto:')
      assert(fallback.searchParams.get('subject').includes(label))
      assert(fallback.searchParams.get('body').includes(text))
      assert.equal(new URL(page.url()).search, '?leistung=' + slug)

      if (slug === 'lukas-pilot') {
        // Expire only this request's signal immediately instead of blocking for 22 seconds.
        await page.evaluate(() => {
          const timeout = AbortSignal.timeout.bind(AbortSignal)
          AbortSignal.timeout = ms => {
            if (ms !== 22000) return timeout(ms)
            AbortSignal.timeout = timeout
            return AbortSignal.abort(new DOMException('Simulated timeout', 'TimeoutError'))
          }
        })
        await send.click()
        await alert.waitFor()
        assert.equal(await message.inputValue(), text)
        assert.equal(await success.count(), 0)
        assert.equal(submissions.length, before + 1)
      }

      status = 200
      await send.click()
      await success.waitFor()
      assert.equal(submissions.length, before + 2)
      assert.deepEqual(submissions.at(-1), request, 'Retry must preserve the idempotency key and payload')
    }

    await visit(locale, 'leistung=lukas-pilot', 'lukas-pilot')
    await message.fill(text)
    await form.locator('#leistung').press('Enter')
    await form.getByRole('option', { name: partner, exact: true }).click()
    assert.equal(await selection.inputValue(), 'technologie')
    assert.match(await message.getAttribute('placeholder'), partnerHint)
    assert.equal(await message.inputValue(), text)
    console.log('PASS', locale || '/de', 'contact topics, fallbacks, double-submit, timeout, retry and manual changes')
  }
} finally {
  await browser.close()
}
