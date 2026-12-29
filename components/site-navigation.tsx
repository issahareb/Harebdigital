'use client'
import { RollText } from './roll-text'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SERVICE_GROUPS } from '@/lib/service-links'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { GlassSlot, warmGlass } from './glass'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import type { StudioCopy } from '@/lib/studio-copy'
import './studio-navigation.css'

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="wordmark brand-image-frame">
      <Image
        src={light ? '/brand/hareb-digital-menu-v3.png' : '/brand/hareb-digital-dark-v3.png'}
        alt="Hareb Digital"
        fill
        sizes="(max-width: 360px) 140px, (max-width: 600px) 164px, 210px"
        priority={!light}
        className="brand-image"
      />
    </span>
  )
}

function MenuGlyph() {
  return <span className="menu-glyph" aria-hidden="true"><i /><i /><i /></span>
}

export function SiteNavigation({ lang, copy: t }: {
  lang: HdLang
  copy: Pick<StudioCopy, 'nav' | 'project' | 'language' | 'menu' | 'close' | 'home'>
}) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const [query, setQuery] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const openingFrame = useRef(0)
  const previousOverflow = useRef('')
  const scrollLocked = useRef(false)
  const path = pathname.replace(/^\/(en|es)(?=\/|$)/, '') || '/'
  const isLegal = /^\/(impressum|datenschutz)/.test(path)
  const germanOnly = /^\/(leistungen\/(social-media-marketing|webanwendungen|motion-design|ki-telefonie)|projekte\/(taxi-bb-essen|tensa)|branchen\/taxiunternehmen)\/?$/.test(path)
  const home = localizedPath(lang)
  // The hero owns its header until it has completely left the viewport.
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = header.current
    if (!node) return
    const stage = document.querySelector('[data-play-hero]')
    if (stage) {
      const observer = new IntersectionObserver(([entry]) => {
        node.toggleAttribute('data-floating', entry.boundingClientRect.bottom <= 90)
      }, { rootMargin: '-90px 0px 0px' })
      observer.observe(stage)
      return () => observer.disconnect()
    }
    const sync = () => node.toggleAttribute('data-floating', window.scrollY > 40)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [pathname])

  const links = [
    { href: localizedPath(lang, '/lukas/'), label: 'L.U.K.A.S.', product: true },
    { href: `${home}#leistungen`, label: t.nav[1], services: true },
    { href: `${home}#arbeiten`, label: t.nav[0] },
    { href: `${home}#zusammenarbeit`, label: lang === 'de' ? 'Zusammenarbeit' : lang === 'en' ? 'How we work' : 'Colaboración' },
  ]
  const contact = { href: localizedPath(lang, '/kontakt/'), label: t.project }
  const unlock = () => {
    if (scrollLocked.current) {
      document.documentElement.style.overflow = previousOverflow.current
      scrollLocked.current = false
    }
  }
  const finishClose = () => { dialog.current?.close(); unlock() }
  const closeMenu = (immediate = false) => {
    cancelAnimationFrame(openingFrame.current)
    setOpen(false)
    if (timer.current) clearTimeout(timer.current)
    if (immediate || matchMedia('(prefers-reduced-motion: reduce)').matches) finishClose()
    else timer.current = setTimeout(finishClose, 440)
  }
  const openMenu = () => {
    if (timer.current) clearTimeout(timer.current)
    if (!scrollLocked.current) {
      previousOverflow.current = document.documentElement.style.overflow
      scrollLocked.current = true
    }
    document.documentElement.style.overflow = 'hidden'
    dialog.current?.showModal()
    // Mittelpunkt des Knopfes relativ zum Dialog: dort beginnt der Kreis.
    const panel = dialog.current
    const button = toggle.current
    if (panel && button) {
      const p = panel.getBoundingClientRect()
      const b = button.getBoundingClientRect()
      panel.style.setProperty('--menu-x', `${b.left + b.width / 2 - p.left}px`)
      panel.style.setProperty('--menu-y', `${b.top + b.height / 2 - p.top}px`)
    }
    // Paint the closed glyph once before morphing the dialog button into X.
    openingFrame.current = requestAnimationFrame(() => {
      openingFrame.current = requestAnimationFrame(() => setOpen(true))
    })
  }

  useEffect(() => {
    const desktop = matchMedia('(min-width: 801px)')
    const closeOnDesktop = () => {
      if (!desktop.matches) return
      cancelAnimationFrame(openingFrame.current)
      if (timer.current) clearTimeout(timer.current)
      dialog.current?.close()
      setOpen(false)
      unlock()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => { setQuery(window.location.search) }, [pathname])
  useEffect(() => {
    const panel = dialog.current
    return () => {
      if (timer.current) clearTimeout(timer.current)
      cancelAnimationFrame(openingFrame.current)
      panel?.close()
      unlock()
    }
  }, [])

  const languages = (panel = false) => (
    <nav className={`language-nav${panel ? ' menu-languages' : ''}`} aria-label={t.language}>
      {(['de', 'en', 'es'] as const).map(l => (
        <a data-track-id="site-navigation-a-1" key={l} href={`${localizedPath(l, isLegal || (germanOnly && l !== 'de') ? '/' : path)}${isLegal ? '' : query}`}
          lang={l} hrefLang={l} aria-current={lang === l ? 'page' : undefined}
          aria-label={{ de: 'Deutsch', en: 'English', es: 'Español' }[l]}>
          {panel ? { de: 'Deutsch', en: 'English', es: 'Español' }[l] : l.toUpperCase()}
        </a>
      ))}
    </nav>
  )

  return (
    <header ref={header} data-track-section="site-navigation-header-2" className="site-header">
      <Link data-track-id="site-navigation-link-3" href={home} className="brand-link" aria-label={`hareb digital. · ${t.home}`}><Wordmark /><span className="sr-only">{t.home}</span></Link>
      <nav className="desktop-nav" aria-label={lang === 'de' ? 'Hauptnavigation' : lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
        {links.map(link => lang === 'de' && link.services ? <details className="service-menu" key={link.href} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) event.currentTarget.open = false }} onKeyDown={event => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus() } }}>
          <summary onPointerEnter={warmGlass} onFocus={warmGlass}>{link.label}<ChevronDown size={12} aria-hidden /></summary><div className="service-menu-groups" data-glass-host=""><GlassSlot kind="popup" />{SERVICE_GROUPS.map(group => <div key={group.href} className="service-menu-group"><Link className="service-menu-group-title" href={group.href} onClick={event => { const menu = event.currentTarget.closest('details'); if (menu) menu.open = false }}>{group.label}</Link>{group.links.map(service => <Link key={service.href} href={service.href} transitionTypes={['nav-forward']} onClick={event => { const menu = event.currentTarget.closest('details'); if (menu) menu.open = false }}>{service.label}</Link>)}</div>)}</div>
        </details> : <Link data-track-id="site-navigation-link-4" key={link.href} href={link.href} className={link.product ? 'nav-lukas' : undefined} aria-current={pathname === link.href ? 'page' : undefined}>{link.label}</Link>)}
      </nav>
      <div className="header-actions">
        {languages()}
        <Link data-track-id="site-navigation-link-5" data-magnetic data-fill prefetch={false} href={contact.href} className="header-cta"><RollText>{t.project}</RollText><span className="cta-arrow"><ArrowUpRight size={15} aria-hidden /></span></Link>
        <button data-track-id="site-navigation-button-6" ref={toggle} type="button" className="menu-toggle lg-press" data-glass-host="" aria-label={t.menu}
          aria-controls="navigation-dialog" aria-haspopup="dialog" aria-expanded={open} onClick={openMenu} onPointerEnter={warmGlass}><GlassSlot kind="button" live /><MenuGlyph /></button>
      </div>
      <dialog ref={dialog} id="navigation-dialog" className="navigation-dialog" data-open={open} aria-label={t.menu}
        onClick={event => { const rect = event.currentTarget.getBoundingClientRect(); if (event.target === event.currentTarget && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) closeMenu() }}
        onCancel={e => { e.preventDefault(); closeMenu() }}
        onClose={() => { setOpen(false); unlock() }}>
        <div className="menu-topbar">
          <span className="menu-eyebrow">HAREB DIGITAL</span>
          <button data-track-id="site-navigation-button-8" type="button" className="menu-toggle menu-close" aria-label={t.close} aria-expanded={open} onClick={() => closeMenu()} autoFocus><MenuGlyph /></button>
        </div>
        <div className="menu-content">
          <div className="menu-main">
            <nav id="mobile-navigation" className="mobile-nav" aria-label={t.menu}>
              {[...links, contact].map((link, i) => (
                <Link data-track-id="site-navigation-link-9" key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} prefetch={false} onClick={() => closeMenu(true)} style={{ '--item': i } as React.CSSProperties}>
                  <span className={`menu-link-label${'product' in link && link.product ? ' nav-lukas' : ''}`}>{link.label}</span><ArrowUpRight aria-hidden />
                </Link>
              ))}
            </nav>
            {lang === 'de' && <details className="mobile-service-menu"><summary>Leistungen entdecken<ChevronDown size={15} aria-hidden /></summary><nav aria-label="Leistungsunterseiten">{SERVICE_GROUPS.map(group => <div key={group.href} className="mobile-service-group"><span>{group.label}</span>{group.links.map(service => <Link key={service.href} href={service.href} transitionTypes={['nav-forward']} onClick={() => closeMenu(true)}>{service.label}<ArrowUpRight size={15} aria-hidden /></Link>)}</div>)}</nav></details>}
            <div className="menu-bottom">{languages(true)}</div>
          </div>
        </div>
      </dialog>
    </header>
  )
}
