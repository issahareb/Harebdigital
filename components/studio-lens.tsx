'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Search } from 'lucide-react'
import s from './studio-lens.module.css'

/* Die Lupe zeigt, was hinter der Gestaltung steckt. Alle Angaben sind am
   veröffentlichten Kundenprojekt geprüft (Quelltext und Startseite). */
const SPOTS = [
  { id: 'marke', x: 50, y: 22.5, r: 17, label: 'Logo', see: 'Das Logo steht groß in der Mitte. Fahrgäste sehen sofort, bei wem sie gelandet sind.', tech: 'Das Bild liegt in fünf Größen bereit. Das Handy lädt nur die passende, und zwar zuerst. Die Schriften kommen vom eigenen Server.' },
  { id: 'reiter', x: 66, y: 42.3, r: 15, label: 'Auswahl', see: 'Zwei Wege: eine Frage stellen oder eine Fahrt anfragen.', tech: 'Beide Reiter lassen sich mit den Pfeiltasten bedienen. Vorleseprogramme sagen an, welcher gerade offen ist.' },
  { id: 'formular', x: 35, y: 71, r: 19, label: 'Formular', see: 'Zwei Felder reichen für die erste Nachricht.', tech: 'Ein Feld nimmt Telefonnummer oder Mailadresse an und prüft beides. Der Server bremst massenhafte Anfragen und schickt dem Betrieb eine Mail.' },
  { id: 'anruf', x: 33, y: 90, r: 13, label: 'Anruf', see: 'Wer es eilig hat, findet den Anruf direkt unter dem Formular.', tech: 'Ein Tipp auf den Knopf öffnet die Telefon-App mit der richtigen Nummer.' },
] as const

// Rahmen [x, y, Breite, Höhe], Mitte des Schilds und Beschriftung in Bildpunkten der Aufnahme.
const BOXES = [
  [243, 18, 730, 46, 608, 'nav'], [572, 146, 297, 136, 720, 'logo · 5 Größen'], [257, 368, 927, 58, 950, 'role="tablist"'],
  [260, 538, 920, 121, 504, 'label="Ihre Nachricht"'], [260, 677, 920, 48, 504, 'Telefon oder E-Mail'], [260, 737, 920, 48, 504, 'type="submit"'],
  [235, 822, 479, 48, 475, 'href="tel:…"'], [725, 822, 480, 48, 965, 'WhatsApp'], [1012, 16, 300, 50, 1162, 'Kontakt'],
] as const

export function StudioLens() {
  const [active, setActive] = useState(0)
  const [drag, setDrag] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const spot = SPOTS[active]

  // Nach der letzten Berührung kehrt die Lupe zur gewählten Stelle zurück.
  const place = (x: number, y: number, r: number) => {
    const el = stage.current
    if (!el) return
    el.style.setProperty('--x', `${x}%`)
    el.style.setProperty('--y', `${y}%`)
    el.style.setProperty('--r', String(r))
  }
  useEffect(() => { if (!drag) place(spot.x, spot.y, spot.r) }, [drag, spot])

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' && !drag) return
    const box = event.currentTarget.getBoundingClientRect()
    const canvas = event.currentTarget.firstElementChild!.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) return
    setDrag(true)
    const x = (event.clientX - canvas.left) / canvas.width * 100
    const y = (event.clientY - canvas.top) / canvas.height * 100
    place(x, y, 17)
    let near = 0
    SPOTS.forEach((p, i) => { if (Math.hypot(p.x - x, (p.y - y) * .65) < Math.hypot(SPOTS[near].x - x, (SPOTS[near].y - y) * .65)) near = i })
    setActive(near)
  }
  const release = () => setDrag(false)

  return <div className={s.lab}>
    <div
      ref={stage} className={s.stage} data-drag={drag || undefined}
      style={{ '--x': `${SPOTS[0].x}%`, '--y': `${SPOTS[0].y}%`, '--r': SPOTS[0].r } as CSSProperties}
      onPointerMove={follow} onPointerLeave={release} onPointerCancel={release}
      onPointerDown={event => { if (event.pointerType !== 'mouse') { setDrag(true); event.currentTarget.setPointerCapture(event.pointerId) } }}
      onPointerUp={event => { if (event.pointerType !== 'mouse') release() }}
    >
      <div className={s.canvas}>
        <Image src="/studio/evidence/taxi-desktop-20261016-v9.webp" alt="Startseite von Taxi B&B Essen mit Logo, Kontaktformular und Anrufknopf" width={1440} height={940} sizes="(max-width: 820px) 150vw, 860px" draggable={false} />
        <div className={s.xray} aria-hidden="true">
          <Image src="/studio/evidence/taxi-desktop-20261016-v9.webp" alt="" width={1440} height={940} sizes="(max-width: 820px) 150vw, 860px" draggable={false} />
          <svg viewBox="0 0 1440 940">
            {BOXES.map(([x, y, w, h, mid, name]) => <g key={name}>
              <rect x={x} y={y} width={w} height={h} rx="14" />
              <rect className={s.tag} x={mid - name.length * 7 - 13} y={y - 17} width={name.length * 14 + 26} height="36" rx="10" /><text x={mid} y={y + 8}>{name}</text>
            </g>)}
          </svg>
        </div>
        <span className={s.ring} aria-hidden="true"><i /></span>
      </div>
    </div>
    <div className={s.side}>
      <div className={s.spots} role="group" aria-label="Stelle auf der Website wählen">
        {SPOTS.map((p, i) => <button key={p.id} type="button" aria-pressed={i === active} onClick={() => { setDrag(false); setActive(i); place(p.x, p.y, p.r) }}><Search size={17} aria-hidden />{p.label}</button>)}
      </div>
      <dl className={s.notes}>
        {SPOTS.map((p, i) => <div key={p.id} data-on={i === active || undefined} aria-hidden={i !== active}>
          <dt>Gestaltung</dt><dd>{p.see}</dd>
          <dt>Technik</dt><dd>{p.tech}</dd>
        </div>)}
      </dl>
    </div>
  </div>
}
