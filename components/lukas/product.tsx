import Link from 'next/link'
import { ArrowDown, ArrowUpRight, AudioLines } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { DOMAIN, PORTFOLIO } from '@/lib/marke'
import { localizedPath } from '@/lib/locale'
import { pageMetadata } from '@/lib/seo'
import { SiteHeader } from '../site-header'
import { SiteFooter } from '../site-footer'
import { PageTransition } from '../page-transition'
import { JsonLd, ORGANIZATION_ID, PERSON_ID } from '../studio-schema'
import { VoiceStage } from '../voice-stage'
import { Constellation } from './constellation'
import { Callback } from './callback'
import s from './product.module.css'

const copy = {
  de: {
    title: 'L.U.K.A.S. – KI-Assistent für Unternehmen | Hareb Digital',
    description:
      'Lerne den KI-Assistenten von Hareb Digital kennen. Spiele einen Rückruf mit Freigabe durch, höre Telefonbeispiele und plane deinen eigenen Piloten.',
    label: 'Eigene Entwicklung von Hareb Digital',
    lead: 'Ein KI-Assistent, der Aufgaben nach deinen Regeln bearbeitet.',
    intro:
      'Was darf die KI selbst erledigen? Wann muss sie bei dir nachfragen? Probier es an einer Rückrufbitte aus.',
    explore: 'Ablauf testen',
    listen: 'Stimme hören',
    more: 'L.U.K.A.S. entdecken',
    short:
      'Eine Kundin verschiebt ihren Rückruf. Wie merkt sich der Assistent die neue Uhrzeit und wann darf er handeln?',
    pilot: 'Pilot besprechen',
    eyebrow: 'Pilotprojekt',
    heading: 'Welchen Ablauf möchtest du abgeben?',
    detail:
      'Wir wählen eine Aufgabe und eine Anbindung. Mit Testdaten prüfen wir, was der Agent eigenständig abschließt, wie oft du eingreifen musst und was ein erledigter Vorgang kostet.',
    limit:
      'Im Abschlussbericht vergleichst du die Ergebnisse mit deinem bisherigen Ablauf. Wir vereinbaren die Erfolgskriterien vorab. Der Preis richtet sich nach dem Umfang.',
    licence:
      'Der Quellcode steht unter der AGPL-3.0. Einrichtung, Integration und laufende Betreuung kannst du separat beauftragen.',
    partner: 'Integration besprechen',
    tech: 'Technische Einblicke',
    code: 'Quellcode',
  },
  en: {
    title: 'L.U.K.A.S. – AI assistant for businesses | Hareb Digital',
    description:
      'Meet the AI assistant built by Hareb Digital. Try a callback with an approval step, listen to voice samples and explore a pilot for your business.',
    label: 'Built by Hareb Digital',
    lead: 'An AI assistant that follows your rules.',
    intro:
      'What can the assistant handle on its own? When does it need your approval? Try a callback request to find out.',
    explore: 'Try the workflow',
    listen: 'Hear the voice',
    more: 'Explore L.U.K.A.S.',
    short:
      'A customer reschedules a call. How does the assistant remember the new time, and when can it act?',
    pilot: 'Plan a pilot',
    eyebrow: 'Pilot project',
    heading: 'Which task would you hand over?',
    detail:
      'We choose one workflow and one integration. Using test data, we measure which tasks the agent finishes on its own, how often you need to step in and what each completed task costs.',
    limit:
      'The final report compares the pilot to your existing workflow. We agree on success criteria in advance. Pricing depends on scope.',
    licence:
      'The source code is available under AGPL-3.0. Setup, integration and ongoing support are separate services.',
    partner: 'Discuss an integration',
    tech: 'How it works',
    code: 'Source code',
  },
  es: {
    title: 'L.U.K.A.S. – Asistente de IA para empresas | Hareb Digital',
    description:
      'Conoce al asistente de IA de Hareb Digital. Prueba una devolución de llamada con aprobación, escucha la voz y prepara un piloto para tu empresa.',
    label: 'Desarrollado por Hareb Digital',
    lead: 'Un asistente de IA que trabaja según tus reglas.',
    intro:
      '¿Qué puede hacer por su cuenta? ¿Cuándo necesita tu permiso? Pruébalo con una solicitud de llamada.',
    explore: 'Probar el flujo',
    listen: 'Escuchar la voz',
    more: 'Descubrir L.U.K.A.S.',
    short:
      'Una clienta cambia la hora de una llamada. ¿Cómo recuerda el asistente la nueva hora y cuándo puede actuar?',
    pilot: 'Planear un piloto',
    eyebrow: 'Proyecto piloto',
    heading: '¿Qué tarea te gustaría delegar?',
    detail:
      'Elegimos un proceso y una integración. Con datos de prueba medimos qué tareas completa el agente por sí solo, cuándo debes intervenir y cuánto cuesta cada tarea completada.',
    limit:
      'El informe final compara los resultados con tu proceso actual. Acordamos de antemano los criterios de éxito. El precio depende del alcance.',
    licence:
      'El código fuente se publica bajo la AGPL-3.0. La instalación, la integración y el soporte se contratan por separado.',
    partner: 'Proponer una integración',
    tech: 'Cómo funciona',
    code: 'Código fuente',
  },
}

