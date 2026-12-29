'use client'

import { ArrowUpRight as InlineArrow } from 'lucide-react'

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CalendarDays, Layers3, MousePointer2, Headset, PenTool, ShoppingBag, Menu } from 'lucide-react'
import styles from './intro-offer.module.css'
import { GlassLens, warmGlass } from './glass'
import { ONE_PAGER_PRICE, WEBSITE_PRICE, SHOP_PRICE, SHOP_FEATURES, HOSTING_MONTHLY_PRICE, WEBSITE_PACKAGE } from '@/lib/pricing'

const fromPrice = (price: number) => `ab ${price.toLocaleString('de-DE')} €`
const hostingPrice = `${HOSTING_MONTHLY_PRICE.toFixed(2).replace('.', ',')} €`

const packages = [
  { name: 'One-Pager', short: 'Eine Seite. Ein Ziel.', price: fromPrice(ONE_PAGER_PRICE), text: 'Dein Angebot.\nIm Mittelpunkt.', details: 'Eine individuell gestaltete Seite für dein Angebot oder deine Kampagne. Mobil durchdacht, schnell geladen und mit einem klaren Weg zur Anfrage.', features: ['Individuelles Design', 'Mobile Umsetzung', 'Klarer Anfrageweg'], service: 'neue-website', icon: MousePointer2 },
  { name: 'Unternehmenswebsite', short: 'Dein digitaler Auftritt.', price: fromPrice(WEBSITE_PRICE), text: 'Dein Unternehmen.\nGroß gedacht.', details: 'Eine mehrseitige Website oder ein Relaunch mit eigenständigem Design, klarer Navigation und technischer Umsetzung. Zwei gebündelte Korrekturrunden sind enthalten.', features: ['Individuelles und responsives Design', 'Alle Seiten, die dein Auftritt braucht, plus Impressum und Datenschutz mit deinen Rechtstexten', 'Technische SEO und maschinenlesbare Inhalte', 'Zwei Korrekturrunden und drei Monate technische Nachbetreuung'], service: 'neue-website', icon: Layers3 },
  { name: 'Terminwidget', short: 'Weniger hin und her.', price: '190 €', text: 'Ein Klick näher\nzum Termin.', details: 'Eine Terminfunktion für deine Website. Welche Angaben erfasst werden und wie Anfragen bei dir ankommen, stimmen wir vor der Umsetzung ab.', features: ['In deine Website integriert', 'Passende Anfragefelder', 'Auf dich abgestimmt'], service: 'automatisierung', icon: CalendarDays },
  { name: 'Website & Betreuung', short: 'Starten. Weiterwachsen.', price: fromPrice(WEBSITE_PRICE), text: 'Deine Website.\nPersönlich begleitet.', details: 'Deine mehrseitige Website mit laufender Betreuung und Hosting. Zwei gebündelte Korrekturrunden sind enthalten.', features: ['Individuelle Website', 'Persönliche Betreuung', 'Laufende Begleitung'], service: 'neue-website', icon: Headset },
  { name: 'Onlineshop', short: 'Produkte online verkaufen.', price: fromPrice(SHOP_PRICE), text: 'Dein Shop.\nBereit für Bestellungen.', details: 'Ein individuell gestalteter Onlineshop vom Produktkatalog bis zur Bestellabwicklung. Welche Zahlungs- und Versanddienste angebunden werden, stimmen wir im Angebot ab.', features: SHOP_FEATURES, service: 'webanwendungen', icon: ShoppingBag },
]

