import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
const output = process.env.QA_OUTPUT_DIR || 'artifacts/qa'
const base = process.env.SEO_BASE_URL || 'http://localhost:3000'
await fs.mkdir(output, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
const results = []
for (const width of [320, 390, 768, 1920]) {
  for (const locale of ['', 'en/', 'es/']) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } })
    const p = await ctx.newPage()
    await p.goto(base + '/' + locale, { waitUntil: 'networkidle' })
    const check = await p.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
      collisions: [...document.querySelectorAll('[data-track-id="hero-project"], [data-track-id="hero-lukas-demo"], #hero-title')].flatMap((el) => {
        const a = el.getBoundingClientRect()
        return [...document.querySelectorAll('[data-track-id^="hero-toy-"]')].filter((toy) => {
          const b = toy.getBoundingClientRect()
          return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
        })
      }).length,
    }))
    assert(check.scroll <= check.width, `${locale} ${width}: horizontal overflow`)
    assert.equal(check.collisions, 0, `${locale} ${width}: hero actions collide`)
    results.push({ locale: locale || 'de', width, passed: true })
    await ctx.close()
  }
}
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
const p = await ctx.newPage()
await p.goto(base + '/', { waitUntil: 'networkidle' })
await p.keyboard.press('Tab')
assert.equal(await p.locator('.skip-link').evaluate((el) => el === document.activeElement), true)
await p.keyboard.press('Enter')
assert.equal(await p.evaluate(() => location.hash), '#main')
await p.getByRole('button', { name: 'Menü öffnen', exact: true }).click()
await p
  .getByRole('navigation', { name: 'Menü öffnen' })
  .getByRole('link', { name: 'Zusammenarbeit' })
  .click()
assert.equal(await p.locator('#mobile-navigation').isVisible(), false)
await p.waitForTimeout(900)
assert((await p.locator('#zusammenarbeit').boundingBox()).y >= 60, 'Anchor clears sticky navigation')
// Häufige Fragen öffnen sich an Ort und Stelle.
await p.locator('#faq .disclosure-heading button').click()
await p.waitForTimeout(700)
assert.equal(await p.locator('#faq .disclosure-heading button').getAttribute('aria-expanded'), 'true')
assert.equal(await p.locator('#faq .disclosure-panel').isVisible(), true)
await p.goto(base + '/kontakt/?leistung=automatisierung', { waitUntil: 'networkidle' })
assert.equal(await p.locator('input[name="leistung"]').inputValue(), 'automatisierung')
assert.equal(await p.locator('form').evaluate((el) => el.checkValidity()), false)
await p.locator('#nachricht').fill('Bitte meine Buchungsanfragen automatisieren.')
await p.locator('[name=name]').fill('Testperson')
await p.locator('[name=epost]').fill('test@example.com')
assert.equal(await p.locator('form').evaluate((el) => el.checkValidity()), true)
assert.equal(
  await p.getByRole('link', { name: 'English', exact: true }).getAttribute('href'),
  '/en/kontakt/?leistung=automatisierung',
)
await p.getByRole('link', { name: 'English', exact: true }).click()
await p.waitForURL('**/en/kontakt/?leistung=automatisierung')
assert.equal(await p.locator('input[name="leistung"]').inputValue(), 'automatisierung')
await p.goto(base + '/')
await p.getByRole('button', { name: 'Animation ausschalten' }).click()
const hero = p.locator('[data-play-hero]')
assert.equal(await hero.getAttribute('data-still'), 'true')
assert.equal(
  await hero.evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && a.effect.getTiming().iterations === Infinity).length),
  0,
  'Pause stops every endless animation in the opening',
)
await ctx.close()
await fs.writeFile(
  `${output}/interactions.json`,
  JSON.stringify(
    {
      viewports: results,
      keyboard: true,
      mobileMenu: true,
      anchor: true,
      faq: true,
      servicePreselection: true,
      nativeFormValidation: true,
      languageQueryRetention: true,
      motionToggle: true,
    },
    null,
    2,
  ),
)
console.log(
  'PASS: 12 viewport/locale combinations, keyboard skip link, mobile navigation, anchor offset, FAQ, form validation, service preselection, language switch query and motion toggle.',
)
await browser.close()
