import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { DOMAIN } from '@/lib/marke'
import { pageMetadata } from '@/lib/seo'
import { guides, guidePath } from '@/lib/lukas-guides'
import type { Guide } from '@/lib/lukas-guides/types'
import { SiteHeader } from '../site-header'
import { SiteFooter } from '../site-footer'
import { PageTransition } from '../page-transition'
import { developer, JsonLd, ORGANIZATION_ID, PERSON_ID, SOFTWARE_ID } from '../studio-schema'
import s from './guide.module.css'

const ui = {
  de: {
    index: 'Lukas im Detail', sources: 'Quellen und Beispiele', more: 'Weiterlesen',
    by: 'Entwickelt von', demo: 'Demo ohne Anmeldung', pilot: 'Pilot besprechen',
    download: 'Vergleichsfall laden', reports: 'Alle Testergebnisse', company: 'Nordlicht Studio öffnen',
    table: 'Entscheidungshilfe', topics: 'Themen', access: 'TestFlight anfragen',
    example: 'Beispiel auf GitHub',
  },
  en: {
    index: 'Explore Lukas', sources: 'Sources and examples', more: 'Further reading',
    by: 'Developed by', demo: 'Try the demo without signing in', pilot: 'Plan a pilot',
    download: 'Download the test case', reports: 'All test results', company: 'Open Nordlicht Studio',
    table: 'How to choose', topics: 'Topics', access: 'Request TestFlight access',
    example: 'Open example on GitHub',
  },
  es: {
    index: 'Lukas en detalle', sources: 'Fuentes y ejemplos', more: 'Sigue leyendo',
    by: 'Desarrollado por', demo: 'Probar sin registrarse', pilot: 'Planificar una prueba',
    download: 'Descargar el caso de prueba', reports: 'Todos los resultados', company: 'Abrir Nordlicht Studio',
    table: 'Cómo elegir', topics: 'Temas', access: 'Solicitar acceso a TestFlight',
    example: 'Ver ejemplo en GitHub',
  },
}

export function getGuide(topic: string) {
  const match = guides.find(({ slug }) => slug === topic)
  if (!match) notFound()
  return match
}

export function guideMetadata(lang: HdLang, guide: Guide): Metadata {
  const author = developer(lang)
  const { title, description, article } = guide.content[lang]
  const base = pageMetadata(lang, guidePath(guide.slug), title, description)
  return {
    ...base,
    ...(article && {
      openGraph: {
        ...base.openGraph, type: 'article' as const, authors: [author.url],
        modifiedTime: article.modified, section: 'Benchmarks',
      },
    }),
    authors: [{ name: author.name, url: author.url }],
    creator: author.name,
    publisher: 'Hareb Digital',
  }
}

function GuideLinks({ lang, entries }: { lang: HdLang; entries: Guide[] }) {
  return <ul className={s.directory}>
    {entries.map(({ slug, content }) => (
      <li key={slug}>
        <Link prefetch={false} href={localizedPath(lang, guidePath(slug))}>
          {content[lang].label}
          <ArrowRight size={20} aria-hidden />
        </Link>
      </li>
    ))}
  </ul>
}

export function GuideIndex({ lang }: { lang: HdLang }) {
  return (
    <nav className={`wrap ${s.hub}`} id="themen" aria-labelledby="topics-heading">
      <h2 id="topics-heading">{ui[lang].index}</h2>
      <GuideLinks lang={lang} entries={guides} />
    </nav>
  )
}

const commands = /(npm ci --no-audit --no-fund|npx playwright install chromium|npm run demo:approval|bash install\.sh|docker compose version|LUKAS_BROWSER_BILDER=aus|127\.0\.0\.1:8080|install\.sh)/
function paragraph(text: string) {
  return text.split(commands).map((part, i) => i % 2 ? <code key={i}>{part}</code> : part)
}

