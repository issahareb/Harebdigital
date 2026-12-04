import type { HdLang } from '@/lib/hd-texte'

const ITEMS: Record<HdLang, string[]> = {
  de: ['Webdesign', 'SEO, AEO & GEO', 'Automatisierung', 'Webanwendungen', 'KI-Telefonie', 'Motion Design'],
  en: ['Web design', 'SEO, AEO & GEO', 'Automation', 'Web applications', 'AI phone assistant', 'Motion design'],
  es: ['Diseño web', 'SEO, AEO y GEO', 'Automatización', 'Aplicaciones web', 'Telefonía IA', 'Motion design'],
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
