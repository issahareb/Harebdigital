'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, FastForward, RotateCcw } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { Robot, type Face } from './robot'
import { Toy } from './toys'
import { Scene } from './shift-scenes'
import { SHIFT } from './shift-copy'
import { FLOWS, TASKS, TASK_EVENT, type TaskId } from './shift-flow'
import s from './shift.module.css'

type Entry = { by: 'lukas' | 'you'; text: string }
type Run = { task: TaskId; node: string; seen: string[]; picks: Record<string, string>; log: Entry[]; asked: number }
const begin = (task: TaskId, node = 'start'): Run => ({ task, node, seen: [node], picks: {}, log: [], asked: 0 })

/* Die Schicht: ein Auftrag läuft sichtbar ab, hält bei jeder Entscheidung an
   und geht je nach Antwort anders weiter. Alles passiert im Browser. */
export function ShiftDemo({ lang, home = false }: { lang: HdLang; home?: boolean }) {
  const t = SHIFT[lang]
  const [run, setRun] = useState<Run | null>(null)
  const [done, setDone] = useState<TaskId[]>([])
  const [tone, setTone] = useState('easy')
  const [visible, setVisible] = useState(false)
  const [poke, setPoke] = useState(0)
  const section = useRef<HTMLElement>(null)
  const desk = useRef<HTMLDivElement>(null)
  const pokeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const task = run?.task ?? 'mail'
  const text = t.task[task]
  const node = run ? FLOWS[task][run.node] : null

  const start = useCallback((id: TaskId) => { setTone('easy'); setPoke(0); setRun(begin(id)) }, [])
  const go = useCallback((next: string, entry?: Entry, pick?: [string, string]) => setRun(r => r && ({
    ...r,
    node: next,
    seen: [...r.seen, next],
    picks: pick ? { ...r.picks, [pick[0]]: pick[1] } : r.picks,
    log: entry ? [...r.log, entry] : r.log,
    asked: r.asked + (entry?.by === 'you' ? 1 : 0),
  })), [])

  // Aufträge kommen auch aus dem Startbild.
  useEffect(() => {
    const receive = (event: Event) => start((event as CustomEvent<TaskId>).detail)
    window.addEventListener(TASK_EVENT, receive)
    return () => window.removeEventListener(TASK_EVENT, receive)
  }, [start])

  // Solange niemand hinsieht, wartet er.
  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '-25% 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Wer nur vorbeischaut, sieht ihn schon arbeiten. Bei der ersten Frage wartet er.
  const greeted = useRef(false)
  useEffect(() => {
    if (!visible || run || greeted.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => { greeted.current = true; start('mail') }, 1600)
    return () => clearTimeout(timer)
  }, [run, start, visible])

  const advance = useCallback(() => {
    if (!run || node?.type !== 'work') return
    go(node.next, { by: 'lukas', text: text.log[run.node] })
  }, [go, node, run, text])
  useEffect(() => {
    if (!visible || node?.type !== 'work') return
    const timer = setTimeout(advance, node.ms)
    return () => clearTimeout(timer)
  }, [advance, node, visible])

  useEffect(() => {
    if (run && node?.type === 'end') setDone(list => list.includes(run.task) ? list : [...list, run.task])
  }, [node, run])

  useEffect(() => () => clearTimeout(pokeTimer.current), [])
  const tickle = () => {
    setPoke(n => n + 1)
    clearTimeout(pokeTimer.current)
    pokeTimer.current = setTimeout(() => setPoke(0), 2200)
  }
  // Der gedrückte Knopf verschwindet gleich. Der Fokus bleibt am Schreibtisch.
  const keepFocus = () => desk.current?.focus({ preventScroll: true })

  const finished = node?.type === 'end'
  const party = finished && done.length === TASKS.length
  const following = TASKS.find(id => !done.includes(id) && id !== run?.task)
  const say = poke ? t.poke[(poke - 1) % t.poke.length] : run ? text.say[run.node] : t.idle
  const face: Face = poke ? (poke > 3 ? 'angry' : 'delighted') : party ? 'sleepy' : node?.face ?? 'neutral'
  const mood = !poke && node?.type === 'work' ? node.mood ?? 'idle' : 'idle'

  return (
    <section id="demo" data-lukas ref={section} className={s.shift} data-home={home || undefined} data-task={run?.task ?? 'none'} aria-labelledby="demo-heading">
      <div className={s.inner}>
        <header className={s.head}>
          <h2 id="demo-heading">{t.title}</h2>
          <p>{t.lead}</p>
        </header>

        <div className={s.jobs} role="group" aria-label={t.tasks}>
          {TASKS.map(id => (
            <button type="button" key={id} className={s.job} data-job={id} aria-pressed={run?.task === id} data-track-id={`lukas-demo-${id}`} onClick={() => start(id)}>
              <span className={s.toy}><Toy id={id} /></span>
              <span>{t.task[id].name}</span>
              {done.includes(id) && <i className={s.tick}><Check size={14} strokeWidth={3.2} aria-hidden /></i>}
            </button>
          ))}
        </div>

        <div className={s.stage}>
          <div className={s.person}>
            <div role="status" className={s.bubble} key={say}><p>{say}</p></div>
            <button type="button" className={s.lukas} onClick={tickle} aria-label={lang === 'de' ? 'L.U.K.A.S. anstupsen' : lang === 'en' ? 'Poke L.U.K.A.S.' : 'Dar un toque a L.U.K.A.S.'}>
              <Robot face={face} mood={mood} />
            </button>
            <ol className={s.log} aria-label={t.receipt}>
              {run && <li data-by="you"><i aria-hidden />{text.order}</li>}
              {run?.log.map((entry, i) => <li key={i} data-by={entry.by}><i aria-hidden>{entry.by === 'lukas' && <Check size={12} strokeWidth={3.4} />}</i>{entry.text}</li>)}
            </ol>
          </div>

          <div className={s.desk} ref={desk} tabIndex={-1} data-empty={!run || undefined}>
            {!run && <div className={s.empty} aria-hidden>{TASKS.map((id, i) => <span key={id} style={{ '--i': i } as CSSProperties}><Toy id={id} /></span>)}</div>}
            {run && <div className={s.scene} key={run.task}>
              <Scene task={task} t={t} lang={lang} node={run.node} seen={run.seen} picks={run.picks} tone={tone} onTone={setTone} />
            </div>}
            {node?.type === 'end' && <span className={s.stamp} data-result={node.result} aria-hidden>{{ sent: t.sentStamp, kept: t.keptStamp, noted: t.notedStamp }[node.result]}</span>}

            {run && <div className={s.controls} data-kind={node?.type}>
              {node?.type === 'work' && <button type="button" className={s.quiet} onClick={advance}>{t.skip}<FastForward size={16} aria-hidden /></button>}
              {node?.type === 'ask' && Object.entries(node.next).map(([id, next]) => (
                <button type="button" key={id} className={s.choice} onClick={() => { keepFocus(); go(next, { by: 'you', text: text.options[id] }, [run.node, id]) }}>{text.options[id]}</button>
              ))}
              {node?.type === 'send' && <>
                <button type="button" className={s.yes} onClick={() => { keepFocus(); go('sent', { by: 'you', text: t.sentStamp }) }}><Check size={18} strokeWidth={3} aria-hidden />{t.send}</button>
                <button type="button" className={s.choice} onClick={() => { keepFocus(); go('kept', { by: 'you', text: t.keep }) }}>{t.keep}</button>
              </>}
              {finished && <>
                {following && <button type="button" className={s.yes} onClick={() => { keepFocus(); start(following) }}>{t.next}<ArrowRight size={18} aria-hidden /></button>}
                <button type="button" className={s.choice} onClick={() => { keepFocus(); start(task) }}><RotateCcw size={16} aria-hidden />{t.again}</button>
                {run.task === 'call' && <a className={s.choice} href="#lukas" data-track-id="lukas-demo-voice">{t.call.hear}</a>}
              </>}
            </div>}
          </div>
        </div>

        {finished && run && (
          <div className={s.receipt}>
            {party && <p className={s.party}><b>{t.allDone}</b> {t.allDoneText}</p>}
            <dl aria-label={t.receipt}>
              <div><dd>{run.log.filter(entry => entry.by === 'lukas').length}</dd><dt>{t.steps}</dt></div>
              <div><dd>{run.asked}</dd><dt>{t.decisions}</dt></div>
              <div><dd>0</dd><dt>{t.unasked}</dt></div>
            </dl>
            <Link className={s.plan} href={`${localizedPath(lang, '/kontakt/')}?leistung=lukas-pilot`} data-track-id="lukas-demo-contact">{t.plan}<ArrowUpRight size={18} aria-hidden /></Link>
          </div>
        )}
        {party && <div className={s.confetti} aria-hidden>{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--d': `${(i * 113) % 900}ms`, '--r': `${(i * 71) % 360}deg` } as CSSProperties} />)}</div>}

        <footer className={s.foot}>
          <small>{t.notice}</small>
          {home && <Link href={localizedPath(lang, '/lukas/')} transitionTypes={['nav-forward']} data-track-id="home-lukas-explore">{t.more}<ArrowUpRight size={16} aria-hidden /></Link>}
        </footer>
      </div>
    </section>
  )
}
