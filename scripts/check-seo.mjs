/** Checks actual production HTML, not source templates. Start next start first. */
import assert from 'node:assert/strict'
const base = process.env.SEO_BASE_URL || 'http://localhost:3000'
const origin = 'https://hareb.digital'
const examples = {
  '/lukas/ki-telefonassistent-handwerk/': ['examples/phone-approval', '11:30', 'Telnyx'],
  '/lukas/email-freigabe/': ['examples/phone-approval', 'pending', 'denied', 'used'],
  '/lukas/n8n/': ['examples/n8n', '04-quote-comparison.json', 'budgetCents'],
  '/lukas/agentenvergleich/': ['docs/benchmarks/assistant-comparison', 'Agent Zero', '120'],
}
const guidePaths = [
  'autonomer-ki-assistent', 'unternehmen', 'selbst-hosten', 'iphone',
  'openclaw-alternative', 'hermes-agent-vergleich', 'benchmarks', 'dokumentation',
].map(slug => `/lukas/${slug}/`).concat(Object.keys(examples))
const paths = [
  ...guidePaths,
  '/',
  '/kontakt/',
  '/lukas/',
  '/zusammenarbeit/',
  '/leistungen/neue-website/',
  '/leistungen/website-ueberarbeiten/',
  '/leistungen/automatisierung/',
  '/leistungen/gefunden-werden/',
]
const languages = ['de', 'en', 'es']
const germanOnlyPaths = [
  '/designstudio-essen/',
  '/leistungen/social-media-marketing/',
  '/leistungen/webanwendungen/',
  '/leistungen/motion-design/',
  '/leistungen/ki-telefonie/',
  '/projekte/taxi-bb-essen/',
  '/projekte/tensa/',
  '/branchen/taxiunternehmen/',
]
const at = (lang, path) => (lang === 'de' ? path : `/${lang}${path}`)
const attr = (tag, key) => tag.match(new RegExp(`\\b${key}="([^"]*)"`))?.[1]
const decode = (value) =>
  value?.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"')
