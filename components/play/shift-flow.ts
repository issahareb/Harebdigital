import type { Face, Mood } from './robot'

/* Ablauf der vier Aufträge. Hier steht nur die Logik, die Texte stehen in
   shift-copy.ts. Jeder Auftrag hält mindestens einmal an und wartet auf eine
   Entscheidung: genau so arbeitet L.U.K.A.S. auch in echt. */
export const TASKS = ['mail', 'offers', 'call', 'post'] as const
export type TaskId = (typeof TASKS)[number]
export type Node =
  | { type: 'work'; face: Face; mood?: Mood; ms: number; next: string }
  | { type: 'ask'; face: Face; next: Record<string, string> }
  | { type: 'send'; face: Face }
  | { type: 'end'; face: Face; result: 'sent' | 'kept' | 'noted' }

const SENT: Node = { type: 'end', face: 'delighted', result: 'sent' }
const KEPT: Node = { type: 'end', face: 'wink', result: 'kept' }

export const FLOWS: Record<TaskId, Record<string, Node>> = {
  mail: {
    start: { type: 'work', face: 'surprised', ms: 2100, next: 'scan' },
    scan: { type: 'work', face: 'neutral', mood: 'thinking', ms: 2700, next: 'gap' },
    gap: { type: 'work', face: 'puzzled', ms: 2500, next: 'ask' },
    ask: { type: 'ask', face: 'puzzled', next: { included: 'write', extra: 'write', call: 'write' } },
    write: { type: 'work', face: 'happy', mood: 'thinking', ms: 2700, next: 'send' },
    send: { type: 'send', face: 'neutral' },
    sent: SENT,
    kept: KEPT,
  },
  offers: {
    start: { type: 'work', face: 'neutral', mood: 'thinking', ms: 2400, next: 'clash' },
    clash: { type: 'work', face: 'angry', ms: 3200, next: 'ask' },
    ask: { type: 'ask', face: 'neutral', next: { fast: 'write', week: 'write', tight: 'stuck' } },
    stuck: { type: 'ask', face: 'sad', next: { wait: 'write', more: 'write' } },
    write: { type: 'work', face: 'happy', mood: 'thinking', ms: 2300, next: 'send' },
    send: { type: 'send', face: 'neutral' },
    sent: SENT,
    kept: KEPT,
  },
  call: {
    start: { type: 'work', face: 'surprised', ms: 1900, next: 'talk' },
    talk: { type: 'work', face: 'happy', mood: 'speaking', ms: 6200, next: 'note' },
    note: { type: 'work', face: 'happy', ms: 2200, next: 'ask' },
    ask: { type: 'ask', face: 'neutral', next: { self: 'noted', tue: 'write', thu: 'write' } },
    write: { type: 'work', face: 'happy', mood: 'thinking', ms: 2300, next: 'send' },
    send: { type: 'send', face: 'neutral' },
    sent: SENT,
    kept: KEPT,
    noted: { type: 'end', face: 'delighted', result: 'noted' },
  },
  post: {
    start: { type: 'work', face: 'surprised', ms: 2300, next: 'draft' },
    draft: { type: 'work', face: 'happy', mood: 'thinking', ms: 2600, next: 'ask' },
    ask: { type: 'ask', face: 'puzzled', next: { sat: 'send', fri: 'send', open: 'send' } },
    send: { type: 'send', face: 'wink' },
    sent: SENT,
    kept: KEPT,
  },
}

/* Rechnung des Angebotsvergleichs. Zehn gleiche Monitore, zwei Anbieter. */
export const OFFERS = [
  { id: 'A', price: 840, shipping: 90, days: 6 },
  { id: 'B', price: 980, shipping: 70, days: 2 },
].map(offer => ({ ...offer, total: offer.price + offer.shipping }))
export const TIGHT_BUDGET = 1000
export const pickOffer = (picks: Record<string, string>) => {
  const choice = picks.stuck ?? picks.ask
  return choice === 'fast' || choice === 'more' ? OFFERS[1] : choice === 'week' || choice === 'wait' ? OFFERS[0] : null
}

export const TASK_EVENT = 'lukas:auftrag'
export const giveTask = (id: TaskId) => window.dispatchEvent(new CustomEvent<TaskId>(TASK_EVENT, { detail: id }))
