'use client'

import { useEffect, useRef, useState } from 'react'
import { Phone, Play, Square } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { phoneSamples } from '@/lib/phone-samples'
import { marke } from '@/lib/marke'
import { LukasAvatar } from './lukas-widget/lukas-avatar'

const copy = {
  de: {
    title: 'KI am Telefon', intro: 'Wähle ein Anliegen und hör dir an, wie L.U.K.A.S. am Telefon antwortet.',
    topics: ['Rückruf', 'Termin', 'Angebot', 'Humor'],
    examples: [
      'Gerne richte ich einen Rückruf aus. Unter welcher Nummer und zu welcher Uhrzeit erreichen wir dich am besten?',
      'Für welchen Tag möchtest du einen Termin anfragen? Ich nehme deinen Wunsch auf und gebe ihn direkt weiter.',
      'Erzähl mir kurz von deinem Unternehmen. Was sollen deine Kunden auf deiner neuen Website machen können?',
      'Acht Uhr ist noch mitten in der Nacht? (lacht) Okay, versteh ich. Hm, einen Moment … (summt) Ah, hier! Donnerstag um halb elf. Passt dir das?',
    ],
    play: 'Beispiel anhören', stop: 'Stoppen', call: 'L.U.K.A.S. anrufen',
    hint: 'KI-Hörbeispiele mit der Telefonstimme von L.U.K.A.S. Für Anrufe gilt dein Telefontarif.',
    silent: 'Das Hörbeispiel konnte nicht abgespielt werden. Versuch es erneut oder ruf L.U.K.A.S. an.',
  },
  en: {
    title: 'AI phone assistant', intro: 'Choose a topic to hear how L.U.K.A.S. answers the phone.',
    topics: ['Callback', 'Appointment', 'Quote', 'Humor'],
    examples: [
      'I can request a callback for you. What number should we call and when would be a good time?',
      'Which day would you like to come in? I can pass on your preferred date to the team.',
      'Tell me a little about your business. What should customers be able to do on your new website?',
      '(laughs) Eight is still the middle of the night? Fair enough. Hmm, one moment … (hums) Ah, here we go. How about Thursday at ten thirty?',
    ],
    play: 'Listen to sample', stop: 'Stop', call: 'Call L.U.K.A.S.',
    hint: 'AI samples use the L.U.K.A.S. phone voice. Your usual call charges apply to calls.',
    silent: 'Audio unavailable. Try again or call L.U.K.A.S.',
  },
  es: {
    title: 'Asistente telefónico con IA', intro: 'Elige un tema y escucha cómo responde L.U.K.A.S. al teléfono.',
    topics: ['Devolver llamada', 'Cita', 'Presupuesto', 'Humor'],
    examples: [
      'Puedo pedir que te llamen. ¿Qué número y qué hora te vienen mejor?',
      '¿Para qué día quieres solicitar la cita? Tomo nota de tu preferencia y se la paso al equipo.',
      'Cuéntame un poco sobre tu empresa. ¿Qué te gustaría que pudieran hacer tus clientes en tu nueva web?',
      '(se ríe) ¿A las ocho todavía es de noche? Vale, te entiendo. Mmm, un momento … (tararea) ¡Ah, aquí! ¿Qué tal el jueves a las diez y media?',
    ],
    play: 'Escuchar ejemplo', stop: 'Parar', call: 'Llamar a L.U.K.A.S.',
    hint: 'Ejemplos de IA con la voz telefónica de L.U.K.A.S. Las llamadas se cobran según tu tarifa.',
    silent: 'Audio no disponible. Inténtalo de nuevo o llama a L.U.K.A.S.',
  },
}

export function VoiceStage({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  const [topic, setTopic] = useState(0)
  const [state, setState] = useState<'idle' | 'starting' | 'playing' | 'silent'>('idle')
  const current = useRef<HTMLAudioElement | null>(null)
  const watchdog = useRef<number | undefined>(undefined)
  const busy = state === 'starting' || state === 'playing'
  const clip = phoneSamples[lang][topic]
  const wave = useRef<HTMLDivElement>(null)

  // Follow the recorded volume without routing iOS playback through Web Audio.
  useEffect(() => {
    const audio = current.current
    const bars = wave.current
    if (!audio || !bars || state !== 'playing' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const update = () => {
      const level = parseInt(clip.levels[Math.floor(audio.currentTime * 25)] ?? '0', 16)
      bars.style.setProperty('--pulse', String(.18 + level / 15))
    }
    const timer = window.setInterval(update, 40)
    return () => {
      window.clearInterval(timer)
      bars.style.removeProperty('--pulse')
    }
  }, [clip, state])

  function stop() {
    window.clearTimeout(watchdog.current)
    const audio = current.current
    current.current = null
    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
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
  }, [lang])

  function play() {
    if (current.current) return stop()

    // Start synchronously from the tap for iOS. Never fall back to a device voice.
    const audio = new Audio()
    current.current = audio
    const failed = () => {
      if (current.current !== audio) return
      stop()
      setState('silent')
    }
    const waiting = () => {
      if (current.current !== audio) return
      window.clearTimeout(watchdog.current)
      watchdog.current = window.setTimeout(failed, 12000)
      setState('starting')
    }
    audio.onwaiting = waiting
    audio.onplaying = () => {
      if (current.current !== audio) return
      window.clearTimeout(watchdog.current)
      setState('playing')
    }
    audio.onpause = audio.onended = () => { if (current.current === audio) stop() }
    audio.onerror = failed
    waiting()
    audio.src = clip.src
    void audio.play().catch(failed)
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
