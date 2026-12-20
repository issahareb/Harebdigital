'use client'

import { useRef, useState } from 'react'
import { ArrowRight, Check, CircleHelp, FileText, RotateCcw, Sparkles } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import s from './offer-demo.module.css'

const copy = {
  de: {
    label: 'Interaktive Simulation',
    title: 'Welches Angebot passt?',
    task: 'Zwei Anbieter, zehn gleiche Monitore. Ändere Budget oder Lieferfrist und sieh, welches Angebot L.U.K.A.S. empfiehlt.',
    budget: 'Maximaler Preis',
    delivery: 'Lieferfrist',
    days: 'Tage',
    notice: 'Fiktive Angebote. Es wird nichts bestellt oder verschickt.',
    columns: ['Angebot', 'Preis + Versand', 'Lieferung', 'Gesamt'],
    recommends: 'L.U.K.A.S. empfiehlt',
    none: 'Kein Angebot passt.',
    saving: (amount: string) => `Beide Angebote passen. Mit A sparst du inklusive Versand ${amount}.`,
    tooLate: 'Nur B liefert innerhalb von drei Tagen. A wäre günstiger, braucht aber sechs Tage.',
    tooMuch: (amount: string) => `A kommt rechtzeitig und liegt im Budget. B kostet ${amount} zu viel.`,
    ask: (amount: string) =>
      `Kannst du sechs Tage auf A warten oder das Budget für B um ${amount} erhöhen? L.U.K.A.S. wartet auf deine Entscheidung.`,
    open: 'Bestellentwurf ansehen',
    draft: 'Entwurf für Angebot',
    order: (price: string, days: number) =>
      `„Wir möchten die zehn Monitore für insgesamt ${price} inklusive Versand bestellen. Bitte bestätigen Sie die Lieferung innerhalb von ${days} Tagen.“`,
    cancel: 'Abbrechen',
    approve: 'Freigabe simulieren',
    done: 'Freigabe simuliert',
    summary: (id: string, price: string) =>
      `Du hast Angebot ${id} für ${price} im Beispiel freigegeben. Es wurde keine Bestellung verschickt.`,
    reset: 'Neu starten',
  },
  en: {
    label: 'Interactive simulation',
    title: 'Which quote fits?',
    task: 'Two suppliers, ten identical monitors. Change the budget or deadline to see which quote L.U.K.A.S. recommends.',
    budget: 'Maximum price',
    delivery: 'Delivery deadline',
    days: 'days',
    notice: 'Fictional quotes. Nothing will be ordered or sent.',
    columns: ['Quote', 'Price + shipping', 'Delivery', 'Total'],
    recommends: 'L.U.K.A.S. recommends',
    none: 'Neither quote fits.',
    saving: (amount: string) => `Both quotes qualify. With A you save ${amount} including shipping.`,
    tooLate: 'Only B can deliver within three days. A costs less but takes six days.',
    tooMuch: (amount: string) => `A arrives on time and fits your budget. B costs ${amount} too much.`,
    ask: (amount: string) =>
      `Can you wait six days for A or raise the budget by ${amount} for B? L.U.K.A.S. will wait for your decision.`,
    open: 'View draft order',
    draft: 'Draft order for quote',
    order: (price: string, days: number) =>
      `“We would like to order ten monitors for ${price} including shipping. Please confirm delivery within ${days} days.”`,
    cancel: 'Cancel',
    approve: 'Simulate approval',
    done: 'Approval simulated',
    summary: (id: string, price: string) =>
      `You approved quote ${id} for ${price} in the simulation. No order was sent.`,
    reset: 'Restart',
  },
  es: {
    label: 'Simulación interactiva',
    title: '¿Qué oferta encaja?',
    task: 'Dos proveedores y diez monitores iguales. Cambia el presupuesto o el plazo de entrega para ver qué oferta recomienda L.U.K.A.S.',
    budget: 'Precio máximo',
    delivery: 'Plazo de entrega',
    days: 'días',
    notice: 'Ofertas ficticias. No se realizará ni se enviará ningún pedido.',
    columns: ['Oferta', 'Precio + envío', 'Entrega', 'Total'],
    recommends: 'L.U.K.A.S. recomienda',
    none: 'Ninguna oferta encaja.',
    saving: (amount: string) =>
      `Ambas ofertas cumplen los requisitos. Con A ahorras ${amount} con el envío incluido.`,
    tooLate: 'Solo B entrega en un plazo de tres días. A cuesta menos, pero tarda seis días.',
    tooMuch: (amount: string) =>
      `A llega a tiempo y se ajusta al presupuesto. B supera el límite en ${amount}.`,
    ask: (amount: string) =>
      `¿Puedes esperar seis días por A o aumentar el presupuesto en ${amount} para B? L.U.K.A.S. espera tu decisión.`,
    open: 'Ver borrador del pedido',
    draft: 'Borrador para la oferta',
    order: (price: string, days: number) =>
      `«Queremos pedir diez monitores por un total de ${price} con envío incluido. Confirmen la entrega en un plazo de ${days} días, por favor».`,
    cancel: 'Cancelar',
    approve: 'Simular aprobación',
    done: 'Aprobación simulada',
    summary: (id: string, price: string) =>
      `Aprobaste la oferta ${id} por ${price} en la simulación. No se envió ningún pedido.`,
    reset: 'Reiniciar',
  },
}

