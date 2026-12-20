import { FileSearch, GitFork, History, Mail, Phone, ShieldCheck } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { Disclosure } from '../disclosure'
import { VoiceStage } from '../voice-stage'
import s from './capabilities.module.css'

const capabilities = [
  { id: 'lukas-aufgaben', icon: GitFork },
  { id: 'lukas-recherche', icon: FileSearch },
  { id: 'lukas-gedaechtnis', icon: History },
  { id: 'lukas-freigaben', icon: ShieldCheck },
  { id: 'lukas-nachrichten', icon: Mail },
  // Existing deep links to the voice samples target the disclosure itself.
  { id: 'lukas', icon: Phone },
] as const

type Row = [title: string, summary: string, example: string]
type Copy = {
  label: string
  title: string
  intro: string
  more: string
  less: string
  listen: string
  rows: [Row, Row, Row, Row, Row, Row]
}

const copy: Record<HdLang, Copy> = {
  de: {
    label: 'L.U.K.A.S. im Einsatz',
    title: 'Was du abgeben kannst.',
    intro: 'Du bestimmst, auf welche Daten und Werkzeuge L.U.K.A.S. zugreifen darf. So könnte er dein Team bei der Auswahl eines Lieferanten unterstützen.',
    more: 'Beispiel',
    less: 'Schließen',
    listen: 'Hörbeispiele',
    rows: [
      [
        'Aufgaben verteilen',
        'Ein Ziel in Teilaufträge zerlegen und die Ergebnisse zusammenführen.',
        'Du brauchst bis Freitag drei Angebote. L.U.K.A.S. kann einen Agenten mit der Anbietersuche beauftragen und einen zweiten die Anforderungen aus deinem Briefing zusammenstellen lassen.',
      ],
      [
        'Quellen prüfen',
        'Angaben vergleichen und offene Fragen markieren.',
        'Auf der Website steht „sofort lieferbar“, im Angebot „vier Wochen“. L.U.K.A.S. stellt beide Angaben mit Quelle gegenüber. Du siehst, wo sich eine Rückfrage lohnt.',
      ],
      [
        'Arbeit fortsetzen',
        'Änderungen merken und nach einer Pause am letzten Stand anknüpfen.',
        'Dein Team erhöht die Stückzahl von 30 auf 50. Wenn die Arbeit am Montag weitergeht, kann L.U.K.A.S. die neue Menge und die Nachricht dazu aufgreifen. Bereits geprüfte Anbieter bleiben im Vergleich.',
      ],
      [
        'Grenzen setzen',
        'Zugriffe, Freigaben und Kosten der KI festlegen.',
        'Du gibst nur den Angebotsordner zum Lesen frei und begrenzt das Budget für die KI-Aufrufe. L.U.K.A.S. darf die Angebote auswerten. Eine Bestellung bleibt dir vorbehalten.',
      ],
      [
        'Nachrichten vorbereiten',
        'Fehlende Angaben in einer gezielten Rückfrage zusammenfassen.',
        'Bei einem Angebot fehlen Versandkosten und Liefertermin. L.U.K.A.S. formuliert eine kurze E-Mail an den Anbieter. Du prüfst den Entwurf und entscheidest über den Versand.',
      ],
      [
        'Telefonate annehmen',
        'Anliegen erfassen und Rückrufwünsche weitergeben.',
        'Ein Lieferant ruft an, während du im Gespräch bist. Mit eingerichteter Telefonie kann L.U.K.A.S. den Grund des Anrufs, eine Nummer und die passende Rückrufzeit aufnehmen.',
      ],
    ],
  },
  en: {
    label: 'L.U.K.A.S. at work',
    title: 'What you can delegate.',
    intro: 'You decide which data and tools L.U.K.A.S. can access. Here’s how it could help your team choose a supplier.',
    more: 'Example',
    less: 'Close',
    listen: 'Voice samples',
    rows: [
      [
        'Delegate tasks',
        'Break a goal into smaller jobs and bring the results together.',
        'You need three quotes by Friday. L.U.K.A.S. can ask one agent to find suppliers while another gathers the requirements from your brief.',
      ],
      [
        'Check sources',
        'Compare claims and flag unanswered questions.',
        'The website says “in stock” and the quote says “four weeks”. L.U.K.A.S. shows the two claims alongside their sources so you know what to ask.',
      ],
      [
        'Resume work',
        'Keep track of changes and pick up where you left off.',
        'Your team increases the order from 30 to 50 units. When work resumes on Monday, L.U.K.A.S. can use the updated quantity and the message behind it, keeping the suppliers already reviewed in the comparison.',
      ],
      [
        'Set limits',
        'Decide who has access, what needs approval and how much AI calls can cost.',
        'You allow read-only access to the quotes folder and set a budget for AI calls. L.U.K.A.S. can compare the quotes while you retain the sole authority to place an order.',
      ],
      [
        'Draft messages',
        'Turn missing information into a focused follow-up.',
        'A quote is missing shipping costs and a delivery date. L.U.K.A.S. drafts a short email to the supplier. You review it and decide whether to send it.',
      ],
      [
        'Answer calls',
        'Record the reason for a call and pass on callback requests.',
        'A supplier calls while you’re in a meeting. With telephony enabled, L.U.K.A.S. can take down the reason for the call, a number and a convenient time to call back.',
      ],
    ],
  },
  es: {
    label: 'L.U.K.A.S. en acción',
    title: 'Qué puedes delegar.',
    intro: 'Tú decides a qué datos y herramientas puede acceder L.U.K.A.S. Así podría ayudar a tu equipo a elegir un proveedor.',
    more: 'Ejemplo',
    less: 'Cerrar',
    listen: 'Escuchar ejemplos',
    rows: [
      [
        'Repartir tareas',
        'Dividir un objetivo en tareas y reunir los resultados.',
        'Necesitas tres presupuestos para el viernes. L.U.K.A.S. puede encargar a un agente la búsqueda de proveedores mientras otro reúne los requisitos de tu proyecto.',
      ],
      [
        'Verificar fuentes',
        'Contrastar datos y señalar las dudas pendientes.',
        'La web indica «disponible» y el presupuesto indica «cuatro semanas». L.U.K.A.S. muestra ambos datos con sus fuentes para que sepas qué preguntar.',
      ],
      [
        'Retomar el trabajo',
        'Recordar los cambios y continuar desde el último paso.',
        'Tu equipo aumenta el pedido de 30 a 50 unidades. Al retomar la tarea el lunes, L.U.K.A.S. puede recuperar la nueva cantidad y el mensaje que la confirma. Los proveedores ya revisados siguen en la comparación.',
      ],
      [
        'Definir límites',
        'Controlar los permisos, las autorizaciones y el coste de la IA.',
        'Concedes acceso de solo lectura a la carpeta de presupuestos y fijas un límite de gasto para las consultas de IA. L.U.K.A.S. puede comparar ofertas. Solo tú puedes hacer el pedido.',
      ],
      [
        'Redactar mensajes',
        'Preparar una consulta con los datos que faltan.',
        'Una oferta no incluye los gastos de envío ni la fecha de entrega. L.U.K.A.S. prepara un correo breve al proveedor. Tú revisas el borrador y decides si enviarlo.',
      ],
      [
        'Atender llamadas',
        'Recoger el motivo de la llamada y las solicitudes de devolución.',
        'Un proveedor llama mientras estás en una reunión. Con la telefonía configurada, L.U.K.A.S. puede tomar nota del motivo, el número y la hora a la que conviene devolver la llamada.',
      ],
    ],
  },
}

export function Capabilities({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  return (
    <section className={`wrap ${s.section}`} id="funktionen" aria-labelledby="functions-title">
      <header className={s.intro} data-motion="fade">
        <div>
          <span className={`eyebrow ${s.label}`}>{t.label}</span>
          <h2 id="functions-title">{t.title}</h2>
        </div>
        <p>{t.intro}</p>
      </header>
      <div className={s.list}>
        {capabilities.map(({ id, icon: Icon }, index) => {
          const [title, summary, example] = t.rows[index]
          const phone = id === 'lukas'
          return (
            <Disclosure
              id={id}
              key={id}
              className={s.row}
              title={
                <>
                  <span className={s.icon} aria-hidden><Icon size={22} strokeWidth={1.6} /></span>
                  <span>{title}</span>
                </>
              }
              summary={summary}
              moreLabel={phone ? t.listen : t.more}
              lessLabel={t.less}
              motion="rule fade"
              lazy={phone ? <VoiceStage lang={lang} /> : undefined}
            >
              <p className={s.example}>{example}</p>
            </Disclosure>
          )
        })}
      </div>
    </section>
  )
}
