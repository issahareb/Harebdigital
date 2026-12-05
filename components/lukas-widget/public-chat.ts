export type ChatMessage = { role: 'user' | 'assistant'; content: string }

export class ChatRateLimitError extends Error {}

export async function streamReply(
  messages: ChatMessage[],
  signal: AbortSignal,
  onText: (reply: string) => void,
) {
  const response = await fetch('https://lukas.issahareb.me/api/public/chat', {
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
        if ((update.answerComplete || update.done) && reply.trim()) return reply.trim()
        if (typeof update.content === 'string') {
          reply += update.content
          onText(reply)
        }
      }
    }
    throw new Error('Chat stream ended before the answer was complete')
  } finally {
    void reader.cancel().catch(() => undefined)
  }
}
