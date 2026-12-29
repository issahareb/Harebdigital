'use client'

import { useEffect, useRef, useState } from 'react'
import type { HdLang } from '@/lib/hd-texte'
import styles from './product.module.css'

const motion = {
  de: ['Animation pausieren', 'Animation abspielen'],
  en: ['Pause animation', 'Play animation'],
  es: ['Pausar animación', 'Reproducir animación'],
}

export function Constellation({ lang }: { lang: HdLang }) {
  const surface = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [available, setAvailable] = useState(false)
  const resume = useRef<(() => void) | null>(null)
  const freeze = useRef(false)
  useEffect(() => {
    const canvas = surface.current!
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let draw: ReturnType<typeof import('./field').paintField>
    let inView = false,
      disposed = false,
      frame = 0,
      last = 0,
      time = 0
    let x = 0,
      y = 0,
      shift = 0,
      tx = 0,
      ty = 0,
      scroll = 0,
      boost = 0,
      previous = window.scrollY
    const animated = () => inView && !freeze.current && !media.matches && !document.hidden
    const render = () => draw?.(time, x, y, shift, boost, 0)
    const tick = (now: number) => {
      frame = 0
      if (!animated() || !draw) return
      const elapsed = now - last
      if (elapsed > (canvas.width < 850 ? 32 : 20)) {
        const dt = Math.min(elapsed / 1000, 0.08)
        last = now
        // Each scroll adds momentum. The animation settles back into its idle motion.
        boost *= Math.exp(-2.2 * dt)
        time += dt * (1 + boost * 3.2)
        const k = 1 - Math.exp(-5 * dt)
        x += (tx - x) * k
        y += (ty - y) * k
        shift += (scroll - shift) * k
        render()
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      if (animated() && draw) frame = requestAnimationFrame(tick)
    }
    const resize = () => {
      const side = Math.min(1060, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)))
      if (side && side !== canvas.width) {
        canvas.width = canvas.height = side
        render()
      }
    }
    const pointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !animated()) return
      const b = canvas.getBoundingClientRect()
      tx = ((e.clientX - b.left) / b.width) * 2 - 1
      ty = ((e.clientY - b.top) / b.height) * 2 - 1
    }
    const reset = () => {
      tx = ty = 0
    }
    const position = () => {
      if (!animated()) return
      const delta = Math.abs(window.scrollY - previous)
      previous = window.scrollY
      boost = Math.min(1, boost + (delta / innerHeight) * 4.5)
      scroll = (canvas.getBoundingClientRect().top + canvas.clientHeight / 2) / innerHeight - 0.5
    }
    const preference = () => {
      setReduced(media.matches)
      previous = window.scrollY
      sync()
    }
    const load = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      previous = window.scrollY
      position()
      if (inView && !draw) {
        import('./field')
          .then(({ paintField }) => {
            if (disposed || draw) return
            draw = paintField(canvas, false)
            if (!draw) return
            resize()
            render()
            setAvailable(true)
            sync()
          })
          .catch(() => {
            /* Retain the CSS glow if the renderer cannot load. */
          })
      }
      sync()
    })
    load.observe(canvas)
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    preference()
    media.addEventListener('change', preference)
    canvas.addEventListener('pointermove', pointer)
    canvas.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', position, { passive: true })
    document.addEventListener('visibilitychange', sync)
    resume.current = () => {
      previous = window.scrollY
      sync()
    }
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      load.disconnect()
      media.removeEventListener('change', preference)
      canvas.removeEventListener('pointermove', pointer)
      canvas.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', position)
      document.removeEventListener('visibilitychange', sync)
      resume.current = null
    }
  }, [])
  return (
    <button
      type="button"
      className={styles.art}
      data-lukas-field=""
      data-ready={available}
      disabled={!available || reduced}
      aria-label={reduced ? 'L.U.K.A.S.' : motion[lang][paused ? 1 : 0]}
      onClick={() => {
        freeze.current = !paused
        setPaused(!paused)
        resume.current?.()
      }}
    >
      <canvas ref={surface} aria-hidden="true" width="600" height="600" />
    </button>
  )
}