export function GuidePage({ lang, guide }: { lang: HdLang; guide: Guide }) {
  const { slug } = guide
  const t = guide.content[lang]
  const { article } = t
  const sources = article?.sources ?? guide.sources
  const u = ui[lang]
  const author = developer(lang)
  const root = localizedPath(lang, '/lukas/')
  const url = DOMAIN + localizedPath(lang, guidePath(slug))
  const product = DOMAIN + root
  const isBench = slug === 'benchmarks'
  const isComparison = slug === 'openclaw-alternative' || slug === 'hermes-agent-vergleich'
  const isTeam = slug === 'unternehmen'
  const isPhone = slug === 'iphone'
  const hasExample = ['ki-telefonassistent-handwerk', 'email-freigabe', 'n8n', 'agentenvergleich'].includes(slug)
  const contact = localizedPath(lang, '/kontakt/')
  const related = guide.related.map(getGuide)
  const date = article && new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', {
    dateStyle: 'long', timeZone: 'UTC',
  }).format(new Date(article.modified))
  const cite = article && (lang === 'de' ? 'Zitiervorschlag' : 'Suggested citation')
  const sourceLabel = lang === 'de' ? 'Quelle' : 'Source'
  const Container = article ? 'article' : Fragment
  return <>
    <SiteHeader lang={lang} />
    <PageTransition>
      <main id="main" className={s.article} data-lukas>
        <Container>
        <header className={s.mast} data-lime-hero>
          <div className="wrap">
            <div className={s.crumb}>
              <Link href={root}><ArrowLeft size={17} aria-hidden /> L.U.K.A.S.</Link>
              <Link href={root + '#themen'}>{u.topics}</Link>
            </div>
            <h1>{t.h1}</h1>
            <p className={s.intro}>{t.intro}</p>
            {article ? <p className={s.credit}>
              {lang === 'de' ? 'Von' : 'By'} <a rel="author" href={author.url}>{author.name}</a> · <Link href={localizedPath(lang)}>Hareb Digital</Link>
              {' · '}{lang === 'de' ? 'Stand' : 'Updated'} <time dateTime={article.modified}>{date}</time>
            </p> : <p className={s.credit}>L.U.K.A.S. · {u.by} <a rel="author" href={author.url}>{author.name}</a> · <Link href={localizedPath(lang)}>Hareb Digital</Link></p>}
            <div className={s.actions}>
              {article && <a href="#results">{lang === 'de' ? 'Zur Ergebnistabelle' : 'View results'}</a>}
              {article && <a href="#cite">{cite}</a>}
              {isBench ? (
                <a className="button button-dark" download href={`/lukas/vergleich-${lang}.txt`}>{u.download} · TXT <ArrowDownToLine size={18} aria-hidden /></a>
              ) : isTeam ? (
                <a className="button button-dark" href={sources[0].href}>{u.company} <ArrowUpRight size={18} aria-hidden /></a>
              ) : (
                <Link className="button button-dark" href={root + '#demo'}>{u.demo} <ArrowRight size={18} aria-hidden /></Link>
              )}
              {hasExample && <a href={sources[0].href}>{u.example} <ArrowUpRight size={18} aria-hidden /></a>}
              {isComparison && <a download href={`/lukas/vergleich-${lang}.txt`}>{u.download} · TXT</a>}
              {isBench && <Link href={root + '#benchmarks'}>{u.reports}</Link>}
              {isTeam && <Link href={contact + '?leistung=lukas-pilot'}>{u.pilot}</Link>}
              {isPhone && <Link href={contact}>{u.access}</Link>}
            </div>
          </div>
        </header>
        <div className={`wrap ${s.body}`}>
          {t.table && <div id={article ? "results" : undefined} className={s.comparison}>
            <table role="table">
              <caption>{t.table.caption ?? u.table}</caption>
              <thead role="rowgroup"><tr role="row">{t.table.columns.map(col => <th key={col} role="columnheader" scope="col">{col}</th>)}</tr></thead>
              <tbody role="rowgroup">{t.table.rows.map(([heading, ...cells]) => (
                <tr key={heading} role="row">
                  <th role="rowheader" scope="row">{heading}</th>
                  {cells.map((cell, index) => <td role="cell" key={index}>
                    <span className={s.cellLabel} aria-hidden>{t.table?.columns[index + 1]}</span>
                    {cell}
                  </td>)}
                </tr>
              ))}</tbody>
            </table>
          </div>}
          {t.sections.map(({ id, heading, text, refs }) => (
            <section key={heading} id={id} className={s.row}>
              <h2>{heading}</h2>
              <p>{paragraph(text)}{refs?.map(n => (
                <a className={s.note} key={n} href={`#ref-${n}`}
                  aria-label={`${sourceLabel} ${n} · ${sources[n - 1].label}`}> [{n}]</a>
              ))}</p>
            </section>
          ))}
          {article && <section id="cite" className={s.row}>
            <h2>{cite}</h2>
            <div>
              <p>{lang === 'de'
                ? '„Im eigenen Claw-SWE-Bench-Lauf vom 19. Dezember 2026 löste L.U.K.A.S. mit DeepSeek V4.1 Flash bei der Erstwertung 270 von 350 Aufgaben (77,1 %).“'
                : '“In Hareb Digital’s Claw-SWE-Bench run on 19 December 2026, L.U.K.A.S. with DeepSeek V4.1 Flash solved 270 of 350 tasks on first grading (77.1%).”'}</p>
              <p className={s.credit}>Hareb, Issa ({date}). <cite>{t.h1}</cite> Hareb Digital. {url}
                <br />{lang === 'de' ? 'Datenstand' : 'Data revision'} <a className={s.note} href={sources[0].href}>{article.version}</a>
                <br />{lang === 'de' ? 'KI unterstützte die Auswertung und Übersetzung.' : 'AI assisted with the analysis and translation.'}
              </p>
            </div>
          </section>}
          <section className={s.row}>
            <h2>{u.sources}</h2>
            <ul className={s.refs}>
              {sources.map(({ label, href }, i) => <li id={article ? `ref-${i + 1}` : undefined} key={href}>
                <a href={href}>{article ? <span>[{i + 1}] {label}</span> : label} <ArrowUpRight size={17} aria-hidden /></a>
              </li>)}
            </ul>
          </section>
          <nav aria-labelledby="related-guides" className={s.hub}>
            <h2 id="related-guides">{u.more}</h2>
            <GuideLinks lang={lang} entries={related} />
          </nav>
        </div>
        </Container>
      </main>
      <SiteFooter lang={lang} compact />
    </PageTransition>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage', '@id': url + '#webpage', url, name: t.title, headline: t.h1,
          description: t.description, inLanguage: lang, about: { '@id': SOFTWARE_ID },
          author: { '@id': PERSON_ID }, publisher: { '@id': ORGANIZATION_ID },
          ...(article && { mainEntity: { '@id': url + '#article' } }),
          isPartOf: { '@id': product + '#webpage', '@type': 'WebPage', name: 'L.U.K.A.S.', url: product },
          citation: sources.map(source => source.href),
          relatedLink: related.map(item => DOMAIN + localizedPath(lang, guidePath(item.slug))),
        },
        ...(article ? [{
          '@type': 'Article', '@id': url + '#article', url, headline: t.h1,
          description: t.description, abstract: t.intro, inLanguage: lang, articleSection: 'Benchmarks',
          dateModified: article.modified, mainEntityOfPage: { '@id': url + '#webpage' },
          author: { '@id': PERSON_ID }, publisher: { '@id': ORGANIZATION_ID },
          about: { '@id': SOFTWARE_ID }, citation: sources.map(source => source.href),
          image: DOMAIN + '/studio/impulse/og-impulse.jpg',
          hasPart: t.sections.filter(section => section.id).map(({ id, heading }) => ({
            '@type': 'WebPageElement', '@id': url + '#' + id, name: heading,
          })),
        }] : []),
        {
          '@type': 'SoftwareApplication', '@id': SOFTWARE_ID, name: 'L.U.K.A.S.', alternateName: 'Lukas',
          url: product, creator: { '@id': PERSON_ID }, publisher: { '@id': ORGANIZATION_ID },
          applicationCategory: 'BusinessApplication',
        },
        author,
        { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Hareb Digital', url: DOMAIN + '/', founder: { '@id': PERSON_ID } },
      ],
    }} />
  </>
}
