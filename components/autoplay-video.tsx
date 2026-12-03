'use client'
import { useEffect, useRef, type VideoHTMLAttributes } from 'react'

/** Stummes Vorschauvideo: spielt von selbst, sobald es im Bild ist, und
    pausiert außerhalb. Bei reduzierter Bewegung oder Datensparmodus bleibt
    das Standbild stehen. */
export function AutoplayVideo({ children, ...props }: VideoHTMLAttributes<HTMLVideoElement>) {
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = video.current
    if (!el) return
    el.muted = true
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    let visible = false
    const sync = () => {
      if (visible && !document.hidden && !reduce.matches && !saveData) void el.play().catch(() => {})
      else el.pause()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }, { threshold: 0.2 })
    observer.observe(el)
    document.addEventListener('visibilitychange', sync)
    reduce.addEventListener('change', sync)
    return () => { observer.disconnect(); el.pause(); document.removeEventListener('visibilitychange', sync); reduce.removeEventListener('change', sync) }
  }, [])
  return <video {...props} ref={video} muted loop playsInline preload="metadata" disablePictureInPicture>{children}</video>
}
