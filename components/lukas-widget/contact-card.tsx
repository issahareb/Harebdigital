'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import type { ContactCard as Card } from './public-chat'
import styles from './lukas-widget.module.css'

export type CardCopy = {
  cardTitle: string; cardName: string; cardEmail: string; cardPhone: string; cardSummary: string
  cardConsent: string; cardSend: string; cardSending: string; cardSent: string; cardFailed: string
  cardLimited: string; cardDismiss: string; privacy: string
}

/*
 * Die Anfrage aus dem Chat geht über DENSELBEN Weg wie das Kontaktformular
 * (/api/kontakt → E-Mail an kontakt@hareb.digital). Kein neuer Datenfluss,
 * keine neue Speicherung, und abgeschickt wird erst durch den Klick des
 * Besuchers — L.U.K.A.S. selbst verschickt nichts.
 */
export function ContactCard({ card, copy, onDone, onDismiss }: {
  card: Card
  copy: CardCopy
  onDone: (sent: boolean) => void
  onDismiss: () => void
}) {
  const [name, setName] = useState(card.name)
  const [email, setEmail] = useState(card.email)
  const [telefon, setTelefon] = useState(card.telefon)
  const [summary, setSummary] = useState(card.zusammenfassung)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'limited'>('idle')
  const [requestId] = useState(() => crypto.randomUUID())

  const valid = name.trim().length >= 2 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email.trim()) && summary.trim().length >= 10

  async function submit() {
    if (!valid || state === 'sending' || state === 'sent') return
    setState('sending')
    const message = [
      summary.trim(),
      '',
      `Gewünschter nächster Schritt: ${card.naechster_schritt}`,
      telefon.trim() ? `Rückrufnummer: ${telefon.trim()}` : '',
      'Quelle: Website-Chat mit L.U.K.A.S.',
    ].filter((line, i, all) => line || all[i - 1]).join('\n')
    try {
      const response = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), service: card.leistung, message, website: '', requestId }),
      })
      if (response.status === 429) { setState('limited'); return }
      const result = await response.json().catch(() => null)
      if (response.ok && result?.ok) { setState('sent'); onDone(true); return }
      setState('failed')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') return <div className={styles.card} role="status"><p>{copy.cardSent}</p></div>

  return (
    <form className={styles.card} onSubmit={event => { event.preventDefault(); void submit() }}>
      <p className={styles.cardTitle}>{copy.cardTitle} · {card.leistung}</p>
      <label>{copy.cardName}<input value={name} maxLength={120} autoComplete="name" required onChange={e => setName(e.target.value)} /></label>
      <label>{copy.cardEmail}<input value={email} maxLength={254} type="email" autoComplete="email" required onChange={e => setEmail(e.target.value)} /></label>
      <label>{copy.cardPhone}<input value={telefon} maxLength={30} type="tel" autoComplete="tel" onChange={e => setTelefon(e.target.value)} /></label>
      <label>{copy.cardSummary}<textarea value={summary} maxLength={1800} rows={4} required onChange={e => setSummary(e.target.value)} /></label>
      <p className={styles.notice}>{copy.cardConsent} <a href="/datenschutz/">{copy.privacy}</a></p>
      {state === 'failed' && <p role="alert">{copy.cardFailed}</p>}
      {state === 'limited' && <p role="alert">{copy.cardLimited}</p>}
      <div className={styles.cardActions}>
        <button type="submit" disabled={!valid || state === 'sending'}>
          <Send size={15} aria-hidden="true" />{state === 'sending' ? copy.cardSending : copy.cardSend}
        </button>
        <button type="button" className={styles.cardDismiss} onClick={() => { onDismiss(); onDone(false) }}>{copy.cardDismiss}</button>
      </div>
    </form>
  )
}
