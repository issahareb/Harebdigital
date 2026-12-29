import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { HdUnterseite } from '@/components/hd-unterseite'
import { LocalServices } from '@/components/local-services'
import { PageHead } from '@/components/page-head'
import { TowerArt } from '@/components/play/tower-art'
import { StudioLens } from '@/components/studio-lens'
import { developer, JsonLd, ORGANIZATION_ID, PERSON_ID } from '@/components/studio-schema'
import series from '@/data/performance-20261016.json'
import { DOMAIN, marke } from '@/lib/marke'
import { HOSTING_MONTHLY_PRICE, ONE_PAGER_PRICE, SHOP_PRICE, WEBSITE_PRICE } from '@/lib/pricing'
import s from './studio.module.css'

const path = '/designstudio-essen/'
const url = `${DOMAIN}${path}`
const title = 'Designstudio in Essen: Design und Technik | Hareb Digital'
const description = 'Hareb Digital ist ein Designstudio in Essen. Issa Hareb gestaltet und programmiert Websites, Software und Motion Design selbst. Mit Preisen und Messwerten.'
const image = '/studio/evidence/taxi-desktop-20261016-v9.webp'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { 'de-DE': url } },
  openGraph: { type: 'website', url, title, description, locale: 'de_DE', images: [{ url: image, width: 1440, height: 940, alt: 'Website von Taxi B&B Essen, gestaltet und programmiert von Hareb Digital' }] },
}

const euro = (n: number, digits = 0) => `${n.toLocaleString('de-DE', { minimumFractionDigits: digits })}\u00a0€`
const { mobile, desktop } = series.sites.taxi
const seconds = (n: number) => `${(n / 1000).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} s`
const measured = [
  [`${desktop.after.performance.median}`, 'Tempo am Rechner', `Größter Inhalt nach ${seconds(desktop.after.lcp.median)}`],
  [`${mobile.after.performance.median}`, 'Tempo am Handy', `Größter Inhalt nach ${seconds(mobile.after.lcp.median)}`],
  [`${mobile.after.accessibility.median}`, 'Barrierefreiheit', 'In allen Läufen gleich'],
  [`${mobile.after.seo.median}`, 'SEO-Grundlagen', 'In allen Läufen gleich'],
]

const checks = [
  {
    ask: 'Gibt es echte Arbeiten?',
    how: 'Öffne die Projekte auf deinem eigenen Handy. Ein Bild in einer Präsentation sagt wenig darüber, wie sich eine Website bedient.',
    here: <>Die Website von <Link href="/projekte/taxi-bb-essen/">Taxi B&amp;B Essen</Link> ist online. Für das Modelabel <Link href="/projekte/tensa/">TENSA</Link> ist die Startseite veröffentlicht, der Shop entsteht gerade.</>,
  },
  {
    ask: 'Wer sitzt an deinem Projekt?',
    how: 'Frag nach dem Namen der Person, die gestaltet, und nach der, die programmiert. Und wen du anrufst, wenn etwas hakt.',
    here: <>Beides mache ich, Issa Hareb. Du sprichst vom ersten Entwurf bis zur Veröffentlichung mit derselben Person.</>,
  },
  {
    ask: 'Ist die Technik messbar gut?',
    how: <>Gib eine Referenz des Studios bei <a href="https://pagespeed.web.dev/" rel="noopener">PageSpeed Insights</a> ein. Der Test von Google ist kostenlos und dauert etwa eine Minute.</>,
    here: <>Meine Messwerte stehen oben, die vollständigen Berichte in der <Link href="/projekte/taxi-bb-essen/#performance">Fallstudie</Link>. Teste gern nach.</>,
  },
  {
    ask: 'Weißt du vorher, was es kostet?',
    how: 'Lass dir den Umfang, die Zahl der Korrekturrunden und die laufenden Kosten schriftlich geben.',
    here: <>Ein One-Pager startet bei {euro(ONE_PAGER_PRICE)}, eine mehrseitige Website bei {euro(WEBSITE_PRICE)}, ein Onlineshop bei {euro(SHOP_PRICE)}. Zwei Korrekturrunden sind dabei.</>,
  },
  {
    ask: 'Passt das Design zu dir?',
    how: 'Leg zwei Arbeiten des Studios nebeneinander. Sehen beide gleich aus, bekommst du wahrscheinlich dieselbe Vorlage in deinen Farben.',
    here: <>Ein Taxibetrieb braucht einen großen Anrufknopf, ein Modelabel eine Bühne. Ich entwerfe jede Website neu. Den Unterschied siehst du an den beiden Projekten.</>,
  },
]

const facts: [string, React.ReactNode][] = [
  ['Studio', 'Hareb Digital'],
  ['Inhaber und Ansprechpartner', <a key="p" href={`${marke.portfolio}/portfolio`} rel="me">Issa Hareb</a>],
  ['Ansässig in', 'Essen, Nordrhein-Westfalen'],
  ['Projekte in', 'Essen, im Ruhrgebiet, in Bonn und bundesweit'],
  ['Schwerpunkte', 'Webdesign, Webentwicklung, Software, Motion Design, KI-Automatisierung'],
  ['Eigenes Produkt', <Link key="l" href="/lukas/">L.U.K.A.S., ein KI-Agent mit offenem Quellcode</Link>],
  ['Website-Preise', `ab ${euro(ONE_PAGER_PRICE)}, einmalig`],
  ['Dauer einer Website', 'etwa vier bis fünf Wochen, sobald Inhalte und Umfang feststehen'],
  ['Betreuung', `auf Wunsch, ${euro(HOSTING_MONTHLY_PRICE, 2)} im Monat`],
  ['Telefon', <a key="t" href={`tel:${marke.telefon.replaceAll(' ', '')}`}>{marke.telefon}</a>],
  ['E-Mail', <a key="e" href={`mailto:${marke.kontaktEmail}`}>{marke.kontaktEmail}</a>],
]

