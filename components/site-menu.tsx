'use client'
import { useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Robot } from './play/robot'
import { ServiceArt } from './play/service-art'
import s from './site-menu.module.css'

export type MenuService = { id: string; title: string; href: string; items: { label: string; text: string; href: string }[] }

function Art({ id }: { id: string }) {
  return <span className={s.art}>{id === 'ablaeufe' ? <Robot face="happy" gaze={false} /> : <ServiceArt id={id} />}</span>
}

/* Handy: vier Kacheln. Angetippt füllt eine das ganze Feld und zeigt ihre Seiten. */
export function ServiceTiles({ services, back, onNavigate }: { services: MenuService[]; back: string; onNavigate: () => void }) {
  const [active, setActive] = useState<string | null>(null)
  const at = services.findIndex(service => service.id === active)
  return (
    <ul className={s.tiles} data-column={at < 0 ? undefined : at % 2} data-row={at < 0 ? undefined : at >> 1}>
      {services.map(service => {
        const open = service.id === active
        const single = service.items.length < 2
        return (
          <li key={service.id} className={s.tile} data-service={service.id} data-open={open || undefined} inert={active !== null && !open} style={{ '--pages': service.items.length } as CSSProperties}>
            {single
              ? <Link className={s.face} href={service.items[0]?.href ?? service.href} prefetch={false} onClick={onNavigate}><Art id={service.id} /><b>{service.title}</b></Link>
              : <button type="button" className={s.face} aria-expanded={open} data-track-id="menu-service" onClick={() => setActive(open ? null : service.id)}>
                  <Art id={service.id} /><b>{service.title}</b><i className={s.sign} aria-hidden /><span className="sr-only">{open ? back : ''}</span>
                </button>}
            {!single && <div className={s.pages} inert={!open}>{service.items.map(item => <Link key={item.href} href={item.href} prefetch={false} transitionTypes={['nav-forward']} onClick={onNavigate}>{item.label}<ArrowUpRight size={18} aria-hidden /></Link>)}</div>}
          </li>
        )
      })}
    </ul>
  )
}

/* Rechner: L.U.K.A.S. groß, daneben die drei anderen Leistungen. */
export function ServicePanel({ services, onNavigate }: { services: MenuService[]; onNavigate: () => void }) {
  return (
    <div className={s.panel}>
      {services.map(service => (
        <section key={service.id} className={s.card} data-service={service.id}>
          <Art id={service.id} />
          <Link className={s.title} href={service.href} onClick={onNavigate}>{service.title}</Link>
          <div className={s.links}>{service.items.map(item => <Link key={item.href} href={item.href} transitionTypes={['nav-forward']} onClick={onNavigate}><b>{item.label}</b><span>{item.text}</span></Link>)}</div>
        </section>
      ))}
    </div>
  )
}
