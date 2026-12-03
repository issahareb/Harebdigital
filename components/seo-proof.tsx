import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import series from '@/data/performance-20261016.json'
import type { HdLang } from '@/lib/hd-texte'

/* Belege aus eigener Arbeit. Jede Zahl ist nachprüfbar: Lighthouse-Reihe vom
   16.10.2026 (data/performance-20261016.json), Sitemap und robots.txt von
   taxibbessen.de, geprüft am 03.12.2026. */
const taxi = series.sites.taxi
const seoScores = [taxi.mobile.before, taxi.mobile.after, taxi.desktop.before, taxi.desktop.after].map(run => run.seo.min)
const allPerfect = seoScores.every(score => score === 100)

const COPY = {
  de: {
    eyebrow: 'Referenz · taxibbessen.de',
    title: 'Gefunden werden ist Handwerk.',
    lead: 'Für Taxi B&B Essen habe ich die Website so gebaut, dass Google, ChatGPT und andere KI-Suchen sie verstehen. Das ist messbar.',
    facts: [
      [allPerfect ? '100 / 100' : `${Math.min(...seoScores)} / 100`, 'Lighthouse SEO in allen Messläufen, Mobile und Desktop'],
      ['11', 'eigene Landingpages für Leistungen und Stadtteile wie Rüttenscheid oder Holsterhausen'],
      ['13', 'KI-Crawler ausdrücklich zugelassen, dazu eine llms.txt für Antwortsysteme'],
      ['TaxiService', 'strukturierte Daten mit FAQ, Unternehmen und Ansprechpartner'],
    ],
    note: `Lighthouse-Reihe vom ${series.localDate}. Sitemap und robots.txt geprüft am 03.12.2026.`,
    case: 'Fallstudie Taxi B&B Essen',
    site: 'taxibbessen.de ansehen',
  },
  en: {
    eyebrow: 'Reference · taxibbessen.de',
    title: 'Being found is craft.',
    lead: 'For Taxi B&B Essen I built the website so that Google, ChatGPT and other AI search tools understand it. The results are measurable.',
    facts: [
      [allPerfect ? '100 / 100' : `${Math.min(...seoScores)} / 100`, 'Lighthouse SEO in every measured run, mobile and desktop'],
      ['11', 'dedicated landing pages for services and districts of Essen'],
      ['13', 'AI crawlers explicitly allowed, plus an llms.txt for answer engines'],
      ['TaxiService', 'structured data with FAQ, business and contact person'],
    ],
    note: `Lighthouse series from ${series.localDate}. Sitemap and robots.txt checked on 3 Dec 2026.`,
    case: 'Taxi B&B Essen case study',
    site: 'Visit taxibbessen.de',
  },
  es: {
    eyebrow: 'Referencia · taxibbessen.de',
    title: 'Que te encuentren es oficio.',
    lead: 'Para Taxi B&B Essen construí la web para que Google, ChatGPT y otras búsquedas con IA la entiendan. Y se puede medir.',
    facts: [
      [allPerfect ? '100 / 100' : `${Math.min(...seoScores)} / 100`, 'SEO en Lighthouse en todas las mediciones, móvil y escritorio'],
      ['11', 'páginas de destino propias para servicios y barrios de Essen'],
      ['13', 'rastreadores de IA permitidos de forma explícita, además de un llms.txt'],
      ['TaxiService', 'datos estructurados con FAQ, empresa y persona de contacto'],
    ],
    note: `Serie de Lighthouse del ${series.localDate}. Sitemap y robots.txt revisados el 3 dic 2026.`,
    case: 'Caso Taxi B&B Essen',
    site: 'Ver taxibbessen.de',
  },
} satisfies Record<HdLang, unknown>

export function SeoProof({ lang }: { lang: HdLang }) {
  const t = COPY[lang]
  return (
    <section className="seo-proof" aria-labelledby={`seo-proof-${lang}`}>
      <div className="seo-proof-head">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2 id={`seo-proof-${lang}`}>{t.title}</h2>
        <p>{t.lead}</p>
      </div>
      <dl className="seo-proof-facts">
        {t.facts.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="seo-proof-foot">
        <p>{t.note}</p>
        <div>
          {lang === 'de' && <Link className="text-link" href="/projekte/taxi-bb-essen/">{t.case}<ArrowUpRight size={16} aria-hidden /></Link>}
          <a className="text-link" href="https://www.taxibbessen.de/" target="_blank" rel="noopener">{t.site}<ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </div>
    </section>
  )
}
