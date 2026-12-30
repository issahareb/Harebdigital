'use client'

import { useEffect, useReducer, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUp, ArrowUpRight, Check, Inbox, MessageCircle, Plus, SlidersHorizontal, SquarePen, TextAlignJustify } from 'lucide-react'
import { PlaybackIcon } from '@/components/control-icons'
import { Robot, type Face } from '@/components/play/robot'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { finished, perform, STORY, type Act, type Item } from './phone-story'
import s from './phone-scene.module.css'

const COPY = {
  de: {
    title: 'jetzt fürs iPhone.', lead: 'Schreib ihm von unterwegs, schick ein Foto, lies seine Meldungen. Was nach außen geht, gibst du mit einem Tipp frei. Und mit einem Tipp hältst du ihn an.',
    status: 'Bald im App Store', link: 'Mehr zur App', needs: 'Für iPhones ab iOS 17. Die App verbindet sich mit deinem eigenen L.U.K.A.S. Zum Ausprobieren gibt es eine Demo ohne Server.',
    scene: 'L.U.K.A.S. tippt auf seinem iPhone und schaut zwischendurch hoch. Daneben zeigt ein zweites iPhone, wie seine Antwort in der App ankommt.', note: 'Beispiel mit erfundenen Namen.',
    chat: 'Neues Gespräch', field: 'Nachricht an Lukas', tabs: ['Chat', 'Posteingang', 'Lukas'], allow: 'Erlauben', deny: 'Ablehnen', allowed: 'Erlaubt', stop: 'Animation anhalten', play: 'Animation abspielen',
  },
  en: {
    title: 'now on iPhone.', lead: 'Text him on the go, send a photo, read what he reports. Whatever leaves the house, you approve with a tap. And one tap stops him.',
    status: 'Coming to the App Store', link: 'More about the app', needs: 'For iPhones with iOS 17 or later. The app connects to your own L.U.K.A.S. A demo without a server lets you try it.',
    scene: 'L.U.K.A.S. types on his iPhone and looks up now and then. Beside him, a second iPhone shows his answer arriving in the app.', note: 'Example with invented names.',
    chat: 'New conversation', field: 'Message Lukas', tabs: ['Chat', 'Inbox', 'Lukas'], allow: 'Allow', deny: 'Decline', allowed: 'Allowed', stop: 'Pause the animation', play: 'Play the animation',
  },
  es: {
    title: 'ahora en el iPhone.', lead: 'Escríbele desde donde estés, mándale una foto, lee sus avisos. Lo que sale hacia fuera lo apruebas con un toque. Y con un toque lo detienes.',
    status: 'Pronto en el App Store', link: 'Más sobre la app', needs: 'Para iPhone con iOS 17 o posterior. La app se conecta a tu propio L.U.K.A.S. Para probarla hay una demo sin servidor.',
    scene: 'L.U.K.A.S. escribe en su iPhone y levanta la vista de vez en cuando. Al lado, otro iPhone muestra cómo llega su respuesta a la app.', note: 'Ejemplo con nombres inventados.',
    chat: 'Nueva conversación', field: 'Mensaje a Lukas', tabs: ['Chat', 'Bandeja', 'Lukas'], allow: 'Permitir', deny: 'Rechazar', allowed: 'Permitido', stop: 'Pausar la animación', play: 'Reproducir la animación',
  },
} satisfies Record<HdLang, unknown>

const FACE: Record<Act, Face> = { type: 'neutral', read: 'neutral', look: 'happy', across: 'neutral', think: 'puzzled', joy: 'delighted', photo: 'wink', rest: 'happy' }

/** Lässt das Gespräch laufen, solange der Bereich zu sehen ist und niemand es angehalten hat. */
function useScene(lang: HdLang, stopped: boolean) {
  const ref = useRef<HTMLElement>(null)
  const [act, setAct] = useState<Act>('type')
  const [thinking, setThinking] = useState(false)
  const [moves, setMoves] = useState(false)
  const [items, change] = useReducer((now: Item[], next: Item | null) => !next ? [] : now.some(item => item.id === next.id) ? now.map(item => item.id === next.id ? next : item) : [...now, next], lang, finished)
  const halted = useRef(stopped)
  const update = useRef(() => {})

  useEffect(() => { halted.current = stopped; update.current() }, [stopped])
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    if (calm.matches || !ref.current) return
    let timer = 0, left = 0, since = 0, seen = false, runs = false, started = false
    let done: (() => void) | undefined
    const go = () => { since = performance.now(); timer = window.setTimeout(() => { const next = done; done = undefined; next?.() }, left) }
    const wait = (ms: number) => new Promise<void>(resolve => { done = resolve; left = ms; if (runs) go() })
    const play = async () => {
      change(null)
      for (let i = 0; ; i++) await perform(STORY[lang][i % STORY[lang].length], { act: setAct, put: change, clear: () => change(null), thinking: setThinking, wait })
    }
    update.current = () => {
      const should = seen && !document.hidden && !halted.current
      if (should === runs) return
      runs = should
      if (!runs) { clearTimeout(timer); left -= performance.now() - since } else if (!started) { started = true; void play() } else if (done) go()
    }
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; update.current() }, { threshold: 0.3 })
    const hidden = () => update.current()
    observer.observe(ref.current)
    document.addEventListener('visibilitychange', hidden)
    setMoves(true)
    return () => { clearTimeout(timer); observer.disconnect(); document.removeEventListener('visibilitychange', hidden); update.current = () => {} }
  }, [lang])
  return { ref, act, items, thinking, moves }
}

