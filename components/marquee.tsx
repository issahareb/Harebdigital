import type { HdLang } from '@/lib/hd-texte'

const ITEMS: Record<HdLang, string[]> = {
  de: ['L.U.K.A.S.', 'Automatisierung', 'Webanwendungen', 'Webdesign', 'SEO, AEO & GEO', 'Motion Design'],
  en: ['L.U.K.A.S.', 'Automation', 'Web applications', 'Web design', 'SEO, AEO & GEO', 'Motion design'],
  es: ['L.U.K.A.S.', 'Automatización', 'Aplicaciones web', 'Diseño web', 'SEO, AEO y GEO', 'Motion design'],
}

function Star() {
  // Gedreht wird die HTML-Hülle: Animationen direkt am SVG zwingen den Browser,
  // jedes Bild auf dem Hauptthread neu zu berechnen.
  return <span className="marquee-star" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" /></svg></span>
}

/* Laufendes Band mit den Leistungen. Rein dekorativ: die Leistungen stehen
   darunter noch einmal als Links. */
export function Marquee({ lang }: { lang: HdLang }) {
  const group = (key: string) => <div className="marquee-group" key={key}>
    {ITEMS[lang].flatMap(item => [<span key={item} className="marquee-item">{item}</span>, <Star key={`${item}-star`} />])}
  </div>
  return <div className="marquee" aria-hidden="true">
    <div className="marquee-track">{group('a')}{group('b')}</div>
  </div>
}
