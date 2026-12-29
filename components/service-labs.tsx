'use client'

import { useEffect, useRef, useState } from 'react'
import { Banknote, CalendarCheck, Check, Clock3, Mail, MapPin, MessageCircleQuestion, RotateCcw, Search, Sparkles } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { Robot } from './play/robot'
import s from './service-labs.module.css'

/* Startet einmal, sobald das Beispiel gut zu sehen ist. */
function useSeen() {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); observer.disconnect() } }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, seen] as const
}
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

type Fact = 'hours' | 'price' | 'faq' | 'place'
const FACTS: Fact[] = ['hours', 'price', 'faq', 'place']
const ICONS = { hours: Clock3, price: Banknote, faq: MessageCircleQuestion, place: MapPin }

const SEARCH = {
  de: {
    example: 'Erfundenes Beispiel', tabs: ['Suche', 'KI-Antwort'], view: 'Ansicht', query: 'bäckerei in der nähe', title: 'Backstube Morgenrot', kind: 'Bäckerei',
    ask: 'Wo bekomme ich heute Nachmittag noch gutes Brot?', start: 'Die Backstube Morgenrot ist eine Bäckerei in deiner Nähe.', thin: 'Mehr steht auf der Website nicht.', source: 'Quelle: backstube-morgenrot.beispiel',
    prompt: 'Was steht auf deiner Website?', facts: { hours: 'Öffnungszeiten', price: 'Preise', faq: 'Fragen', place: 'Adresse' },
    result: { hours: 'Geöffnet bis 18:00 Uhr', price: 'Roggenlaib 6,40 €', faq: 'Kann ich vorbestellen?', place: 'Musterstraße 12' },
    answer: { hours: 'Sie hat heute bis 18:00 Uhr geöffnet.', price: 'Ein Roggenlaib kostet 6,40 €.', faq: 'Vorbestellen kannst du bis 18 Uhr für den nächsten Morgen.', place: 'Du findest sie in der Musterstraße 12.' },
  },
  en: {
    example: 'Fictional example', tabs: ['Search', 'AI answer'], view: 'View', query: 'bakery near me', title: 'Backstube Morgenrot', kind: 'Bakery',
    ask: 'Where can I still get good bread this afternoon?', start: 'Backstube Morgenrot is a bakery near you.', thin: 'The website says nothing more.', source: 'Source: backstube-morgenrot.example',
    prompt: 'What does your website say?', facts: { hours: 'Opening hours', price: 'Prices', faq: 'Questions', place: 'Address' },
    result: { hours: 'Open until 6 pm', price: 'Rye loaf €6.40', faq: 'Can I order ahead?', place: '12 Example Street' },
    answer: { hours: 'It is open until 6 pm today.', price: 'A rye loaf costs €6.40.', faq: 'You can order until 6 pm for the next morning.', place: 'You will find it at 12 Example Street.' },
  },
  es: {
    example: 'Ejemplo ficticio', tabs: ['Búsqueda', 'Respuesta de IA'], view: 'Vista', query: 'panadería cerca de mí', title: 'Backstube Morgenrot', kind: 'Panadería',
    ask: '¿Dónde consigo buen pan esta tarde?', start: 'Backstube Morgenrot es una panadería cerca de ti.', thin: 'La web no dice nada más.', source: 'Fuente: backstube-morgenrot.ejemplo',
    prompt: '¿Qué dice tu web?', facts: { hours: 'Horario', price: 'Precios', faq: 'Preguntas', place: 'Dirección' },
    result: { hours: 'Abierto hasta las 18:00', price: 'Pan de centeno 6,40 €', faq: '¿Puedo reservar?', place: 'Calle Ejemplo 12' },
    answer: { hours: 'Hoy abre hasta las 18:00.', price: 'Un pan de centeno cuesta 6,40 €.', faq: 'Puedes reservar hasta las 18:00 para la mañana siguiente.', place: 'Está en la calle Ejemplo 12.' },
  },
} as const

/* Dieselbe Bäckerei wie im Projekt-Wähler. Jede Angabe, die auf der Website
   steht, taucht im Suchergebnis und in der KI-Antwort auf. Fehlt sie, fehlt sie dort. */
