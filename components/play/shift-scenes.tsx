import type { CSSProperties, ReactNode } from 'react'
import { Check, Globe, Instagram, Linkedin, Phone } from './scene-icons'
import type { HdLang } from '@/lib/hd-texte'
import { OFFERS, TIGHT_BUDGET, pickOffer, type TaskId } from './shift-flow'
import { shiftMoney, withDate, type ShiftCopy } from './shift-copy'
import s from './shift.module.css'

type SceneProps = { t: ShiftCopy; lang: HdLang; node: string; seen: string[]; picks: Record<string, string>; tone: string; onTone: (tone: string) => void }

/* Text erscheint Wort für Wort, steht für Vorleseprogramme aber sofort ganz da. */
export function Typed({ text }: { text: string }) {
  return <span className={s.typed}>{text.split(' ').map((word, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{word} </span>)}</span>
}
const Sheet = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`${s.sheet} ${className}`}>{children}</div>

function MailScene({ t, node, seen, picks }: SceneProps) {
  const m = t.mail
  const scanned = seen.includes('scan')
  const gap = seen.includes('gap')
  const written = seen.includes('write')
  return <>
    <Sheet className={s.letter}>
      <header><i className={s.avatar}>S</i><span><b>{m.from}</b><small>{m.subject}</small></span></header>
      <p>{m.body}</p>
    </Sheet>
    {scanned && !written && <Sheet className={s.doc}>
      <header><b>{m.doc}</b></header>
      <ul data-scan={node === 'scan' || undefined}>
        {m.rows.map(([label, value]) => <li key={label} data-gap={(gap && !value) || undefined}><span>{label}</span><em>{value ? <><Check />{value}</> : gap ? m.missing : ''}</em></li>)}
      </ul>
    </Sheet>}
    {written && <Sheet className={s.reply}>
      <header><b>{m.reply}</b><small>{m.from}</small></header>
      <p>{m.hello}</p><p><Typed key={picks.ask} text={m.replies[picks.ask]} /></p><p>{m.bye}</p>
    </Sheet>}
  </>
}

function OffersScene({ t, lang, seen, picks }: SceneProps) {
  const o = t.offers
  const money = shiftMoney(lang)
  const best = pickOffer(picks)
  const written = seen.includes('write')
  const tight = picks.ask === 'tight'
  return <>
    <div className={s.offers} data-small={written || undefined}>
      {OFFERS.map(offer => {
        const over = tight && !best && offer.total > TIGHT_BUDGET
        const late = tight && !best && offer.days > 3
        return <Sheet key={offer.id} className={s.offer}>
          <header data-best={best?.id === offer.id || undefined}><i>{offer.id}</i>{best?.id === offer.id ? <b className={s.fits}><Check />{o.best}</b> : <small>{o.item}</small>}</header>
          <dl data-dim={(best && best.id !== offer.id) || undefined}>
            <div><dt>{o.columns[0]}</dt><dd>{money(offer.price)}</dd></div>
            <div><dt>{o.columns[1]}</dt><dd>{money(offer.shipping)}</dd></div>
            <div data-bad={late || undefined}><dt>{o.columns[2]}</dt><dd>{o.days(offer.days)}</dd></div>
            <div data-bad={over || undefined} data-total><dt>{o.columns[3]}</dt><dd>{money(offer.total)}</dd></div>
          </dl>
        </Sheet>
      })}
    </div>
    {seen.includes('clash') && !written && <div className={s.clash}>
      <span><Globe />{o.site} A<b>{o.claim}</b></span><i aria-hidden>≠</i><span>{o.quote} A<b>{o.real}</b></span>
    </div>}
    {written && best && <Sheet className={s.reply}>
      <header><b>{o.order} {best.id}</b><small>{money(best.total)}</small></header>
      <p><Typed key={best.id} text={o.draft(money(best.total), best.days)} /></p>
    </Sheet>}
  </>
}

