export type ChatMessage = { role: 'user' | 'assistant'; content: string }

/** Vorausgefuellte Anfrage aus dem Chat. Der Server verschickt nichts — der Besucher schickt sie selbst ab. */
export type ContactCard = {
  name: string
  email: string
  telefon: string
  leistung: string
  zusammenfassung: string
  naechster_schritt: string
}

export class ChatRateLimitError extends Error {}

const API = 'https://lukas.issahareb.me'
let warmedAt = 0

/**
 * Baut TLS und HTTP/2 zum Chat-Server auf, bevor die erste Frage abgeschickt
 * wird. Gemessen kostet der Verbindungsaufbau aus Europa rund 0,4 s — die
 * spart der Besucher, wenn er den Launcher berührt oder den Chat öffnet.
 * Höchstens einmal pro Minute, ohne Cookies, Antwort wird nicht gelesen.
 */
export function warmUpChat() {
  const now = Date.now()
  if (now - warmedAt < 60_000) return
  warmedAt = now
  void fetch(`${API}/api/healthz`, { mode: 'no-cors', credentials: 'omit', cache: 'no-store' }).catch(() => undefined)
}

function isCard(value: unknown): value is ContactCard {
  if (!value || typeof value !== 'object') return false
  const card = value as Record<string, unknown>
  return ['name', 'email', 'telefon', 'leistung', 'zusammenfassung', 'naechster_schritt']
    .every(key => typeof card[key] === 'string')
}

export async function streamReply(
  messages: ChatMessage[],
  signal: AbortSignal,
  onText: (reply: string) => void,
  onCard?: (card: ContactCard) => void,
) {
  const response = await fetch(`${API}/api/public/chat`, {
    method: 'POST',
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: messages.slice(-19) }),
    signal,
  })
  if (response.status === 429) throw new ChatRateLimitError()
  if (!response.ok || !response.body || !response.headers.get('content-type')?.includes('text/event-stream')) {
    throw new Error('Chat stream unavailable')
  }

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  let reply = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += value
      const events = buffer.split(/\r?\n\r?\n/)
      buffer = events.pop() ?? ''
      for (const event of events) {
        const payload = event.split(/\r?\n/)
          .filter(line => line.startsWith('data:'))
          .map(line => line.slice(5).trimStart()).join('\n')
        if (!payload) continue
        const update = JSON.parse(payload)
        if (update.error) throw new Error('Chat stream failed')
        if (isCard(update.kontaktkarte)) onCard?.(update.kontaktkarte)
        if ((update.answerComplete || update.done) && reply.trim()) return reply.trim()
        if (typeof update.content === 'string') {
          reply += update.content
          onText(reply)
        }
      }
    }
    if (reply.trim()) return reply.trim()
    throw new Error('Chat stream ended before the answer was complete')
  } finally {
    void reader.cancel().catch(() => undefined)
  }
}
