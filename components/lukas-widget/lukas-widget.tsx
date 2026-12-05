'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Phone, Send, X } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { marke } from '@/lib/marke'
import { widgetCopy } from './copy'
import { LukasAvatar } from './lukas-avatar'
import { ChatRateLimitError, streamReply, type ChatMessage } from './public-chat'
import styles from './lukas-widget.module.css'

export function LukasWidget({ lang }: { lang: HdLang }) {
  const copy = widgetCopy[lang]
  const launcher = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const request = useRef<AbortController | null>(null)
  const follow = useRef(true)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [reply, setReply] = useState('')
  const [error, setError] = useState<'limited' | 'error' | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  useEffect(() => {
    const viewport = window.visualViewport
    const panel = dialog.current
    if (!open || !viewport || !panel) return
    const update = () => {
      panel.style.setProperty('--viewport-height', `${viewport.height}px`)
      panel.style.setProperty('--viewport-top', `${viewport.offsetTop}px`)
    }
    update()
    viewport.addEventListener('resize', update)
    viewport.addEventListener('scroll', update)
    return () => {
      viewport.removeEventListener('resize', update)
      viewport.removeEventListener('scroll', update)
    }
  }, [open])

  useEffect(() => {
    const area = scroll.current
    if (open && area && follow.current && (messages.length || pending || error)) {
      area.scrollTop = area.scrollHeight
    }
  }, [open, messages, pending, reply, error])

  async function send(text: string) {
    const content = text.trim()
    if (!content || request.current) return

    const controller = new AbortController()
    request.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 35_000)
    const next: ChatMessage[] = [...messages, { role: 'user', content }]
    follow.current = true
    setPending(content)
    setError(null)
    setDraft(current => current.trim() === content ? '' : current)
    try {
      const answer = await streamReply(next, controller.signal, setReply)
      setMessages([...next, { role: 'assistant' as const, content: answer }].slice(-20))
    } catch (failure) {
      setError(failure instanceof ChatRateLimitError ? 'limited' : 'error')
      setDraft(current => current.trim() ? current : content)
    } finally {
      clearTimeout(timeout)
      request.current = null
      setPending('')
      setReply('')
    }
  }

  return (
    <div data-track-ignore>
      <button type="button" ref={launcher} className={styles.launcher} aria-label={copy.open}
        aria-haspopup="dialog" aria-controls="lukas-chat" aria-expanded={open} onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}>
        <LukasAvatar expression="happy" />
        <span>L.U.K.A.S.</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </button>

      <dialog ref={dialog} id="lukas-chat" className={styles.dialog} aria-labelledby="lukas-chat-title"
        onClose={() => {
          setOpen(false)
          launcher.current?.focus({ preventScroll: true })
        }}>
        {open && <>
          <header className={styles.header}>
            <LukasAvatar mood={reply ? 'speaking' : pending ? 'thinking' : draft.trim() ? 'listening' : 'idle'}
              expression={reply ? 'happy' : pending ? 'curious' : 'neutral'} />
            <div>
              <h2 id="lukas-chat-title">L.U.K.A.S.</h2>
              <p>{copy.role}</p>
            </div>
            <button type="button" autoFocus aria-label={copy.close} className={styles.close}
              onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button>
          </header>

          <div className={styles.scroll} ref={scroll} onScroll={event => {
            const area = event.currentTarget
            follow.current = area.scrollHeight - area.clientHeight - area.scrollTop < 50
          }}>
            {!messages.length && !pending && <div className={styles.welcome}>
              <h3>{copy.greeting}</h3>
              <p>{copy.intro}</p>
              <div className={styles.suggestions}>
                {[copy.website, copy.automation].map(prompt => (
                  <button type="button" key={prompt} onClick={() => void send(prompt)}>
                    {prompt}<ArrowDownRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>}
            <div className={styles.messages} role="log" aria-label="L.U.K.A.S.">
              {messages.map((message, index) => (
                <p key={index} data-role={message.role}>{message.content}</p>
              ))}
            </div>
            {pending && <div className={styles.messages}>
              <p data-role="user">{pending}</p>
              {reply && <p data-role="assistant" aria-hidden="true">{reply}</p>}
            </div>}
            <p className={styles.status} role="status">{pending ? reply ? copy.answering : copy.waiting : ''}</p>
            {error && <div className={styles.error}>
              <p role="alert">{copy[error]}</p>
              <a href={localizedPath(lang, '/kontakt/')}>{copy.contact}<ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>}
          </div>

          <footer className={styles.footer}>
            <div className={styles.phone}>
              <button type="button" disabled={!!pending} onClick={() => void send(copy.phone)}>
                <Phone size={15} aria-hidden="true" />{copy.phone}
              </button>
              <a href={`tel:${marke.telefon.replace(/\s/g, '')}`}>
                {copy.call}<ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <form className={styles.form} onSubmit={event => { event.preventDefault(); void send(draft) }}>
              <input aria-label={copy.input} placeholder={copy.placeholder} value={draft} maxLength={2000}
                onChange={event => setDraft(event.target.value)} />
              <button type="submit" disabled={!draft.trim() || !!pending} aria-label={copy.send}>
                <Send size={17} aria-hidden="true" />
              </button>
            </form>
            <p className={styles.notice}>{copy.notice} <a href="/datenschutz/">{copy.privacy}</a></p>
          </footer>
        </>}
      </dialog>
    </div>
  )
}
