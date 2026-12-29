import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const base = process.env.SEO_BASE_URL || 'http://localhost:3000'
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
try {
  for (const width of [320, 390, 1024, 1440]) {
    const mobile = width < 600
    const page = await browser.newPage({
      viewport: { width, height: mobile ? 844 : 960 },
      hasTouch: mobile, reducedMotion: width === 320 ? 'reduce' : 'no-preference',
    })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const requested = []
    page.on('request', request => {
      if (request.url().includes('/audio/lukas/')) requested.push(request.url())
    })
    await page.goto(base, { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Alle ablehnen' }).click()
    assert.equal(await page.locator('.site-header[data-floating]').count(), 0)
    assert.equal(await page.locator('h1').count(), 1)
    assert.match(await page.locator('h1').innerText(), /Digitale Lösungen/)
    const work = page.locator('#arbeiten .work-feature')
    assert.deepEqual(await work.locator('h3').allTextContents(), ['L.U.K.A.S.', 'Taxi B&B Essen', 'TENSA'])
    assert.equal(await work.first().locator('[data-track-id="home-lukas-demo"]').getAttribute('href'), '/lukas/#demo')
    const jump = sel => page.locator(sel).evaluate(el =>
      window.scrollBy({ top: el.getBoundingClientRect().top - 100, behavior: 'instant' }))
    if (width === 390) {
      // The canvas doubles as the pause control. Starting a swipe must not shrink or pause it.
      const field = work.first().locator('[data-lukas-field]')
      await field.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await field.locator('canvas').waitFor()
      await work.first().locator('[data-lukas-field][data-ready="true"]').waitFor()
      const box = await field.boundingBox()
      const y = await page.evaluate(() => window.scrollY)
      const session = await page.context().newCDPSession(page)
      const touch = (type, dy = 0) => session.send('Input.dispatchTouchEvent', {
        type, touchPoints: type === 'touchEnd' ? [] : [{ x: box.x + box.width / 2, y: box.y + box.height / 2 - dy }],
      })
      await touch('touchStart')
      await page.waitForTimeout(280)
      assert.equal((await field.boundingBox()).width, box.width)
      for (const dy of [12, 32, 54, 80]) await touch('touchMove', dy)
      await touch('touchEnd')
      await page.waitForFunction(top => window.scrollY > top + 10, y)
      assert.equal((await field.boundingBox()).width, box.width)
      assert.equal(await field.getAttribute('aria-label'), 'Animation pausieren')
      await session.detach()
    }
    await jump('.work-taxi')
    await page.locator('.site-header[data-floating]').waitFor()
    const launcher = page.locator('[aria-controls="lukas-chat"]')
    await page.waitForFunction(() => {
      const box = document.querySelector('[aria-controls="lukas-chat"]').getBoundingClientRect()
      return box.width <= 56 && box.top >= 0 && box.bottom <= document.querySelector('.site-header').getBoundingClientRect().bottom
    })
    assert.ok((await launcher.boundingBox()).width <= 56)
    await jump('#websites')
    const toggle = page.locator('#websites .disclosure-heading button')
    await toggle.press('Enter')
    await page.locator('#websites [aria-expanded=true]').first().waitFor({ timeout: 5000 })
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
    await page.locator('#website-demo').waitFor()
    assert.equal(await page.locator('#website-erleben').count(), 1)
    await toggle.click()
    await jump('#lukas')
    const phone = page.locator('#lukas .disclosure-heading button')
    if (await phone.getAttribute('aria-expanded') === 'false') await phone.click()
    await page.locator('.voice-topics').getByRole('button', { name: 'Termin', exact: true }).click()
    await page.locator('.voice-topics button[aria-pressed=true]').filter({ hasText: 'Termin' }).waitFor()
    const play = page.locator('.voice-play')
    assert.equal(requested.length, 0, 'No audio before the visitor presses play')
    await play.click()
    await page.locator('.voice-console[data-speaking=true]').waitFor({ timeout: 5000 })
    assert.match(requested[0], /\/audio\/lukas\/de-appointment-v2\.mp3$/)
    if (width === 320) assert.equal(await page.locator('.voice-wave i').first().evaluate(el => el.getAnimations().length), 0)
    await play.click()
    await page.locator('.voice-console[data-speaking=false]').waitFor()
    const topics = page.locator('.voice-topics')
    await topics.getByRole('button', { name: 'Humor' }).click()
    assert.match(await page.locator('.voice-console > p').innerText(), /lacht.*summt/)
    await play.click()
    await page.locator('.voice-console[data-speaking=true]').waitFor({ timeout: 5000 })
    assert.match(requested.at(-1), /\/audio\/lukas\/de-humor-v2\.mp3$/)
    await topics.getByRole('button', { name: 'Angebot' }).click()
    await page.locator('.voice-console[data-speaking=false]').waitFor()
    await page.route('**/audio/lukas/de-quote-v2.mp3', route => route.abort())
    await play.click()
    await page.locator('.voice-console [role=status]').waitFor({ timeout: 5000 })
    assert.match(await page.locator('.voice-copy a').getAttribute('href'), /^tel:/)
    await page.unroute('**/audio/lukas/de-quote-v2.mp3')
    const footer = page.locator('.footer-brand-frame img')
    await footer.scrollIntoViewIfNeeded()
    await page.waitForFunction(() => {
      const image = document.querySelector('.footer-brand-frame img')
      return image.complete && image.naturalWidth > 0
    }, null, { timeout: 10000 })
    await footer.evaluate(image => image.decode())
    assert.deepEqual(errors, [])
    console.log(`PASS ${width}px: project order, floating navigation, service, MP3 playback and error handling, footer`)
    await page.close()
  }
} finally {
  await browser.close()
}
