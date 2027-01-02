import { Robot } from './play/robot'
import { VoiceOffer } from './voice-offer'
import { ViewTransition } from 'react'
import { MotionFeature } from './motion-feature'
import { TikTokCaseStudy } from './tiktok-case-study'

import { ArrowUpRight as InlineArrow } from 'lucide-react'
import { SERVICE_QUESTIONS } from '@/lib/service-questions'
import { LocalServices } from './local-services'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ADDITIONAL_SERVICES } from '@/lib/additional-services'
import { DOMAIN } from '@/lib/marke'
import { HdUnterseite } from './hd-unterseite'
import { PageHead } from './page-head'
import { CapabilityArt } from './play/capability-art'
import { ServiceArt } from './play/service-art'
import { JsonLd, ORGANIZATION_ID } from './studio-schema'

type Service = (typeof ADDITIONAL_SERVICES)[number]
export function additionalServiceMetadata(service: Service): Metadata {
  const url = `${DOMAIN}/leistungen/${service.slug}/`
  return { title: `${service.title} | Hareb Digital`, description: service.description,
    alternates: {canonical:url,languages:{'de-DE':url}},
    openGraph:{title:service.title,description:service.description,url,locale:'de_DE'} }
}
const HEADS: Record<string, { tone: string; art: React.ReactNode }> = {
  'social-media-marketing': { tone: 'var(--pink)', art: <CapabilityArt id="lukas-social" /> },
  'motion-design': { tone: 'var(--pink)', art: <ServiceArt id="content" /> },
  webanwendungen: { tone: 'var(--butter)', art: <ServiceArt id="anwendungen" /> },
  'ki-telefonie': { tone: 'var(--lilac)', art: <CapabilityArt id="lukas" /> },
}
export function AdditionalServicePage({service:s}: {service:Service}) {
  const url = `${DOMAIN}/leistungen/${s.slug}/`
  return <HdUnterseite lang="de" motiv className="service-page">
    <nav className="breadcrumbs" aria-label="Brotkrumennavigation"><Link data-track-id="additional-service-page-link-1" href="/" transitionTypes={['nav-back']}>Startseite</Link><span>/</span><Link data-track-id="additional-service-page-link-2" href="/#leistungen" transitionTypes={['nav-back']}>Leistungen</Link><span>/</span><span aria-current="page">{s.title}</span></nav>
    <PageHead {...HEADS[s.slug]}><div className="service-intro">
      <span className="eyebrow">Hareb Digital · Leistungen</span>
      <ViewTransition name={`service--leistungen-${s.slug.replace(/[^a-z]+/g, '-')}-`} share="text-morph" default="none"><h1 className="mt-5">{s.title.replace('fonassistent', 'fon\u00adassistent')}</h1></ViewTransition>
      <p className="service-detail-lead">{s.lead}</p>
      <Link data-track-id="service-intro-enquire" className="button button-dark" href={`/kontakt/?leistung=${s.slug}`}>
        Projekt anfragen <InlineArrow size={18} aria-hidden />
      </Link>
    </div></PageHead>
    <div className="service-detail-grid">
      <section data-track-section="additional-service-page-section-3"><h2>Was wir umsetzen können</h2><ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul></section>
      <div><section data-track-section="additional-service-page-section-4"><h2>So läuft die Zusammenarbeit</h2><p>{s.process}</p></section><section data-track-section="additional-service-page-section-5"><h2>{s.proofTitle}</h2><p>{s.proof}</p><Link data-track-id="additional-service-page-link-6" className="text-link" href={s.proofHref}>{s.proofLabel} <InlineArrow size={16} aria-hidden /></Link></section></div>
    </div>
    {(s.slug === 'motion-design' || s.slug === 'social-media-marketing') && <><MotionFeature lang="de" /><TikTokCaseStudy lang="de" /></>}
    {s.slug === 'ki-telefonie' && <>
      <MotionFeature lang="de" place="telefon" />
      <VoiceOffer lang="de" />
      <Link className="text-link" href="/lukas/ki-telefonassistent-handwerk/" data-track-id="phone-lukas-callback">Wie Lukas einen geänderten Rückruf im Handwerk plant <InlineArrow size={16} aria-hidden /></Link>
      <Link className="service-lukas" href="/lukas/" data-track-id="phone-lukas"><Robot face="happy" gaze={false} /><span><b>L.U.K.A.S. als KI-Agent für dein Team</b>Anrufe annehmen, Mails vorbereiten und Angebote vergleichen</span><InlineArrow size={26} aria-hidden /></Link>
    </>}
    <section className="service-buying-questions" aria-label="Fragen zur Zusammenarbeit"><h2>Vor dem Projektstart</h2>{SERVICE_QUESTIONS[s.slug]?.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
    <LocalServices currentPath={`/leistungen/${s.slug}/`} />
    <div className="mt-12 flex flex-wrap items-center gap-6"><Link data-track-id="additional-service-page-link-7" className="button button-dark" href={`/kontakt/?leistung=${s.slug}`}>Projekt anfragen <InlineArrow size={16} aria-hidden /></Link><Link data-track-id="additional-service-page-link-8" className="text-link" href="/#leistungen">Alle Leistungen</Link></div>
    <JsonLd data={{'@context':'https://schema.org','@type':'Service','@id':`${url}#service`,url,name:s.title,description:s.description,provider:{'@id':ORGANIZATION_ID},areaServed:{'@type':'Country',name:'Germany'}}}/>
  </HdUnterseite>
}
