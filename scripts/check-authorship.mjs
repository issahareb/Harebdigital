// Run after the production build: node scripts/check-authorship.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const personId = 'https://issahareb.me/#issa-hareb'
const organizationId = 'https://issahareb.me/#hareb-digital'
const softwareId = 'https://hareb.digital/lukas/#software'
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
  const productUrl = 'https://hareb.digital' + prefix + '/lukas/'
  const app = page.nodes.find(node => node['@id'] === softwareId)
  checkPerson(app.author, url)
  assert.equal(app['@type'], 'SoftwareApplication')
  assert.equal(app.alternateName, 'Lukas')
  assert.equal(app.url, productUrl)
  assert.equal(app.creator['@id'], personId)
  assert.equal(app.publisher['@id'], organizationId)
  assert.equal(page.nodes.find(node => node['@id'] === organizationId).founder['@id'], personId)
  const web = page.nodes.find(node => node['@id'] === productUrl + '#webpage')
  assert.equal(web.inLanguage, lang)
  assert.equal(web.mainEntity['@id'], softwareId)
  assert.equal(home.nodes.find(node => node['@type'] === 'WebPage').mentions['@id'], softwareId)
  const code = page.nodes.find(node => node['@type'] === 'SoftwareSourceCode')
  assert.equal(code.targetProduct['@id'], softwareId)
  assert(page.links.includes(code.codeRepository))
  const intro = page.html.match(/<section\b[^>]*aria-labelledby="product-name"[^>]*>(.*?)<\/section>/s)?.[1]
  assert(intro?.includes('Issa Hareb') && intro.includes('Hareb Digital') && intro.includes(url))
  const title = intro.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1].replace(/<[^>]+>/g, '')
  assert(title?.includes('L.U.K.A.S.') && title.includes({ de: 'KI-Agent', en: 'AI agent', es: 'Agente de IA' }[lang]))
  const features = [...page.html.matchAll(/<span class="disclosure-summary">([^<]+)<\/span>/g)]
    .map(match => match[1].replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"'))
  assert.equal(new Set(app.featureList).size, 14)
  assert.deepEqual(app.featureList, features)
  const videos = page.nodes.filter(node => node['@type'] === 'VideoObject')
  assert(videos.length > 0)
  for (const video of videos) assert.equal(video.about['@id'], softwareId)
  const guide = page.html.match(/<section\b[^>]*id="fragen"[^>]*>(.*?)<\/section>/s)?.[1]
  assert(guide?.includes('href="' + prefix + '/leistungen/automatisierung/"'))
  if (!prefix) assert(guide.includes('href="/leistungen/ki-telefonie/"'))
  const service = read((prefix ? lang + '/' : '') + 'leistungen/automatisierung')
  assert(service.html.match(/<a\b[^>]*data-track-id="automation-lukas"[^>]*>/)?.[0].includes('href="' + prefix + '/lukas/"'))
  if (!prefix) {
    const phone = read('leistungen/ki-telefonie')
    assert(phone.html.match(/<a\b[^>]*data-track-id="phone-lukas"[^>]*>/)?.[0].includes('href="/lukas/"'))
  }
  assert(home.html.match(/<a\b[^>]*data-track-id="hero-lukas-product"[^>]*>/)?.[0].includes('href="' + prefix + '/lukas/"'))
  for (const link of [url, ...profiles]) assert(home.links.includes(link), link)
  assert(page.links.includes(url))
  const summary = page.nodes.find(node => node['@id'] === benchmarkUrl)
  assert.equal(summary?.author['@id'], personId)
  assert.equal(summary.inLanguage, lang)
  assert.equal(summary.about['@id'], softwareId)
  assert.equal(app.subjectOf['@id'], benchmarkUrl)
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