function CallScene({ t, node, seen, picks }: SceneProps) {
  const c = t.call
  const talked = seen.includes('talk')
  const noted = seen.includes('note')
  const written = seen.includes('write')
  return <>
    <div className={s.phone} data-ring={node === 'start' || undefined} data-small={noted || undefined}>
      <header><i className={s.avatar}><Phone /></i><span><b>{c.caller}</b><small>{c.live}</small></span>
        <span className={s.wave} data-on={node === 'talk' || undefined} aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</span></header>
      {talked && !written && <ol data-live={node === 'talk' || undefined}>{c.lines.map(([who, line], i) => <li key={line} data-who={who} style={{ '--i': i } as CSSProperties}>{line}</li>)}</ol>}
    </div>
    {noted && !written && <Sheet className={s.day}>
      <header><b>{c.day}</b></header>
      <ul>{c.other.map(([time, label]) => <li key={time}><time>{time}</time><span>{label}</span></li>)}<li data-new><time>{c.time}</time><span>{c.entry}</span></li></ul>
    </Sheet>}
    {written && <Sheet className={s.reply}><header><b>{c.draft}</b></header><p><Typed key={picks.ask} text={c.drafts[picks.ask]} /></p></Sheet>}
  </>
}

export function ShopPicture({ label, sign }: { label: string; sign: string }) {
  return <svg viewBox="0 0 320 200" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="200" fill="#8fd3ff" /><circle cx="262" cy="44" r="21" fill="#ffd34f" />
    <path d="M22 52c0-9 7-15 15-15 3-9 19-10 23 0 9-1 15 6 15 15Z" fill="#fff" />
    <path d="M0 156h320v44H0Z" fill="#d9dfcc" /><path d="M0 156h320v7H0Z" fill="#c0c8ae" />
    <rect x="72" y="42" width="176" height="116" rx="5" fill="#fff4dc" />
    <rect x="86" y="96" width="82" height="50" rx="4" fill="#25402f" /><path d="M86 130 128 96h18l-52 50h-8Z" fill="#fff" opacity=".18" />
    <rect x="184" y="90" width="46" height="68" rx="4" fill="#12180f" /><circle cx="221" cy="126" r="3" fill="var(--accent)" />
    <rect x="98" y="50" width="124" height="18" rx="6" fill="#12180f" /><text x="160" y="63.500" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--accent)" fontFamily="inherit">{sign}</text>
    <path d="M66 72h188l8 22H58Z" fill="#ff6fa8" /><path d="M93 72h27l-4 22H86ZM147 72h26l1 22h-28ZM200 72h27l7 22h-30Z" fill="#fff" />
    <path d="M58 94h204c0 13-26 13-29 0-3 13-26 13-29 0-3 13-27 13-30 0-3 13-26 13-29 0-3 13-26 13-29 0-3 13-26 13-29 0-3 13-29 13-29 0Z" fill="#e24e87" />
    <path d="M36 158v-22M44 158v-28M28 158v-16" stroke="#3f9b5a" strokeWidth="4" strokeLinecap="round" /><circle cx="36" cy="132" r="8" fill="#ff6a3d" /><circle cx="46" cy="126" r="8" fill="#ffd34f" /><circle cx="26" cy="138" r="7" fill="#fff" />
    <path d="M22 152h30l-4 20H26Z" fill="#7c5cff" />
    <path d="M286 158v-34" stroke="#3f9b5a" strokeWidth="5" strokeLinecap="round" /><circle cx="286" cy="112" r="19" fill="#58b572" /><path d="M272 152h28l-4 20h-20Z" fill="#7c5cff" />
  </svg>
}

function PostScene({ t, node, seen, picks, tone, onTone }: SceneProps) {
  const p = t.post
  const drafted = seen.includes('draft')
  const when = picks.ask ? p.when[picks.ask] : null
  const text = (source: Record<string, string>) => when ? withDate(source[tone], when) : null
  return <>
    <div className={s.photo} data-small={drafted || undefined} data-scan={node === 'start' || undefined}><ShopPicture label={p.photo} sign={p.sign} /></div>
    {drafted && <div className={s.posts}>
      {([['Instagram', Instagram, p.insta], ['LinkedIn', Linkedin, p.linkedin]] as const).map(([name, Icon, source]) =>
        <Sheet key={name}><header><b><Icon />{name}</b></header>{text(source) ? <p><Typed key={tone} text={text(source)!} /></p> : <p className={s.blank} aria-hidden><i /><i /><i /></p>}</Sheet>)}
    </div>}
    {node === 'send' && <div className={s.tones} role="group" aria-label={p.tone}>
      {Object.entries(p.tones).map(([id, label]) => <button type="button" key={id} aria-pressed={tone === id} onClick={() => onTone(id)}>{label}</button>)}
    </div>}
  </>
}

const SCENES: Record<TaskId, (props: SceneProps) => ReactNode> = { mail: MailScene, offers: OffersScene, call: CallScene, post: PostScene }
export function Scene({ task, ...props }: SceneProps & { task: TaskId }) {
  const Current = SCENES[task]
  return <Current {...props} />
}
