'use client'

import { useEffect, useId, useRef, type CSSProperties } from 'react'
import './robot.css'

/* L.U.K.A.S. in groß. Dieselbe Figur wie im Chat-Knopf und im Dashboard, hier
   mit Glas, Licht und Augen, die dem Zeiger folgen. Alle Münder benutzen
   dieselben Pfadbefehle, damit einer in den anderen übergehen kann. */
const FACES = {
  neutral: { eyes: [1, 1], brows: '', mouth: 'M34 52Q41 55 48 52Q41 55 34 52Z' },
  happy: { eyes: [0.8, 0.8], brows: '', mouth: 'M32 50Q40 62 49 49Q42 53 32 50Z' },
  sad: { eyes: [0.78, 0.78], brows: 'M24 33L34 29M46 29L56 33', mouth: 'M34 56Q41 48 48 56Q41 48 34 56Z' },
  angry: { eyes: [0.58, 0.58], brows: 'M24 30L35 35M45 35L56 30', mouth: 'M34 55Q40 50 48 54Q40 50 34 55Z' },
  puzzled: { eyes: [0.5, 0.95], brows: 'M24 33L34 34M46 29Q51 25 56 29', mouth: 'M34 54Q39 51 48 53Q42 57 34 54Z' },
  surprised: { eyes: [1.15, 1.15], brows: 'M24 30Q29 26 34 29M46 29Q51 26 56 30', mouth: 'M37 53.5Q41 45 45 53.5Q41 62 37 53.5Z' },
  hungry: { eyes: [1.1, 1.1], brows: '', mouth: 'M31 50Q40 40 50 50Q40 70 31 50Z' },
  sleepy: { eyes: [0.16, 0.16], brows: '', mouth: 'M37 54Q41 53 45 54Q41 53 37 54Z' },
  wink: { eyes: [1, 0.13], brows: 'M46 31Q51 28 55 31', mouth: 'M32 50Q40 62 49 49Q42 53 32 50Z' },
  delighted: { eyes: [0.1, 0.1], brows: '', mouth: 'M31 49Q40 65 50 49Q41 52 31 49Z' },
} satisfies Record<string, { eyes: [number, number]; brows: string; mouth: string }>

export type Face = keyof typeof FACES
export type Mood = 'idle' | 'speaking' | 'thinking' | 'chewing'
const FILLED = new Set<Face>(['happy', 'wink', 'delighted', 'hungry', 'surprised'])

