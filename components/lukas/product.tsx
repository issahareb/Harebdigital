import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { DOMAIN, PORTFOLIO } from '@/lib/marke'
import { localizedPath } from '@/lib/locale'
import { pageMetadata } from '@/lib/seo'
import { SiteHeader } from '../site-header'
import { SiteFooter } from '../site-footer'
import { PageTransition } from '../page-transition'
import { developer, JsonLd, ORGANIZATION_ID } from '../studio-schema'
import { Benchmarks } from './benchmarks'
import { Capabilities } from './capabilities'
import { Robot } from '../play/robot'
import { MotionFeature } from '../motion-feature'
import { PhoneScene } from '@/components/lukas-app/phone-scene'
import { ShiftDemo } from '../play/shift-demo'
import s from './product.module.css'

const copy = {
  de: {
    title: 'L.U.K.A.S. – KI-Agent für Unternehmen | Hareb Digital',
    description: 'L.U.K.A.S. übernimmt Vertrieb, Kundenservice, Automatisierungen und Websites. Entdecke 14 Einsatzbereiche und gib ihm in der Demo vier Aufträge.',
    label: 'KI-Agent von Hareb Digital',
    lead: 'Ein KI-Team für deinen Arbeitsalltag.',
    intro: 'L.U.K.A.S. nimmt Anrufe an, recherchiert für den Vertrieb, automatisiert Abläufe und baut an deiner Website mit. Vom Handwerksbetrieb bis zur Agentur: Er arbeitet überall dort, wo am Computer oder Telefon Routine anfällt.',
    features: 'Funktionen',
    explore: 'Demo starten',
    results: 'Testergebnisse',
    pilot: 'Pilot besprechen',
    heading: 'Welche Aufgabe kostet euch Zeit?',
    detail:
      'Wir wählen einen Ablauf und eine Anbindung. Mit Testdaten messen wir, was L.U.K.A.S. selbst erledigt, wie oft dein Team eingreift und was jeder abgeschlossene Vorgang kostet.',
    limit:
      'Wir legen vorab fest, woran du den Erfolg misst. Der Abschlussbericht vergleicht die Ergebnisse mit eurem bisherigen Ablauf. Der Preis richtet sich nach dem Umfang.',
    licence:
      'Der Quellcode steht unter der AGPL-3.0. Einrichtung, Integration und laufende Betreuung kannst du separat beauftragen.',
    partner: 'Integration besprechen',
    tech: 'Technische Einblicke',
    code: 'Quellcode',
  },
  en: {
    title: 'L.U.K.A.S. – AI agent for businesses | Hareb Digital',
    description: 'L.U.K.A.S. handles sales research, customer service, automation and websites. Explore 14 use cases and give him four tasks in the demo.',
    label: 'AI agent by Hareb Digital',
    lead: 'An AI team for everyday work.',
    intro: 'L.U.K.A.S. answers calls, researches sales prospects, automates workflows and helps build your website. From trades to agencies, he works wherever routine piles up at the computer or on the phone.',
    features: 'Features',
    explore: 'Start demo',
    results: 'Test results',
    pilot: 'Plan a pilot',
    heading: 'Which task takes up your team’s time?',
    detail:
      'We choose one workflow and one integration. With test data, we measure what L.U.K.A.S. completes on its own, how often your team steps in and how much each completed task costs.',
    limit:
      'We agree on success criteria up front. The final report compares the pilot to your existing workflow. Pricing depends on scope.',
    licence:
      'The source code is available under AGPL-3.0. Setup, integration and ongoing support are separate services.',
    partner: 'Discuss an integration',
    tech: 'Technical details',
    code: 'Source code',
  },
  es: {
    title: 'L.U.K.A.S. – Agente de IA para empresas | Hareb Digital',
    description: 'L.U.K.A.S. se encarga de ventas, atención al cliente, automatizaciones y webs. Descubre 14 usos y dale cuatro encargos en la demo.',
    label: 'Agente de IA de Hareb Digital',
    lead: 'Un equipo de IA para tu día a día.',
    intro: 'L.U.K.A.S. atiende llamadas, busca posibles clientes, automatiza procesos y ayuda a crear tu web. Del taller a la agencia: trabaja donde se acumula la rutina, en el ordenador o al teléfono.',
    features: 'Funciones',
    explore: 'Iniciar demo',
    results: 'Resultados',
    pilot: 'Planificar un piloto',
    heading: '¿Qué tarea le quita tiempo a tu equipo?',
    detail:
      'Elegimos un proceso y una integración. Con datos de prueba medimos qué completa L.U.K.A.S. por su cuenta, cuándo interviene tu equipo y cuánto cuesta cada tarea finalizada.',
    limit:
      'Acordamos de antemano los criterios de éxito. El informe final compara los resultados con tu proceso actual. El precio depende del alcance.',
    licence:
      'El código fuente se publica bajo la AGPL-3.0. La instalación, la integración y el soporte se contratan por separado.',
    partner: 'Proponer una integración',
    tech: 'Detalles técnicos',
    code: 'Código fuente',
  },
}

export function productMetadata(lang: HdLang) {
  return pageMetadata(lang, '/lukas/', copy[lang].title, copy[lang].description)
}

export function Product({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  const url = DOMAIN + localizedPath(lang, '/lukas/')
  const contact = localizedPath(lang, '/kontakt/')
  return (
    <>
      <SiteHeader lang={lang} />
      <PageTransition>
        <main id="main" className={s.page} data-lukas>
          <section className={s.hero} data-lime-hero aria-labelledby="product-name">
            <div className={s.intro}>
              <p className={s.label}>{t.label}</p>
              <h1 id="product-name">
                L.U.K.A.S<span>.</span>
              </h1>
              <p className={s.lead}>{t.lead}</p>
              <p className={s.introText}>{t.intro}</p>
              <div className={s.actions}>
                <a className="button button-dark" href="#demo" data-track-id="lukas-demo">
                  <span>{t.explore}</span>
                  <ArrowDown size={18} aria-hidden />
                </a>
                <a className="text-link" href="#funktionen" data-track-id="lukas-functions">
                  <span>{t.features}</span>
                  <ArrowDown size={18} aria-hidden />
                </a>
                <a className="text-link" href="#benchmarks" data-track-id="lukas-benchmarks">
                  {t.results}
                  <ArrowDown size={19} aria-hidden />
                </a>
              </div>
            </div>
            <div className={s.orbit}>
              <Robot face="happy" />
            </div>
          </section>
          <ShiftDemo lang={lang} />
          <PhoneScene lang={lang} />
          <MotionFeature lang={lang} place="lukas" />
          <Capabilities lang={lang} />
          <Benchmarks lang={lang} />
          <section className={s.pilot} id="pilot">
            <div className="wrap">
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
          author: developer(lang),
          publisher: { '@id': ORGANIZATION_ID, name: 'Hareb Digital', '@type': 'Organization' },
        }}
      />
    </>
  )
}
