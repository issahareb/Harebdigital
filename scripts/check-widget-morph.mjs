import assert from 'node:assert/strict'
import { chromium, devices } from 'playwright'

const site = process.env.WIDGET_BASE_URL || 'http://localhost:3000/'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE || undefined,
  args: process.env.CHROMIUM_EXECUTABLE ? ['--no-sandbox', '--disable-dev-shm-usage'] : undefined,
})

try {
  for (const width of [320, 390, 1440]) {
    const mobile = width < 500
    const page = await browser.newPage(mobile
      ? { ...devices['iPhone 13'], viewport: { width, height: 780 } }
      : { viewport: { width, height: 950 } })
    await page.route('https://lukas.issahareb.me/api/public/chat', async route => {
      await route.fulfill({ contentType: 'text/event-stream', headers: { 'Access-Control-Allow-Origin': '*' },
        body: 'data: {"content":"KI-Telefonie nimmt Anrufe entgegen."}\n\ndata: {"answerComplete":true}\n\n' })
    })
    await page.goto(site)
    await page.getByRole('button', { name: 'Alle ablehnen', exact: true }).click()
    const launcher = page.getByRole('button', { name: 'Mit L.U.K.A.S. chatten' })
    const panel = page.getByRole('dialog', { name: 'L.U.K.A.S.' })
    if (mobile) {
      // Im mobilen Startbild steht L.U.K.A.S. selbst, der Chat-Knopf kommt mit der schwebenden Kopfzeile.
      assert.equal(await page.locator('[data-chat-flight]').isVisible(), false)
      await page.evaluate(() => scrollTo({ top: innerHeight * 1.4, behavior: 'instant' }))
      await page.locator('.site-header[data-floating]').waitFor()
    }
    await launcher.click()

    const frame = await panel.evaluate(async el => {
      const motion = el.getAnimations().find(animation => animation.effect.getKeyframes().some(k => k.clipPath))
      if (!motion) throw new Error('dialog clip animation missing')
      const avatar = el.querySelector('.lukas-avatar')
      const head = avatar.getAnimations().find(animation => animation.effect.getKeyframes().some(k => k.transform))
      if (!head) throw new Error('shared avatar motion missing')
      const inspect = time => {
        motion.currentTime = time
        head.currentTime = time
        const rect = avatar.getBoundingClientRect()
        return { x: rect.x, y: rect.y, width: rect.width, clip: getComputedStyle(el).clipPath }
      }
      motion.pause()
      head.pause()
      const a = inspect(10)
      const b = inspect(245)
      const c = inspect(480)
      motion.play()
      head.play()
      return { a, b, c }
    })
    assert.notEqual(frame.a.clip, frame.b.clip)
    assert.notEqual(frame.b.clip, frame.c.clip)
    assert.ok(frame.a.y > frame.b.y && frame.b.y > frame.c.y, JSON.stringify(frame))
    assert.ok(frame.a.width < frame.b.width && frame.b.width < frame.c.width, JSON.stringify(frame))
    await page.waitForFunction(() => !document.querySelector('#lukas-chat')?.dataset.morph)
    await panel.getByRole('button', { name: 'Wie funktioniert KI-Telefonie?' }).click()
    await panel.getByText('KI-Telefonie nimmt Anrufe entgegen.').waitFor()
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => document.querySelector('#lukas-chat')?.dataset.morph === 'closing')
    assert.ok(await panel.isVisible())
    await panel.waitFor({ state: 'hidden' })
    await page.waitForFunction(() => document.activeElement?.getAttribute('aria-controls') === 'lukas-chat')

    await launcher.click()
    await page.keyboard.press('Escape')
    await panel.waitFor({ state: 'hidden' })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await launcher.click()
    assert.equal(await panel.getAttribute('data-morph'), null)
    await panel.getByRole('button', { name: 'Chat schließen' }).click()
    await panel.waitFor({ state: 'hidden' })
    console.log(`Widget morph at ${width}px: geometry, reverse, interrupted close, focus, reduced motion and chat passed.`)
    await page.close()
  }
} finally {
  await browser.close()
}
