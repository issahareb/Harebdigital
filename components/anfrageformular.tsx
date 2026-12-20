'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import type { HdTexte } from '@/lib/hd-texte'
import { readProjectBrief } from '@/lib/project-brief'
import { GlassSelect } from './glass/glass-select'

/** Sends through our own API. A success message requires provider acceptance. */
export function Anfrageformular({
  f,
  services,
  epost,
  privacyPath,
}: {
  f: HdTexte['kontakt']['formular']
  services: { slug: string; titel: string; hinweis?: string }[]
  epost: string
  privacyPath: string
}) {
  const pathname = usePathname()
  const parameter = useSearchParams()
  const ausAdresse = parameter.get('leistung') ?? ''
  const bekannt = services.some((l) => l.slug === ausAdresse)

  const [leistung, setLeistung] = useState(bekannt ? ausAdresse : '')
  const [name, setName] = useState('')
  const [absender, setAbsender] = useState('')
  const offerMessages: Record<string, string> = {
    'ki-telefonie': pathname.startsWith('/en') ? 'I am interested in an AI phone agent for my business with my own dashboard and enquiries by email, dashboard or both.\n\nMy business: ' : pathname.startsWith('/es') ? 'Me interesa un agente telefónico de IA para mi empresa con panel propio y consultas por correo, panel o ambos.\n\nMi empresa: ' : 'Ich interessiere mich für einen KI-Telefonagenten für mein Unternehmen mit eigenem Dashboard und Anfragen per E-Mail, Dashboard oder beidem.\n\nMein Unternehmen: ',
    '0': 'Ich interessiere mich für das begrenzte Einstiegsangebot: One-Pager ab 490 € einmalig.\n\nMein Projekt: ',
    '1': 'Ich interessiere mich für das begrenzte Einstiegsangebot: mehrseitige Unternehmenswebsite ab 990 € einmalig.\n\nMein Projekt: ',
    '2': 'Ich interessiere mich für das begrenzte Einstiegsangebot: Terminwidget für 190 € einmalig.\n\nMein Projekt: ',
    '4': 'Ich interessiere mich für einen Onlineshop ab 1.490 € einmalig.\n\nMein Projekt: ',
    '3': 'Ich interessiere mich für das begrenzte Einstiegsangebot: mehrseitige Website ab 990 € einmalig. Optional auf Wunsch: Verwaltung, Hosting und Pflege für 39,99 € im Monat. Bitte nennen Sie mir auch die Bedingungen.\n\nMein Projekt: ',
  }
  const [nachricht, setNachricht] = useState(readProjectBrief(parameter.get('projekt')) || offerMessages[parameter.get('angebot') ?? ''] || '')

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [website, setWebsite] = useState('')
  const inFlight = useRef(false)
  const submission = useRef<{ body: string; id: string } | null>(null)
  const gewaehlt = services.find((l) => l.slug === leistung)
  const subject = gewaehlt ? `${f.titel} · ${gewaehlt.titel}` : f.titel
  const fallback = `mailto:${epost}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `${f.name}: ${name}\n${f.epost}: ${absender}\n${f.leistung} ${gewaehlt?.titel ?? ''}\n\n${nachricht}`,
  )}`

  const absenden = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget
    const report = (ok: boolean) => window.dispatchEvent(new CustomEvent('hd-form-result', {detail:{form,ok}}))
    e.preventDefault()
    if (inFlight.current) return
    inFlight.current = true
    setStatus('sending')
    setError('')
    const values = { name: name.trim(), email: absender.trim(), message: nachricht.trim(), service: gewaehlt?.titel ?? '', website }
    const body = JSON.stringify(values)
    // Reuse the key after an uncertain network failure to avoid duplicate emails.
    if (submission.current?.body !== body) submission.current = { body, id: crypto.randomUUID() }
    try {
      const response = await fetch('/api/kontakt/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, requestId: submission.current.id }),
        signal: AbortSignal.timeout(22000),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true) {
        report(false)
        setError(response.status === 429 ? f.zuViele : f.fehler)
        setStatus('error')
        return
      }
      report(true)
      setStatus('sent')
    } catch {
      report(false)
      setError(f.fehler)
      setStatus('error')
    } finally { inFlight.current = false }
  }

  if (status === 'sent') return (
    <div className="hd-surface mt-12 max-w-xl p-6" role="status" aria-live="polite">
      <h2 data-motion="rise" className="font-display text-xl font-bold">{f.erfolgTitel}</h2>
      <p className="mt-3">{f.erfolgText}</p>
    </div>
  )

  return (
    <form method="post" data-track-id="project-enquiry" onSubmit={absenden} aria-label={f.titel} className="enquiry-form" aria-busy={status === 'sending'}>
      <div hidden aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label htmlFor="leistung" className="hd-feld-label">
          {f.leistung} <span>({pathname.startsWith('/es') ? 'opcional' : 'optional'})</span>
        </label>
        <GlassSelect
          id="leistung"
          name="leistung"
          value={leistung}
          onChange={setLeistung}
          options={[{ value: '', label: f.leistungLeer }, ...services.map((l) => ({ value: l.slug, label: l.titel }))]}
          className="hd-feld"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="hd-feld-label">
            {f.name} *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="hd-feld"
          />
        </div>
        <div>
          <label htmlFor="epost" className="hd-feld-label">
            {f.epost} *
          </label>
          <input
            id="epost"
            name="epost"
            type="email"
            required
            maxLength={254}
            inputMode="email"
            autoComplete="email"
            /* Adressen tippt niemand als Prosa — die Rechtschreibpruefung
               unterringelt sie nur. */
            spellCheck={false}
            value={absender}
            onChange={(e) => setAbsender(e.target.value)}
            className="hd-feld"
          />
        </div>
      </div>

      <div>
        <label htmlFor="nachricht" className="hd-feld-label">
          {f.nachricht} *
        </label>
        <textarea
          id="nachricht"
          name="nachricht"
          rows={4}
          required
          minLength={10}
          maxLength={5000}
          placeholder={gewaehlt?.hinweis ?? f.nachrichtHinweis}
          aria-describedby="message-length"
          value={nachricht}
          onChange={(e) => setNachricht(e.target.value)}
          className="hd-feld"
        />
        <small id="message-length">
          {pathname.startsWith('/en') ? 'At least 10 characters' : pathname.startsWith('/es') ? 'Mínimo 10 caracteres' : 'Mindestens 10 Zeichen'}
          <span>{nachricht.length} / 5000</span>
        </small>
      </div>

      <p className="text-sm leading-relaxed text-[color:var(--hd-ink-soft)]">
        {f.datenschutzText} <Link data-track-id="anfrageformular-link-1" href={privacyPath} className="underline underline-offset-4">{f.datenschutzLink}</Link>
      </p>
      {status === 'error' && (
        <div role="alert" className="hd-surface p-4">
          <p>{error}</p>
          <a data-track-id="anfrageformular-a-2" href={fallback} className="mt-2 inline-block underline underline-offset-4">{f.alternativ}</a>
        </div>
      )}
      <div>
        <button data-track-id="anfrageformular-button-3" type="submit" disabled={status === 'sending'} className="hd-cta px-7 py-3.5 text-[17px] disabled:opacity-60 disabled:cursor-wait">
          {status === 'sending' ? f.sendet : f.senden}
          <ArrowRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </form>
  )
}
