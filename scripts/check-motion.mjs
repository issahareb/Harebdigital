import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
const base = process.env.SEO_BASE_URL || 'http://localhost:3000'
const output = process.env.QA_OUTPUT_DIR || 'artifacts/qa'
await fs.mkdir(output, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
})
const results = []
const endless = (page) =>
  page.locator('[data-play-hero]').evaluate(
    (el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && a.effect.getTiming().iterations === Infinity).length,
  )
for (const [name, viewport] of [
  ['desktop', { width: 1440, height: 960 }],
  ['iphone', { width: 375, height: 812 }],
]) {
  const mobile = name === 'iphone'
  const page = await browser.newPage({ viewport, hasTouch: mobile, isMobile: mobile })
  const errors = []
  const media = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    if (/\/sequence\/|\/impulse\/hero-/.test(r.url())) media.push(r.url())
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  assert.equal(media.length, 0, 'The drawn opening loads no film or photo')
  const demo = page.locator('#demo')
  const toy = page.locator('[data-track-id="hero-toy-offers"]')
  assert((await toy.boundingBox()).y + (await toy.boundingBox()).height <= viewport.height, 'Toys sit in the first screen')
  await page.screenshot({ path: `${output}/${name}-opening.png` })
  if (mobile) await toy.tap()
  else {
    // Danebengelegt kommt der Gegenstand zurück, erst bei L.U.K.A.S. zählt er.
    const home = await toy.boundingBox()
    const from = { x: home.x + home.width / 2, y: home.y + home.height / 2 }
    const drag = async (x, y) => {
      await page.mouse.move(from.x, from.y)
      await page.mouse.down()
      await page.mouse.move((from.x + x) / 2, (from.y + y) / 2, { steps: 4 })
      await page.mouse.move(x, y, { steps: 4 })
      await page.mouse.up()
    }
    await drag(200, 200)
    await page.waitForTimeout(600)
    assert.equal(await demo.getAttribute('data-task'), 'none')
    assert(Math.abs((await toy.boundingBox()).x - home.x) < 12, 'A missed toy returns to the counter')
    const face = await page.locator('[data-play-hero] [aria-label="L.U.K.A.S. anstupsen"]').boundingBox()
    await drag(face.x + face.width / 2, face.y + face.height / 2)
  }
  await page.locator('#demo[data-task="offers"]').waitFor({ timeout: 5000 })
  await page.waitForFunction(() => {
    const box = document.querySelector('#demo').getBoundingClientRect()
    return box.top < innerHeight / 2 && box.bottom > innerHeight / 2
  }, null, { timeout: 5000 })
  await page.locator('.site-header[data-floating]').waitFor()
  // Er arbeitet von selbst weiter und bleibt bei der ersten Frage stehen.
  await page.locator('#demo [data-kind="ask"]').waitFor({ timeout: 12000 })
  assert.equal(await page.locator('#demo [data-result]').count(), 0)
  await page.screenshot({ path: `${output}/${name}-demo.png` })
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await page.locator('.site-header:not([data-floating])').waitFor()
  await page.getByRole('button', { name: 'Menü öffnen', exact: true }).click()
  await page.waitForTimeout(650)
  const modal = page.locator('#navigation-dialog')
  assert(await modal.isVisible())
  assert(
    await page.evaluate(() => document.querySelector('dialog').contains(document.activeElement)),
    'Focus enters menu',
  )
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab')
  assert(
    await page.evaluate(() => document.querySelector('dialog').contains(document.activeElement)),
    'Native modal traps keyboard focus',
  )
  await page.screenshot({ path: `${output}/${name}-menu.png` })
  await page.keyboard.press('Escape')
  await modal.waitFor({ state: 'hidden' })
  assert.equal(await page.evaluate(() => document.documentElement.style.overflow), '')
  assert.equal(
    await page
      .getByRole('button', { name: 'Menü öffnen', exact: true })
      .evaluate((el) => el === document.activeElement),
    true,
  )
  await page.waitForFunction(() => document.querySelector('[data-play-hero]').getAnimations({ subtree: true }).some((a) => a.effect.getTiming().iterations === Infinity))
  await page.getByRole('button', { name: 'Animation ausschalten' }).click()
  assert.equal(await page.locator('[data-play-hero]').getAttribute('data-still'), 'true')
  assert.equal(await endless(page), 0, 'Pause stops every endless animation')
  assert.equal(errors.length, 0, errors.join('\n'))
  results.push({ name, toyStartsDemo: true, waitsForDecision: true, noOpeningMedia: true, modalFocus: true, escapeRestoresFocus: true, pause: true })
  await page.close()
}
{
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  assert.equal(await endless(page), 0, 'Reduced motion keeps the opening still')
  assert.equal(await page.getByRole('button', { name: 'Animation ausschalten' }).count(), 0)
  await page.locator('#demo').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await page.waitForTimeout(2200)
  assert.equal(await page.locator('#demo').getAttribute('data-task'), 'none', 'The demo never starts by itself')
  results.push({ mode: 'reduced-motion', still: true, noAutostart: true })
  await context.close()
}
await fs.writeFile(`${output}/motion.json`, JSON.stringify(results, null, 2))
await browser.close()
console.log('PASS: toys by drag and tap, missed drop, demo start and waiting, header, menu focus, Escape, pause and reduced motion.')
