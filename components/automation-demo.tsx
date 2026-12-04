'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { useReducedMotion } from 'motion/react'
import {
  ArrowUpRight, CalendarClock, Check, ClipboardCheck, Clock3, CreditCard, Database, Globe, Hourglass, Mail, MessageSquare,
  Package, Play, Receipt, RotateCcw, ShoppingBag, Smartphone, Truck, UserRound, type LucideIcon,
} from 'lucide-react'
import s from './automation-demo.module.css'

type Status = 'done' | 'wait'
type Artifact = { kind: 'mail' | 'sms' | 'chat' | 'doc'; head: string; lines: string[] }
type Step = { system: string; icon: LucideIcon; title: string; detail: string; status?: Status; minutes: number; artifact?: Artifact }
type Input = { id: string; label: string; options: { value: string; label: string }[] }
type Scenario = { id: string; label: string; trigger: (v: Record<string, string>) => string; inputs: Input[]; build: (v: Record<string, string>) => Step[] }

/* Drei Abläufe aus dem Alltag kleiner Betriebe. Jede Auswahl links ändert,
   welchen Weg der Ablauf nimmt. Alles ist Beispieldatenbestand, nichts wird
   versendet. Die Minuten sind eine Beispielrechnung für die Handarbeit. */
const SCENARIOS: Scenario[] = [
  {
    id: 'shop',
    label: 'Bestellung im Shop',
    trigger: v => `Neue Bestellung #10482 · Hoodie Schwarz, Größe M · 69,00 € · ${v.pay === 'paypal' ? 'PayPal' : 'Vorkasse'}`,
    inputs: [
      { id: 'pay', label: 'Zahlung', options: [{ value: 'paypal', label: 'PayPal' }, { value: 'vorkasse', label: 'Vorkasse' }] },
      { id: 'stock', label: 'Lager', options: [{ value: 'yes', label: 'Vorrätig' }, { value: 'no', label: 'Ausverkauft' }] },
      { id: 'ship', label: 'Lieferung', options: [{ value: 'dhl', label: 'Versand' }, { value: 'pickup', label: 'Abholung' }] },
    ],
    build: v => {
      const paid = v.pay === 'paypal'
      const steps: Step[] = [
        { system: 'Shop', icon: ShoppingBag, title: 'Bestellung erkannt', detail: 'Bestelldaten, Kundin und Lieferart werden übernommen.', minutes: 1 },
        { system: 'E-Mail', icon: Mail, title: 'Bestellbestätigung verschickt', detail: 'Mit Artikel, Preis und Lieferart.', minutes: 2, artifact: { kind: 'mail', head: 'Danke für deine Bestellung #10482', lines: ['Hallo Lena,', 'deine Bestellung ist bei uns eingegangen: 1 × Hoodie Schwarz, Größe M, 69,00 €.', paid ? 'Wir melden uns, sobald sie unterwegs ist.' : 'Bitte überweise den Betrag mit dem Verwendungszweck 10482.'] } },
        paid
          ? { system: 'Zahlung', icon: CreditCard, title: 'Zahlung bestätigt', detail: 'PayPal meldet den Eingang. Der Ablauf geht weiter.', minutes: 2 }
          : { system: 'Zahlung', icon: CreditCard, title: 'Zahlung offen', detail: 'Bankdaten sind verschickt. Erinnerung in 3 Tagen ist eingeplant. Alles Weitere startet erst nach Zahlungseingang.', status: 'wait', minutes: 3 },
        { system: 'Buchhaltung', icon: Receipt, title: 'Rechnung RE-2026-0142 erstellt', detail: 'Als PDF an die Kundin und an die Buchhaltung übergeben.', minutes: 4 },
        v.stock === 'yes'
          ? { system: 'Lager', icon: Package, title: 'Bestand angepasst', detail: 'Hoodie Schwarz M: 12 auf 11 Stück.', minutes: 2 }
          : { system: 'Lager', icon: Package, title: 'Nicht vorrätig', detail: 'Aufgabe „Nachbestellen“ für dein Team angelegt. Die Kundin bekommt die neue Lieferzeit.', status: 'wait', minutes: 5, artifact: { kind: 'chat', head: 'Team · Lager', lines: ['Hoodie Schwarz M ist ausverkauft.', 'Bestellung #10482 wartet. Bitte nachbestellen.'] } },
        v.ship === 'dhl'
          ? { system: 'Versand', icon: Truck, title: 'Versandlabel erstellt', detail: 'Sendungsnummer 00340434 1672 0098 15 wird gespeichert.', minutes: 4 }
          : { system: 'Versand', icon: Truck, title: 'Zur Abholung bereitgelegt', detail: 'Abholfach 3 ist reserviert.', minutes: 2 },
        { system: 'E-Mail', icon: Mail, title: v.ship === 'dhl' ? 'Versandmail mit Sendungsverfolgung' : 'Abholbereit-Mail verschickt', detail: v.ship === 'dhl' ? 'Mit Link zur Sendungsverfolgung.' : 'Mit Öffnungszeiten und Abholcode.', minutes: 1, artifact: { kind: 'mail', head: v.ship === 'dhl' ? 'Deine Bestellung ist unterwegs' : 'Deine Bestellung liegt bereit', lines: v.ship === 'dhl' ? ['Sendungsnummer: 00340434 1672 0098 15', 'Voraussichtliche Zustellung: morgen'] : ['Abholcode: 4821', 'Mo bis Fr 10 bis 18 Uhr im Laden'] } },
      ]
      return steps
    },
  },
  {
    id: 'anfrage',
    label: 'Anfrage über die Website',
    trigger: v => `Formular von Familie Yilmaz · ${v.kind === 'notfall' ? 'Notfall: Rohrbruch in der Küche' : 'Badsanierung, 8 m², 3 Fotos'}`,
    inputs: [
      { id: 'kind', label: 'Anliegen', options: [{ value: 'bad', label: 'Badsanierung' }, { value: 'notfall', label: 'Notfall: Rohrbruch' }] },
      { id: 'data', label: 'Angaben', options: [{ value: 'ok', label: 'Vollständig' }, { value: 'phone', label: 'Telefon fehlt' }] },
      { id: 'area', label: 'Ort', options: [{ value: 'essen', label: 'Essen' }, { value: 'far', label: 'Außerhalb' }] },
    ],
    build: v => {
      const urgent = v.kind === 'notfall'
      if (v.area === 'far') return [
        { system: 'Website', icon: Globe, title: 'Anfrage eingegangen', detail: urgent ? 'Notfall: Rohrbruch in der Küche.' : 'Badsanierung, 8 m², 3 Fotos.', minutes: 1 },
        { system: 'Prüfung', icon: ClipboardCheck, title: 'Außerhalb des Einsatzgebiets', detail: 'Die Postleitzahl liegt nicht im Einsatzgebiet. Der Ablauf nimmt den kurzen Weg.', minutes: 2 },
        { system: 'E-Mail', icon: Mail, title: 'Freundliche Absage mit Empfehlung', detail: 'Mit Hinweis auf einen Partnerbetrieb in der Nähe.', minutes: 4, artifact: { kind: 'mail', head: 'Eure Anfrage bei uns', lines: ['Hallo Familie Yilmaz,', 'leider liegt euer Ort außerhalb unseres Einsatzgebiets.', 'Ein Partnerbetrieb in eurer Nähe hilft euch gern weiter.'] } },
      ]
      const steps: Step[] = [
        { system: 'Website', icon: Globe, title: 'Anfrage eingegangen', detail: urgent ? 'Notfall: Rohrbruch in der Küche.' : 'Badsanierung, 8 m², 3 Fotos.', minutes: 1 },
        v.data === 'ok'
          ? { system: 'Prüfung', icon: ClipboardCheck, title: 'Pflichtangaben vollständig', detail: 'Name, Adresse, Telefon und Anliegen sind da.', minutes: 2 }
          : { system: 'Prüfung', icon: ClipboardCheck, title: 'Telefonnummer fehlt', detail: 'Rückfrage ist verschickt. Der Vorgang bleibt offen, bis die Antwort da ist.', status: 'wait', minutes: 3, artifact: { kind: 'mail', head: 'Kurze Rückfrage zu eurer Anfrage', lines: ['Hallo Familie Yilmaz,', 'unter welcher Nummer erreichen wir euch am besten?'] } },
        { system: 'Kundensystem', icon: Database, title: 'Kontakt und Vorgang A-2291 angelegt', detail: 'Mit Fotos, Adresse und Verlauf an einem Ort.', minutes: 3 },
        urgent
          ? { system: 'Team', icon: Smartphone, title: 'Bereitschaft sofort informiert', detail: 'SMS an den Meister im Dienst, mit Adresse und Rückrufnummer.', minutes: 2, artifact: { kind: 'sms', head: 'Notfall · A-2291', lines: ['Rohrbruch Küche, Fam. Yilmaz, Essen-Holsterhausen.', 'Rückrufnummer steht im Vorgang.'] } }
          : { system: 'Team', icon: UserRound, title: 'Herrn Krämer zugewiesen', detail: 'Zuständig für Bäder. Er sieht den Vorgang in seiner Liste.', minutes: 2 },
        urgent
          ? { system: 'Kalender', icon: CalendarClock, title: 'Einsatz heute 16:00 eingeplant', detail: 'Im nächsten freien Fenster der Bereitschaft.', minutes: 3 }
          : { system: 'Angebot', icon: Receipt, title: 'Angebotsentwurf zur Freigabe', detail: 'Aus der Vorlage „Bad bis 10 m²“. Freigeben musst du selbst.', minutes: 12 },
        { system: 'E-Mail', icon: Mail, title: 'Eingangsbestätigung verschickt', detail: 'Mit dem nächsten Schritt und einem festen Ansprechpartner.', minutes: 2, artifact: { kind: 'mail', head: 'Wir haben eure Anfrage', lines: ['Hallo Familie Yilmaz,', urgent ? 'unser Notdienst ist heute um 16:00 Uhr bei euch.' : 'Herr Krämer meldet sich bis Donnerstag mit einem Angebot.'] } },
      ]
      return steps
    },
  },
  {
    id: 'termin',
    label: 'Termin morgen',
    trigger: () => 'Morgen 9:30 · Heizungswartung · Familie Becker',
    inputs: [
      { id: 'channel', label: 'Erinnerung', options: [{ value: 'sms', label: 'SMS' }, { value: 'mail', label: 'E-Mail' }] },
      { id: 'answer', label: 'Antwort', options: [{ value: 'yes', label: 'Bestätigt' }, { value: 'no', label: 'Sagt ab' }] },
    ],
    build: v => {
      const sms = v.channel === 'sms'
      const steps: Step[] = [
        { system: 'Kalender', icon: CalendarClock, title: 'Termin in 24 Stunden erkannt', detail: 'Der Ablauf startet jeden Tag um 9:00 von selbst.', minutes: 1 },
        { system: sms ? 'SMS' : 'E-Mail', icon: sms ? Smartphone : Mail, title: 'Erinnerung verschickt', detail: 'Mit Uhrzeit, Adresse und Antwortmöglichkeit.', minutes: 3, artifact: { kind: sms ? 'sms' : 'mail', head: sms ? 'Dein Betrieb' : 'Erinnerung: Heizungswartung morgen', lines: ['Hallo Familie Becker, morgen um 9:30 kommt unser Monteur zur Heizungswartung.', sms ? 'Antworte mit JA zur Bestätigung oder NEIN zum Absagen.' : 'Bitte bestätige oder sage über den Link ab.'] } },
      ]
      if (v.answer === 'yes') steps.push(
        { system: 'Kalender', icon: Check, title: 'Termin bestätigt', detail: 'Der Eintrag wird grün markiert.', minutes: 1 },
        { system: 'Team', icon: MessageSquare, title: 'Tagesplan an den Monteur', detail: 'Mit Adresse, Gerätetyp und Notizen vom letzten Besuch.', minutes: 4, artifact: { kind: 'chat', head: 'Team · Tagesplan Mittwoch', lines: ['9:30 Becker, Heizungswartung, Gastherme Vaillant.', 'Notiz: Hund im Garten, bitte klingeln.'] } },
      )
      else steps.push(
        { system: 'Kalender', icon: RotateCcw, title: 'Termin storniert', detail: 'Das Fenster 9:30 ist wieder frei.', minutes: 2 },
        { system: 'Warteliste', icon: Clock3, title: 'Nächster Kunde bekommt den Termin angeboten', detail: 'Familie Schulz steht auf der Warteliste und wird gefragt.', minutes: 6, artifact: { kind: sms ? 'sms' : 'mail', head: 'Früherer Termin frei', lines: ['Hallo Familie Schulz, morgen um 9:30 ist kurzfristig ein Termin frei geworden.', 'Möchtet ihr ihn haben?'] } },
        { system: 'Team', icon: MessageSquare, title: 'Team informiert', detail: 'Der Monteur sieht die Änderung sofort im Plan.', minutes: 2 },
      )
      return steps
    },
  },
]

