'use client'

import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import type { StudioCopy } from '@/lib/studio-copy'
import { localizedPath } from '@/lib/locale'
import { PlaybackIcon } from '../control-icons'
import { Robot, type Face, type Mood } from './robot'
import { Toy } from './toys'
import { SHIFT } from './shift-copy'
import { TASKS, giveTask, type TaskId } from './shift-flow'
import { useJourney } from './journey'
import s from './hero.module.css'

const COPY = {
  de: {
    demo: 'Demo starten', hello: 'Gib mir was zu tun!', hint: 'Antippen', drag: ' oder rüberziehen', take: 'Mach ich!',
    want: { mail: 'Oh, Post für mich?', offers: 'Zwei Angebote? Her damit.', call: 'Soll ich rangehen?', post: 'Schickes Foto!' },
    poke: ['Hihi, das kitzelt.', 'Noch mal?', 'Ich hab auch Arbeit, weißt du.', 'So. Jetzt gib mir lieber was zu tun.'], pokeLabel: 'L.U.K.A.S. anstupsen', give: 'L.U.K.A.S. geben',
  },
  en: {
    demo: 'Try the demo', hello: 'Give me something to do!', hint: 'Tap one', drag: ' or drag it over', take: 'On it!',
    want: { mail: 'Ooh, mail for me?', offers: 'Two quotes? Hand them over.', call: 'Shall I get that?', post: 'Nice photo!' },
    poke: ['Hihi, that tickles.', 'Again?', 'I do have work, you know.', 'Right. Give me a job instead.'], pokeLabel: 'Poke L.U.K.A.S.', give: 'Give to L.U.K.A.S.',
  },
  es: {
    demo: 'Probar la demo', hello: '¡Dame algo que hacer!', hint: 'Toca uno', drag: ' o arrástralo', take: '¡Voy!',
    want: { mail: '¡Oh! ¿Correo para mí?', offers: '¿Dos ofertas? Dámelas.', call: '¿Contesto yo?', post: '¡Qué foto!' },
    poke: ['Ji, ji, cosquillas.', '¿Otra vez?', 'Oye, que tengo trabajo.', 'Venga, dame un encargo.'], pokeLabel: 'Dar un toque a L.U.K.A.S.', give: 'Dar a L.U.K.A.S.',
  },
}
type HeroCopy = Pick<StudioCopy, 'headline' | 'kicker' | 'intro' | 'project' | 'motionOff' | 'motionOn'>
type Drag = { id: TaskId; x: number; y: number; moved: boolean }

