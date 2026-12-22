import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { DOMAIN, PORTFOLIO } from '@/lib/marke'
import { localizedPath } from '@/lib/locale'
import { pageMetadata } from '@/lib/seo'
import { SiteHeader } from '../site-header'
import { SiteFooter } from '../site-footer'
import { PageTransition } from '../page-transition'
import { JsonLd, ORGANIZATION_ID, PERSON_ID } from '../studio-schema'
import { Benchmarks } from './benchmarks'
import { Capabilities } from './capabilities'
import { Constellation } from './constellation'
import { OfferDemo } from './offer-demo'
import s from './product.module.css'

const copy = {
  de: {
    title: 'L.U.K.A.S. – KI-Agent für Unternehmen | Hareb Digital',
    description: 'L.U.K.A.S. unterstützt Vertrieb, Social Media und Kundenservice. Entdecke elf Einsatzbereiche und teste den Angebotsvergleich in der Demo.',
    label: 'KI-Agent von Hareb Digital',
    lead: 'Ein KI-Team für deinen Arbeitsalltag.',
    intro: 'L.U.K.A.S. recherchiert für den Vertrieb, plant Social-Media-Beiträge und nimmt Anrufe an. Er verteilt Aufgaben an spezialisierte KI-Agenten und merkt sich deine Entscheidungen.',
    features: 'Funktionen',
    explore: 'Demo starten',
    results: 'Testergebnisse',
    more: 'L.U.K.A.S. entdecken',
    short:
      'L.U.K.A.S. plant Aufgaben, verteilt die Arbeit und hält Ergebnisse fest. Dein Team kann jederzeit sehen, was erledigt ist und wo eine Entscheidung ansteht.',
    pilot: 'Pilot besprechen',
    eyebrow: 'Pilotprojekt',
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
    description: 'L.U.K.A.S. researches sales prospects, plans social posts and answers calls. He delegates to specialist AI agents and remembers your decisions.',
    label: 'AI agent by Hareb Digital',
    lead: 'An AI team for everyday work.',
    intro: 'L.U.K.A.S. researches sales prospects, plans social posts and answers calls. He delegates to specialist AI agents and remembers your decisions.',
    features: 'Features',
    explore: 'Start demo',
    results: 'Test results',
    more: 'Explore L.U.K.A.S.',
    short:
      'L.U.K.A.S. plans tasks, delegates work and keeps track of results. Your team can see what’s done and where a decision is needed.',
    pilot: 'Plan a pilot',
    eyebrow: 'Pilot project',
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
    description: 'L.U.K.A.S. busca posibles clientes, planifica publicaciones y atiende llamadas. Reparte tareas entre agentes especializados y recuerda tus decisiones.',
    label: 'Agente de IA de Hareb Digital',
    lead: 'Un equipo de IA para tu día a día.',
    intro: 'L.U.K.A.S. busca posibles clientes, planifica publicaciones y atiende llamadas. Reparte tareas entre agentes especializados y recuerda tus decisiones.',
    features: 'Funciones',
    explore: 'Iniciar demo',
    results: 'Resultados',
    more: 'Descubrir L.U.K.A.S.',
    short:
      'L.U.K.A.S. planifica tareas, reparte el trabajo y guarda los resultados. Tu equipo puede ver qué se ha hecho y qué decisiones quedan pendientes.',
    pilot: 'Planificar un piloto',
    eyebrow: 'Proyecto piloto',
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

export function ProductFeature({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  return (
    <article className={`work-feature ${s.feature}`} data-spotlight>
      <div className={s.visual} data-parallax data-motion="media">
        <Constellation lang={lang} />
      </div>
      <div className="work-feature-copy" data-motion="fade">
        <span className="project-index" aria-hidden>
          01 / 03
        </span>
        <h3>
          L.U.K.A.S<span>.</span>
        </h3>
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
          <Link
            className="text-link"
            href={localizedPath(lang, '/lukas/#demo')}
            data-track-id="home-lukas-demo"
            transitionTypes={['nav-forward']}
          >
            {t.explore}
            <ArrowUpRight size={17} aria-hidden />
          </Link>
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
              <h1 id="product-name">
                L.U.K.A.S<span>.</span>
              </h1>
              <p className={s.lead}>{t.lead}</p>
              <p className={s.introText}>{t.intro}</p>
              <div className={s.actions}>
                <a className="button button-accent" href="#funktionen" data-track-id="lukas-functions">
                  <span>{t.features}</span>
                  <ArrowDown size={18} aria-hidden />
                </a>
                <a className="text-link" href="#demo" data-track-id="lukas-demo">
                  <span>{t.explore}</span>
                  <ArrowDown size={18} aria-hidden />
                </a>
                <a className="text-link" href="#benchmarks" data-track-id="lukas-benchmarks">
                  {t.results}
                  <ArrowDown size={19} aria-hidden />
                </a>
              </div>
            </div>
            <div className={s.orbit}>
              <Constellation lang={lang} />
            </div>
          </section>
          <Capabilities lang={lang} />
          <OfferDemo lang={lang} />
          <Benchmarks lang={lang} />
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
