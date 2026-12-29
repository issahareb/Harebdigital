/** Alle Wege durch die Lukas-Demo, nur mit der Tastatur, in drei Sprachen.
    Ohne Freigabe geht nichts raus, und die Demo löst keine echte Aktion aus. */
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const site = new URL(process.env.SEO_BASE_URL || 'http://localhost:3000')
assert(['localhost', '127.0.0.1', '[::1]'].includes(site.hostname))
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })

// Auftrag, Antworten (Position der Auswahl), Freigabe ja/nein, erwarteter Betrag
const PATHS = [
  ['mail', [0], true], ['mail', [1], true], ['mail', [2], false],
  ['offers', [0], true, 1050], ['offers', [1], true, 930], ['offers', [2, 0], true, 930], ['offers', [2, 1], false, 1050],
  ['call', [0], null], ['call', [1], true], ['call', [2], false],
  ['post', [0], true], ['post', [1], false], ['post', [2], true],
]
const check = async (prefix) => {
  const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' })
  // Ohne Grafikkarte braucht der Glas-Effekt beim Laden mehrere Sekunden.
  page.setDefaultTimeout(30000)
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
  const demo = page.locator('#demo')
  const controls = demo.locator('[data-kind]')
  const buttons = controls.getByRole('button')
  const stamp = demo.locator('[data-result]')
  const money = (n) => new RegExp(`${n >= 1000 ? '1[.,\\s\\u202f]?050' : n}`)
  // Arbeitsschritte laufen auch von selbst weiter. Deshalb prüfen und vorspulen in
  // einem Zug, sonst träfe der Tastendruck unter Last schon die nächste Frage.
  const work = async () => {
    await page.waitForFunction(() => {
      const skip = document.querySelector('#demo [data-kind="work"] button')
      skip?.click()
      return !skip && document.querySelector('#demo [data-kind]')
    }, null, { polling: 60 })
    return controls.getAttribute('data-kind')
  }
  const texts = new Set()
  for (const [task, picks, release, total] of PATHS) {
    await demo.locator(`[data-job="${task}"]`).press('Enter')
    await page.waitForFunction((id) => document.querySelector('#demo').dataset.task === id, task)
    for (const pick of picks) {
      assert.equal(await work(), 'ask', `${prefix} ${task}: fragt nach`)
      assert.equal(await stamp.count(), 0)
      await buttons.nth(pick).press('Space')
    }
    if (release !== null) {
      assert.equal(await work(), 'send', `${prefix} ${task}: wartet auf die Freigabe`)
      assert.equal(await stamp.count(), 0, 'Vor der Freigabe ist nichts verschickt')
      if (total) assert.match(await demo.innerText(), money(total))
      texts.add(await demo.locator('[class*=desk]').first().innerText())
      await buttons.nth(release ? 0 : 1).press('Enter')
    } else assert.equal(await work(), 'end')
    await stamp.waitFor({ state: 'attached' })
    assert.equal(await stamp.getAttribute('data-result'), release === null ? 'noted' : release ? 'sent' : 'kept')
  }
  assert.ok(texts.size >= 10, `${prefix}: Entscheidungen verändern das Ergebnis (${texts.size})`)
  assert.match(await demo.locator('[data-track-id="lukas-demo-contact"]').getAttribute('href'), /leistung=lukas-pilot/)
  assert.deepEqual(actions, [])
  assert.equal(
    await page.locator('[data-track-id="lukas-portfolio"]').getAttribute('href'),
    'https://issahareb.me' + prefix + '/portfolio#lukas',
  )
  console.log('PASS', prefix || '/de', `${PATHS.length} Wege: Rückfragen, Beträge, Limit, Freigabe, Ablehnung, Tastatur, keine Außenwirkung`)
  await page.close()
}
try {
  await Promise.all(['', '/en', '/es'].map(check))
} finally {
  await browser.close()
}
