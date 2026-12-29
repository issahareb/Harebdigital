import assert from 'node:assert/strict'
import fs from 'node:fs'

for (const [page, lang] of [['index', 'de'], ['en', 'en'], ['es', 'es']]) {
  const html = fs.readFileSync(`.next/server/app/${page}.html`, 'utf8')
  // Das Startbild ist gezeichnet. Kein Foto und kein Film darf vor ihm laden.
  assert.ok(!html.includes('/studio/impulse/hero-') && !html.includes('/sequence/'), `${lang}: no media for the opening`)
  assert.match(html, /<h1[^>]*id="hero-title"/)
}
console.log('Initial media: the drawn opening loads no photo and no film in all languages.')
