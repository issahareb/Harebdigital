import type { HdLang } from '@/lib/hd-texte'

/* Was am iPhone passiert. L.U.K.A.S. spielt keine Schleife ab: Wie lange er tippt,
   wann er hochschaut und wohin, würfelt er jedes Mal neu. */
export type Act = 'type' | 'read' | 'look' | 'across' | 'think' | 'joy' | 'photo' | 'rest'
export type Card = { title: string; line: string }
export type Item = { id: number; by: 'you' | 'lukas'; text?: string; photo?: boolean; card?: Card; state?: 'tap' | 'allowed' }
type Step = { you: string; photo?: boolean } | { lukas: string } | { ask: Card } | { selfie: true }

export const STORY: Record<HdLang, Step[][]> = {
  de: [
    [{ you: 'Schieb Frau Wolf bitte auf Donnerstag.' }, { lukas: 'Donnerstag um 10 Uhr ist frei. Darf ich ihr das schreiben?' }, { ask: { title: 'Mail an Frau Wolf', line: 'Neuer Termin: Donnerstag, 10 Uhr' } }, { lukas: 'Ist raus. Dein Kalender stimmt auch schon.' }],
    [{ you: 'Mach daraus einen Beitrag.', photo: true }, { lukas: 'Schöner Laden! Zwei Entwürfe liegen in deinem Posteingang. Online geht nur, was du freigibst.' }, { you: 'Und was machst du so?' }, { selfie: true }, { lukas: 'Selfies. Und dein Angebot, das ist fertig.' }],
    [{ you: 'Was muss ich heute noch entscheiden?' }, { lukas: 'Nur eins: Die Fliesen kommen erst Freitag. Soll ich dem Kunden Bescheid geben?' }, { ask: { title: 'Nachricht an den Kunden', line: 'Lieferung verschiebt sich auf Freitag' } }, { lukas: 'Erledigt. Mach Feierabend.' }],
  ],
  en: [
    [{ you: 'Please move Ms Wolf to Thursday.' }, { lukas: 'Thursday at 10 is free. May I write to her?' }, { ask: { title: 'Email to Ms Wolf', line: 'New appointment: Thursday, 10 am' } }, { lukas: 'Sent. Your calendar is up to date too.' }],
    [{ you: 'Turn this into a post.', photo: true }, { lukas: 'Lovely shop! Two drafts are in your inbox. Only what you approve goes online.' }, { you: 'And what are you up to?' }, { selfie: true }, { lukas: 'Selfies. And your quote, which is ready.' }],
    [{ you: 'What do I still have to decide today?' }, { lukas: 'Just one thing: the tiles arrive on Friday. Shall I let the customer know?' }, { ask: { title: 'Message to the customer', line: 'Delivery moves to Friday' } }, { lukas: 'Done. Call it a day.' }],
  ],
  es: [
    [{ you: 'Pasa a la señora Wolf al jueves.' }, { lukas: 'El jueves a las 10 está libre. ¿Le escribo?' }, { ask: { title: 'Correo a la señora Wolf', line: 'Nueva cita: jueves, 10:00' } }, { lukas: 'Enviado. Tu calendario también está al día.' }],
    [{ you: 'Haz una publicación con esto.', photo: true }, { lukas: '¡Qué tienda! Tienes dos borradores en la bandeja. Solo se publica lo que tú apruebas.' }, { you: '¿Y tú qué haces?' }, { selfie: true }, { lukas: 'Selfies. Y tu presupuesto, que ya está listo.' }],
    [{ you: '¿Qué me queda por decidir hoy?' }, { lukas: 'Solo una cosa: los azulejos llegan el viernes. ¿Aviso al cliente?' }, { ask: { title: 'Mensaje al cliente', line: 'La entrega pasa al viernes' } }, { lukas: 'Hecho. Descansa.' }],
  ],
}

/** So steht das Gespräch still, wenn sich nichts bewegen soll. */
export function finished(lang: HdLang): Item[] {
  return STORY[lang][0].map((step, id) => 'you' in step ? { id, by: 'you', text: step.you } : 'ask' in step ? { id, by: 'lukas', card: step.ask, state: 'allowed' } : { id, by: 'lukas', text: 'lukas' in step ? step.lukas : '' })
}

export type Stage = {
  act: (act: Act) => void
  /** Ersetzt den Eintrag mit derselben Nummer oder hängt ihn an. */
  put: (item: Item) => void
  clear: () => void
  thinking: (on: boolean) => void
  /** Wartet. Die Zeit läuft nur, solange jemand zusieht. */
  wait: (ms: number) => Promise<void>
}

const between = (from: number, to: number) => from + Math.random() * (to - from)
const pick = <T,>(list: T[], not?: T) => { const rest = list.filter(x => x !== not); return rest[Math.floor(Math.random() * rest.length)] }

/** Er tippt in Schüben und schaut dazwischen auf, mal kurz, mal lang, nie zweimal gleich hintereinander. */
async function type(text: string, id: number, stage: Stage) {
  let shown = 0
  let glance: Act | undefined
  while (shown < text.length) {
    stage.act('type')
    const end = Math.min(text.length, shown + Math.round(between(9, 34)))
    while (shown < end) {
      shown = Math.min(end, shown + (Math.random() < .3 ? 2 : 1))
      stage.put({ id, by: 'lukas', text: text.slice(0, shown) })
      await stage.wait(between(22, 74))
    }
    if (text.length - shown < 7) continue
    if (Math.random() < .82) {
      glance = pick<Act>(['look', 'look', 'think', 'across', 'read'], glance)
      stage.act(glance)
      await stage.wait(glance === 'read' ? between(450, 900) : between(650, 2100))
    }
  }
}

export async function perform(steps: Step[], stage: Stage) {
  let id = 0
  for (const step of steps) {
    if ('you' in step) {
      stage.put({ id: id++, by: 'you', text: step.you, photo: step.photo })
      await stage.wait(between(350, 900))
      stage.act('read')
      stage.thinking(true)
      await stage.wait(between(900, 1700))
      if (step.photo) { stage.act('joy'); await stage.wait(1100) }
      else if (Math.random() < .5) { stage.act('think'); await stage.wait(between(700, 1500)) }
      stage.thinking(false)
    } else if ('lukas' in step) {
      await type(step.lukas, id++, stage)
      stage.act(pick<Act>(['look', 'across']))
      await stage.wait(between(900, 1900))
    } else if ('ask' in step) {
      const card = { id: id++, by: 'lukas' as const, card: step.ask }
      stage.put(card)
      stage.act('across')
      await stage.wait(between(1700, 2700))
      stage.put({ ...card, state: 'tap' })
      await stage.wait(420)
      stage.put({ ...card, state: 'allowed' })
      await stage.wait(300)
      stage.act('joy')
      await stage.wait(between(1100, 1700))
    } else {
      stage.act('look')
      await stage.wait(700)
      stage.act('photo')
      await stage.wait(between(1500, 2100))
    }
  }
  stage.act('look')
  await stage.wait(between(1600, 2600))
  stage.act('rest')
  await stage.wait(between(1500, 3200))
  stage.clear()
  await stage.wait(700)
}
