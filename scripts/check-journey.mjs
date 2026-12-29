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
// Ein Kopf für beide Abschnitte: Er bleibt am Bildschirm stehen und landet in der Karte.
for (const [name, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 760 }],
  ['small', { width: 375, height: 560 }],
]) {
  const page = await browser.newPage({ viewport })
  await page.goto(base, { waitUntil: 'networkidle' })
  const boxes = (y) => page.evaluate(async (to) => {
    scrollTo({ top: to, behavior: 'instant' })
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
    const rect = (el) => (({ left, top, width, height }) => ({ x: left + width / 2, y: top + height / 2, width, height }))(el.getBoundingClientRect())
    const head = document.querySelector('[data-play-hero] .robot')
    return { head: rect(head), slot: rect(document.querySelector('[data-robot-slot]')), y: scrollY }
  }, y)
  assert.equal(await page.locator('[data-play-hero] .robot, #leistungen .robot').count(), 1, `${name}: one head for opening and services`)
  const start = await boxes(0)
  let landing = 0
  for (let y = 0; y < 2400 && !landing; y += 20) {
    const at = await boxes(y)
    if (Math.abs(at.head.y - at.slot.y) < 14 && Math.abs(at.head.x - at.slot.x) < 8) landing = y
  }
  assert(landing > viewport.height * 0.6, `${name}: the head reaches the card`)
  const middle = [await boxes(landing * 0.6), await boxes(landing * 0.8)]
  assert(Math.abs(middle[0].head.y - middle[1].head.y) < 40, `${name}: the head stays on screen while the page moves`)
  const after = await boxes(landing + 160)
  assert(Math.abs(after.head.y - after.slot.y) < 8 && Math.abs(after.head.x - after.slot.x) < 8, `${name}: after landing it moves with the card`)
  assert(Math.abs(after.head.width - after.slot.width) < 14, `${name}: it fits the slot`)
  // Nach der Landung darf keine zweite Bewegung den Kopf aus der Karte schieben.
  await boxes(landing - 200)
  await page.waitForTimeout(500)
  const drift = await page.evaluate(async (to) => {
    scrollTo({ top: to, behavior: 'instant' })
    const head = document.querySelector('[data-play-hero] .robot')
    const slot = document.querySelector('[data-robot-slot]')
    const middle = (el) => { const box = el.getBoundingClientRect(); return box.top + box.height / 2 }
    let worst = 0
    for (const start = performance.now(); performance.now() - start < 2600;) {
      await new Promise(requestAnimationFrame)
      worst = Math.max(worst, Math.abs(middle(head) - middle(slot)))
    }
    return worst
  }, landing + 120)
  assert(drift < start.head.height * 0.2, `${name}: the head stays in the card after landing, moved ${Math.round(drift)}px`)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}: no sideways scrolling`)
  results.push({ name: `journey-${name}`, start: Math.round(start.head.y), landing })
  await page.close()
}
// Beim Wischen über eine Karte darf das Plus weder springen noch die Farbe wechseln.
for (const [path, card] of [['/', '#leistungen .disclosure'], ['/lukas/', '.disclosure[id^="lukas-"]']]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 760 }, hasTouch: true, isMobile: true })
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  const button = page.locator(card).nth(1).locator('.disclosure-heading > button')
  await button.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await page.waitForTimeout(700)
  const plus = () => button.evaluate((el) => {
    const svg = el.querySelector('.disclosure-toggle svg')
    const own = svg.getBoundingClientRect()
    const box = el.closest('.disclosure').getBoundingClientRect()
    const css = getComputedStyle(svg)
    return { x: Math.round(own.left - box.left), y: Math.round(own.top - box.top), background: css.backgroundColor, color: css.color, transform: css.transform }
  })
  const rest = await plus()
  const box = await button.boundingBox()
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
  for (let i = 1; i <= 8; i++) {
    await page.waitForTimeout(60)
    assert.deepEqual(await plus(), rest, `${path}: the plus stays put while a finger passes over the card`)
    if (i > 4) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - i * 14 }] })
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await page.waitForTimeout(350)
  assert.deepEqual(await plus(), rest, `${path}: the plus is unchanged after the swipe`)
  results.push({ name: `swipe ${path}`, plusStill: true })
  await page.close()
}
await fs.writeFile(`${output}/journey.json`, JSON.stringify(results, null, 2))
await browser.close()
console.log('PASS: one head from the opening into the L.U.K.A.S. card on three screens, calm plus under a swipe on home and L.U.K.A.S. page.')
