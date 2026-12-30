'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { FILM_CREDIT, film as filmById, type FilmId } from '@/lib/films'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { TinyFace } from './play/robot'
import s from './film-gallery.module.css'

const COPY = {
  de: { play: 'Film abspielen', pause: 'Film anhalten', mute: 'Ton aus', sound: 'Ton an', full: 'Vollbild', scenes: 'Szenen', from: 'Ab hier abspielen', choose: 'Film auswählen', spoken: { de: 'Deutsch', en: 'Englisch' } },
  en: { play: 'Play film', pause: 'Pause film', mute: 'Sound off', sound: 'Sound on', full: 'Full screen', scenes: 'Scenes', from: 'Play from here', choose: 'Choose film', spoken: { de: 'German', en: 'English' } },
  es: { play: 'Reproducir', pause: 'Pausar', mute: 'Quitar sonido', sound: 'Activar sonido', full: 'Pantalla completa', scenes: 'Escenas', from: 'Reproducir desde aquí', choose: 'Elegir video', spoken: { de: 'Alemán', en: 'Inglés' } },
}
const clock = (n: number) => `${Math.floor(n / 60)}:${String(Math.round(n % 60)).padStart(2, '0')}`

/* Filme im Hochformat. Vor dem Abspielen blättert die Karte durch ihre Szenen,
   geladen wird der Film erst beim Antippen. */