function OfferPreview({ index }: { index: number }) {
  const [day, setDay] = useState(12)
  const [time, setTime] = useState('10:00')
  if (index === 2) return <div className={styles.calendar}>
    <div className={styles.calendarHeading}><span className={styles.previewLogo}>h<span>.</span></span><span>Dein nächster Termin<small>Wähle deinen Wunschzeitpunkt</small></span><CalendarDays size={22} /></div>
    <div className={styles.month}>Dein Wunschdatum <span>Beispielmonat</span></div>
    <div className={styles.days}>
      {['M', 'D', 'M', 'D', 'F', 'S', 'S'].map((label, i) => <span key={`day-${i}`} className={styles.weekday}>{label}</span>)}
      {Array.from({ length: 21 }, (_, i) => i + 1).map(date => <button key={date} type="button" aria-label={`Beispieltag ${date}`} aria-pressed={day === date} onClick={() => setDay(date)} className={day === date ? styles.chosenDay : ''}>{date}</button>)}
    </div>
    <div className={styles.times}>{['10:00', '11:30', '14:00'].map(slot => <button type="button" aria-pressed={time === slot} key={slot} onClick={() => setTime(slot)}>{slot}</button>)}</div>
    <div className={styles.demoSelection} aria-live="polite"><Check size={15} /> Tag {day} · {time} Uhr ausgewählt</div>
    <p className={styles.demoNote}>Interaktive Vorschau · keine echte Buchung</p>
  </div>

  if (index === 4) return <div className={styles.sitePreview} aria-hidden="true">
    <div className={styles.browserBar}><i /><i /><i /><span>dein-shop.de</span></div>
    <div className={styles.miniNav}><span className={styles.previewLogo}>shop.</span><span>Kollektion · Warenkorb</span></div>
    <div className={styles.miniHero}><strong>Deine Produkte.<br />Dein Shop<span>.</span></strong><span className={styles.miniCta}>Kollektion entdecken <ArrowUpRight size={13} /></span></div>
    <div className={styles.miniFooter}><span>Produkte</span><span>Versand</span><span>Checkout</span></div>
  </div>

  return <div className={`${styles.sitePreview} ${index === 1 ? styles.companyPreview : ''}`} aria-hidden="true">
    <div className={styles.browserBar}><i /><i /><i /><span>dein-unternehmen.de</span><ArrowUpRight size={12} /></div>
    <div className={styles.miniNav}><span className={styles.previewLogo}>h<span>.</span></span><span>{index === 0 ? 'Dein nächster großer Schritt' : 'Start    Leistungen    Kontakt'}</span><span className={styles.miniMenu}><Menu size={18} aria-hidden /></span></div>
    <div className={styles.miniHero}>
      <span className={styles.miniLabel}>{index === 0 ? 'FÜR IDEEN, DIE MEHR VERDIENEN.' : index === 1 ? 'DEIN UNTERNEHMEN. DEIN CHARAKTER.' : 'GUTE IDEEN WACHSEN WEITER.'}</span>
      <strong>{index === 0 ? <>Kleine Seite.<br />Große Wirkung<span>.</span></> : index === 1 ? <>Ein Auftritt,<br />der bleibt<span>.</span></> : <>Bereit für<br />dein Morgen<span>?</span></>}</strong>
      <span className={styles.miniCta}>Lass uns starten <ArrowUpRight size={13} /></span>
      <div className={styles.orbit}><div /><div /><div /></div>
    </div>
    <div className={styles.miniFooter}>{index === 1 ? <><span>01 / Leistungen</span><span>02 / Über uns</span><span>03 / Kontakt</span></> : <><span>Individuell gestaltet</span><span>Für jedes Display <InlineArrow size={16} aria-hidden /></span></>}</div>
    {index === 3 && <div className={styles.careFloat}><span className={styles.statusDot} /><div>Gut betreut.<small>Von der ersten Idee an.</small></div><Check size={16} /></div>}
  </div>
}

/* Preise und Nummern rollen wie ein Zählwerk auf den neuen Wert. Die echte
   Ziffer bleibt als Text im HTML (für Suche, Vorlesen und Kopieren), die
   sichtbare Walze ist reines CSS. Schlüssel zählen von rechts, damit Einer
   auf Einer rollen und neue Stellen dazukommen. */
function Rolling({ text, className = '' }: { text: string; className?: string }) {
  const chars = [...text]
  return <span className={`${styles.rolling} ${className}`}>{chars.map((char, i) => {
    const position = chars.length - i
    return /\d/.test(char)
      ? <span key={`d${position}`} className={styles.digit} style={{ '--d': char, '--p': position } as CSSProperties}>{char}</span>
      : <span key={`c${position}${char}`} className={styles.glyph}>{char}</span>
  })}</span>
}

function Price({ value }: { value: string }) {
  const [, before = '', number = value, after = ''] = value.match(/^(\D*)([\d.]+)(\D*)$/) ?? []
  return <p className={styles.price}>{before}<Rolling text={number} />{after}</p>
}

/* Überschrift baut sich Wort für Wort aus einer Maske auf. */
function Words({ text }: { text: string }) {
  let n = 0
  return <>{text.split('\n').map((line, l) => <span key={l} className={styles.line}>{line.split(' ').map((word, w) => <span key={w}>{w > 0 && ' '}<span className={styles.word}><span style={{ '--i': n++ } as CSSProperties}>{word}</span></span></span>)}</span>)}</>
}

/* Was gerade hinausfliegt, ist nicht mehr bedienbar und wird nicht vorgelesen. */
function Slide({ children, className }: { children: ReactNode; className: string }) {
  const present = useIsPresent()
  return <div className={className} aria-hidden={present ? undefined : true} inert={!present} data-leaving={present ? undefined : ''}>{children}</div>
}