export function PlayHero({ lang, copy: t }: { lang: HdLang; copy: HeroCopy }) {
  const c = COPY[lang]
  const [eaten, setEaten] = useState<TaskId | null>(null)
  const [chew, setChew] = useState(false)
  const [wanted, setWanted] = useState<TaskId | null>(null)
  const [pokes, setPokes] = useState(0)
  const [still, setStill] = useState(false)
  const [canMove, setCanMove] = useState(false)
  const [landing, setLanding] = useState(false)
  const head = useRef<HTMLButtonElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setCanMove(!preference.matches)
    sync()
    preference.addEventListener('change', sync)
    return () => { preference.removeEventListener('change', sync); timers.current.forEach(clearTimeout) }
  }, [])

  // In der Karte angekommen, zwinkert er einmal.
  const land = useCallback((landed: boolean) => {
    setLanding(landed)
    if (landed) later(() => setLanding(false), 1100)
  }, [])
  useJourney(track, land)

  /* Der Gegenstand fliegt von dort, wo er gerade ist, in den Mund. */
  const feed = useCallback((id: TaskId, toy: HTMLElement) => {
    if (eaten) return
    const face = head.current!.getBoundingClientRect()
    const box = toy.getBoundingClientRect()
    toy.style.setProperty('--tx', `${face.left + face.width * .51 - box.left - box.width / 2}px`)
    toy.style.setProperty('--ty', `${face.top + face.height * .73 - box.top - box.height / 2}px`)
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    setPokes(0)
    setWanted(null)
    setEaten(id)
    const open = () => {
      giveTask(id)
      document.getElementById('demo')?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' })
    }
    if (calm) { open(); setEaten(null); return }
    later(() => setChew(true), 520)
    later(open, 1250)
    later(() => { setChew(false); setEaten(null); toy.style.removeProperty('translate') }, 2300)
  }, [eaten])

  const down = (event: PointerEvent<HTMLButtonElement>, id: TaskId) => {
    // Am Handy bleibt Wischen Wischen. Dort reicht Antippen.
    if (event.pointerType === 'touch' || event.button !== 0 || eaten) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id, x: event.clientX, y: event.clientY, moved: false }
  }
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d) return
    const dx = event.clientX - d.x, dy = event.clientY - d.y
    if (!d.moved && Math.hypot(dx, dy) < 6) return
    d.moved = true
    event.currentTarget.dataset.dragging = 'true'
    event.currentTarget.style.translate = `${dx}px ${dy}px`
  }
  const up = (event: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    drag.current = null
    const toy = event.currentTarget
    delete toy.dataset.dragging
    if (!d?.moved) return
    const box = head.current!.getBoundingClientRect()
    const hit = event.type === 'pointerup' && event.clientX > box.left && event.clientX < box.right && event.clientY > box.top && event.clientY < box.bottom
    if (hit) feed(d.id, toy)
    else toy.style.translate = ''
    toy.dataset.dragged = 'true'
    setTimeout(() => delete toy.dataset.dragged, 0)
  }

  const face: Face = eaten ? (chew ? 'delighted' : 'hungry') : pokes ? (pokes % 4 === 3 ? 'puzzled' : 'delighted') : wanted ? 'surprised' : landing ? 'wink' : 'happy'
  const mood: Mood = chew ? 'chewing' : 'idle'
  const says = eaten ? c.take : pokes ? c.poke[(pokes - 1) % c.poke.length] : wanted ? c.want[wanted] : c.hello
  let word = 0
  return (
    <section className={s.hero} data-play-hero data-still={still || undefined} aria-labelledby="hero-title">
      <div className={s.inner}>
        <div className={s.copy}>
          <p className={s.kicker}>{t.kicker}</p>
          <h1 id="hero-title">
            {t.headline.map((line, row) => <span key={line} className={s.line}>{line.split(' ').map((w, i) => <Fragment key={w}>{i > 0 && ' '}<span className={s.word}><span style={{ '--w': word++ } as CSSProperties}>{w}</span></span></Fragment>)}{row === 0 && ' '}</span>)}
          </h1>
          <p className={s.intro}>
            {t.intro.split('L.U.K.A.S.').map((part, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <Link href={localizedPath(lang, '/lukas/')} className="underline underline-offset-4" data-track-id="hero-lukas-product">L.U.K.A.S.</Link>
                )}
                {part}
              </Fragment>
            ))}
          </p>
          <div className={s.actions}>
            <a className={s.primary} href="#demo" data-track-id="hero-lukas-demo">{c.demo}<ArrowDown size={20} aria-hidden /></a>
            <Link className={s.secondary} href={localizedPath(lang, '/kontakt/')} prefetch={false} data-track-id="hero-project">{t.project}<ArrowUpRight size={18} aria-hidden /></Link>
          </div>
        </div>

        <div className={s.counter}>
          <p className={s.bubble} key={says} aria-live="polite">{says}</p>
          <div ref={track} className={s.track}>
            <div className={s.stick}>
              <div className={s.ride}>
                <button type="button" ref={head} className={s.head} data-landing={landing || undefined} aria-label={c.pokeLabel} onClick={() => setPokes(n => n + 1)}>
                  <Robot face={face} mood={mood} />
                </button>
              </div>
            </div>
          </div>
          <span className={s.hand} data-side="left" aria-hidden><i /><i /><i /></span>
          <span className={s.hand} data-side="right" aria-hidden><i /><i /><i /></span>
          <div className={s.toys}>
            {TASKS.map((id, i) => (
              <button type="button" key={id} className={s.toy} style={{ '--i': i } as CSSProperties} data-eaten={eaten === id || undefined} data-track-id={`hero-toy-${id}`}
                aria-label={`${SHIFT[lang].task[id].name}: ${c.give}`}
                onPointerDown={event => down(event, id)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                onPointerEnter={() => setWanted(id)} onPointerLeave={() => setWanted(null)} onFocus={() => setWanted(id)} onBlur={() => setWanted(null)}
                onClick={event => { if (!event.currentTarget.dataset.dragged) feed(id, event.currentTarget) }}>
                <Toy id={id} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={s.edge} data-counter-edge>
        <span>{c.hint}<span className={s.drag}>{c.drag}</span></span>
        {canMove && <button type="button" className={s.pause} aria-label={still ? t.motionOn : t.motionOff} onClick={() => setStill(!still)}><PlaybackIcon playing={!still} size={14} /></button>}
      </div>
    </section>
  )
}
