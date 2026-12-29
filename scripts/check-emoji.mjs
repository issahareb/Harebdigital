/*
 * Auf der Website stehen eigene Zeichen und Grafiken, keine Tastatur-Emojis.
 *
 * iPhones zeichnen auch harmlose Schriftzeichen wie das Dreieck vor aufklappbaren
 * Zeilen als Emoji. Geprüft werden deshalb der sichtbare Text jeder Seite aus der
 * Sitemap, erzeugte Inhalte aus dem CSS und die Dreiecke des Browsers.
 */
import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const base = process.env.SEO_BASE_URL || 'http://localhost:3000'
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
assert(paths.length > 20, 'The sitemap lists the site')
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
const found = []
const queue = [...paths]
await Promise.all(Array.from({ length: 4 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' })
  for (let path = queue.shift(); path; path = queue.shift()) {
    await page.goto(base + path, { waitUntil: 'domcontentloaded' })
    found.push(...(await page.evaluate((path) => {
      // Zeichen mit Emoji-Darstellung, ohne Ziffern, # und * sowie © und ®.
      const emoji = /[\p{Extended_Pictographic}\u25A0-\u27BF\u2B00-\u2BFF\uFE0F]/u
      const plain = /[©®]/g
      const hits = []
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      while (walk.nextNode()) {
        const node = walk.currentNode
        if (!/^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.parentElement?.tagName) && emoji.test(node.data.replace(plain, ''))) hits.push(`${path} Text: ${node.data.trim().slice(0, 60)}`)
      }
      for (const el of document.querySelectorAll('body *')) for (const side of ['::before', '::after']) {
        if (emoji.test(getComputedStyle(el, side).content.replace(plain, ''))) hits.push(`${path} CSS: ${el.className} ${side}`)
      }
      for (const el of document.querySelectorAll('summary')) {
        const css = getComputedStyle(el)
        if (css.display === 'list-item' && css.listStyleType !== 'none') hits.push(`${path} Dreieck: ${el.textContent.trim().slice(0, 60)}`)
      }
      return hits
    }, path)))
  }
  await page.close()
}))
await browser.close()
assert.deepEqual(found, [], `Emojis gefunden:\n${found.join('\n')}`)
console.log(`PASS: no emojis and no browser triangles on ${paths.length} pages.`)