export function SearchLab({ lang }: { lang: HdLang }) {
  const t = SEARCH[lang]
  const [root, seen] = useSeen()
  const [view, setView] = useState(0)
  const [on, setOn] = useState<Fact[]>([])
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (!seen || touched) return
    if (calm()) { setOn(FACTS); return }
    if (on.length === FACTS.length) return
    const timer = setTimeout(() => setOn(FACTS.slice(0, on.length + 1)), on.length ? 750 : 900)
    return () => clearTimeout(timer)
  }, [seen, touched, on])

  const toggle = (fact: Fact) => { setTouched(true); setOn(list => FACTS.filter(f => (f === fact ? !list.includes(f) : list.includes(f)))) }

  return (
    <div ref={root} className={s.lab}>
      <div className={s.head}>
        <span>{t.example}</span>
        <div className={s.tabs} role="group" aria-label={t.view} data-view={view}>
          {t.tabs.map((label, i) => <button key={label} type="button" aria-pressed={view === i} onClick={() => { setTouched(true); setView(i) }}>{label}</button>)}
        </div>
      </div>
      <div className={s.screen} aria-live={touched ? 'polite' : 'off'}>
        {view === 0 ? <div key="search" className={s.view}>
          <div className={s.query}><Search size={18} strokeWidth={2.4} aria-hidden />{t.query}</div>
          <div className={s.result}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <picture><source srcSet="/studio/beispiele/laib.avif" type="image/avif" /><img src="/studio/beispiele/laib.webp" alt="" width={480} height={480} loading="lazy" decoding="async" /></picture>
            <div><small>backstube-morgenrot</small><b>{t.title}</b><span>{t.kind}</span></div>
            <div className={s.facts}>
              {(['hours', 'price', 'place', 'faq'] as Fact[]).map(fact => { const Icon = ICONS[fact]; return <span key={fact} className={s.row} data-on={on.includes(fact) || undefined}><span><Icon size={17} strokeWidth={2.2} aria-hidden />{t.result[fact]}</span></span> })}
            </div>
          </div>
        </div> : <div key="ai" className={s.view}>
          <p className={s.ask}>{t.ask}</p>
          <div className={s.answer}>
            <Sparkles size={20} aria-hidden />
            <p>{t.start} {on.length ? on.map(fact => <span key={fact} className={s.said}>{t.answer[fact]} </span>) : <span className={s.said}>{t.thin}</span>}</p>
            <small>{t.source}</small>
          </div>
        </div>}
      </div>
      <div className={s.control} role="group" aria-label={t.prompt}>
        <span>{t.prompt}</span>
        {FACTS.map(fact => { const Icon = ICONS[fact]; return (
          <button key={fact} type="button" role="switch" aria-checked={on.includes(fact)} data-fact={fact} onClick={() => toggle(fact)}><Icon size={20} strokeWidth={2.2} aria-hidden />{t.facts[fact]}<i aria-hidden /></button>
        ) })}
      </div>
    </div>
  )
}

const FLOW = {
  de: { example: 'Erfundenes Beispiel', from: 'Mira Beispiel', mail: 'Könnt ihr nächste Woche meine Küche ausmessen?', read: 'L.U.K.A.S. sucht einen freien Termin', plan: 'Vorschlag für Mira', slots: ['Donnerstag, 10:00 Uhr', 'Donnerstag, 14:30 Uhr', 'Freitag, 9:00 Uhr'], ok: 'Freigeben', other: 'Andere Zeit', done: 'Eingetragen und beantwortet', cal: 'Aufmaß bei Mira', reply: 'Hallo Mira, wir kommen gern. Passt dir das?', again: 'Noch einmal', wait: 'Ohne deine Freigabe geht nichts raus.' },
  en: { example: 'Fictional example', from: 'Mira Example', mail: 'Could you measure my kitchen next week?', read: 'L.U.K.A.S. looks for a free slot', plan: 'Suggestion for Mira', slots: ['Thursday, 10:00 am', 'Thursday, 2:30 pm', 'Friday, 9:00 am'], ok: 'Approve', other: 'Another time', done: 'Booked and answered', cal: 'Measuring at Mira’s', reply: 'Hello Mira, we would love to. Does that suit you?', again: 'Once more', wait: 'Nothing goes out without your approval.' },
  es: { example: 'Ejemplo ficticio', from: 'Mira Ejemplo', mail: '¿Podéis medir mi cocina la próxima semana?', read: 'L.U.K.A.S. busca un hueco libre', plan: 'Propuesta para Mira', slots: ['Jueves, 10:00', 'Jueves, 14:30', 'Viernes, 9:00'], ok: 'Aprobar', other: 'Otra hora', done: 'Anotado y respondido', cal: 'Medición en casa de Mira', reply: 'Hola, Mira. Iremos encantados. ¿Te viene bien?', again: 'Otra vez', wait: 'Nada se envía sin tu aprobación.' },
} as const

/* Eine Anfrage, ein Vorschlag, eine Entscheidung. Ab der Freigabe wartet der
   Ablauf auf den Besucher, genau wie im echten Betrieb. */
export function FlowLab({ lang }: { lang: HdLang }) {
  const t = FLOW[lang]
  const [root, seen] = useSeen()
  const [step, setStep] = useState(0)
  const [slot, setSlot] = useState(0)

  useEffect(() => {
    if (!seen || step >= 2) return
    if (calm()) { setStep(2); return }
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 900 : 1700)
    return () => clearTimeout(timer)
  }, [seen, step])

  return (
    <div ref={root} className={s.lab} data-step={step}>
      <div className={s.head}><span>{t.example}</span>{step === 3 && <button type="button" className={s.again} onClick={() => { setSlot(0); setStep(0) }}><RotateCcw size={16} strokeWidth={2.4} aria-hidden />{t.again}</button>}</div>
      <div className={s.flow}>
        <div className={s.mail}><i><Mail size={20} strokeWidth={2.2} aria-hidden /></i><p><b>{t.from}</b>{t.mail}</p></div>
        <div className={s.worker}>
          <Robot face={step === 3 ? 'delighted' : step === 2 ? 'happy' : 'neutral'} mood={step === 1 ? 'thinking' : 'idle'} gaze={false} />
          <p aria-live="polite">{step === 3 ? t.done : step === 2 ? t.wait : t.read}</p>
        </div>
        {step < 3 ? <div className={s.plan} data-on={step === 2 || undefined} inert={step < 2}>
          <small>{t.plan}</small><b>{t.slots[slot]}</b>
          <div><button type="button" onClick={() => setStep(3)}>{t.ok}</button><button type="button" onClick={() => setSlot((slot + 1) % t.slots.length)}>{t.other}</button></div>
        </div> : <div className={s.sent}>
          <div><CalendarCheck size={24} strokeWidth={2.2} aria-hidden /><p><b>{t.slots[slot]}</b>{t.cal}</p></div>
          <div><Check size={24} strokeWidth={2.6} aria-hidden /><p>{t.reply}</p></div>
        </div>}
      </div>
    </div>
  )
}