export function Robot({ className = '', face = 'neutral', mood = 'idle', gaze = true }: { className?: string; face?: Face; mood?: Mood; gaze?: boolean }) {
  const f = FACES[face]
  const ref = useRef<HTMLSpanElement>(null)
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const paint = (name: string) => `url(#${id}${name})`
  const joy = face === 'delighted'

  // Der Blick schreibt nur zwei CSS-Variablen: React rendert dafür nicht neu.
  useEffect(() => {
    if (!gaze || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const look = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const box = el.getBoundingClientRect()
        if (box.bottom < -200 || box.top > innerHeight + 200) return
        const dx = event.clientX - box.left - box.width / 2
        const dy = event.clientY - box.top - box.height * 0.52
        const distance = Math.hypot(dx, dy) || 1
        const pull = Math.min(1, distance / Math.max(180, box.width * 0.7))
        el.style.setProperty('--gaze-x', ((dx / distance) * pull).toFixed(3))
        el.style.setProperty('--gaze-y', ((dy / distance) * pull).toFixed(3))
      })
    }
    window.addEventListener('pointermove', look, { passive: true })
    window.addEventListener('pointerdown', look, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', look)
      window.removeEventListener('pointerdown', look)
    }
  }, [gaze])

  return (
    <span ref={ref} className={`robot ${className}`} data-mood={mood} data-face={face} aria-hidden="true">
      <svg viewBox="0 0 80 72" fill="none" focusable="false">
        <defs>
          <linearGradient id={`${id}shell`} x1="26" y1="14" x2="50" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" /><stop offset=".55" stopColor="#f1f3ea" /><stop offset="1" stopColor="#c7cdb9" />
          </linearGradient>
          <linearGradient id={`${id}visor`} x1="28" y1="26" x2="48" y2="62" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2b3125" /><stop offset=".5" stopColor="#141a11" /><stop offset="1" stopColor="#090c08" />
          </linearGradient>
          <linearGradient id={`${id}glass`} x1="22" y1="28" x2="44" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}ear`} x1="0" y1="35" x2="0" y2="53" gradientUnits="userSpaceOnUse">
            <stop className="robot-ear" stopColor="#3a4233" /><stop className="robot-ear" offset="1" stopColor="#171d13" />
          </linearGradient>
          <radialGradient id={`${id}glow`}><stop stopColor="var(--robot-accent)" stopOpacity=".45" /><stop offset="1" stopColor="var(--robot-accent)" stopOpacity="0" /></radialGradient>
          <clipPath id={`${id}clip`}><rect x="15" y="27" width="50" height="33" rx="14" /></clipPath>
        </defs>
        <g className="robot-head">
          <path className="robot-antenna" d="M42 17 46 9" stroke="#171d13" strokeWidth="2.2" strokeLinecap="round" />
          <circle className="robot-lamp" cx="47" cy="7.4" r="4" fill="var(--robot-lamp, #ff6a3d)" />
          <circle cx="45.7" cy="6.1" r="1.2" fill="#fff" opacity=".75" />
          <rect x="3.6" y="35" width="8.4" height="18" rx="4.2" fill={paint('ear')} />
          <rect x="68" y="35" width="8.4" height="18" rx="4.2" fill={paint('ear')} />
          <rect x="9" y="17" width="62" height="51" rx="23" fill={paint('shell')} />
          <path d="M19 27c8-7 31-8 42-1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="13.6" y="25.6" width="52.8" height="35.8" rx="15.4" fill="#d9decd" />
          <rect x="15" y="27" width="50" height="33" rx="14" fill={paint('visor')} />
          <g clipPath={paint('clip')}>
            <g className="robot-look">
              <g fill="var(--robot-accent)">
                {f.eyes.map((height, i) => (
                  <g key={i} transform={`translate(${i === 0 ? 29 : 51} 40)`}>
                    <circle r="12" fill={paint('glow')} />
                    <path className="robot-arc" data-on={joy || undefined} d="M-6.2 3.4Q0-7.4 6.2 3.4" fill="none" stroke="var(--robot-accent)" strokeWidth="3.6" strokeLinecap="round" />
                    <g className="robot-lid" data-off={joy || undefined} style={{ transform: `scaleY(${height})` }}>
                      <rect className="robot-eye" x="-4.7" y="-6.2" width="9.4" height="12.4" rx="4.7" />
                      {height > 0.5 && <circle cx="-1.4" cy="-2.7" r="1.3" fill="#fbffe9" />}
                    </g>
                  </g>
                ))}
              </g>
              <g stroke="var(--robot-accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                {f.brows && <path d={f.brows} />}
                {mood !== 'speaking' && <path className="robot-mouth" d={f.mouth} fill={FILLED.has(face) ? 'var(--robot-accent)' : 'none'} style={{ d: `path("${f.mouth}")` } as CSSProperties} />}
              </g>
              <ellipse className="robot-talk" cx="41" cy="53" rx="5" ry="3.6" fill="var(--robot-accent)" />
            </g>
            <path className="robot-shine" d="M15 27h31C36 33 27 42 23 60H15Z" fill={paint('glass')} />
          </g>
          <path d="M36 64.6h.1M40 64.6h.1M44 64.6h.1" stroke="#7f8872" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      </svg>
    </span>
  )
}

/* Nur das Gesicht, für kleine Grafiken: ein Visier mit Augen und Mund. */
export function TinyFace({ x, y, w = 60, face = 'neutral', className }: { x: number; y: number; w?: number; face?: Face; className?: string }) {
  const f = FACES[face]
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 50})`} className={className}>
      <rect width="50" height="33" rx="14" fill="#12180f" />
      <g transform="translate(-15 -27)" data-face-parts>
        {f.eyes.map((height, i) => face === 'delighted'
          ? <path key={i} transform={`translate(${i ? 51 : 29} 40)`} d="M-6.2 3.4Q0-7.4 6.2 3.4" fill="none" stroke="#c9f158" strokeWidth="3.6" strokeLinecap="round" />
          : <rect key={i} x={i ? 46.3 : 24.3} y={40 - 6.2 * height} width="9.4" height={12.4 * height} rx={Math.min(4.7, 6.2 * height)} fill="#c9f158" />)}
        <g stroke="#c9f158" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill={FILLED.has(face) ? '#c9f158' : 'none'}>
          {f.brows && <path d={f.brows} fill="none" />}
          <path d={f.mouth} />
        </g>
      </g>
    </g>
  )
}
