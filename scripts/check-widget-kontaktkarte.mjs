/*
 * L.U.K.A.S.-Kontaktkarte im Website-Chat.
 * Gegenproben: ohne Klick wird nichts gesendet; gesendet wird an /api/kontakt
 * mit genau den geprüften Feldern; nach Erfolg steht die Bestätigung im Chat.
 */
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const site = process.env.WIDGET_BASE_URL || 'http://localhost:3000/'
const shot = process.env.WIDGET_SCREENSHOT
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE || undefined })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const karte = { name: 'Max Muster', email: '', telefon: '', leistung: 'Onlineshop', zusammenfassung: 'Fahrradladen in Essen, will Räder online verkaufen. Start im März.', naechster_schritt: 'Angebot' }
  await page.route('https://lukas.issahareb.me/api/healthz', route => route.fulfill({ status: 200, body: '{"status":"ok"}' }))
  await page.route('https://lukas.issahareb.me/api/public/chat', route => route.fulfill({
    contentType: 'text/event-stream', headers: { 'Access-Control-Allow-Origin': '*' },
    body: `data: {"content":"Ich habe deine Angaben zusammengestellt — prüf sie kurz und schick sie ab."}\n\ndata: ${JSON.stringify({ kontaktkarte: karte })}\n\ndata: {"answerComplete":true}\n\n`,
  }))
  const gesendet = []
  await page.route('**/api/kontakt', async route => {
    gesendet.push(JSON.parse(route.request().postData()))
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"code":"sent"}' })
  })

  await page.goto(site)
  await page.getByRole('button', { name: 'Alle ablehnen', exact: true }).click()
  await page.getByRole('button', { name: 'Mit L.U.K.A.S. chatten' }).click()
  const panel = page.getByRole('dialog', { name: 'L.U.K.A.S.' })
  await panel.getByRole('textbox', { name: 'Deine Nachricht' }).fill('Ich will einen Shop, mach mir ein Angebot')
  await panel.getByRole('button', { name: 'Nachricht senden' }).click()

  const senden = panel.getByRole('button', { name: 'Anfrage senden' })
  await senden.waitFor()
  assert.equal(await panel.getByLabel('Name').inputValue(), 'Max Muster')
  assert.equal(await senden.isDisabled(), true, 'without an email nothing can be sent')
  assert.equal(gesendet.length, 0, 'nothing is sent without a click')

  await panel.getByLabel('E-Mail').fill('max@example.com')
  if (shot) { await page.waitForTimeout(900); await panel.getByRole('button', { name: 'Anfrage senden' }).scrollIntoViewIfNeeded(); await panel.screenshot({ path: shot }) }
  await senden.click()
  await panel.getByText('Deine Anfrage ist bei Hareb Digital angekommen').first().waitFor()

  assert.equal(gesendet.length, 1)
  const body = gesendet[0]
  assert.equal(body.name, 'Max Muster'); assert.equal(body.email, 'max@example.com'); assert.equal(body.service, 'Onlineshop')
  assert.equal(body.website, ''); assert.match(body.requestId, /^[a-f0-9-]{36}$/i)
  assert.ok(body.message.includes('Fahrradladen') && body.message.includes('Website-Chat'))
  console.log('PASS Kontaktkarte: prefilled, blocked without email, sent only on click via /api/kontakt, confirmed in chat.')
} finally {
  await browser.close()
}