/** L.U.K.A.S. tippt auf seinem iPhone, und auf dem großen daneben liest man mit. */
export function PhoneScene({ lang }: { lang: HdLang }) {
  const t = COPY[lang]
  const [stopped, setStopped] = useState(false)
  const { ref, act, items, thinking, moves } = useScene(lang, stopped)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => { const el = list.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [items, thinking])
  const subject = items.find(item => item.by === 'you')?.text ?? t.chat
  const TABS = [MessageCircle, Inbox, SlidersHorizontal]

  return (
    <section ref={ref} id="iphone" data-lukas className={s.scene} aria-labelledby="iphone-title" data-stopped={stopped || undefined}>
      <div className={s.inner}>
        <div className={s.copy}>
          <h2 id="iphone-title">L.U.K.A.S.<br />{t.title}</h2>
          <p className={s.lead}>{t.lead}</p>
          <div className={s.actions}>
            <span className={s.status}>{t.status}</span>
            <Link className="text-link" data-track-id="lukas-iphone" href={localizedPath(lang, '/lukas-app/')}>{t.link}<ArrowUpRight size={18} aria-hidden /></Link>
          </div>
          <p className={s.needs}>{t.needs}</p>
          <div className={s.foot}>
            {moves && <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? t.play : t.stop}><PlaybackIcon playing={!stopped} size={14} /></button>}
            <span>{t.note}</span>
          </div>
        </div>
        <div className={s.stage} role="img" aria-label={t.scene}>
          <div className={s.lukas} data-act={act}>
            <Robot face={FACE[act]} gaze={false} className={s.robot} />
            <div className={s.his}>
              <div className={s.back}>
                <span className={s.camera}><i /><i /><i /><b /></span>
                <span className={s.flash} />
              </div>
              {(['left', 'right'] as const).map(side => <span key={side} className={s.hand} data-side={side}><i /><i /><i /><i /></span>)}
            </div>
          </div>
          <div className={s.phone}>
            <div className={s.screen}>
              <div className={s.bar}><b>9:41</b><span className={s.island} /><Signs /></div>
              <div className={s.title}><i><TextAlignJustify /></i><b>{subject}</b><i><SquarePen /></i></div>
              <div className={s.list} ref={list}>
                {items.map(item => <Bubble key={item.id} item={item} t={t} />)}
                {thinking && <span className={s.dots}><i /><i /><i /></span>}
              </div>
              <div className={s.dock}>
                <div className={s.field}><Plus /><span>{t.field}</span><i><ArrowUp /></i></div>
                <div className={s.tabs}>{TABS.map((Icon, i) => <span key={t.tabs[i]} data-on={i === 0 || undefined}><Icon />{t.tabs[i]}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bubble({ item, t }: { item: Item; t: (typeof COPY)['de'] }) {
  if (item.by === 'you') return <div className={s.you}>{item.photo && <ShopPhoto />}{item.text}</div>
  if (!item.card) return <p className={s.said}>{item.text}</p>
  return (
    <div className={s.card} data-state={item.state}>
      <b>{item.card.title}</b>
      <span>{item.card.line}</span>
      {item.state === 'allowed' ? <em><Check />{t.allowed}</em> : <div><strong>{t.allow}</strong><u>{t.deny}</u></div>}
    </div>
  )
}

/** Empfang, WLAN und Akku der Statuszeile. */
function Signs() {
  return <svg viewBox="0 0 74 14" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
    <path d="M2 12v-1.2M6.6 12V8.4M11.2 12V5.8M15.8 12V3" strokeWidth="3" />
    <path d="M27 5.4a9.6 9.6 0 0 1 13 0M29.5 8.2a5.9 5.9 0 0 1 8 0" strokeWidth="2.2" /><circle cx="33.5" cy="11.3" r="1.5" fill="currentColor" stroke="none" />
    <rect x="47.5" y="1.5" width="22" height="11" rx="3.6" strokeOpacity=".4" /><rect x="49.3" y="3.3" width="15" height="7.4" rx="2" fill="currentColor" stroke="none" /><path d="M72.3 5.5v3" strokeOpacity=".4" strokeWidth="1.6" />
  </svg>
}

/** Ein Laden bei Sonnenschein, wie ihn jemand schnell fotografiert. */
function ShopPhoto() {
  return <svg className={s.photo} viewBox="0 0 200 132" aria-hidden="true">
    <rect width="200" height="132" fill="#8fd3ff" /><circle cx="166" cy="26" r="13" fill="#ffd21f" /><path d="M0 108h200v24H0z" fill="#d9dccd" />
    <rect x="38" y="34" width="124" height="78" rx="4" fill="#fdf6e8" /><rect x="50" y="66" width="62" height="38" rx="3" fill="#2f4636" /><path d="M56 104 82 66h14L70 104Z" fill="#fff" opacity=".14" />
    <circle cx="66" cy="96" r="8" fill="#ff8ec7" /><circle cx="81" cy="93" r="9" fill="#ff6a3d" /><circle cx="96" cy="96" r="8" fill="#c9f158" />
    <rect x="122" y="66" width="28" height="46" rx="3" fill="#ff6a3d" /><circle cx="144" cy="90" r="2" fill="#fff" />
    <path d="M34 44h132l-7 18H41Z" fill="#c9f158" /><path d="M34 44h22l-1 18H41Zm44 0h22v18H78Zm44 0h22l3 18h-24Z" fill="#fff" /><rect x="72" y="22" width="56" height="16" rx="8" fill="#12180f" /><path d="M84 30h32" stroke="#c9f158" strokeWidth="4" strokeLinecap="round" />
  </svg>
}