const STEP_MS = 720
const decimal = (n: number) => n.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export function AutomationDemo({ embedded = false }: { embedded?: boolean }) {
  const reduce = useReducedMotion()
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id)
  const scenario = SCENARIOS.find(item => item.id === scenarioId)!
  const [values, setValues] = useState<Record<string, Record<string, string>>>(() => Object.fromEntries(SCENARIOS.map(item => [item.id, Object.fromEntries(item.inputs.map(input => [input.id, input.options[0].value]))])))
  const current = values[scenario.id]
  const steps = scenario.build(current)
  // Nach einem wartenden Schritt läuft nichts weiter, bis die Bedingung erfüllt ist.
  const stop = steps.findIndex(step => step.status === 'wait')
  const reachable = stop === -1 ? steps.length : stop + 1
  const [shown, setShown] = useState(0)
  const [running, setRunning] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const flow = useRef<HTMLDivElement>(null)
  const Title = embedded ? 'h4' : 'h2'

  const reset = () => { window.clearInterval(timer.current); setRunning(false); setShown(0) }
  useEffect(() => () => window.clearInterval(timer.current), [])

  const run = () => {
    window.clearInterval(timer.current)
    if (reduce) { setShown(reachable); setRunning(false); return }
    setShown(0)
    setRunning(true)
    // Auf dem Handy steht der Ablauf unter den Einstellungen: dorthin mitnehmen.
    const box = flow.current?.getBoundingClientRect()
    if (box && box.top > innerHeight * 0.6) flow.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    let n = 0
    timer.current = window.setInterval(() => {
      n += 1
      setShown(n)
      if (n >= reachable) { window.clearInterval(timer.current); setRunning(false) }
    }, STEP_MS)
  }
  const pick = (input: string, value: string) => { reset(); setValues(all => ({ ...all, [scenario.id]: { ...all[scenario.id], [input]: value } })) }
  const switchScenario = (id: string) => { reset(); setScenarioId(id) }

  const finished = !running && shown >= reachable && shown > 0
  const doneSteps = steps.slice(0, shown)
  const minutes = doneSteps.reduce((sum, step) => sum + step.minutes, 0)
  const seconds = shown * 0.6 + (shown ? 0.2 : 0)
  const waiting = stop !== -1 && shown > stop

  return <section id="automatisierung-demo" className={`${s.section} ${embedded ? '' : 'wrap section-space'}`} aria-labelledby="automation-demo-title" data-track-section="automatisierung-demo">
    <div className={s.head}>
      <div>
        {!embedded && <span className="eyebrow">Automatisierung zum Ausprobieren</span>}
        <Title id="automation-demo-title" className={embedded ? 'demo-title' : s.title}>Ein Ereignis.<br />Alles Weitere läuft von selbst.</Title>
      </div>
      <p className={s.lead}>Wähle einen Ablauf, stell die Bedingungen ein und starte ihn. Du siehst jeden Schritt, jede Nachricht und wo der Ablauf wartet.</p>
    </div>

    <div className={s.demo}>
      <div className={s.control}>
        <div className={s.scenarios} role="group" aria-label="Ablauf wählen">
          {SCENARIOS.map(item => <button key={item.id} type="button" aria-pressed={item.id === scenario.id} onClick={() => switchScenario(item.id)} data-track-id={`automation-scenario-${item.id}`}>{item.label}</button>)}
        </div>
        <div className={s.trigger}>
          <span className={s.kicker}><i />Auslöser</span>
          <p>{scenario.trigger(current)}</p>
        </div>
        {scenario.inputs.map(input => <fieldset key={input.id} className={s.field}>
          <legend>{input.label}</legend>
          <div className={s.segment}>
            {input.options.map(option => <button key={option.value} type="button" aria-pressed={current[input.id] === option.value} onClick={() => pick(input.id, option.value)}>{option.label}</button>)}
          </div>
        </fieldset>)}
        <button type="button" className={s.start} onClick={run} disabled={running} data-track-id="automation-run">
          {finished ? <><RotateCcw size={17} aria-hidden />Noch einmal starten</> : <><Play size={17} aria-hidden />{running ? 'Läuft …' : 'Ablauf starten'}</>}
        </button>
        <p className={s.note}>Beispieldaten. Es wird nichts versendet und nichts gespeichert.</p>
      </div>

      <div ref={flow} className={s.flow}>
        <div className={s.flowHead}>
          <span>Ablauf · {steps.length} Schritte</span>
          <span className={s.status} data-state={running ? 'running' : finished ? (waiting ? 'waiting' : 'done') : 'idle'}>
            {running ? 'Läuft' : finished ? (waiting ? 'Wartet' : 'Erledigt') : 'Bereit'}
          </span>
        </div>
        <ol className={s.steps} style={{ '--progress': steps.length > 1 ? Math.max(0, Math.min(shown, steps.length) - 1) / (steps.length - 1) : 0 } as CSSProperties}>
          {steps.map((step, index) => {
            const state = index < shown ? (step.status === 'wait' ? 'wait' : 'done') : index === shown && running ? 'active' : stop !== -1 && index > stop && shown > stop ? 'blocked' : 'idle'
            const Icon = step.icon
            return <li key={`${scenario.id}-${index}-${step.title}`} className={s.step} data-state={state}>
              <span className={s.node} aria-hidden>{state === 'done' ? <Check size={14} /> : state === 'wait' ? <Hourglass size={13} /> : <Icon size={14} />}</span>
              <div className={s.stepBody}>
                <div className={s.stepTop}>
                  <span className={s.system}>{step.system}</span>
                  {index < shown && <span className={s.time}>+{decimal(index * 0.6 + 0.2)} s</span>}
                  {state === 'blocked' && <span className={s.time}>wartet</span>}
                </div>
                <strong>{step.title}</strong>
                <p>{step.detail}</p>
                {step.artifact && index < shown && <div className={s.artifact} data-kind={step.artifact.kind}>
                  <span className={s.artifactHead}>{step.artifact.kind === 'mail' ? <Mail size={13} aria-hidden /> : step.artifact.kind === 'sms' ? <Smartphone size={13} aria-hidden /> : <MessageSquare size={13} aria-hidden />}{step.artifact.head}</span>
                  {step.artifact.lines.map(line => <span key={line}>{line}</span>)}
                </div>}
              </div>
            </li>
          })}
        </ol>
        <div className={s.summary} aria-live="polite">
          {finished
            ? <><span><b>{shown}</b> von {steps.length} Schritten {waiting ? 'erledigt, der Rest wartet' : 'erledigt'}</span><span><b>{decimal(seconds)} s</b> statt etwa <b>{minutes} Min.</b> Handarbeit</span></>
            : <span>{running ? 'Der Ablauf arbeitet die Schritte nacheinander ab.' : 'Noch nicht gestartet.'}</span>}
        </div>
      </div>
    </div>
    {embedded && <Link className={s.more} href="/leistungen/automatisierung/" transitionTypes={['nav-forward']}>Automatisierung im Detail<ArrowUpRight size={16} aria-hidden /></Link>}
  </section>
}
