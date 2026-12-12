'use client'

import { useEffect, useRef } from 'react'

/* Ein einziges Bewegungssystem für die ganze Seite. Alles wird über
   Attribute im HTML gesteuert, damit jeder Bereich gleich choreografiert ist:

   data-motion="lines"   Zeilen (.heading-line) steigen nacheinander aus einer Maske
   data-motion="rise"    ein Block steigt aus einer Maske
   data-motion="fade"    ein Block blendet von unten ein
   data-motion="rule"    die obere Linie zieht sich von links nach rechts
   data-motion="media"   ein Bild öffnet sich aus einem Rahmen und zoomt zurück
   data-count            eine Zahl zählt auf ihren Wert hoch
   data-parallax="0.1"   das erste Kind verschiebt sich beim Scrollen leicht
   data-magnetic         ein Knopf folgt dem Mauszeiger ein Stück
   data-cursor="Text"    der Zeiger wird zu einem beschrifteten Kreis
   data-preview-src      beim Überfahren schwebt ein Vorschaubild mit
   data-spotlight        ein Lichtkegel folgt dem Zeiger (--mx, --my)
   data-fill             eine Fläche füllt den Knopf vom Eintrittspunkt des Zeigers aus
   data-tilt             eine Karte neigt sich zum Zeiger, mit Glanzlicht
   data-recount          beim Überfahren zählen die Zahlen darin erneut
   data-pointer-depth    --px und --py (-1 bis 1) folgen dem Zeiger für Tiefe

   Auf Unterseiten bekommen h2 automatisch "rise", [data-reveal] "fade" und
   die Leistungsbilder "media" mit Neigung: eine Grammatik für alle Seiten.

   Ohne JavaScript, bei reduzierter Bewegung und für Inhalte, die beim Laden
   schon sichtbar sind, passiert nichts: der Inhalt steht einfach da. */

type Counter = { el: HTMLElement; target: number; decimals: number; prefix: string; suffix: string }

const parseCount = (el: HTMLElement): Counter | null => {
  const raw = el.dataset.countValue || el.textContent || ''
  const match = raw.match(/^(\D*?)([\d.,]+)(.*)$/s)
  if (!match) return null
  const [, prefix, number, suffix] = match
  const english = document.documentElement.lang.startsWith('en')
  const normalized = english ? number.replace(/,/g, '') : number.includes(',') ? number.replace(/\./g, '').replace(',', '.') : number.replace(/\.(?=\d{3}\b)/g, '')
  const target = Number(normalized)
  if (!Number.isFinite(target)) return null
  const decimals = normalized.split('.')[1]?.length ?? 0
  return { el, target, decimals, prefix, suffix }
}

