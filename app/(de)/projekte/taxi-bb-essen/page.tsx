import { ViewTransition } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HdUnterseite } from '@/components/hd-unterseite'
import { PageHead } from '@/components/page-head'
import { developer, JsonLd, ORGANIZATION_ID } from '@/components/studio-schema'
import { TaxiPerformanceCase } from '@/components/taxi-performance-case'
const url='https://hareb.digital/projekte/taxi-bb-essen/'
export const metadata: Metadata={title:'Taxi B&B Essen: Website und Buchungsanfragen | Hareb Digital',description:'Ein veröffentlichtes Kundenprojekt: mobiles Webdesign, Online-Fahrtanfragen, geschützte Verwaltung und automatische Benachrichtigungen für Taxi B&B Essen.',alternates:{canonical:url,languages:{'de-DE':url}},openGraph:{url,title:'Taxi B&B Essen · Kundenprojekt',description:'Website und Buchungsanfragen mit Hareb Digital.'}}
export default function Page(){return <HdUnterseite lang="de" motiv>
  <nav className="breadcrumbs" aria-label="Brotkrumennavigation"><Link href="/" transitionTypes={['nav-back']}>Startseite</Link><span>/</span><span aria-current="page">Taxi B&B Essen</span></nav>
  <PageHead tone="#ffcf24"><span className="eyebrow">Kundenprojekt · Mobilität</span>
  <h1 className="mt-5">Taxi B&B Essen</h1>
  <p className="service-detail-lead"><a className="text-link" href="https://issahareb.me/portfolio#taxi-bb-essen">Issa Hareb</a> hat für Taxi B&amp;B Essen die Website und den Ablauf für Online-Anfragen entwickelt. Fahrgäste wählen eine Leistung und senden ihre Fahrtdaten direkt an das Taxiunternehmen.</p></PageHead>
  <figure className="service-detail-art"><ViewTransition name="project-taxi" share="morph" default="none"><Image src="/studio/evidence/taxi-desktop-20261016-v9.webp" alt="Website von Taxi B&B Essen" width={1440} height={940} sizes="(max-width: 700px) 92vw, 1100px"/></ViewTransition><figcaption>Veröffentlichte Website · Aufnahme vom 16. Oktober 2026</figcaption></figure>
  <div className="service-detail-grid"><section><h2>Die Aufgabe</h2><p>Taxiangebote verständlich darstellen und den Weg von der passenden Leistung zur Kontaktaufnahme verkürzen. Das Unternehmen braucht dafür einen übersichtlichen Zugang zu eingehenden Fahrtanfragen.</p><h2 className="mt-8">Die Umsetzung</h2><ul><li>Responsive Website mit eigenen Seiten für relevante Taxi-Leistungen</li><li>Online-Fahrtanfragen mit Abholort, Ziel und Kontaktangaben</li><li>Geschützter Verwaltungsbereich für die Bearbeitung</li><li>Automatische E-Mail-Benachrichtigung bei neuen Anfragen</li><li>Lokale Inhalte und strukturierte Unternehmensdaten</li></ul></section>
  <div><section><h2>Was als Erfolg zählt</h2><p>Eine abgeschickte Anfrage ist noch keine bestätigte oder durchgeführte Fahrt. Aussagekräftig sind bearbeitete Anfragen, tatsächlich durchgeführte Fahrten, Reaktionszeiten und erfasster Umsatz. Telefon- und WhatsApp-Klicks werden getrennt betrachtet.</p></section><section><h2>Ergebnisse transparent belegen</h2><p>Hier werden derzeit keine Buchungssteigerung, Umsatzsteigerung oder KI-Platzierung behauptet. Vergleichbare Kennzahlen mit Zeitraum und Messgrundlage können nach einer ausreichenden Beobachtungsphase und Freigabe durch den Kunden ergänzt werden.</p></section></div></div>
  <TaxiPerformanceCase />
  <div className="mt-12 flex flex-wrap items-center gap-6"><a className="button button-dark" href="https://www.taxibbessen.de/">Website besuchen <ArrowUpRight size={17} aria-hidden /></a><Link className="text-link" href="/kontakt/?leistung=webanwendungen">Ähnliches Projekt besprechen <ArrowUpRight size={17} aria-hidden /></Link><Link className="text-link" href="/leistungen/neue-website/">Website erstellen lassen in Essen <ArrowUpRight size={17} aria-hidden /></Link></div>
  <JsonLd data={{'@context':'https://schema.org','@type':'CreativeWork','@id':`${url}#project`,url,name:'Taxi B&B Essen: Website und Buchungsanfragen',author:developer('de'),publisher:{'@id':ORGANIZATION_ID,'@type':'Organization',name:'Hareb Digital',url:'https://hareb.digital/'},about:{'@type':'WebSite',name:'Taxi B&B Essen',url:'https://www.taxibbessen.de/'},inLanguage:'de',description:'Veröffentlichtes Kundenprojekt mit Online-Fahrtanfragen, Verwaltung und automatischen Benachrichtigungen.'}}/>
</HdUnterseite>}
