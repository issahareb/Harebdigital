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
    // Simulate device speech so this works on CI machines without installed voices.
    await page.addInitScript(() => {
      Object.defineProperty(window, 'SpeechSynthesisUtterance', {
        configurable: true, value: class { constructor(text) { this.text = text } },
      })
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        value: {
          getVoices: () => [{ lang: 'de-DE', localService: true }],
          speak(sample) {
            window.sample = sample
            sample.onstart()
            sample.onboundary({ name: 'word', charIndex: 0 })
          },
          cancel() { window.sample = null },
        },
      })
    })
    await page.goto(base, { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Alle ablehnen' }).click()
    assert.equal(await page.locator('.site-header[data-floating]').count(), 0)
    assert.equal(await page.locator('.cinematic-stage + #arbeiten .work-feature').count(), 3)
    const jump = sel => page.locator(sel).evaluate(el =>
      window.scrollBy({ top: el.getBoundingClientRect().top - 100, behavior: 'instant' }))
    await jump('.work-taxi')
    await page.locator('.site-header[data-floating]').waitFor()
    if (mobile) assert.ok((await page.locator('[aria-controls="lukas-chat"]').boundingBox()).width <= 56)
    await jump('#websites')
    const toggle = page.locator('#websites .disclosure-heading button')
    await toggle.press('Enter')
    await page.locator('#websites [aria-expanded=true]').first().waitFor({ timeout: 5000 })
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
    await page.locator('#website-demo').waitFor()
    assert.equal(await page.locator('#website-erleben').count(), 1)
    await toggle.click()
    await jump('#lukas')
    await page.locator('.voice-topics').getByRole('button', { name: 'Termin', exact: true }).click()
    await page.locator('.voice-topics button[aria-pressed=true]').filter({ hasText: 'Termin' }).waitFor()
    const play = page.locator('.voice-play')
    await play.click()
    await page.locator('.voice-console[data-speaking=true]').waitFor({ timeout: 5000 })
    assert.match(await page.evaluate(() => window.sample.text), /Termin/)
    assert.equal(await page.locator('.voice-console').getAttribute('data-speaking'), 'true')
    if (width === 320) assert.equal(await page.locator('.voice-wave i').first().evaluate(el => el.getAnimations().length), 0)
    await play.click()
    assert.equal(await page.evaluate(() => window.sample), null)
    await page.evaluate(() => { delete window.speechSynthesis })
    await play.click()
    await page.locator('.voice-console [role=status]').waitFor()
    assert.match(await page.locator('.voice-copy a').getAttribute('href'), /^tel:/)
    await page.locator('.footer-brand-frame img').evaluate(async image => {
      image.scrollIntoView({ behavior: 'instant' })
      await image.decode()
    })
    assert.deepEqual(errors, [])
    console.log(`PASS ${width}px: project order, floating navigation, service, speech events and fallback, footer`)
    await page.close()
  }
} finally {
  await browser.close()
}
