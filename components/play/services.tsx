import { ViewTransition } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import type { HomeCategory, homeCopy } from '@/lib/home-copy'
import { Disclosure } from '../disclosure'
import { HomeDemo } from '../home-demos'
import { ServiceArt } from './service-art'
import s from './services.module.css'

function Items({ items }: { items: HomeCategory['items'] }) {
  return <ul className={s.items}>
    {items.map(item => <li key={item.label}>
      {item.href
        ? <Link href={item.href} transitionTypes={['nav-forward']}>
            <ViewTransition name={`service-${item.href.replace(/^\/(en|es)/, '').replace(/[^a-z]+/g, '-')}`} share="text-morph" default="none"><b>{item.label}</b></ViewTransition>
            <span>{item.text}</span><ArrowUpRight size={18} aria-hidden />
          </Link>
        : <div><b>{item.label}</b><span>{item.text}</span></div>}
    </li>)}
  </ul>
}

/* Vier Leistungen. L.U.K.A.S. bekommt die große Fläche, die drei anderen
   stehen darunter. Sein Platz bleibt frei: Dort landet der Kopf aus dem Startbild. Aufgeklappt nimmt jede die ganze Breite ein. */
export function Services({ lang, copy: h }: { lang: HdLang; copy: ReturnType<typeof homeCopy> }) {
  return (
    <section id="leistungen" className={s.section} aria-labelledby="services-title">
      <div className={s.inner}>
        <header className={s.head} data-robot-veil>
          <h2 id="services-title">{h.servicesTitle.map(line => <span key={line}>{line} </span>)}</h2>
          <p>{h.servicesIntro}</p>
        </header>
        <div className={s.grid}>
          {h.categories.map(category => {
            const lead = category.id === 'ablaeufe'
            const demos = category.demos.filter(demo => lang === 'de' || demo === 'voice')
            return (
              <Disclosure
                key={category.id}
                id={category.id}
                className={`${s.panel} ${lead ? s.lead : ''}`}
                motion={lead ? undefined : 'fade'}
                title={<>{!lead && <span className={s.art}><ServiceArt id={category.id} /></span>}<span className={s.name}>{category.title}</span></>}
                summary={category.summary}
                moreLabel={h.more}
                lessLabel={h.less}
                aside={<>
                  <Items items={category.items} />
                  {lead && <a className={s.try} href="#demo" data-track-id="home-lukas-demo">{h.tryLukas}<ArrowDown size={20} aria-hidden /></a>}
                  {lead && <span className={s.robot} data-robot-slot aria-hidden />}
                </>}
                lazy={demos.length ? <>{demos.map(demo => <HomeDemo key={demo} name={demo} lang={lang} />)}</> : undefined}
              >
                <div className="category-body">
                  <p className="category-lead">{category.lead}</p>
                  {category.proof && <div className="category-proof">
                    <h4>{category.proofTitle}</h4>
                    <dl>{category.proof.map(row => <div key={row.text}><dt>{row.text}</dt><dd>{row.value}</dd></div>)}</dl>
                    {category.proofLink && <Link className="text-link" href={category.proofLink.href} transitionTypes={['nav-forward']}>{category.proofLink.label}<ArrowUpRight size={16} aria-hidden /></Link>}
                  </div>}
                </div>
              </Disclosure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
