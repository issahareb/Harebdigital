'use client'

import { useEffect, useRef, useState } from 'react'
import { Phone, Play, Square } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { marke } from '@/lib/marke'
import { LukasAvatar } from './lukas-widget/lukas-avatar'

const copy = {
  de: {
    title: 'KI am Telefon', intro: 'Wie würde dein Assistent am Telefon antworten? Wähle ein Anliegen und hör dir eine Beispielantwort an.',
    topics: ['Rückruf', 'Termin', 'Angebot'],
    examples: [
      'Gerne richte ich einen Rückruf aus. Unter welcher Nummer und zu welcher Uhrzeit erreichen wir dich am besten?',
      'Für welchen Tag möchtest du einen Termin anfragen? Ich nehme deinen Wunsch auf und gebe ihn direkt weiter.',
      'Erzähl mir kurz von deinem Unternehmen. Was sollen deine Kunden auf deiner neuen Website machen können?',
    ],
    play: 'Beispiel anhören', stop: 'Stoppen', call: 'L.U.K.A.S. anrufen',
    hint: 'Beispiel mit Gerätestimme. Die echte KI hörst du am Telefon. Es gelten die Telefonkosten deines Tarifs.',
    silent: 'Keine passende Gerätestimme verfügbar. Du kannst die Antwort hier lesen.',
  },
  en: {
    title: 'AI phone assistant', intro: 'How would your assistant answer the phone? Choose a topic to hear a sample reply.',
    topics: ['Callback', 'Appointment', 'Quote'],
    examples: [
      'I can request a callback for you. What number should we call and when would be a good time?',
      'Which day would you like to come in? I can pass on your preferred date to the team.',
      'Tell me a little about your business. What should customers be able to do on your new website?',
    ],
    play: 'Listen to sample', stop: 'Stop', call: 'Call L.U.K.A.S.',
    hint: 'Sample read by your device. Call to hear the actual AI assistant. Your usual call charges apply.',
    silent: 'No matching device voice available. You can read the reply here.',
  },
  es: {
    title: 'Asistente telefónico con IA', intro: '¿Cómo atendería las llamadas tu asistente? Elige un tema para escuchar una respuesta de ejemplo.',
    topics: ['Devolver llamada', 'Cita', 'Presupuesto'],
    examples: [
      'Puedo pedir que te llamen. ¿Qué número y qué hora te vienen mejor?',
      '¿Para qué día quieres solicitar la cita? Tomo nota de tu preferencia y se la paso al equipo.',
      'Cuéntame un poco sobre tu empresa. ¿Qué te gustaría que pudieran hacer tus clientes en tu nueva web?',
    ],
    play: 'Escuchar ejemplo', stop: 'Parar', call: 'Llamar a L.U.K.A.S.',
    hint: 'Ejemplo con la voz del dispositivo. Llama para oír al asistente de IA real. Se aplican las tarifas de tu operador.',
    silent: 'No hay una voz compatible. Puedes leer aquí la respuesta.',
  },
}

export function VoiceStage({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  const [topic, setTopic] = useState(0)
  const [state, setState] = useState<'idle' | 'starting' | 'playing' | 'silent'>('idle')
  const wave = useRef<HTMLDivElement>(null)
  const current = useRef<SpeechSynthesisUtterance | null>(null)
  const watchdog = useRef<number | undefined>(undefined)
  const busy = state === 'starting' || state === 'playing'

  function stop() {
    window.clearTimeout(watchdog.current)
    if (current.current) {
      current.current = null
      window.speechSynthesis.cancel()
    }
    setState('idle')
  }

  useEffect(() => {
    const onHide = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      stop()
    }
  }, [])

  function play() {
    if (busy) return stop()
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return setState('silent')
    const synth = window.speechSynthesis
    const voices = synth.getVoices()
    const voice = voices.find(v => v.localService && v.lang.toLowerCase().startsWith(lang))
    if (voices.length && !voice) return setState('silent')
    const sample = new SpeechSynthesisUtterance(t.examples[topic])
    sample.lang = voice?.lang ?? { de: 'de-DE', en: 'en-GB', es: 'es-ES' }[lang]
    if (voice) sample.voice = voice
    current.current = sample
    setState('starting')
    const failed = () => {
      if (current.current !== sample) return
      stop()
      setState('silent')
    }
    watchdog.current = window.setTimeout(failed, 5000)
    sample.onstart = () => {
      if (current.current !== sample) return
      window.clearTimeout(watchdog.current)
      setState('playing')
    }
    // Word boundaries modulate the pulse where supported, never access a microphone.
    sample.onboundary = event => {
      if (current.current !== sample || event.name !== 'word') return
      const length = sample.text.slice(event.charIndex).split(/\s/, 1)[0].length
      wave.current?.style.setProperty('--pulse', String(Math.min(1, .52 + length / 15)))
    }
    sample.onend = () => {
      if (current.current !== sample) return
      window.clearTimeout(watchdog.current)
      current.current = null
      setState('idle')
    }
    sample.onerror = failed
    try { synth.speak(sample) } catch { failed() }
  }

  return (
    <section className="voice-stage wrap" aria-labelledby="voice-heading" id="lukas">
      <div className="voice-copy" data-motion="fade">
        <span className="eyebrow">{t.title}</span>
        <h2 id="voice-heading">L.U.K.A.S.</h2>
        <p>{t.intro}</p>
        <a href={`tel:${marke.telefon.replace(/\s/g, '')}`} onClick={stop} data-track-id="home-lukas-call">
          <Phone size={17} aria-hidden />{t.call}
        </a>
        <small>{t.hint}</small>
      </div>
      <div className="voice-console" data-speaking={state === 'playing'} data-spotlight>
        <div className="voice-topics" role="group" aria-label={t.title}>
          {t.topics.map((label, index) => (
            <button type="button" key={label} aria-pressed={topic === index}
              onClick={() => { stop(); setTopic(index) }}>{label}</button>
          ))}
        </div>
        <div className="voice-visual">
          <LukasAvatar mood={state === 'playing' ? 'speaking' : 'idle'} />
          <div className="voice-wave" ref={wave} aria-hidden>
            {Array.from({ length: 41 }, (_, i) =>
              <i key={i} style={{ height: `${14 + (i * 43 % 71)}%`, animationDelay: `-${i * 83}ms` }} />)}
          </div>
        </div>
        <p aria-live="polite">{t.examples[topic]}</p>
        <button type="button" className="voice-play" onClick={play}>
          {busy ? <Square size={15} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          {busy ? t.stop : t.play}
        </button>
        {state === 'silent' && <small role="status">{t.silent}</small>}
      </div>
    </section>
  )
}