const questions = [
  ['Was macht ein Designstudio anders als eine Werbeagentur?', 'Eine Werbeagentur plant oft auch Kampagnen und kauft Anzeigenplätze ein. Bei Hareb Digital steht das Produkt im Mittelpunkt: eine Website, eine Anwendung oder ein Video, von der Gestaltung bis zum fertigen Code.'],
  ['Arbeitest du nur für Unternehmen in Essen?', 'Nein. Ich sitze in Essen und arbeite für Kunden im Ruhrgebiet, in Bonn und in ganz Deutschland. Entwürfe zeige ich dir direkt im Browser, damit du sie auf deinem eigenen Gerät ausprobieren kannst.'],
  ['Kann L.U.K.A.S. auch auf meiner Website mitarbeiten?', 'Ja. L.U.K.A.S. kann als Chat Fragen deiner Besucher beantworten, Anrufe annehmen, wiederkehrende Abläufe automatisieren und Änderungen an der Website vorbereiten. Du legst fest, was er ohne deine Freigabe darf.'],
  ['Ich habe schon eine Website. Muss alles neu?', 'Oft reicht eine Überarbeitung. Ich schaue mir Inhalte, Bedienung am Handy und Technik an und sage dir, was bleiben kann.'],
]

const enquiry = '/kontakt/?leistung=neue-website'

export default function DesignStudioPage() {
  return <HdUnterseite lang="de" motiv>
    <nav className="breadcrumbs" aria-label="Brotkrumennavigation">
      <Link href="/">Startseite</Link><span aria-hidden="true">/</span><span aria-current="page">Designstudio in Essen</span>
    </nav>
    <PageHead tone="#ff9cc4" art={<TowerArt />}>
      <h1 className={s.title}>Designstudio in&nbsp;Essen</h1>
      <p className="service-detail-lead">Gutes Design hilft wenig, wenn die Seite lädt und lädt. Hareb Digital gestaltet und programmiert deshalb unter einem Dach: Websites, Software und Motion Design. Ich bin Issa Hareb und mache beides selbst.</p>
      <div className={s.actions}>
        <Link className="button button-dark" href={enquiry} data-track-id="designstudio-enquire">Projekt besprechen <ArrowUpRight size={17} aria-hidden /></Link>
        <Link className="text-link" href="/#arbeiten" data-track-id="designstudio-work">Arbeiten ansehen <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
    </PageHead>

    <section className={s.block} aria-labelledby="lupe-title" data-track-section="designstudio-lens">
      <header className={s.intro}>
        <h2 id="lupe-title">Nimm die Lupe und schau dahinter.</h2>
        <p>Das ist die Website von Taxi B&amp;B Essen. Unter der Lupe erscheint, was Besucher nicht sehen, aber merken.</p>
      </header>
      <StudioLens />
      <dl className={s.measured}>
        {measured.map(([value, label, note]) => <div key={label}><dt>{label}</dt><dd><strong>{value}</strong> von 100</dd><dd>{note}</dd></div>)}
      </dl>
      <p className={s.source}>Lighthouse-Messung vom {series.localDate}, jeweils der mittlere von drei Läufen. <Link href="/projekte/taxi-bb-essen/#performance">Messmethode und Berichte</Link></p>
    </section>

    <section className={s.block} aria-labelledby="check-title" data-track-section="designstudio-checks">
      <header className={s.intro}>
        <h2 id="check-title">Woran erkennst du ein gutes Designstudio?</h2>
        <p>In Essen hast du die Wahl zwischen vielen Studios und Agenturen. Diese fünf Fragen kannst du jedem stellen, auch mir.</p>
      </header>
      <ol className={s.checks}>
        {checks.map(({ ask, how, here }) => <li key={ask}>
          <h3>{ask}</h3>
          <p>{how}</p>
          <p className={s.here}><strong>Bei Hareb Digital</strong>{here}</p>
        </li>)}
      </ol>
    </section>

    <section className={`${s.block} ${s.facts}`} aria-labelledby="facts-title" data-track-section="designstudio-facts">
      <h2 id="facts-title">Hareb Digital auf&nbsp;einen Blick</h2>
      <dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    </section>

    <section className={s.block} aria-labelledby="fragen-title" data-track-section="designstudio-questions">
      <h2 id="fragen-title">Häufige Fragen</h2>
      <div className={s.questions}>
        {questions.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}
      </div>
    </section>

    <div className={s.block}><LocalServices currentPath={path} /></div>

    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'de', about: { '@id': ORGANIZATION_ID }, author: { '@id': PERSON_ID }, isPartOf: { '@id': `${DOMAIN}/#website` } },
        { '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'], '@id': ORGANIZATION_ID, name: marke.name, url: `${DOMAIN}/`, email: marke.kontaktEmail, telephone: marke.telefon, founder: { '@id': PERSON_ID }, address: { '@type': 'PostalAddress', addressLocality: marke.arbeitsort, addressRegion: 'Nordrhein-Westfalen', addressCountry: marke.land }, areaServed: [{ '@type': 'City', name: marke.arbeitsort }, { '@type': 'City', name: 'Bonn' }, { '@type': 'Place', name: 'Ruhrgebiet' }, { '@type': 'Country', name: 'Germany' }] },
        developer('de'),
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Designstudio in Essen', item: url },
        ] },
      ],
    }} />
  </HdUnterseite>
}
