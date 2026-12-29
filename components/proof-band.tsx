import { RollText } from './roll-text'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'

const COPY: Record<HdLang, { title: string[]; stats: { value: string; unit?: string; text: string; source: string }[]; link?: { href: string; label: string } }> = {
  de: {
    title: ['Zahlen statt', 'Versprechen.'],
    stats: [
      { value: '100', unit: '/100', text: 'Lighthouse SEO in allen Messläufen', source: 'taxibbessen.de' },
      { value: '11', text: 'Landingpages für Leistungen und Stadtteile', source: 'taxibbessen.de' },
      { value: '129,2', unit: 'Tsd.', text: 'Aufrufe einer TikTok-Kampagne nach 17 Stunden', source: 'Eigener Kanal' },
      { value: '1,3', unit: 'Mio.', text: 'erreichte Konten mit einem Instagram-Beitrag', source: 'dailyraphood' },
    ],
    link: { href: '/projekte/taxi-bb-essen/', label: 'Messwerte im Detail' },
  },
  en: {
    title: ['Numbers,', 'not promises.'],
    stats: [
      { value: '100', unit: '/100', text: 'Lighthouse SEO in every measured run', source: 'taxibbessen.de' },
      { value: '11', text: 'landing pages for services and districts', source: 'taxibbessen.de' },
      { value: '129.2', unit: 'k', text: 'views on a TikTok campaign after 17 hours', source: 'Own channel' },
      { value: '1.3', unit: 'M', text: 'accounts reached by one Instagram post', source: 'dailyraphood' },
    ],
  },
  es: {
    title: ['Cifras,', 'no promesas.'],
    stats: [
      { value: '100', unit: '/100', text: 'Lighthouse SEO en todas las mediciones', source: 'taxibbessen.de' },
      { value: '11', text: 'landing pages para servicios y barrios', source: 'taxibbessen.de' },
      { value: '129,2', unit: 'mil', text: 'visualizaciones de una campaña de TikTok en 17 horas', source: 'Canal propio' },
      { value: '1,3', unit: 'M', text: 'cuentas alcanzadas con una publicación de Instagram', source: 'dailyraphood' },
    ],
  },
}

// Each measure has its own labelled scale. These are totals, not time series.
function MetricChart({ index, lang }: { index: number; lang: HdLang }) {
  if (index === 1) return (
    <span className="page-tally" aria-hidden>
      {Array.from({ length: 11 }, (_, i) => <i key={i} style={{ transitionDelay: `${i * 65}ms` }} />)}
    </span>
  )
  const [amount, ceiling] = index === 0 ? [100, 100] : index === 2 ? [129200, 200000] : [1300000, 1500000]
  return (
    <span className="metric-chart" aria-hidden>
      <span><i style={{ width: `${amount / ceiling * 100}%` }} /></span>
      <span>0</span><span>{ceiling.toLocaleString(lang)}</span>
    </span>
  )
}

/* Dunkler Block mit belegten Zahlen. Die Zahlen zählen beim Erscheinen hoch,
   ein Lichtkegel folgt dem Zeiger. */
export function ProofBand({ lang }: { lang: HdLang }) {
  const t = COPY[lang]
  return <section className="proof-band" aria-labelledby="proof-title" data-spotlight>
    <div className="proof-band-inner wrap">
      <h2 id="proof-title" data-motion="lines">{t.title.map(line => <span key={line} className="heading-line">{line}</span>)}</h2>
      <dl className="proof-grid">
        {t.stats.map((stat, i) => <div key={stat.text} className="proof-stat" data-motion="rule fade" data-tilt="6" data-recount data-cursor={lang === 'de' ? 'Nochmal' : lang === 'en' ? 'Again' : 'Otra vez'} style={{ '--d': `${i * 110}ms` } as React.CSSProperties}>
          <dt>{stat.text}</dt>
          <dd><MetricChart index={i} lang={lang} /><span className="proof-value"><span data-count>{stat.value}</span>{stat.unit && <small>{stat.unit}</small>}</span><span className="proof-source">{stat.source}</span></dd>
        </div>)}
      </dl>
      {t.link && <Link className="proof-link" href={t.link.href} transitionTypes={['nav-forward']} data-magnetic data-fill><RollText>{t.link.label}</RollText><span className="cta-arrow"><ArrowUpRight size={17} aria-hidden /></span></Link>}
    </div>
  </section>
}