export function MotionRuntime() {
  const cursor = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const preview = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
    if (reduced.matches) return
    root.classList.add('motion-ready')

    /* Einblenden beim Scrollen */
    const seen = new WeakSet<Element>()
    const counters = new Map<Element, Counter>()
    const runCounter = (c: Counter) => {
      const start = performance.now(), duration = 1400
      const format = (n: number) => `${c.prefix}${n.toLocaleString(document.documentElement.lang, { minimumFractionDigits: c.decimals, maximumFractionDigits: c.decimals })}${c.suffix}`
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 4)
        c.el.textContent = format(c.target * eased)
        if (t < 1) requestAnimationFrame(tick)
        else c.el.textContent = format(c.target)
      }
      requestAnimationFrame(tick)
    }
    // Ausstehende Elemente. Geprüft wird beim Scrollen über die Position:
    // alles, was im Bild ist oder schon überscrollt wurde, erscheint. So bleibt
    // auch nach einem Sprung zu einem Anker nichts unsichtbar.
    let pending: HTMLElement[] = []
    const checkPending = () => {
      if (!pending.length) return
      const limit = innerHeight * 0.88
      const tops = pending.map(el => el.getBoundingClientRect().top)
      const due = pending.filter((_, i) => tops[i] < limit)
      if (!due.length) return
      pending = pending.filter((_, i) => tops[i] >= limit)
      for (const el of due) {
        el.dataset.motionState = 'in'
        const counter = counters.get(el)
        if (counter) runCounter(counter)
      }
    }

    const scan = () => {
      // Unterseiten folgen derselben Grammatik, ohne jede Seite einzeln anzufassen.
      document.querySelectorAll<HTMLElement>('main:not(.home) h2:not([data-motion])').forEach(el => el.setAttribute('data-motion', 'rise'))
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-motion])').forEach(el => el.setAttribute('data-motion', 'fade'))
      document.querySelectorAll<HTMLElement>('.service-detail-art:not([data-motion])').forEach(el => { el.setAttribute('data-motion', 'media'); el.setAttribute('data-tilt', '') })
      const fresh = [...document.querySelectorAll<HTMLElement>('[data-motion], [data-count]')].filter(el => !seen.has(el))
      if (!fresh.length) return
      // Erst alle Positionen lesen, dann schreiben: sonst rechnet der Browser bei jedem Element neu.
      const below = fresh.map(el => el.getBoundingClientRect().top > innerHeight * 0.92)
      fresh.forEach((el, i) => {
        seen.add(el)
        if (el.hasAttribute('data-count')) {
          el.dataset.countValue = el.textContent ?? ''
          const counter = parseCount(el)
          if (counter) {
            counters.set(el, counter)
            if (below[i]) el.textContent = counter.prefix + (0).toLocaleString(document.documentElement.lang, { minimumFractionDigits: counter.decimals }) + counter.suffix
          }
        }
        if (!below[i]) return
        el.dataset.motionState = 'pending'
        el.querySelectorAll<HTMLElement>(':scope .heading-line').forEach((line, n) => line.style.setProperty('--line', String(n)))
        pending.push(el)
      })
    }
    scan()
    checkPending()
    let scanQueued = false
    const mutations = new MutationObserver(() => {
      if (scanQueued) return
      scanQueued = true
      requestAnimationFrame(() => { scanQueued = false; scan(); checkPending() })
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    /* Scrollgeschwindigkeit und Parallaxe */
    let lastY = scrollY, velocity = 0, lastSkew = '0.00', parallaxItems: HTMLElement[] = []
    let marquees = [...document.querySelectorAll<HTMLElement>('.marquee')]
    const parallaxObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement
        if (entry.isIntersecting) { if (!parallaxItems.includes(el)) parallaxItems.push(el) }
        else parallaxItems = parallaxItems.filter(item => item !== el)
      }
      wake()
    })
    const bandObserver = new IntersectionObserver(entries => {
      for (const entry of entries) (entry.target as HTMLElement).toggleAttribute('data-offscreen', !entry.isIntersecting)
    })
    const watchParallax = () => {
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach(el => parallaxObserver.observe(el))
      marquees = [...document.querySelectorAll<HTMLElement>('.marquee')]
      marquees.forEach(band => bandObserver.observe(band))
    }
    watchParallax()
    const parallaxScan = new MutationObserver(() => watchParallax())
    parallaxScan.observe(document.body, { childList: true, subtree: true })

    /* Zeiger, Magnet und Vorschau */
    const pointer = { x: innerWidth / 2, y: innerHeight / 2 }
    const follower = { x: pointer.x, y: pointer.y, scale: 0 }
    const card = { x: pointer.x, y: pointer.y, opacity: 0 }
    let cursorTarget = 0, cursorText = '', previewSrc = '', magnet: HTMLElement | null = null
    let tilted: HTMLElement | null = null, recounted: HTMLElement | null = null, depth: HTMLElement | null = null

    let hasPointer = false
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      hasPointer = true
      pointer.x = event.clientX; pointer.y = event.clientY
      hover(event.target as Element | null, event.clientX, event.clientY)
      wake()
    }
    const hover = (target: Element | null, clientX: number, clientY: number) => {
      const labelled = target?.closest<HTMLElement>('[data-cursor]')
      const text = labelled?.dataset.cursor ?? ''
      cursorTarget = text ? 1 : target?.closest('a, button, [role="tab"], summary') ? 0.35 : 0.18
      if (text !== cursorText && label.current) { label.current.textContent = text; cursorText = text }
      cursor.current?.toggleAttribute('data-labelled', Boolean(text))
      const previewed = target?.closest<HTMLElement>('[data-preview-src]')
      const src = previewed?.dataset.previewSrc ?? ''
      if (src !== previewSrc) {
        previewSrc = src
        // Das Bild entsteht erst beim ersten Überfahren, vorher gibt es kein leeres Bildelement.
        if (src && preview.current) {
          let img = preview.current.querySelector('img')
          if (!img) { img = document.createElement('img'); img.alt = ''; img.decoding = 'async'; preview.current.append(img) }
          img.src = src
        }
      }
      const spot = target?.closest<HTMLElement>('[data-spotlight]')
      if (spot) {
        const box = spot.getBoundingClientRect()
        spot.style.setProperty('--mx', `${(clientX - box.left).toFixed(0)}px`)
        spot.style.setProperty('--my', `${(clientY - box.top).toFixed(0)}px`)
      }
      const fill = target?.closest<HTMLElement>('[data-fill]')
      if (fill) {
        const box = fill.getBoundingClientRect()
        fill.style.setProperty('--fx', `${(clientX - box.left).toFixed(0)}px`)
        fill.style.setProperty('--fy', `${(clientY - box.top).toFixed(0)}px`)
      }
      // Neigung: höchstens wenige Grad, das Glanzlicht folgt dem Zeiger.
      const nextTilt = target?.closest<HTMLElement>('[data-tilt]') ?? null
      if (tilted && tilted !== nextTilt) { tilted.style.removeProperty('--rx'); tilted.style.removeProperty('--ry'); tilted.removeAttribute('data-tilting') }
      tilted = nextTilt
      if (tilted) {
        const box = tilted.getBoundingClientRect()
        const nx = (clientX - box.left) / box.width - 0.5, ny = (clientY - box.top) / box.height - 0.5
        const max = Number(tilted.dataset.tilt) || 5
        tilted.style.setProperty('--rx', `${(-ny * max).toFixed(2)}deg`)
        tilted.style.setProperty('--ry', `${(nx * max).toFixed(2)}deg`)
        tilted.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(0)}%`)
        tilted.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(0)}%`)
        tilted.setAttribute('data-tilting', '')
      }
      const nextRecount = target?.closest<HTMLElement>('[data-recount]') ?? null
      if (nextRecount && nextRecount !== recounted) nextRecount.querySelectorAll('[data-count]').forEach(el => { const c = counters.get(el); if (c) runCounter(c) })
      recounted = nextRecount
      const nextDepth = target?.closest<HTMLElement>('[data-pointer-depth]') ?? null
      if (depth && depth !== nextDepth) { depth.style.removeProperty('--px'); depth.style.removeProperty('--py') }
      depth = nextDepth
      if (depth) {
        depth.style.setProperty('--px', ((clientX / innerWidth) * 2 - 1).toFixed(3))
        depth.style.setProperty('--py', ((clientY / innerHeight) * 2 - 1).toFixed(3))
      }
      const nextMagnet = target?.closest<HTMLElement>('[data-magnetic]') ?? null
      if (magnet && magnet !== nextMagnet) magnet.style.transform = ''
      magnet = nextMagnet
      if (magnet) {
        const box = magnet.getBoundingClientRect()
        const dx = (clientX - (box.left + box.width / 2)) * 0.22
        const dy = (clientY - (box.top + box.height / 2)) * 0.32
        magnet.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`
      }
    }
    const onLeave = () => { hover(null, pointer.x, pointer.y); cursorTarget = 0; previewSrc = ''; wake() }

    /* Eine Schleife, die nur läuft, solange sich etwas bewegt */
    let frame = 0
    const loop = () => {
      frame = 0
      let busy = false
      const y = scrollY
      const instant = y - lastY
      lastY = y
      velocity += (instant - velocity) * 0.12
      if (Math.abs(velocity) < 0.02) velocity = 0
      else busy = true
      // Nur am Laufband setzen: eine Variable am Wurzelelement würde in jedem
      // Bild die Stile der ganzen Seite neu berechnen lassen.
      const skew = Math.max(-1, Math.min(1, velocity / 40)).toFixed(2)
      if (skew !== lastSkew) {
        lastSkew = skew
        for (const band of marquees) band.style.setProperty('--scroll-velocity', skew)
      }
      if (instant !== 0) {
        checkPending()
        if (hasPointer && finePointer.matches) hover(document.elementFromPoint(pointer.x, pointer.y), pointer.x, pointer.y)
      }

      for (const el of parallaxItems) {
        const box = el.getBoundingClientRect()
        const progress = (box.top + box.height / 2 - innerHeight / 2) / (innerHeight / 2 + box.height / 2)
        el.style.setProperty('--parallax', Math.max(-1, Math.min(1, progress)).toFixed(3))
      }
      if (parallaxItems.length) busy = busy || Math.abs(instant) > 0

      if (finePointer.matches && cursor.current && preview.current) {
        follower.x += (pointer.x - follower.x) * 0.2
        follower.y += (pointer.y - follower.y) * 0.2
        follower.scale += (cursorTarget - follower.scale) * 0.18
        cursor.current.style.transform = `translate3d(${follower.x.toFixed(1)}px, ${follower.y.toFixed(1)}px, 0) scale(${follower.scale.toFixed(3)})`
        card.x += (pointer.x - card.x) * 0.1
        card.y += (pointer.y - card.y) * 0.1
        card.opacity += ((previewSrc ? 1 : 0) - card.opacity) * 0.14
        const tilt = Math.max(-10, Math.min(10, (pointer.x - card.x) * 0.06))
        preview.current.style.transform = `translate3d(${card.x.toFixed(1)}px, ${card.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${(0.86 + card.opacity * 0.14).toFixed(3)})`
        preview.current.style.opacity = card.opacity.toFixed(3)
        busy = busy || Math.abs(pointer.x - follower.x) > 0.3 || Math.abs(pointer.y - follower.y) > 0.3 || Math.abs(cursorTarget - follower.scale) > 0.005 || Math.abs((previewSrc ? 1 : 0) - card.opacity) > 0.005 || Math.abs(pointer.x - card.x) > 0.3
      }
      if (busy) frame = requestAnimationFrame(loop)
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(loop) }

    addEventListener('scroll', wake, { passive: true })
    addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    if (finePointer.matches) root.classList.add('has-follower')
    wake()

    return () => {
      root.classList.remove('motion-ready', 'has-follower')
      mutations.disconnect(); parallaxObserver.disconnect(); bandObserver.disconnect(); parallaxScan.disconnect()
      removeEventListener('scroll', wake)
      removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <>
    <div ref={cursor} className="cursor-follower" aria-hidden="true"><span ref={label} /></div>
    <div ref={preview} className="hover-preview" aria-hidden="true" />
  </>
}
