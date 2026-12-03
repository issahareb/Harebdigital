'use client'

import { startTransition, useEffect, useId, useLayoutEffect, useRef, useState, ViewTransition } from 'react'
import { Plus } from 'lucide-react'

type Props = {
  id: string
  className?: string
  /** Sichtbarer Kopf: Titel und eine Zeile Beschreibung. */
  title: React.ReactNode
  summary?: React.ReactNode
  /** Steht immer sichtbar unter dem Kopf, etwa Links zu Unterseiten. */
  aside?: React.ReactNode
  /** Serverseitig gerendert und für Suche und Seitensuche im HTML vorhanden. */
  children: React.ReactNode
  /** Interaktive Demos. Werden erst beim Öffnen geladen. */
  lazy?: React.ReactNode
  headingLevel?: 'h2' | 'h3'
  moreLabel: string
  lessLabel: string
}

/* Ein Bereich, der sich an Ort und Stelle öffnet. Der Inhalt bleibt im HTML
   (hidden="until-found"), damit Google ihn liest und die Seitensuche des
   Browsers ihn findet und von selbst aufklappt. */
export function Disclosure({ id, className = '', title, summary, aside, children, lazy, headingLevel = 'h3', moreLabel, lessLabel }: Props) {
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const Heading = headingLevel

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === `#${id}`) {
        setOpen(true)
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    // Next ändert den Anker per pushState, ohne hashchange auszulösen.
    const fromLink = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      if (!link) return
      const url = new URL(link.getAttribute('href') ?? '', window.location.href)
      if (url.pathname === window.location.pathname && url.hash === `#${id}`) startTransition(() => setOpen(true))
    }
    document.addEventListener('click', fromLink)
    const node = panel.current
    const found = () => setOpen(true)
    node?.addEventListener('beforematch', found)
    return () => {
      window.removeEventListener('hashchange', fromHash)
      document.removeEventListener('click', fromLink)
      node?.removeEventListener('beforematch', found)
    }
  }, [id])

  // React rendert hidden nur als Ja/Nein. until-found setzen wir deshalb
  // selbst, sobald die Seite läuft. Bis dahin verbirgt CSS den Inhalt.
  useLayoutEffect(() => {
    const node = panel.current
    if (!node) return
    if (open) node.removeAttribute('hidden')
    else node.setAttribute('hidden', 'until-found')
    node.closest('.disclosure')?.setAttribute('data-ready', '')
  }, [open])

  const toggle = () => startTransition(() => setOpen(value => !value))

  return (
    <ViewTransition update="unfold" default="none">
      <article id={id} className={`disclosure ${className}`} data-open={open}>
        <Heading className="disclosure-heading">
          <button type="button" aria-expanded={open} aria-controls={panelId} onClick={toggle} data-track-id={`disclosure-${id}`}>
            <span className="disclosure-title">{title}</span>
            {summary && <span className="disclosure-summary">{summary}</span>}
            <span className="disclosure-toggle">
              <span className="disclosure-toggle-label">{open ? lessLabel : moreLabel}</span>
              <Plus size={18} strokeWidth={1.6} aria-hidden />
            </span>
          </button>
        </Heading>
        {aside}
        <div ref={panel} id={panelId} className="disclosure-panel">
          {children}
          {open && lazy}
        </div>
      </article>
    </ViewTransition>
  )
}
