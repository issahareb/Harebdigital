// Run after the production build: node scripts/check-authorship.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const personId = 'https://issahareb.me/#issa-hareb'
const organizationId = 'https://issahareb.me/#hareb-digital'
const profiles = ['https://github.com/issahareb', 'https://www.linkedin.com/in/issa-hareb-10a61642b']

function read(path) {
  const html = readFileSync(`.next/server/app/${path}.html`, 'utf8')
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
    .map(match => JSON.parse(match[1]))
    .flatMap(schema => schema['@graph'] || [schema])
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1])
  return { html, links, nodes }
}

function checkPerson(person, url) {
  assert.equal(person?.['@type'], 'Person')
  assert.equal(person['@id'], personId)
  assert.equal(person.name, 'Issa Hareb')
  assert.equal(person.url, url)
  assert.equal(person.worksFor['@id'], organizationId)
  for (const profile of profiles) assert(person.sameAs.includes(profile), profile)
}

for (const lang of ['de', 'en', 'es']) {
  const prefix = lang === 'de' ? '' : '/' + lang
  const url = 'https://issahareb.me' + prefix + '/portfolio'
  const note = { de: 'KI half', en: 'AI helped', es: 'La IA ayudó' }[lang]
  const home = read(prefix ? lang : 'index')
  const page = read((prefix ? lang + '/' : '') + 'lukas')
  const benchmarkUrl = 'https://hareb.digital' + prefix + '/lukas/#benchmarks'
  checkPerson(home.nodes.find(node => node['@id'] === personId), url)
  checkPerson(page.nodes.find(node => node['@type'] === 'SoftwareApplication').author, url)
  for (const link of [url, ...profiles]) assert(home.links.includes(link), link)
  assert(page.links.includes(url))
  const summary = page.nodes.find(node => node['@id'] === benchmarkUrl)
  assert.equal(summary?.author['@id'], personId)
  assert.equal(summary.inLanguage, lang)
  assert.equal(summary.about['@id'], 'https://hareb.digital/lukas/#software')
  assert.equal(new Set(summary.citation).size, 8)
  for (const source of summary.citation) assert(page.links.includes(source), source)
  assert(page.html.includes(note), lang)
  assert(page.html.includes('rel="author">Issa Hareb</a>'), lang)
  for (const profile of profiles) assert(page.links.includes(profile), profile)
}
for (const slug of ['tensa', 'taxi-bb-essen']) {
  const page = read('projekte/' + slug)
  const report = page.nodes.find(node => node['@type'] === 'CreativeWork')
  checkPerson(report.author, 'https://issahareb.me/portfolio')
  assert.equal(report.publisher['@id'], organizationId)
  assert(page.links.includes(report.author.url + '#' + slug))
}
console.log('Verified identity, attribution, visible links and benchmark sources in DE, EN and ES.')
