import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { HdUnterseite, Rechtsabschnitt } from '@/components/hd-unterseite'
import { PageHead } from '@/components/page-head'
import { Robot } from '@/components/play/robot'
import type { HdLang } from '@/lib/hd-texte'
import { localizedPath } from '@/lib/locale'
import { LUKAS_APP } from '@/lib/lukas-app-copy'
import { marke } from '@/lib/marke'
import { pageMetadata } from '@/lib/seo'
import styles from './pages.module.css'

const HELP = '/lukas-app/'
const PRIVACY = '/lukas-app/datenschutz/'
const SOURCE = 'https://github.com/issahareb/Lukas_autonom'

/** Beide Seiten sind für Menschen da, die die App haben. In der Suche stünden sie dem Produkt im Weg. */
function metadata(lang: HdLang, path: string, title: string, description: string): Metadata {
  return { ...pageMetadata(lang, path, title, description), robots: { index: false, follow: true } }
}
export const helpMetadata = (lang: HdLang) => metadata(lang, HELP, LUKAS_APP[lang].help.title, LUKAS_APP[lang].help.description)
export const privacyMetadata = (lang: HdLang) => metadata(lang, PRIVACY, LUKAS_APP[lang].privacy.title, LUKAS_APP[lang].privacy.description)

const paragraphs = (text: string[]) => text.map((p) => <p key={p}>{p}</p>)

export function AppHelp({ lang }: { lang: HdLang }) {
  const t = LUKAS_APP[lang].help
  return (
    <HdUnterseite lang={lang} motiv>
      <PageHead tone="var(--ice)" art={<Robot face="happy" />}>
        <h1>{t.h1}</h1>
        <p>{t.lead}</p>
      </PageHead>
      <section className={styles.block}>
        <h2>{t.steps.title}</h2>
        <ol className={styles.steps}>{t.steps.items.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>
      <section className={styles.block}>
        <h2>{t.faqTitle}</h2>
        <dl className={styles.faq}>{t.faq.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{paragraphs(text)}</dd></div>)}</dl>
      </section>
      <section className={`${styles.block} ${styles.contact}`}>
        <h2>{t.contact.title}</h2>
        {paragraphs(t.contact.text)}
        <a className="button button-dark" data-track-id="lukas-app-mail" href={`mailto:${marke.kontaktEmail}`}><Mail size={17} aria-hidden /> {marke.kontaktEmail}</a>
        <div className={styles.links}>
          <Link className="text-link" data-track-id="lukas-app-privacy" href={localizedPath(lang, PRIVACY)}>{t.privacy}</Link>
          <a className="text-link" data-track-id="lukas-app-source" href={SOURCE}>{t.source} <ArrowUpRight size={15} aria-hidden /></a>
        </div>
      </section>
    </HdUnterseite>
  )
}

export function AppPrivacy({ lang }: { lang: HdLang }) {
  const t = LUKAS_APP[lang].privacy
  return (
    <HdUnterseite lang={lang}>
      <h1 className="font-display text-4xl font-bold tracking-tight">{t.h1}</h1>
      <p className="mt-4 text-sm">{t.date}</p>
      <p className={styles.intro}>{t.intro}</p>
      <div className="mt-10 max-w-2xl space-y-8">
        <Rechtsabschnitt titel={t.responsible}>
          <p>{marke.inhaber}, {marke.name}<br />{marke.co}<br />{marke.strasse}<br />{marke.plz} {marke.ort}, Deutschland</p>
          <p>{t.mail}: <a href={`mailto:${marke.kontaktEmail}`}>{marke.kontaktEmail}</a><br />{t.phone}: <a href={`tel:${marke.telefon.replace(/\s/g, '')}`}>{marke.telefon}</a></p>
        </Rechtsabschnitt>
        {t.sections.map(({ title, text }) => <Rechtsabschnitt key={title} titel={title}><div className={styles.text}>{paragraphs(text)}</div></Rechtsabschnitt>)}
      </div>
      <div className={styles.links}>
        <Link className="text-link" data-track-id="lukas-app-help" href={localizedPath(lang, HELP)}>{t.back}</Link>
        <Link className="text-link" data-track-id="lukas-app-site-privacy" href="/datenschutz/">{t.site}</Link>
      </div>
    </HdUnterseite>
  )
}
