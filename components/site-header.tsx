import type { HdLang } from '@/lib/hd-texte'
import { homeCopy } from '@/lib/home-copy'
import { localizedPath } from '@/lib/locale'
import { STUDIO_COPY } from '@/lib/studio-copy'
import { SiteNavigation } from './site-navigation'

export function SiteHeader({ lang }: { lang: HdLang }) {
  const { nav, project, language, menu, close, home } = STUDIO_COPY[lang]
  const back = { de: 'Zurück zu allen Leistungen', en: 'Back to all services', es: 'Volver a todos los servicios' }[lang]
  const services = homeCopy(lang).categories.map(({ id, title, items }) => ({
    id,
    title,
    href: `${localizedPath(lang)}#${id}`,
    items: items.flatMap(({ label, text, href }) => (href ? [{ label, text, href }] : [])),
  }))
  return <SiteNavigation lang={lang} services={services} copy={{ nav, project, language, menu, close, home, back }} />
}
