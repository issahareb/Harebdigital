'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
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
  /** Bewegung beim Erscheinen, siehe motion-runtime. */
  motion?: string
  delay?: number
  /** Bild, das beim Überfahren des geschlossenen Kopfes mitschwebt. */
  previewSrc?: string
  /** Kurze Beschriftung für den Zeiger: öffnen und schließen. */
  cursor?: [string, string]
}

/* Ein Bereich, der sich an Ort und Stelle öffnet. Der Inhalt bleibt im HTML
   (hidden="until-found"), damit Google ihn liest und die Seitensuche des
   Browsers ihn findet und von selbst aufklappt.
   Das Aufklappen ist eine lokale CSS-Animation (Grid-Zeile 0fr zu 1fr) und
   kein seitenweiter View Transition: Safari setzt das Standbild der
   angehefteten Kopfzeile sonst an die falsche Stelle und sie blinkt weg. */
export function Disclosure({ id, className = '', title, summary, aside, children, lazy, headingLevel = 'h3', moreLabel, lessLabel, motion, delay, previewSrc, cursor }: Props) {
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
      if (url.pathname === window.location.pathname && url.hash === `#${id}`) setOpen(true)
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
  // Beim Schließen bleibt der Inhalt sichtbar, bis die Animation fertig ist.
  const first = useRef(true)
  useLayoutEffect(() => {
    const node = panel.current
    const article = node?.closest<HTMLElement>('.disclosure')
    if (!node || !article) return
    article.setAttribute('data-ready', '')
    const animated = !first.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    first.current = false
    if (open) {
      node.removeAttribute('hidden')
      if (!animated) return
    } else if (!animated) {
      node.setAttribute('hidden', 'until-found')
      return
    }
    article.setAttribute('data-animating', '')
    const body = node.parentElement!
    const done = (event?: TransitionEvent) => {
      if (event && (event.target !== body || event.propertyName !== 'grid-template-rows')) return
      body.removeEventListener('transitionend', done)
      clearTimeout(fallback)
      article.removeAttribute('data-animating')
      if (!open) node.setAttribute('hidden', 'until-found')
    }
    const fallback = window.setTimeout(done, 700)
    body.addEventListener('transitionend', done)
    return () => { body.removeEventListener('transitionend', done); clearTimeout(fallback) }
  }, [open])

  const toggle = () => setOpen(value => !value)

  return (
    <article id={id} className={`disclosure ${className}`} data-open={open} data-motion={motion} style={delay ? { '--d': `${delay}ms` } as React.CSSProperties : undefined}>
      <Heading className="disclosure-heading">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={toggle} data-track-id={`disclosure-${id}`} data-cursor={cursor ? cursor[open ? 1 : 0] : undefined} data-preview-src={!open ? previewSrc : undefined}>
          <span className="disclosure-title">{title}</span>
          {summary && <span className="disclosure-summary">{summary}</span>}
          <span className="disclosure-toggle">
            <span className="disclosure-toggle-label">{open ? lessLabel : moreLabel}</span>
            <Plus size={18} strokeWidth={1.6} aria-hidden />
          </span>
        </button>
      </Heading>
      {aside}
      <div className="disclosure-body">
        <div ref={panel} id={panelId} className="disclosure-panel">
          {children}
          {open && lazy}
        </div>
      </div>
    </article>
  )
}