const ease = [0.2, 0.8, 0.2, 1] as const
const card = {
  enter: (dir: number) => ({ x: `${dir * 62}%`, rotate: dir * 9, rotateY: dir * -32, scale: 0.84, opacity: 0 }),
  center: { x: '0%', rotate: 0, rotateY: 0, scale: 1, opacity: 1, transition: { type: 'spring' as const, stiffness: 140, damping: 24, mass: 0.9, opacity: { duration: 0.25 } } },
  exit: (dir: number) => ({ x: `${dir * -48}%`, rotate: dir * -7, rotateY: dir * 26, scale: 0.82, opacity: 0, transition: { duration: 0.36, ease: [0.4, 0, 1, 1] as const } }),
}

export function IntroOffer({ headingLevel = 'h2', bare = false }: { headingLevel?: 'h1' | 'h2'; bare?: boolean } = {}) {
  // Auf der Landingpage trägt die kleine Zeile den Suchbegriff als H1.
  const Heading = 'h2'
  const Badge = headingLevel === 'h1' ? 'h1' : 'p'
  // Erst nach dem Laden auswerten, damit Server und Browser dasselbe HTML erzeugen.
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduce = mounted && Boolean(prefersReduced)
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 761px)')
    const update = () => setWide(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const [[active, dir], setState] = useState<[number, number]>([0, 1])
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const touch = useRef<{ x: number; y: number } | null>(null)
  const drag = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()
  const item = packages[active]

  // Die Bühne passt ihre Höhe weich an, statt beim Wechsel zu springen.
  useLayoutEffect(() => {
    const el = body.current
    if (!el) return
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const select = (index: number, focus = false) => {
    const next = (index + packages.length) % packages.length
    if (next === active) return
    setState([next, index > active ? 1 : -1])
    if (focus) tabs.current[next]?.focus({ preventScroll: true })
    const tab = tabs.current[next]
    const list = tab?.parentElement
    if (tab && list && list.scrollWidth > list.clientWidth) {
      const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
      list.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'instant' : 'smooth' })
    }
  }
  const keyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = event.key === 'ArrowRight' ? index + 1 : event.key === 'ArrowLeft' ? index - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? packages.length - 1 : null
    if (next !== null) { event.preventDefault(); select(next, true) }
  }
  // Beim Wischen folgt die Karte dem Finger ein Stück.
  const follow = (dx: number) => { if (drag.current && !reduce) drag.current.style.transform = dx ? `translateX(${dx * 0.35}px) rotate(${dx * 0.025}deg)` : '' }

  const preview = <Slide key={active} className={styles.card}>
    <OfferPreview index={active} />
  </Slide>

  return <section id="angebote" className={`${styles.section} wrap section-space`} aria-labelledby={bare ? undefined : 'offer-title'} aria-label={bare ? 'Angebote' : undefined}>
    {!bare && <div className={styles.heading}>
      <div><Badge className={styles.badge}><span />{headingLevel === 'h1' ? 'Website erstellen lassen in Essen' : 'Begrenztes Einstiegsangebot'}</Badge><Heading id="offer-title" className={styles.title}>Was hast du vor<span>?</span></Heading></div>
      <p className={styles.intro}>Eine Idee ist der Anfang.<br />{' '}Wähle, was dich weiterbringt.</p>
    </div>}
    <div className={styles.gallery}>
      <div className={styles.tabs} role="tablist" aria-label="Angebot auswählen" data-glass-host="" onPointerEnter={warmGlass} onFocusCapture={warmGlass}>
        {/* Liquid-glass lens between the cards. Off on the phone rail, which scrolls
            sideways under a lens that would not scroll with it. */}
        <GlassLens value={String(active)} disabled={!wide} />
        {packages.map((offer, index) => <button ref={node => { tabs.current[index] = node }} type="button" role="tab" id={`offer-tab-${index}`} aria-controls="offer-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} key={offer.name} onClick={() => select(index)} onKeyDown={event => keyboard(event, index)} className={styles.tab} data-track-id={`offer-select-${index}`}>
          {active === index && <motion.span data-glass-highlight="" layoutId="offer-active" className={styles.tabHighlight} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} aria-hidden />}
          <offer.icon size={19} strokeWidth={1.5} /><span className={styles.tabText}>{offer.name}<small>{offer.short}</small></span><span className={styles.tabNumber}>0{index + 1}</span>
        </button>)}
      </div>
      <div className={styles.stageFrame} style={{ height }}>
        <div ref={body} id="offer-panel" role="tabpanel" aria-labelledby={`offer-tab-${active}`} tabIndex={0} className={styles.panel}
          onTouchStart={event => { const p = event.touches[0]; touch.current = { x: p.clientX, y: p.clientY } }}
          onTouchMove={event => { if (!touch.current) return; const p = event.touches[0]; const dx = p.clientX - touch.current.x; if (Math.abs(dx) > Math.abs(p.clientY - touch.current.y)) follow(dx) }}
          onTouchEnd={event => { follow(0); if (!touch.current) return; const p = event.changedTouches[0]; const dx = p.clientX - touch.current.x; const dy = p.clientY - touch.current.y; if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active + (dx < 0 ? 1 : -1)); touch.current = null }}
          onTouchCancel={() => { follow(0); touch.current = null }}>
          <div className={styles.visual}>
            {!reduce && <span key={`sweep-${active}`} className={styles.sweep} aria-hidden />}
            <div className={styles.visualTop}><span>HAREB DIGITAL / {active === 2 ? 'LIVE DEMO' : 'DESIGNVORSCHAU'}</span><Rolling text={`0${active + 1}`} /></div>
            <div className={styles.previewWrap}>
              <span key={`deck-${active}`} className={styles.deck} data-dir={dir} aria-hidden><i /><i /></span>
              <div ref={drag} className={styles.dragLayer}>
                {reduce ? preview : <AnimatePresence initial={false} custom={dir} mode="popLayout">
                  <motion.div key={active} className={styles.cardMotion} custom={dir} variants={card} initial="enter" animate="center" exit="exit">{preview}</motion.div>
                </AnimatePresence>}
              </div>
            </div>
            <div className={styles.visualBottom}><span className={styles.statusDot} />{active === 2 ? 'Probiere die Terminauswahl aus' : 'Dein Projekt bekommt sein eigenes Design'}</div>
          </div>
          <div className={styles.content}>
            <div key={active} className={styles.copy}>
              <span className={styles.offerLabel}>0{active + 1} / {item.name}</span>
              <h3><Words text={item.text} /></h3>
              <p className={`${styles.description} ${styles.reveal}`} style={{ '--delay': '160ms' } as CSSProperties}>{item.details}</p>
              <ul className={styles.features}>{item.features.map((feature, i) => <li key={feature} className={styles.reveal} style={{ '--delay': `${220 + i * 45}ms` } as CSSProperties}><Check size={15} />{feature}</li>)}</ul>
            </div>
            <div className={styles.priceRow}><Price value={item.price} /><span>einmalig{active !== 2 && active !== 4 && <small>Optional auf Wunsch: Verwaltung, Hosting und Pflege für {hostingPrice} im Monat</small>}</span></div>
            <Link href={`/kontakt/?leistung=${item.service}&angebot=${active}`} className={styles.link} data-track-id={`offer-enquire-${active}`}>{active === 2 ? 'Terminwidget anfragen' : 'Dieses Angebot anfragen'}<ArrowUpRight size={20} aria-hidden /></Link>
          </div>
        </div>
      </div>
      <div className={styles.galleryFooter}>
        <span aria-live="polite"><b>0{active + 1}</b> / {String(packages.length).padStart(2, '0')} <span className={styles.footerName}>{item.name}</span></span>
        <span className={styles.progress} aria-hidden><i style={{ transform: `scaleX(${(active + 1) / packages.length})` }} /></span>
        <div className={styles.controls}><button type="button" onClick={() => select(active - 1)} aria-label="Vorheriges Angebot"><ArrowLeft size={18} /></button><button type="button" onClick={() => select(active + 1)} aria-label="Nächstes Angebot"><ArrowRight size={18} /></button></div>
      </div>
    </div>
    <div className={styles.notes}><p><PenTool size={18} strokeWidth={1.6} aria-hidden /><span><strong>Dein Design. Deine Möglichkeiten.</strong>Die Website-Angebote verbinden individuelle Gestaltung, mobile Umsetzung und technische Sichtbarkeit.</span></p><p><Check size={18} /><span><strong>Drei Monate Begleitung inklusive.</strong>Fehlerbehebung und technische Optimierungen nach dem Start deiner Website.</span></p></div>
    <details className={styles.conditions}><summary>Gut zu wissen: Umfang & Konditionen <span>+</span></summary><div><p>{WEBSITE_PACKAGE.de.scope}</p><p>{WEBSITE_PACKAGE.de.timeline}</p><p>{WEBSITE_PACKAGE.de.extras}</p><p>Verfügbarkeit und Leistungsumfang bestätige ich dir im persönlichen Angebot. Die Website-Angebote enthalten technische SEO und maschinenlesbare Inhalte für Google und KI-Anwendungen. Bestimmte Rankings oder Empfehlungen werden nicht versprochen.</p><p>Nach Inbetriebnahme deiner Website sind die Behebung von Fehlern an der gelieferten Umsetzung und laufende technische Optimierungen drei Monate kostenlos enthalten. Neue Funktionen und größere Erweiterungen bieten wir separat an.</p><p>Alle genannten Preise sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Optional auf Wunsch: Verwaltung, Hosting und Pflege für 39,99 € im Monat. Domain, Lizenzen und weitere laufende Kosten sind nicht pauschal enthalten und werden vor Auftragserteilung ausgewiesen. Individuelle größere Projekte erhalten ein Angebot nach Umfang.</p></div></details>
  </section>
}