const offers = [
  { id: 'A', price: 840, shipping: 90, days: 6 },
  { id: 'B', price: 980, shipping: 70, days: 2 },
].map((offer) => ({ ...offer, total: offer.price + offer.shipping }))

type Stage = 'compare' | 'draft' | 'approved'

export function OfferDemo({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  const [budget, setBudget] = useState(1100)
  const [days, setDays] = useState(7)
  const [stage, setStage] = useState<Stage>('compare')
  const primary = useRef<HTMLButtonElement>(null)
  const currency = new Intl.NumberFormat(lang, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
    useGrouping: true,
  })
  const money = (value: number) => currency.format(value)
  const matches = offers
    .filter((offer) => offer.total <= budget && offer.days <= days)
    .sort((a, b) => a.total - b.total)
  const [best, alternative] = matches
  const overBudget = money(offers[1].total - budget)
  const reason = !best
    ? t.ask(overBudget)
    : alternative
      ? t.saving(money(alternative.total - best.total))
      : best.id === 'A'
        ? t.tooMuch(overBudget)
        : t.tooLate
  const criteria = [
    { name: 'budget', label: t.budget, options: [1000, 1100], value: budget, set: setBudget, format: money },
    {
      name: 'delivery',
      label: t.delivery,
      options: [3, 7],
      value: days,
      set: setDays,
      format: (n: number) => `${n} ${t.days}`,
    },
  ]
  const Icon = !best ? CircleHelp : stage === 'draft' ? FileText : stage === 'approved' ? Check : Sparkles

  return (
    <section id="demo" className={`wrap ${s.demo}`} aria-labelledby="demo-heading">
      <div>
        <span className="eyebrow">{t.label}</span>
        <h2 id="demo-heading">{t.title}</h2>
        <p className={s.task}>{t.task}</p>
        <div className={s.controls}>
          {criteria.map(({ name, label, options, value, set, format }) => (
            <fieldset key={name}>
              <legend>{label}</legend>
              <div className={s.switch}>
                {options.map((n) => (
                  <label key={n}>
                    <input
                      type="radio"
                      name={name}
                      value={n}
                      checked={value === n}
                      onChange={() => {
                        set(n)
                        setStage('compare')
                      }}
                    />
                    <span>{format(n)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <p className={s.notice}>{t.notice}</p>
      </div>
      <div className={s.sheet}>
        <table className={s.table}>
          <thead>
            <tr>
              {t.columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {offers.map((offer) => (
              <tr key={offer.id} data-best={best?.id === offer.id}>
                <th scope="row">
                  <span>{offer.id}</span>
                </th>
                <td>
                  {money(offer.price)} + {money(offer.shipping)}
                </td>
                <td>
                  {offer.days} {t.days}
                </td>
                <td>{money(offer.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div role="status" aria-atomic="true" className={s.response}>
          <h3>
            <Icon key={stage + days + budget} size={22} aria-hidden />
            {!best
              ? t.none
              : stage === 'approved'
                ? t.done
                : `${stage === 'draft' ? t.draft : t.recommends} ${best.id}`}
          </h3>
          <p>
            {!best || stage === 'compare'
              ? reason
              : stage === 'draft'
                ? t.order(money(best.total), best.days)
                : t.summary(best.id, money(best.total))}
          </p>
        </div>
        {best && (
          <div className={s.actions}>
            <button
              ref={primary}
              type="button"
              className={stage === 'draft' ? 'text-link' : 'button button-dark'}
              onClick={() => {
                if (stage === 'approved') {
                  setBudget(1100)
                  setDays(7)
                }
                setStage(stage === 'compare' ? 'draft' : 'compare')
              }}
            >
              {stage === 'compare' ? t.open : stage === 'draft' ? t.cancel : t.reset}
              {stage === 'compare' && <ArrowRight size={17} aria-hidden />}
              {stage === 'approved' && <RotateCcw size={17} aria-hidden />}
            </button>
            {stage === 'draft' && (
              <button
                type="button"
                className="button button-dark"
                onClick={() => {
                  primary.current?.focus({ preventScroll: true })
                  setStage('approved')
                }}
              >
                {t.approve}
                <Check size={17} aria-hidden />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
