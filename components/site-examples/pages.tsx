import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Heart, MapPin, Menu, Minus, Phone, Plus, Search, ShoppingBag, X } from 'lucide-react'
import s from './site-examples.module.css'

/* Vier erfundene Betriebe mit vollständig gebauten Seiten. Alles ist in em
   gesetzt und wächst mit dem Rahmen, in dem die Seite steht. Bedient werden
   sie von außen über die Abschnitte, deshalb stehen hier keine Links. */
const Photo = ({ name, className = '' }: { name: string; className?: string }) => (
  <picture className={className}>
    <source srcSet={`/studio/beispiele/${name}.avif`} type="image/avif" />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/studio/beispiele/${name}.webp`} alt="" loading="lazy" decoding="async" draggable={false} />
  </picture>
)

const Nav = ({ logo, items, action, className = '' }: { logo: ReactNode; items: [string, number][]; action: ReactNode; className?: string }) => (
  <div className={`${s.nav} ${className}`}>
    <b className={s.logo}>{logo}</b>
    <span className={s.navItems}>{items.map(([label, step]) => <span key={label} data-go={step}>{label}</span>)}</span>
    <span className={s.navEnd}>{action}<Menu className={s.burger} /></span>
  </div>
)

const HOURS = [['Mo bis Fr', '6:30 – 18:00'], ['Samstag', '7:00 – 14:00'], ['Sonntag', '8:00 – 11:00']]

function Bakery() {
  return <div className={s.bakery}>
    <section className={s.bHero}>
      <Photo name="brot" className={s.cover} />
      <Nav logo="Morgenrot" items={[['Heute', 1], ['Backstube', 2], ['Zeiten', 3]]} action={<span className={s.bButton} data-go={1}>Vorbestellen</span>} />
      <div className={s.bHeroText}><div className={s.big}>Brot braucht<br />Zeit.</div><p>Sauerteig, 24 Stunden Ruhe, jeden Morgen frisch aus dem Steinofen.</p><span className={s.bButton} data-go={1}>Für morgen vorbestellen <ArrowRight /></span></div>
      <div className={s.bTicker}><span><b>6:30</b> Roggenlaib</span><span><b>7:00</b> Croissants</span><span><b>9:30</b> Dinkelkruste</span><span><b>15:00</b> Zimtknoten</span></div>
    </section>
    <section className={s.bToday}>
      <header><div className={s.mid}>Heute im Ofen</div><span>Bis 18 Uhr bestellen,<br />morgen ab 6:30 abholen.</span></header>
      <div className={s.bGrid}>{[['laib', 'Roggenlaib', '1.000 g, Natursauerteig', '6,40 €'], ['croissant', 'Buttercroissant', '27 Lagen, 3 Tage Teigruhe', '2,60 €'], ['scheiben', 'Dinkelkruste', '750 g, geschnitten', '5,80 €']].map(([img, name, text, price], i) => <article key={name}><Photo name={img} /><b>{name}</b><small>{text}</small><span>{price}<i data-on={i === 1 || undefined}>{i === 1 ? '2' : <Plus />}</i></span></article>)}</div>
    </section>
    <section className={s.bStory}>
      <Photo name="theke" />
      <div><div className={s.mid}>Drei Leute, ein Ofen, kein Fertigteig.</div><p>Um zwei Uhr nachts heizen wir an. Mehl kommt aus der Mühle nebenan, der Sauerteig ist älter als unser Lehrling.</p><dl><div><dt>4</dt><dd>Zutaten im Roggenlaib</dd></div><div><dt>24 h</dt><dd>Teigruhe</dd></div></dl></div>
    </section>
    <section className={s.bVisit}>
      <div><div className={s.mid}>Vorbeikommen</div>{HOURS.map(([d, h], i) => <p key={d} data-today={i === 0 || undefined}><span>{d}</span><b>{h}</b></p>)}<span className={s.bButton}>Route planen <MapPin /></span></div>
      <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice"><path fill="#f1dcbd" d="M0 0h300v220H0z" /><path d="M-10 170C70 120 110 190 310 110v120H-10Z" fill="#cfe0b5" /><path d="M-10 60 310 20M60-10l40 240M190-10l30 240M-10 130l320-40" stroke="#fff" strokeWidth="13" /><path d="M-10 95 310 55M130-10l30 240M255-10l20 240" stroke="#fff8ec" strokeWidth="6" /><g><circle cx="176" cy="88" r="30" fill="#ff7a2f" opacity=".25" className={s.ping} /><path d="M176 112c-14-17-20-25-20-34a20 20 0 0 1 40 0c0 9-6 17-20 34Z" fill="#ff7a2f" /><circle cx="176" cy="78" r="8" fill="#fff" /></g></svg>
    </section>
    <footer className={s.bFoot}><b>Morgenrot</b><span>Impressum</span><span>Datenschutz</span><span>Allergene</span></footer>
  </div>
}

function Interior() {
  return <div className={s.interior}>
    <Nav logo={<>Linde<i>Innenausbau</i></>} items={[['Leistungen', 1], ['Projekte', 2], ['Ablauf', 3], ['Kontakt', 4]]} action={<span className={s.iPhone}><Phone /> 0201 000 00</span>} />
    <section className={s.iHero}>
      <Photo name="wohnraum" className={s.cover} />
      <div><div className={s.big}>Räume, die<br />zu dir passen.</div><p>Küchen, Einbauten und Ladenbau aus der eigenen Werkstatt. Geplant, gefertigt und montiert von einem Team.</p><span className={s.iButton} data-go={4}>Termin zum Aufmaß <ArrowRight /></span></div>
    </section>
    <section className={s.iServices}>
      <div className={s.mid}>Was wir bauen</div>
      <div>{[
        ['Küchen', 'Fronten, Arbeitsplatten, Beleuchtung', 'M8 14h48v36H8zM8 30h48M24 14v36M40 14v36M14 22h4M30 22h4M46 22h4'],
        ['Einbauschränke', 'Bis unter die Dachschräge', 'M8 54V26L32 8l24 18v28zM8 34h48M32 8v46'],
        ['Ladenbau', 'Theken, Regale, Empfang', 'M8 24h48l-5-14H13zM12 24v30h40V24M22 54V36h20v18'],
        ['Treppen', 'Eiche, Stahl und beides', 'M6 54h13V42h13V30h13V18h13M6 34 40 4'],
      ].map(([name, text, d]) => <article key={name}><svg viewBox="0 0 64 60" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round"><path d={d} /></svg><b>{name}</b><small>{text}</small><ArrowUpRight /></article>)}</div>
    </section>
    <section className={s.iWork}>
      <header><div className={s.mid}>Projekte</div><span><i data-on>Alle</i><i>Wohnen</i><i>Gewerbe</i></span></header>
      <div>{[['halle', 'Haus am Hang', 'Einbauten und Treppe'], ['kueche', 'Küche in Weiß', 'Fronten ohne Griffe'], ['sideboard', 'Wohnzimmer Süd', 'Sideboard in Eiche'], ['arbeitsplatz', 'Atelier', 'Tisch nach Maß']].map(([img, name, text]) => <figure key={img}><Photo name={img} /><figcaption><b>{name}</b>{text}</figcaption></figure>)}</div>
    </section>
    <section className={s.iSteps}>
      <div className={s.mid}>Vom Zettel zum Möbel</div>
      <ol>{[['Aufmaß', 'Wir kommen vorbei und messen.'], ['Entwurf', 'Du siehst den Raum in 3D.'], ['Werkstatt', 'Vier bis sechs Wochen Bau.'], ['Montage', 'Meist an einem Tag.']].map(([name, text]) => <li key={name}><i /><b>{name}</b><small>{text}</small></li>)}</ol>
    </section>
    <section className={s.iContact}>
      <div><div className={s.mid}>Erzähl uns von deinem Raum.</div><p>Wir melden uns mit zwei Terminvorschlägen.</p></div>
      <div className={s.iForm}><span className={s.half}><small>Name</small>Mira Beispiel</span><span className={s.half}><small>Telefon</small>0170 000 000</span><span><small>Worum geht es?</small><em data-on>Küche</em><em>Schrank</em><em>Treppe</em></span><span className={s.iFile}><small>Fotos vom Raum</small><Photo name="arbeitsplatz" /><Photo name="kueche" /><i><Plus /></i></span><strong className={s.iButton}>Anfrage senden <ArrowRight /></strong></div>
    </section>
    <footer className={s.iFoot}><b>Linde</b><span>Leistungen<br />Projekte<br />Ablauf</span><span>Werkstatt 12<br />45000 Essen</span><span>Impressum<br />Datenschutz</span></footer>
  </div>
}

function Garden({ step }: { step: number }) {
  const winter = step >= 3
  return <div className={s.garden}>
    <Nav logo={<>Grünwerk</>} items={[['Gärten', 1], ['Saison', 2], ['Zeiten', 3]]} action={<span className={s.gButton} data-go={3}>Beratung</span>} />
    <section className={s.gHero}>
      <Photo name="garten" className={s.cover} />
      <div className={s.big}>Dein Garten.<br />Das ganze Jahr.</div>
      <div className={s.gBadge}><b>Pflegepaket</b>Zwölf Monate, ein fester Gärtner.</div>
    </section>
    <section className={s.gCards}>
      {[['rasen', 'Rasen & Wege', 'Neu anlegen oder retten'], ['setzlinge', 'Beete', 'Stauden, Gemüse, Kräuter'], ['erde', 'Pflege', 'Schnitt, Boden, Bewässerung']].map(([img, name, text]) => <article key={img}><Photo name={img} /><b>{name}</b><small>{text}</small></article>)}
    </section>
    <section className={s.gSeason}>
      <div className={s.mid}>Was jetzt ansteht</div>
      <div className={s.gYear}>{['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'].map((m, i) => <span key={m} data-on={i === 11 || undefined} style={{ '--h': `${[18, 26, 62, 92, 100, 84, 70, 74, 80, 58, 34, 22][i]}%` } as React.CSSProperties}><i />{m}</span>)}</div>
      <p><b>Dezember:</b> Rosen anhäufeln, Wasserleitungen leeren, Obstbäume planen.</p>
    </section>
    <section className={s.gHours}>
      <div><div className={s.mid}>Für dich da</div><p>Beratung im Garten oder bei uns auf dem Hof.</p></div>
      <div className={s.gTable} data-winter={winter || undefined}>
        <span className={s.gNotice}>Winterzeiten bis Ende Februar</span>
        <p><span>Montag bis Freitag</span><b><i>8:00 – 18:00</i><i>9:00 – 16:00</i></b></p>
        <p><span>Samstag</span><b><i>9:00 – 14:00</i><i>10:00 – 13:00</i></b></p>
        <p><span>Notdienst Sturm</span><b><i>täglich</i><i>täglich</i></b></p>
      </div>
    </section>
    <footer className={s.gFoot}><b>Grünwerk</b><span>Gärten</span><span>Saison</span><span>Impressum</span></footer>
  </div>
}

const GOODS = [['tasse', 'Tasse Kiesel', '24 €', ''], ['geschirr', 'Teller Himmel', '32 €', 'Neu'], ['vase', 'Vase Rund', '68 €', ''], ['vasen', 'Vasen Trio', '89 €', 'Neu']]
function Shop({ step }: { step: number }) {
  const cart = step >= 3
  return <div className={s.shop}>
    <Nav logo="Ton & Glasur" items={[['Neu', 1], ['Geschirr', 1], ['Vasen', 1], ['Werkstatt', 0]]} action={<><Search /><span className={s.sBag} data-go={3}><ShoppingBag /><i data-on={cart || undefined}>{cart ? 2 : 1}</i></span></>} />
    <section className={s.sHero}>
      <Photo name="becher" className={s.cover} />
      <div className={s.big}>Kiesel.</div><div><p>Unsere neue Kollektion aus hellem Steinzeug. Von Hand gedreht, spülmaschinenfest.</p><span className={s.sButton} data-go={1}>Kollektion ansehen</span></div>
    </section>
    <section className={s.sGoods}>
      <header><div className={s.mid}>Frisch aus dem Ofen</div><span><i data-on>Alle</i><i>Tassen</i><i>Teller</i><i>Vasen</i></span></header>
      <div>{GOODS.map(([img, name, price, tag]) => <article key={img} data-go={2}><span><Photo name={img} />{tag && <em>{tag}</em>}<Heart /></span><b>{name}</b><small>{price}</small></article>)}</div>
    </section>
    <section className={s.sDetail}>
      <span className={s.sShots}><Photo name="vase" /><Photo name="drehen" /><Photo name="vasen" /></span>
      <div><small>Vasen</small><div className={s.mid}>Vase Rund</div><strong>68 €</strong><p>Matte Glasur, 28 cm hoch. Jede Vase fällt ein wenig anders aus.</p>
        <span className={s.sColors}><i style={{ background: '#efe4d6' }} data-on /><i style={{ background: '#9aa7ad' }} /><i style={{ background: '#2b2f38' }} /><i style={{ background: '#c86f4a' }} /></span>
        <span className={s.sBuy}><span><Minus />1<Plus /></span><strong className={s.sButton} data-go={3}>In den Warenkorb</strong></span>
        <ul><li>Versand in zwei Werktagen</li><li>30 Tage Rückgabe</li></ul></div>
    </section>
    <footer className={s.sFoot}><b>Ton & Glasur</b><span>Versand</span><span>Rückgabe</span><span>Impressum</span></footer>
  </div>
}

/** Der Warenkorb liegt über der Seite und rollt deshalb nicht mit. */
export function ShopCart({ open }: { open: boolean }) {
  return <div className={s.cart} data-open={open || undefined}>
    <header><b>Warenkorb</b><X /></header>
    {[['vase', 'Vase Rund', 'Creme', '68 €'], ['tasse', 'Tasse Kiesel', 'Weiß', '24 €']].map(([img, name, color, price]) => <article key={img}><Photo name={img} /><span><b>{name}</b><small>{color}</small></span><b>{price}</b></article>)}
    <p><span>Versand</span><b>4,90 €</b></p><p className={s.sum}><span>Summe</span><b>96,90 €</b></p>
    <span className={s.sButton}>Zur Kasse</span>
    <footer><i>Rechnung</i><i>Karte</i><i>Überweisung</i></footer>
  </div>
}

export type ExampleId = 'bakery' | 'interior' | 'garden' | 'shop'
export const EXAMPLES: Record<ExampleId, { name: string; address: string; steps: string[]; Page: (props: { step: number }) => ReactNode }> = {
  bakery: { name: 'Bäckerei', address: 'backstube-morgenrot.beispiel', steps: ['Startbild', 'Heute im Ofen', 'Die Backstube', 'Öffnungszeiten'], Page: Bakery },
  interior: { name: 'Innenausbau', address: 'linde-innenausbau.beispiel', steps: ['Startbild', 'Leistungen', 'Projekte', 'Ablauf', 'Kontakt'], Page: Interior },
  garden: { name: 'Gartenbau', address: 'gruenwerk.beispiel', steps: ['Startbild', 'Angebot', 'Saison', 'Neue Zeiten'], Page: Garden },
  shop: { name: 'Keramik-Shop', address: 'ton-und-glasur.beispiel', steps: ['Startbild', 'Produkte', 'Produktseite', 'Warenkorb'], Page: Shop },
}
