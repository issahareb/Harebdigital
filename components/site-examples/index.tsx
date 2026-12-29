'use client'

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { Check, Lock, Monitor, Pause, Play, Smartphone } from 'lucide-react'
import { EXAMPLES, ShopCart, type ExampleId } from './pages'
import s from './site-examples.module.css'

const HOLD = 3400

/* Eine erfundene Website in einem Fenster oder auf einem Handy. Sie rollt von
   selbst durch ihre Abschnitte, bis jemand eingreift, und nur solange sie im
   Bild ist. Nach einer Runde bleibt sie stehen. */
export function SiteExample({ id, still }: { id: ExampleId; still: boolean }) {
  const { address, steps, Page, name } = EXAMPLES[id]
  const [device, setDevice] = useState<'desktop' | 'phone'>('desktop')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [seen, setSeen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const view = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const running = playing && seen && !still

  useLayoutEffect(() => { if (matchMedia('(max-width: 760px)').matches) setDevice('phone') }, [])

  useEffect(() => {
    let inView = false
    const update = () => setSeen(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update() }, { threshold: 0.45 })
    if (root.current) observer.observe(root.current)
    document.addEventListener('visibilitychange', update)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update) }
  }, [])

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      if (step < steps.length - 1) return setStep(step + 1)
      setStep(0)
      setPlaying(false)
    }, HOLD)
    return () => clearTimeout(timer)
  }, [running, step, steps.length])

  // Die Seite wird verschoben, nicht gescrollt: So bleibt das Wischen bei der echten Seite.
  useLayoutEffect(() => {
    const place = () => {
      const [frame, content] = [view.current, page.current]
      if (!frame || !content) return
      const sections = content.querySelectorAll<HTMLElement>('section')
      const target = sections[Math.min(step, sections.length - 1)]
      const nav = content.querySelector<HTMLElement>('[data-sticky]')?.offsetHeight ?? 0
      const top = step === 0 ? 0 : target.offsetTop - nav - frame.clientHeight * 0.03
      content.style.setProperty('--y', `${-Math.max(0, Math.min(top, content.scrollHeight - frame.clientHeight))}px`)
    }
    place()
    const observer = new ResizeObserver(place)
    if (view.current) observer.observe(view.current)
    return () => observer.disconnect()
  }, [step, id, device])

  const go = (next: number) => { setPlaying(false); setStep(next) }
  const press = (event: MouseEvent) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-go]')
    if (target) go(Number(target.dataset.go))
  }

  return <div ref={root} className={s.root} data-device={device} data-running={running || undefined}>
    <div className={s.stage}>
      <div className={`${s.frame} sitePreview`} aria-hidden="true" onClick={press}>
        <div className={s.bar}><i /><i /><i /><span><Lock />{address}</span></div>
        <div ref={view} className={s.view}>
          <div ref={page} className={s.page}><Page step={step} /></div>
          {id === 'shop' && <ShopCart open={step === 3} />}
        </div>
      </div>
      {id === 'garden' && <div className={s.care} data-step={step === 3 ? 'done' : step === 2 ? 'ask' : undefined} aria-hidden="true">
        <p>Kannst du ab Montag die Winterzeiten eintragen?</p><p><Check />Ist online.</p>
      </div>}
    </div>
    <div className={s.controls}>
      {!still && <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Rundgang anhalten' : 'Rundgang abspielen'}>{playing ? <Pause /> : <Play />}</button>}
      <div className={s.steps} role="group" aria-label={`Abschnitte der Beispielseite ${name}`}>
        {steps.map((label, i) => <button key={label} type="button" aria-label={label} aria-pressed={step === i} onClick={() => go(i)} data-done={i < step || undefined} style={{ '--hold': `${HOLD}ms` } as CSSProperties}><i /></button>)}
        <span aria-hidden>{steps[step]}</span>
      </div>
      <div className={s.devices} role="group" aria-label="Gerät">
        <button type="button" aria-pressed={device === 'desktop'} aria-label="Am Rechner" onClick={() => setDevice('desktop')}><Monitor /></button>
        <button type="button" aria-pressed={device === 'phone'} aria-label="Auf dem Handy" onClick={() => setDevice('phone')}><Smartphone /></button>
      </div>
    </div>
  </div>
}