export function FilmGallery({ lang, order, heading, id }: { lang: HdLang; order: FilmId[]; heading: ReactNode; id: string }) {
  const t = COPY[lang]
  const credit = FILM_CREDIT[lang]
  const films = order.map(filmById)
  const root = useRef<HTMLElement>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const bars = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)
  const [scene, setScene] = useState(0)
  const [started, setStarted] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [held, setHeld] = useState(false)
  const film = films[current]
  const count = film.scenes.length
  const showing = started === current

  useEffect(() => {
    const el = root.current
    if (!el) return
    const load = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); load.disconnect() } }, { rootMargin: '500px 0px' })
    const view = new IntersectionObserver(([entry]) => { setInView(entry.isIntersecting); if (!entry.isIntersecting) videos.current.forEach(v => v?.pause()) }, { threshold: 0.15 })
    load.observe(el); view.observe(el)
    return () => { load.disconnect(); view.disconnect() }
  }, [])

  // Das Standbild blättert, bis jemand abspielt oder selbst blättert.
  useEffect(() => {
    if (!inView || showing || held || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setScene(n => (n + 1) % count), 1300)
    return () => clearInterval(timer)
  }, [inView, showing, held, count, current])

  // Fortschritt je Szene, wie bei Storys.
  useEffect(() => {
    if (!playing) return
    let frame = 0
    const tick = () => {
      const now = videos.current[current]?.currentTime ?? 0
      film.scenes.forEach(({ at }, i) => {
        const end = film.scenes[i + 1]?.at ?? film.seconds
        ;(bars.current?.children[i] as HTMLElement | undefined)?.style.setProperty('--done', String(Math.min(1, Math.max(0, (now - at) / (end - at)))))
      })
      const live = film.scenes.findLastIndex(({ at }) => now + 0.05 >= at)
      setScene(old => (live < 0 ? old : live))
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [playing, current, film])

  const start = (index: number, at?: number) => {
    const video = videos.current[index]
    if (!video) return
    videos.current.forEach((v, i) => { if (i !== index) v?.pause() })
    if (at !== undefined) video.currentTime = at
    video.muted = muted
    setStarted(index)
    void video.play().catch(() => {})
  }
  const toggle = () => { const video = videos.current[current]; if (!video) return; if (video.paused) start(current); else video.pause() }
  const choose = (index: number) => { videos.current.forEach(v => v?.pause()); setStarted(null); setPlaying(false); setScene(0); setHeld(false); setCurrent(index) }
  const fullscreen = () => {
    const video = videos.current[current] as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (video?.requestFullscreen) void video.requestFullscreen().catch(() => {})
    else video?.webkitEnterFullscreen?.()
  }
  const flip = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || showing) return
    const box = event.currentTarget.getBoundingClientRect()
    setHeld(true)
    setScene(Math.min(count - 1, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * count))))
  }

  return (
    <section ref={root} id={id} className={`wrap ${s.section}`} data-track-section={id} style={{ '--tone': film.tone } as CSSProperties}>
      <div className={s.room}>
        <div className={s.heading}>{heading}</div>
        <div className={s.deck}>
          {films.map((item, i) => (
            <article key={item.id} className={s.card} data-place={(i - current + films.length) % films.length} onPointerMove={i === current ? flip : undefined} onPointerLeave={() => setHeld(false)}
              style={{ '--count': item.scenes.length, '--scene': i === current ? scene : 0, '--sheet': near ? `url(${item.sheet})` : 'none' } as CSSProperties}>
              <video ref={el => { videos.current[i] = el }} src={item.src} poster={near ? item.poster : undefined} preload="none" playsInline width={720} height={1280} aria-label={item.title[lang]} tabIndex={-1}
                onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setStarted(null); setScene(0) }} />
              <div className={s.still} hidden={started === i} aria-hidden />
              {i === current ? <>
                <span ref={bars} className={s.bars} data-on={showing || undefined} aria-hidden>{item.scenes.map(({ at }, n) => <i key={at} style={{ flexGrow: (item.scenes[n + 1]?.at ?? item.seconds) - at }} />)}</span>
                <button type="button" className={s.play} data-playing={playing || undefined} onClick={toggle} aria-label={`${playing ? t.pause : t.play}: ${item.title[lang]}`} data-track-id={`film-${item.id}`}>
                  <span>{playing ? <Pause size={30} fill="currentColor" strokeWidth={0} aria-hidden /> : <Play size={34} fill="currentColor" strokeWidth={0} aria-hidden />}</span>
                </button>
                {showing && <div className={s.tools}>
                  <button type="button" onClick={() => { const video = videos.current[i]; if (video) video.muted = !muted; setMuted(!muted) }} aria-label={muted ? t.sound : t.mute}>{muted ? <VolumeX size={20} aria-hidden /> : <Volume2 size={20} aria-hidden />}</button>
                  <button type="button" onClick={fullscreen} aria-label={t.full}><Maximize size={19} aria-hidden /></button>
                </div>}
              </> : <button type="button" className={s.pick} onClick={() => choose(i)} tabIndex={-1} aria-hidden />}
            </article>
          ))}
        </div>
        <div className={s.info}>
          <div className={s.choice} role="group" aria-label={t.choose}>{films.map((item, i) => <button key={item.id} type="button" aria-pressed={i === current} onClick={() => { if (i !== current) choose(i) }}>{item.title[lang]}</button>)}</div>
          <p key={film.id} className={s.about}>{film.text[lang]} <small>{clock(film.seconds)}, {t.spoken[film.spoken]}</small></p>
          <p className={s.credit}>
            <svg viewBox="0 0 64 56" aria-hidden><rect x="1" y="3" width="62" height="50" rx="21" fill="#f1f3ea" /><TinyFace x={6} y={10} w={52} face="happy" /></svg>
            <span>{credit.role}<strong>L.U.K.A.S.</strong><small>{credit.by}</small></span>
          </p>
          <div className={s.scenes} role="group" aria-label={t.scenes}>
            {film.scenes.map(({ at, label }, i) => (
              <button key={at} type="button" aria-current={scene === i || undefined} aria-label={`${label[lang]}. ${t.from}`} onClick={() => { setScene(i); start(current, at) }}
                style={{ '--count': count, '--scene': i, '--sheet': near ? `url(${film.sheet})` : 'none' } as CSSProperties}><i aria-hidden /><span>{label[lang]}</span></button>
            ))}
          </div>
          {film.note && <p className={s.note}>{film.note.text[lang]} <Link href={localizedPath(lang, film.note.href)} data-track-id={`film-note-${film.id}`}>{film.note.link[lang]}</Link></p>}
        </div>
      </div>
    </section>
  )
}
