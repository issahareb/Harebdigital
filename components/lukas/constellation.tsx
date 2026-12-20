'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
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
      scroll = 0
    const animated = () => inView && !freeze.current && !media.matches && !document.hidden
    const render = () => draw?.(time, x, y, shift)
    const tick = (now: number) => {
      frame = 0
      if (!animated() || !draw) return
      const elapsed = now - last
      if (elapsed > (canvas.width < 700 ? 32 : 21)) {
        const dt = Math.min(elapsed / 1000, 0.08)
        last = now
        time += dt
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
      const side = Math.min(1350, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)))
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
      if (inView) scroll = (canvas.getBoundingClientRect().top + canvas.clientHeight / 2) / innerHeight - 0.5
    }
    const load = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      position()
      if (inView && !draw) {
        import('./field')
          .then(({ paintField }) => {
            if (disposed || draw) return
            draw = paintField(canvas)
            if (!draw) return
            resize()
            render()
            setAvailable(true)
            sync()
          })
          .catch(() => {
            /* Keep the static artwork when offline. */
          })
      }
      sync()
    })
    load.observe(canvas)
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    media.addEventListener('change', sync)
    canvas.addEventListener('pointermove', pointer)
    canvas.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', position, { passive: true })
    document.addEventListener('visibilitychange', sync)
    resume.current = sync
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      load.disconnect()
      media.removeEventListener('change', sync)
      canvas.removeEventListener('pointermove', pointer)
      canvas.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', position)
      document.removeEventListener('visibilitychange', sync)
      resume.current = null
    }
  }, [])
  return (
    <div className={styles.art} data-ready={available}>
      <canvas ref={surface} aria-hidden="true" width="600" height="600" />
      {available && (
        <button
          type="button"
          className={styles.pause}
          aria-label={motion[lang][paused ? 1 : 0]}
          onClick={() => {
            freeze.current = !paused
            setPaused(!paused)
            resume.current?.()
          }}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  )
}
