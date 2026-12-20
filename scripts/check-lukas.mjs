/** Quote comparison, changing limits and simulated approval. No external actions. */
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const site = new URL(process.env.SEO_BASE_URL || 'http://localhost:3000')
assert(['localhost', '127.0.0.1', '[::1]'].includes(site.hostname))
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
try {
  for (const prefix of ['', '/en', '/es']) {
    const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
    const actions = []
    await page.route('**/*', (route) => {
      const req = route.request()
      const url = new URL(req.url())
      if (req.method() !== 'GET' || url.pathname.startsWith('/api/')) {
        actions.push([req.method(), url.pathname])
        return route.abort()
      }
      return url.origin === site.origin ? route.continue() : route.abort()
    })
    await page.goto(site.origin + prefix + '/lukas/')
    await page.waitForSelector('section canvas')
    await page.waitForSelector('[data-ready="true"] canvas')
    const demo = page.locator('#demo')
    const result = demo.getByRole('status')
    const buttons = demo.getByRole('button')
    const total = (n) =>
      new Intl.NumberFormat(prefix.slice(1) || 'de', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
        useGrouping: true,
      })
        .format(n)
        .replaceAll(/\s/g, '')
    const choice = (n) => demo.locator(`input[value="${n}"]`)
    const check = async (id, amount, available = 1) => {
      const row = demo.locator('tbody tr[data-best=true] th')
      assert.deepEqual(await row.allTextContents(), id ? [id] : [])
      if (id) assert((await result.locator('h3').innerText()).endsWith(id))
      if (amount) assert((await result.innerText()).replaceAll(/\s/g, '').includes(total(amount)))
      assert.equal(await buttons.count(), available)
    }
    const start = await result.innerText()
    assert.equal(await demo.locator('tbody tr').count(), 2)
    assert.deepEqual(
      (await demo.locator('tbody td:last-child').allTextContents()).map((text) => text.replaceAll(/\s/g, '')),
      [total(930), total(1050)],
    )
    await check('A', 120)
    await buttons.first().press('Enter')
    await check('A', 930, 2)
    await buttons.first().press('Space')
    assert.equal(await result.innerText(), start)
    await buttons.first().press('Enter')
    // Changing the deadline invalidates the open draft, even when the previous quote would have fit the budget.
    await choice(7).press('ArrowLeft')
    assert(await choice(3).isChecked())
    await check('B')
    await buttons.first().press('Enter')
    await check('B', 1050, 2)
    await buttons.last().press('Space')
    assert.equal(await buttons.count(), 1)
    assert((await result.innerText()).replaceAll(/\s/g, '').includes(total(1050)))
    const approved = await result.innerText()
    await choice(1100).press('ArrowLeft')
    assert(await choice(1000).isChecked())
    assert.notEqual(await result.innerText(), approved)
    await check(null, 50, 0)
    await choice(3).press('ArrowRight')
    await check('A', 50)
    await buttons.first().press('Enter')
    await buttons.last().press('Space')
    await buttons.first().press('Enter')
    assert.equal(await result.innerText(), start)
    assert((await choice(1100).isChecked()) && (await choice(7).isChecked()))
    assert.deepEqual(actions, [])
    assert.equal(
      await page.locator('[data-track-id="lukas-portfolio"]').getAttribute('href'),
      'https://issahareb.me' + prefix + '/portfolio#lukas',
    )
    console.log(
      'PASS',
      prefix || '/de',
      'prices, deadlines, budget, no match, draft, cancellation, approval, reset and keyboard',
    )
    await page.close()
  }
} finally {
  await browser.close()
}