export function productMetadata(lang: HdLang) {
  return pageMetadata(lang, '/lukas/', copy[lang].title, copy[lang].description)
}

export function ProductFeature({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  return (
    <article className={`work-feature ${s.feature}`} data-spotlight>
      <div className={s.visual} data-parallax data-motion="media">
        <Constellation lang={lang} />
      </div>
      <div className="work-feature-copy" data-motion="fade">
        <span className="project-index" aria-hidden>
          03 / 03
        </span>
        <h3>L.U.K.A.S.</h3>
        <span className="project-status">{t.label}</span>
        <p>{t.short}</p>
        <div className={`work-links ${s.featureLinks}`}>
          <Link
            className="text-link"
            href={localizedPath(lang, '/lukas/')}
            data-track-id="home-lukas-explore"
            transitionTypes={['nav-forward']}
          >
            {t.more}
            <ArrowUpRight size={16} aria-hidden />
          </Link>
          <a className="text-link" href="#lukas">
            {t.listen}
            <AudioLines size={17} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  )
}

export function Product({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  const url = DOMAIN + localizedPath(lang, '/lukas/')
  const contact = localizedPath(lang, '/kontakt/')
  return (
    <>
      <SiteHeader lang={lang} />
      <PageTransition>
        <main id="main" className={s.page}>
          <section className={s.hero} aria-labelledby="product-name">
            <div className={s.intro}>
              <span className="project-index">{t.label}</span>
              <h1 id="product-name">L.U.K.A.S.</h1>
              <p className={s.lead}>{t.lead}</p>
              <p className={s.introText}>{t.intro}</p>
              <div className={s.actions}>
                <a className="button button-accent" href="#demo" data-track-id="lukas-demo">
                  <span>{t.explore}</span>
                  <ArrowDown size={18} aria-hidden />
                </a>
                <a className="text-link" href="#lukas">
                  {t.listen}
                  <AudioLines size={19} aria-hidden />
                </a>
              </div>
            </div>
            <div className={s.orbit}>
              <Constellation lang={lang} />
            </div>
          </section>
          <Callback lang={lang} />
          <VoiceStage lang={lang} />
          <section className={s.pilot} id="pilot">
            <div className="wrap">
              <span className="eyebrow">{t.eyebrow}</span>
              <h2>{t.heading}</h2>
              <div className={s.pair}>
                <p>{t.detail}</p>
                <p>{t.limit}</p>
              </div>
              <div className={s.actions}>
                <Link
                  className="button button-dark"
                  data-track-id="lukas-pilot"
                  href={contact + '?leistung=lukas-pilot'}
                >
                  {t.pilot}
                  <ArrowUpRight size={18} aria-hidden />
                </Link>
                <Link
                  className="text-link"
                  data-track-id="lukas-integration"
                  href={contact + '?leistung=technologie'}
                >
                  {t.partner}
                  <ArrowUpRight size={17} aria-hidden />
                </Link>
              </div>
              <div className={s.resources}>
                <p>{t.licence}</p>
                <a
                  className="text-link"
                  data-track-id="lukas-portfolio"
                  href={PORTFOLIO + localizedPath(lang, '/portfolio#lukas')}
                >
                  {t.tech}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
                <a
                  className="text-link"
                  data-track-id="lukas-source"
                  href="https://github.com/issahareb/Lukas_autonom"
                >
                  {t.code}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter lang={lang} compact />
      </PageTransition>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          '@id': DOMAIN + '/lukas/#software',
          url,
          name: 'L.U.K.A.S.',
          description: t.lead,
          applicationCategory: 'BusinessApplication',
          author: { '@id': PERSON_ID, name: 'Issa Hareb', '@type': 'Person' },
          publisher: { '@id': ORGANIZATION_ID, name: 'Hareb Digital', '@type': 'Organization' },
        }}
      />
    </>
  )
}
