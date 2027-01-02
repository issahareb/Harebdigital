import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { DOMAIN, PORTFOLIO } from '@/lib/marke'
import { localizedPath } from '@/lib/locale'
import { pageMetadata } from '@/lib/seo'
import { SiteHeader } from '../site-header'
import { SiteFooter } from '../site-footer'
import { PageTransition } from '../page-transition'
import { developer, JsonLd, ORGANIZATION_ID, PERSON_ID, SOFTWARE_ID } from '../studio-schema'
import { GuideIndex } from './guide'
import { Benchmarks } from './benchmarks'
import { Capabilities, capabilitySummaries } from './capabilities'
import { Robot } from '../play/robot'
import { MotionFeature } from '../motion-feature'
import { PhoneScene } from '@/components/lukas-app/phone-scene'
import { ShiftDemo } from '../play/shift-demo'
import s from './product.module.css'

const repository = 'https://github.com/issahareb/Lukas_autonom'

const copy = {
  de: {
    title: 'L.U.K.A.S. – KI-Agent für Unternehmen | Hareb Digital',
    description: 'L.U.K.A.S. ist der KI-Agent von Issa Hareb bei Hareb Digital. Teste in der Demo, wie Lukas Anrufe annimmt, Angebote vergleicht und deine Freigabe einholt.',
    label: 'Open Source · Hareb Digital',
    lead: 'KI-Agent für Unternehmen',
    intro: ', Gründer von Hareb Digital, entwickelt L.U.K.A.S. in Essen. Lukas ist ein autonomer KI-Assistent mit offenem Quellcode. Er nimmt Anrufe an, vergleicht Angebote und bereitet Antworten vor. Du entscheidest, wann er deine Freigabe braucht.',
    guide: 'Wie arbeitet Lukas?',
    answers: [
      ['Was passiert nach einem Auftrag?', 'Du willst zwei Angebote vergleichen. Lukas kann als Multi-Agenten-System zwei Aufgaben parallel bearbeiten. Ein Agent prüft die Preise, der andere die Lieferbedingungen. Lukas zeigt dir die Unterschiede mit Quellen und entwirft eine Rückfrage, falls Angaben fehlen.'],
      ['Was merkt sich der KI-Assistent?', 'Lukas kann Entscheidungen in PostgreSQL speichern. Legst du zum Beispiel eine neue Preisgrenze fest, kann er sie beim nächsten Vergleich wieder heranziehen.'],
      ['Wer darf eine Nachricht abschicken?', 'Du kannst die Recherche erlauben und für den Versand eine Freigabe verlangen. Dann bleibt die E-Mail ein Entwurf, bis du zustimmst. Die Software prüft die Berechtigung vor dem Versand.'],
      ['Kann ich L.U.K.A.S. selbst hosten?', 'Ja. L.U.K.A.S. Personal läuft auf deinem eigenen Server. Du kannst ein lokales KI-Modell einbinden oder einen Anbieter über deinen API-Schlüssel nutzen. Welche Daten den Server verlassen, hängt vom Modell und den angebundenen Diensten ab.'],
    ],
    automate: 'Abläufe im Unternehmen automatisieren',
    features: 'Funktionen',
    topics: 'Alle Themen',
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
    description: 'L.U.K.A.S. is an AI agent built by Issa Hareb at Hareb Digital. Try the demo to see how Lukas handles calls, compares quotes and asks for approval.',
    label: 'Open source · Hareb Digital',
    lead: 'AI agent for businesses',
    intro: ', founder of Hareb Digital, develops L.U.K.A.S. in Essen, Germany. Lukas is an open-source autonomous AI assistant. He answers calls, compares quotes and drafts replies. You decide when he needs your approval.',
    guide: 'How does Lukas work?',
    answers: [
      ['What happens when I give Lukas a task?', 'Suppose you want to compare two quotes. As a multi-agent system, Lukas can ask one AI agent to check prices while another checks delivery terms. Lukas brings their findings together, shows you the sources and drafts a follow-up question if information is missing.'],
      ['What can the AI assistant remember?', 'Lukas can store decisions in PostgreSQL. If you set a new price ceiling, he can use it the next time you compare quotes.'],
      ['Who can send a message?', 'You can allow research and require approval for sending emails. In that case the message stays in drafts until you approve it. The software checks permissions before sending.'],
      ['Can I self-host L.U.K.A.S.?', 'Yes. L.U.K.A.S. Personal runs on your own server. Connect a local AI model or use a provider with your own API key. The model and services you connect determine which data leaves your server.'],
    ],
    automate: 'Automate business workflows',
    features: 'Features',
    topics: 'All topics',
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
    description: 'L.U.K.A.S. es el agente de IA de Issa Hareb y Hareb Digital. Prueba cómo Lukas atiende llamadas, compara presupuestos y pide tu autorización en la demo.',
    label: 'Código abierto · Hareb Digital',
    lead: 'Agente de IA para empresas',
    intro: ', fundador de Hareb Digital, desarrolla L.U.K.A.S. en Essen, Alemania. Lukas es un asistente autónomo de IA de código abierto. Atiende llamadas, compara presupuestos y prepara respuestas. Tú decides cuándo necesita tu autorización.',
    guide: '¿Cómo trabaja Lukas?',
    answers: [
      ['¿Qué pasa cuando le encargo una tarea?', 'Quieres comparar dos presupuestos. Como sistema multiagente, Lukas puede encargar a un agente de IA que revise los precios mientras otro comprueba las condiciones de entrega. Lukas reúne los resultados, te muestra las fuentes y redacta una consulta si faltan datos.'],
      ['¿Qué puede recordar el asistente de IA?', 'Lukas puede guardar decisiones en PostgreSQL. Si fijas un nuevo precio máximo, puede tenerlo en cuenta la próxima vez que compares presupuestos.'],
      ['¿Quién puede enviar un mensaje?', 'Puedes permitir la investigación y exigir autorización para enviar correos. En ese caso, el mensaje se queda en borradores hasta que lo apruebes. El programa comprueba los permisos antes del envío.'],
      ['¿Puedo alojar L.U.K.A.S. en mi propio servidor?', 'Sí. L.U.K.A.S. Personal funciona en tu servidor. Puedes conectar un modelo de IA local o usar tu propia clave de API con un proveedor. Los datos que salen del servidor dependen del modelo y de los servicios conectados.'],
    ],
    automate: 'Automatizar procesos de empresa',
    features: 'Funciones',
    topics: 'Todos los temas',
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
  const author = developer(lang)
  return {
    ...pageMetadata(lang, '/lukas/', copy[lang].title, copy[lang].description),
    authors: [{ name: author.name, url: author.url }],
    creator: author.name,
    publisher: 'Hareb Digital',
  }
}

export function Product({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  const url = DOMAIN + localizedPath(lang, '/lukas/')
  const author = developer(lang)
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
                L.U.K.A.S<span className={s.dot}>.</span>{' '}
                <span className={s.lead}>{t.lead}</span>
              </h1>
              <p className={s.introText}>
                <a rel="author" href={author.url}>{author.name}</a>{t.intro}
              </p>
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
                <a className="text-link" href="#themen" data-track-id="lukas-topics">
                  {t.topics}
                  <ArrowDown size={18} aria-hidden />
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
          <section className={`wrap ${s.guide}`} id="fragen" aria-labelledby="lukas-guide">
            <h2 id="lukas-guide">{t.guide}</h2>
            <div>
              {t.answers.map(([question, answer]) => (
                <div className={s.answer} key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
              <div className={s.more}>
                <Link href={localizedPath(lang, '/leistungen/automatisierung/')}>{t.automate}</Link>
                {lang === 'de' && <Link href="/leistungen/ki-telefonie/">KI-Telefonassistenten ausprobieren</Link>}
              </div>
            </div>
          </section>
          <GuideIndex lang={lang} />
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
                  href={repository}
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
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': url + '#webpage',
              url,
              inLanguage: lang,
              name: t.title,
              description: t.description,
              mainEntity: { '@id': SOFTWARE_ID },
              author: { '@id': PERSON_ID },
              publisher: { '@id': ORGANIZATION_ID },
              isPartOf: { '@type': 'WebSite', '@id': DOMAIN + '/#website', url: DOMAIN + '/', name: 'Hareb Digital' },
            },
            {
              '@type': 'SoftwareApplication',
              '@id': SOFTWARE_ID,
              name: 'L.U.K.A.S.',
              alternateName: 'Lukas',
              url,
              description: t.description,
              applicationCategory: 'BusinessApplication',
              featureList: capabilitySummaries(lang),
              author,
              creator: { '@id': PERSON_ID },
              publisher: { '@id': ORGANIZATION_ID },
              license: 'https://www.gnu.org/licenses/agpl-3.0.html',
              subjectOf: { '@id': url + '#benchmarks' },
              mainEntityOfPage: { '@id': url + '#webpage' },
            },
            {
              '@type': 'Organization',
              '@id': ORGANIZATION_ID,
              name: 'Hareb Digital',
              url: DOMAIN + '/',
              founder: { '@id': PERSON_ID },
            },
            {
              '@type': 'SoftwareSourceCode',
              '@id': repository + '#source',
              name: 'L.U.K.A.S.',
              codeRepository: repository,
              url: repository,
              targetProduct: { '@id': SOFTWARE_ID },
              author: { '@id': PERSON_ID },
            },
          ],
        }}
      />
    </>
  )
}
