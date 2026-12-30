'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Phone, Send, X } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { marke } from '@/lib/marke'
import { widgetCopy } from './copy'
import { LukasAvatar } from './lukas-avatar'
import { animateWidgetMorph } from './widget-morph'
import { ChatRateLimitError, streamReply, warmUpChat, type ChatMessage, type ContactCard as Card } from './public-chat'
import { ContactCard } from './contact-card'
import styles from './lukas-widget.module.css'

export function LukasWidget({ lang }: { lang: HdLang }) {
  const copy = widgetCopy[lang]
  const launcher = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const motion = useRef<{ animations: Animation[]; direction: 'opening' | 'closing' } | null>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const request = useRef<AbortController | null>(null)
  const follow = useRef(true)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [reply, setReply] = useState('')
  const [error, setError] = useState<'limited' | 'error' | null>(null)
  const [card, setCard] = useState<Card | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  function finishMorph(panel: HTMLDialogElement, direction: 'opening' | 'closing', animations: Animation[]) {
    const current = { direction, animations }
    motion.current = current
    void Promise.all(animations.map(animation => animation.finished)).then(() => {
      if (motion.current !== current) return
      if (direction === 'closing') panel.close()
      delete panel.dataset.morph
      animations.forEach(animation => animation.cancel())
      motion.current = null
    }, () => {})
  }

  useLayoutEffect(() => {
    const panel = dialog.current
    const button = launcher.current
    if (!open || !panel || !button || panel.open) return
    const viewport = window.visualViewport
    if (viewport) {
      panel.style.setProperty('--viewport-height', `${viewport.height}px`)
      panel.style.setProperty('--viewport-top', `${viewport.offsetTop}px`)
    }
    panel.showModal()
    const animations = animateWidgetMorph(panel, button, 'opening')
    if (animations.length) finishMorph(panel, 'opening', animations)
  }, [open])

  useLayoutEffect(() => () => {
    motion.current?.animations.forEach(animation => animation.cancel())
    motion.current = null
  }, [])

  function closeWidget() {
    const panel = dialog.current
    const button = launcher.current
    if (!panel?.open || !button || motion.current?.direction === 'closing') return
    const running = motion.current
    if (running?.direction === 'opening' && running.animations.every(animation => animation.playState === 'running')) {
      panel.dataset.morph = 'closing'
      running.animations.forEach(animation => animation.reverse())
      finishMorph(panel, 'closing', running.animations)
      return
    }
    running?.animations.forEach(animation => animation.cancel())
    const animations = animateWidgetMorph(panel, button, 'closing')
    if (animations.length) finishMorph(panel, 'closing', animations)
    else panel.close()
  }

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
    setCard(null)
    setDraft(current => current.trim() === content ? '' : current)
    try {
      const answer = await streamReply(next, controller.signal, setReply, setCard)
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
    <div data-track-ignore data-lukas>
      <div className={styles.flight} data-chat-flight="">
        <button type="button" ref={launcher} className={styles.launcher} aria-label={copy.open}
          aria-haspopup="dialog" aria-controls="lukas-chat" aria-expanded={open}
          onPointerEnter={warmUpChat} onFocus={warmUpChat} onClick={() => { warmUpChat(); setOpen(true) }}>
          <LukasAvatar expression="happy" />
          <span data-chat-launcher-label>L.U.K.A.S.</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>

      <dialog ref={dialog} id="lukas-chat" className={styles.dialog} aria-labelledby="lukas-chat-title"
        onCancel={event => { event.preventDefault(); closeWidget() }}
        onClose={() => {
          setOpen(false)
          requestAnimationFrame(() => {
            if (!dialog.current?.open) launcher.current?.focus({ preventScroll: true })
          })
        }}>
        {open && <>
          <span className={styles.morphLabel} data-chat-morph-label aria-hidden="true">L.U.K.A.S. <ArrowUpRight size={15} /></span>
          <header className={styles.header}>
            <LukasAvatar mood={reply ? 'speaking' : pending ? 'thinking' : draft.trim() ? 'listening' : 'idle'}
              expression={reply ? 'happy' : pending ? 'curious' : 'happy'} />
            <div data-chat-morph-content>
              <h2 id="lukas-chat-title">L.U.K.A.S.</h2>
              <p>{copy.role}</p>
            </div>
            <button type="button" autoFocus aria-label={copy.close} className={styles.close}
              data-chat-morph-content onClick={closeWidget}><X size={20} aria-hidden="true" /></button>
          </header>

          <div className={styles.scroll} data-chat-morph-content ref={scroll} onScroll={event => {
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
            {card && !pending && <ContactCard card={card} copy={copy}
              onDismiss={() => setCard(null)}
              onDone={sent => { if (sent) setMessages(current => [...current, { role: 'assistant' as const, content: copy.cardSent }].slice(-20)); setCard(null) }} />}
            <p className={styles.status} role="status">{pending ? reply ? copy.answering : copy.waiting : ''}</p>
            {error && <div className={styles.error}>
              <p role="alert">{copy[error]}</p>
              <a href={localizedPath(lang, '/kontakt/')}>{copy.contact}<ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>}
          </div>

          <footer className={styles.footer} data-chat-morph-content>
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