let checked = 0
const internal = new Set()
const metadataTitles = new Set()
for (const lang of languages) {
  for (const path of paths) {
    const route = at(lang, path)
    const response = await fetch(`${base}${route}`, {
      headers: { 'Accept-Language': 'es-ES,en;q=0.9', Cookie: 'hd-sprache=en' },
    })
    assert.equal(response.status, 200, route)
    const html = await response.text()
    assert.equal(html.match(/<html[^>]*lang="([^"]+)"/)?.[1], lang, `${route}: lang`)
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route}: exactly one H1`)
    const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1])
    assert(
      title && title.length >= 15 && title.length <= 65,
      `${route}: title length ${title?.length}`,
    )
    assert(!metadataTitles.has(`${lang}:${title}`), `${route}: duplicate title within language`)
    metadataTitles.add(`${lang}:${title}`)
    const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => ({
      name: attr(tag, 'name') || attr(tag, 'property'),
      content: decode(attr(tag, 'content')),
    }))
    const description = meta.find((m) => m.name === 'description')?.content
    assert(
      description && description.length >= 90 && description.length <= 175,
      `${route}: description length ${description?.length}`,
    )
    assert(
      !meta.find((m) => m.name === 'robots')?.content?.includes('noindex'),
      `${route}: indexable`,
    )
    assert(
      meta.find((m) => m.name === 'og:image')?.content === `${origin}/studio/impulse/og-impulse.jpg`,
      `${route}: sharing image`,
    )
    const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => ({
      rel: attr(tag, 'rel'),
      href: decode(attr(tag, 'href')),
      lang: attr(tag, 'hrefLang') || attr(tag, 'hreflang'),
    }))
    const canonical = links.filter((l) => l.rel === 'canonical')
    assert.equal(canonical.length, 1, `${route}: one canonical`)
    assert.equal(canonical[0].href, `${origin}${route}`, `${route}: canonical`)
    for (const code of languages)
      assert(
        links.some(
          (l) =>
            l.rel === 'alternate' &&
            l.lang === (code === 'de' ? 'de-DE' : code) &&
            l.href === `${origin}${at(code, path)}`,
        ),
        `${route}: ${code} alternate`,
      )
    assert(
      links.some((l) => l.lang === 'x-default' && l.href === `${origin}${path}`),
      `${route}: x-default`,
    )
    const schemas = [
      ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
    ].map((m) => JSON.parse(m[1]))
    assert(schemas.length > 0, `${route}: structured data`)
    assert(!html.includes('PLATZHALTER'), `${route}: no public content placeholders`)
    for (const [, tag] of html.matchAll(/(<a\b[^>]*>)/g)) {
      const href = decode(attr(tag, 'href'))
      if (href?.startsWith('/') && !href.startsWith('//'))
        internal.add(href.split('#')[0].split('?')[0] || '/')
    }
    if (guidePaths.includes(path)) {
      const graph = schemas.flatMap(s => s['@graph'] || [s])
      const web = graph.find(s => s['@id'] === origin + route + '#webpage')
      assert.equal(web?.about?.['@id'], origin + '/lukas/#software', route)
      assert.equal(web.inLanguage, lang, route)
      assert.equal(web.author['@id'], 'https://issahareb.me/#issa-hareb', route)
      assert.equal(web.publisher['@id'], 'https://issahareb.me/#hareb-digital', route)
      assert(web.citation.length >= 2 && web.citation.every(url => html.includes(url.replaceAll('&', '&amp;'))), route)
      for (const code of languages) assert(html.includes('href="' + at(code, path) + '"'), route)
      if (examples[path]) {
        const [directory, ...markers] = examples[path]
        const source = web.citation.find(url => url.endsWith('/' + directory))
        assert.match(source ?? '', /^https:\/\/github\.com\/issahareb\/Lukas_autonom\/tree\/[a-f0-9]{40}\//, route)
        assert(html.includes('href="' + source + '"'), route)
        for (const marker of markers) assert(html.includes(marker), route + ' ' + marker)
      }
      if (path === '/lukas/benchmarks/' && lang !== 'es') {
        const article = graph.find(node => node['@id'] === origin + route + '#article')
        assert.equal(article?.['@type'], 'Article', route)
        assert.equal(web.mainEntity['@id'], article['@id'], route)
        assert.equal(article.mainEntityOfPage['@id'], web['@id'], route)
        assert.equal(article.inLanguage, lang, route)
        assert.deepEqual(article.author, web.author, route)
        assert.deepEqual(article.publisher, web.publisher, route)
        assert.deepEqual(article.about, web.about, route)
        assert.deepEqual(article.citation, web.citation, route)
        assert.equal(meta.find(m => m.name === 'og:type')?.content, 'article', route)
        for (const id of ['initial', 'reviewed', 'technical', 'adaptive', 'cite']) {
          assert(html.includes('id="' + id + '"'), route + '#' + id)
        }
        for (const [i, href] of article.citation.entries()) {
          assert(html.includes('href="#ref-' + (i + 1) + '"'), route)
          assert(html.includes('href="' + href + '"'), route)
        }
      }
      if (path === '/lukas/benchmarks/') assert(html.includes(`href="/lukas/vergleich-${lang}.txt"`), route)
    }
    if (path === '/' || path === '/lukas/') {
      const product = at(lang, '/lukas/')
      const anchors = (fragment) => [...fragment.matchAll(/<a\b[^>]*>/g)].map(([tag]) => decode(attr(tag, 'href')))
      const navs = [...html.matchAll(/<nav\b[^>]*>(.*?)<\/nav>/gs)]
      for (const name of ['desktop-nav', 'mobile-nav', 'footer-services']) {
        const nav = navs.find(([markup]) => attr(markup, 'class')?.split(' ').includes(name))
        assert(nav && anchors(nav[1]).includes(product), `${route}: ${name} links to ${product}`)
      }
      if (path === '/lukas/') {
        for (const guide of guidePaths) assert(anchors(html).includes(at(lang, guide)), route + guide)
        const graph = schemas.flatMap((s) => s['@graph'] || [s])
        assert(graph.some((s) => [s['@type']].flat().includes('SoftwareApplication')), `${route}: product schema`)
        const switchers = navs.filter(([markup]) => attr(markup, 'class')?.includes('language-nav'))
        assert.equal(switchers.length, 2, `${route}: desktop and mobile language links`)
        for (const [, nav] of switchers) {
          for (const code of languages) {
            assert(anchors(nav).includes(at(code, path)), `${route}: translation link for ${code}`)
          }
        }
        const destinations = anchors(html).filter(Boolean).map(href => new URL(href, origin))
        for (const service of ['lukas-pilot', 'technologie']) {
          assert(destinations.some(url => url.origin === origin && url.pathname === at(lang, '/kontakt/') &&
            url.searchParams.get('leistung') === service), `${route}: localised contact for ${service}`)
        }
      }
    }
    if (path === '/') {
      const graph = schemas.flatMap((s) => s['@graph'] || [s])
      const business = graph.find((s) => s['@id'] === 'https://issahareb.me/#hareb-digital')
      assert([business?.['@type']].flat().includes('ProfessionalService'), `${route}: service business schema`)
      assert.equal(business.email, 'kontakt@hareb.digital', `${route}: verified public contact email`)
      assert(business.areaServed.some((area) => area.name === 'Bonn'), `${route}: Bonn service area`)
      assert.equal(business.telephone, '+49 201 85393123', `${route}: public contact phone`)
      if (lang === 'de') {
        assert(title.includes('Webdesign Essen'), 'German homepage identifies its service and city')
        assert(description.includes('ab 490 €'), 'German description includes the website starting price')
        assert(description.length <= 155 && !description.includes('aus Essen'), 'German description follows requested length and wording')
      }
    }
    if (path === '/zusammenarbeit/') {
      const faq = schemas.flatMap(s => s['@graph'] || [s]).find(s => s['@type'] === 'FAQPage')
      const faqSection = html.match(/<section\b[^>]*aria-labelledby="faq-title"[^>]*>(.*?)<\/section>/s)?.[1]
      assert(faqSection && faq, `${route}: visible FAQ and schema`)
      assert.equal(faq.mainEntity.length, (faqSection.match(/<summary[\s>]/g) || []).length, `${route}: schema matches visible FAQ count`)
      for (const question of faq.mainEntity) {
        assert(html.includes(question.name), `${route}: FAQ question visible`)
        assert(html.includes(question.acceptedAnswer.text), `${route}: FAQ answer visible`)
      }
    }
    checked++
  }
}
// Standalone German pages must never link to translations that do not exist.
for (const path of germanOnlyPaths) {
  const response = await fetch(`${base}${path}`)
  assert.equal(response.status, 200, path)
  const html = await response.text()
  assert.equal(html.match(/<html[^>]*lang="([^"]+)"/)?.[1], 'de', `${path}: lang`)
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => ({
    rel: attr(tag, 'rel'), href: decode(attr(tag, 'href')),
  }))
  assert.equal(links.find(link => link.rel === 'canonical')?.href, `${origin}${path}`, `${path}: canonical`)
  if (path === '/branchen/taxiunternehmen/') {
    const rendered = html.replace(/<!--.*?-->/gs, '')
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${path}: one primary heading`)
    assert(rendered.includes('490 €') && rendered.includes('39,99 €'), `${path}: prices available in server-rendered content`)
    assert(rendered.includes('separat kalkuliert'), `${path}: additional enquiry functions have separate scope`)
    const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag)
    assert(anchors.some(tag => decode(attr(tag, 'href')) === '/projekte/taxi-bb-essen/'), `${path}: accessible project evidence`)
    const enquiry = anchors.find(tag => attr(tag, 'data-track-id') === 'taxi-industry-enquire')
    const target = new URL(decode(attr(enquiry || '', 'href')), origin)
    assert.equal(target.pathname, '/kontakt/', `${path}: real enquiry destination`)
    assert.equal(target.searchParams.get('leistung'), 'neue-website', `${path}: enquiry service selection`)
    assert(target.searchParams.get('projekt')?.includes('Taxiunternehmen'), `${path}: project context reaches the contact form`)
  }
  for (const [, tag] of html.matchAll(/(<a\b[^>]*>)/g)) {
    const href = decode(attr(tag, 'href'))
    if (href?.startsWith('/') && !href.startsWith('//'))
      internal.add(href.split('#')[0].split('?')[0] || '/')
  }
  const languageNavs = [...html.matchAll(/<nav\b[^>]*class="language-nav[^\"]*"[^>]*>(.*?)<\/nav>/gs)]
  assert(languageNavs.length > 0, `${path}: language navigation exists`)
  for (const [, nav] of languageNavs) {
    const anchors = [...nav.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag)
    for (const lang of ['en', 'es']) {
      const link = anchors.find(tag => attr(tag, 'hrefLang') === lang || attr(tag, 'hreflang') === lang)
      assert.equal(decode(attr(link || '', 'href')), `/${lang}/`, `${path}: ${lang} falls back to an existing homepage`)
    }
  }
  checked++
}
for (const path of internal)
  assert.equal((await fetch(`${base}${path}`)).status, 200, `Broken internal link: ${path}`)
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1]))
const expectedUrls = [
  ...languages.flatMap((lang) => paths.map((path) => `${origin}${at(lang, path)}`)),
  ...germanOnlyPaths.map((path) => `${origin}${path}`),
]
assert.equal(sitemapUrls.length, new Set(sitemapUrls).size, 'No duplicate sitemap URLs')
assert.deepEqual(new Set(sitemapUrls), new Set(expectedUrls), 'All public landing pages in sitemap')
assert(!sitemap.includes('<lastmod>'), 'No fabricated lastmod dates')
const robots = await (await fetch(`${base}/robots.txt`)).text()
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'Sitemap declaration')
assert(!robots.includes('Disallow: /impressum'), 'Legal noindex must be crawlable')
// Hilfe und Datenschutz der iPhone-App: Beide Adressen stehen in der App und im App Store.
const appPages = languages.flatMap((lang) => ['/lukas-app/', '/lukas-app/datenschutz/'].map((path) => at(lang, path)))
for (const path of ['/impressum/', '/datenschutz/', ...appPages]) {
  const html = await (await fetch(`${base}${path}`)).text()
  assert(/name="robots" content="noindex, follow"/.test(html), `${path}: noindex`)
}
for (const path of ['/fr/', '/en/leistungen/does-not-exist/', '/lukas/does-not-exist/', '/en/lukas/does-not-exist/'])
  assert.equal((await fetch(`${base}${path}`)).status, 404, `${path}: true 404`)
const asset = await fetch(`${base}/studio/h-monolith-v1-1920.webp`)
assert.equal(asset.status, 200)
assert(asset.headers.get('cache-control')?.includes('31536000'), 'Versioned asset cache')
const caseStudy = await fetch(`${base}/projekte/taxi-bb-essen/`)
assert.equal(caseStudy.status, 200, 'Project case study is accessible')
assert(!caseStudy.headers.get('cache-control')?.includes('immutable'), 'HTML case study must not use immutable asset caching')
const projectMedia = await fetch(`${base}/projekte/taxibb.png`)
assert.equal(projectMedia.status, 200, 'Project media remains accessible')
assert(projectMedia.headers.get('cache-control')?.includes('31536000'), 'Project media keeps asset caching')
const redirect = await fetch(`${base}/en`, { redirect: 'manual' })
assert([301, 308].includes(redirect.status), 'Trailing slash redirect')
console.log(
  `SEO checks passed: ${checked} indexable pages, ${internal.size} internal destinations, canonical/hreflang, metadata, visible FAQ schema, sitemap, robots, 404s and caching.`,
)
