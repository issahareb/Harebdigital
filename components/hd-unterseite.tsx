import { EditorialMotion } from './editorial-motion'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { PageTransition } from './page-transition'
import type { HdLang } from '@/lib/hd-texte'

export function HdUnterseite({
  lang,
  motiv = false,
  children,
  className = '',
}: {
  lang: HdLang
  motiv?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <>
      <SiteHeader lang={lang} />
      <PageTransition>
        <main id="main" className={`subpage wrap${motiv ? ' subpage--editorial' : ''} ${className}`}>
          {children}
        </main>
        <SiteFooter lang={lang} compact />
      </PageTransition>
      <EditorialMotion />
    </>
  )
}
export function Rechtsabschnitt({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section data-track-section="hd-unterseite-section-1">
      <h2 className="font-display text-xl font-semibold tracking-tight">{titel}</h2>
      <div className="mt-3 leading-relaxed text-[color:var(--hd-ink-soft)]">{children}</div>
    </section>
  )
}
