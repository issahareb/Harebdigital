'use client'

import { useState } from 'react'
import { ArrowRight, Check, Clock3, LockKeyhole, Pause, PhoneIncoming, RotateCcw, X } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import s from './product.module.css'

const demo = {
  de: {
    title: 'Ein Rückruf. Deine Entscheidung.',
    label: 'Interaktive Simulation',
    disclaimer: 'Fiktive Daten und Beispielkosten. Es wird kein Anruf ausgelöst.',
    status: ['Rückrufbitte', 'Korrektur', 'Unterbrochen', 'Freigabe nötig', 'Freigegeben', 'Abgelehnt'],
    text: [
      '„Hier ist Lea. Bitte ruft mich morgen um 10 Uhr zurück.“ Der Assistent hält das Anliegen fest.',
      '„Es geht doch erst ab 14 Uhr.“ Die spätere Nachricht ersetzt die ursprüngliche Uhrzeit.',
      'Der Ablauf ist angehalten. Die neue Uhrzeit und der bisherige Verbrauch bleiben gespeichert.',
      'Nach dem Neustart passt der Rückruf ins Budget. Für den Kontakt nach außen fehlt noch deine Freigabe.',
      'Ein Rückruf für 14 Uhr ist im Beispiel eingeplant. Die alte Uhrzeit wurde verworfen.',
      'Der Rückruf bleibt gesperrt. Die Aufgabe geht zurück an dich.',
    ],
    buttons: ['Nachricht ergänzen', 'Ablauf unterbrechen', 'Aufgabe fortsetzen', 'Freigeben'],
    decline: 'Ablehnen',
    reset: 'Neu starten',
    time: 'Rückruf',
    cost: 'Verbrauch / Limit',
    next: 'Morgen',
  },
  en: {
    title: 'One callback. Your decision.',
    label: 'Interactive simulation',
    disclaimer: 'Fictional data and sample costs. No call is placed.',
    status: ['Callback request', 'Correction', 'Paused', 'Approval required', 'Approved', 'Declined'],
    text: [
      '“This is Lea. Please call me tomorrow at 10 am.” The assistant records her request.',
      '“Actually, I’m only available from 2 pm.” The new message replaces the original time.',
      'The workflow is paused. The updated time and the cost so far are saved.',
      'After resuming, the call still fits the budget. The assistant needs your approval before contacting anyone.',
      'One callback is scheduled for 2 pm in this example. The earlier time has been discarded.',
      'The call remains blocked. The task goes back to you.',
    ],
    buttons: ['Add message', 'Pause workflow', 'Resume task', 'Approve'],
    decline: 'Decline',
    reset: 'Restart',
    time: 'Callback',
    cost: 'Spent / limit',
    next: 'Tomorrow',
  },
  es: {
    title: 'Una llamada. Tú decides.',
    label: 'Simulación interactiva',
    disclaimer: 'Datos y costes ficticios. No se realizará ninguna llamada.',
    status: ['Solicitud', 'Corrección', 'En pausa', 'Falta tu permiso', 'Aprobada', 'Rechazada'],
    text: [
      '«Soy Lea. Llamadme mañana a las diez, por favor». El asistente registra la solicitud.',
      '«Al final solo puedo a partir de las dos de la tarde». El nuevo mensaje sustituye la hora anterior.',
      'El proceso está en pausa. Se conservan la hora actualizada y el coste acumulado.',
      'Al retomar la tarea, queda presupuesto para la llamada. Hace falta tu permiso para contactar con Lea.',
      'La simulación programa una sola llamada a las 14:00 y descarta la hora anterior.',
      'La llamada sigue bloqueada. La tarea vuelve a ti.',
    ],
    buttons: ['Añadir mensaje', 'Pausar el proceso', 'Reanudar la tarea', 'Aprobar'],
    decline: 'Rechazar',
    reset: 'Reiniciar',
    time: 'Llamada',
    cost: 'Gasto / límite',
    next: 'Mañana',
  },
}
const icons = [PhoneIncoming, Clock3, Pause, LockKeyhole, Check, X]

export function Callback({ lang }: { lang: HdLang }) {
  const t = demo[lang]
  const [step, setStep] = useState(0)
  const Icon = icons[step]
  const current = Math.min(step, 4)
  const cost = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' })
  return (
    <section id="demo" className={`wrap ${s.demo}`} aria-labelledby="demo-heading">
      <div>
        <span className="eyebrow">{t.label}</span>
        <h2 id="demo-heading">{t.title}</h2>
        <p className={s.note}>{t.disclaimer}</p>
      </div>
      <div className={s.scenario}>
        <div className={s.track} aria-hidden>
          {[0, 1, 2, 3, 4].map((n) => (
            <span key={n} data-lit={n <= current} data-now={n === current} />
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.phase}>
            <span key={step}>
              <Icon size={22} aria-hidden />
            </span>
            <h3>{t.status[step]}</h3>
            <small>0{current + 1} / 05</small>
          </div>
          <p className={s.narrative}>{t.text[step]}</p>
          <dl className={s.data}>
            <div>
              <dt>{t.time}</dt>
              <dd>
                {t.next} {step ? '14:00' : '10:00'}
              </dd>
            </div>
            <div>
              <dt>{t.cost}</dt>
              <dd>
                {cost.format([0.02, 0.04, 0.04, 0.05, 0.08, 0.05][step])} / {cost.format(0.1)}
              </dd>
            </div>
          </dl>
        </div>
        <div className={s.actions}>
          <button
            type="button"
            className="button button-dark"
            onClick={() => setStep(step >= 4 ? 0 : step + 1)}
          >
            {step >= 4 ? t.reset : t.buttons[step]}
            {step >= 4 ? <RotateCcw size={17} aria-hidden /> : <ArrowRight size={17} aria-hidden />}
          </button>
          {step === 3 && (
            <button type="button" className="text-link" onClick={() => setStep(5)}>
              {t.decline}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
