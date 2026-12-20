/** Keyboard, decisions and limits in the illustrative callback. No external actions. */
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const site = new URL(process.env.SEO_BASE_URL || 'http://localhost:3000')
assert(['localhost', '127.0.0.1', '[::1]'].includes(site.hostname))
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
try {
  for (const prefix of ['', '/en', '/es']) {
    const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
    const actions = []
    await page.route('**/*', route => {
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
    const state = demo.locator('h3')
    const controls = demo.getByRole('button')
    const time = demo.locator('dd').first()
    const cost = demo.locator('dd').last()
    const start = await state.textContent()
    const outcomes = new Set()
    for (const choice of [0, 1]) {
      assert.match(await time.innerText(), /10:00/)
      for (const step of [1, 2, 3]) {
        await controls.first().press('Enter')
        await demo.getByText('0' + (step + 1) + ' / 05').waitFor()
        assert.match(await time.innerText(), /14:00/)
        assert.match(await cost.innerText(), step === 3 ? /0[.,]05/ : /0[.,]04/)
      }
      assert.equal(await controls.count(), 2)
      await controls.nth(choice).press('Space')
      await demo.getByText('05 / 05').waitFor()
      outcomes.add(await state.innerText())
      assert.match(await cost.innerText(), choice ? /0[.,]05/ : /0[.,]08/)
      await controls.first().press('Enter')
      await demo.getByText('01 / 05').waitFor()
      assert.equal(await state.innerText(), start)
    }
    assert.equal(outcomes.size, 2)
    assert.deepEqual(actions, [])
    assert.equal(await page.locator('[data-track-id="lukas-portfolio"]').getAttribute('href'),
      'https://issahareb.me' + prefix + '/portfolio#lukas')
    console.log('PASS', prefix || '/de', 'time update, pause, resume, limits, approve, deny, reset and keyboard')
    await page.close()
  }
} finally {
  await browser.close()
}
