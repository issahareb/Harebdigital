import { ADDITIONAL_SERVICES } from '@/lib/additional-services'
import { Suspense } from 'react'
import Link from 'next/link'
import { Anfrageformular } from './anfrageformular'
import { HdUnterseite } from './hd-unterseite'
import { HD_TEXTE, type HdLang } from '@/lib/hd-texte'
import { STUDIO_COPY } from '@/lib/studio-copy'
import { localizedPath } from '@/lib/locale'
import { DOMAIN, marke } from '@/lib/marke'
import { JsonLd, ORGANIZATION_ID } from './studio-schema'
import { pageMetadata } from '@/lib/seo'

// Contact topics only. These aren't service pages and must stay out of the sitemap.
const contactTopics = {
  de: [
    { slug: 'lukas-pilot', titel: 'L.U.K.A.S.-Pilot', hinweis: 'Welchen Ablauf möchtest du mit L.U.K.A.S. testen? Woran würdest du erkennen, dass der Pilot erfolgreich war?' },
    { slug: 'technologie', titel: 'Technische Zusammenarbeit', hinweis: 'Welche Plattform möchtest du mit L.U.K.A.S. verbinden? Was soll die Integration für unsere gemeinsamen Kunden ermöglichen?' },
  ],
  en: [
    { slug: 'lukas-pilot', titel: 'L.U.K.A.S. pilot', hinweis: 'Which workflow would you like to test with L.U.K.A.S.? What would a successful pilot look like for you?' },
    { slug: 'technologie', titel: 'Technology partnership', hinweis: 'Which platform would you like to connect to L.U.K.A.S.? What would our customers be able to do with the integration?' },
  ],
  es: [
    { slug: 'lukas-pilot', titel: 'Piloto de L.U.K.A.S.', hinweis: '¿Qué proceso te gustaría probar con L.U.K.A.S.? ¿Qué resultado esperas obtener en la prueba piloto?' },
    { slug: 'technologie', titel: 'Colaboración tecnológica', hinweis: '¿Qué plataforma te gustaría conectar con L.U.K.A.S.? ¿Qué podrían hacer nuestros clientes en común con esta integración?' },
  ],
}

export function contactMetadata(lang: HdLang) {
  return pageMetadata(
    lang,
    '/kontakt/',
    `${HD_TEXTE[lang].kontakt.titel} | Hareb Digital`,
    STUDIO_COPY[lang].contactDescription,
  )
}
export function ContactPage({ lang }: { lang: HdLang }) {
  const t = HD_TEXTE[lang].kontakt
  const copy = STUDIO_COPY[lang]
  const telephone = /^[+\d][\d\s()/.-]+$/.test(marke.telefon) ? marke.telefon : null
  return (
    <HdUnterseite lang={lang} motiv>
      <nav className="breadcrumbs" aria-label={copy.breadcrumb}>
        <Link data-track-id="contact-page-link-1" href={localizedPath(lang)}>{copy.home}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{t.titel}</span>
      </nav>
      <span className="eyebrow">HAREB DIGITAL · NRW</span>
      <h1 className="mt-5">{t.titel}</h1>
      <p className="service-detail-lead">{copy.contactText}</p>
      <div className="contact-columns">
        <div>
          <Suspense
            fallback={
              <p className="mt-12">
                <a data-track-id="contact-page-a-2" href={`mailto:${marke.kontaktEmail}`}>{marke.kontaktEmail}</a>
              </p>
            }
          >
            <Anfrageformular
              f={t.formular}
              services={[
                ...HD_TEXTE[lang].leistungen.punkte.map(({ slug, titel }) => ({ slug, titel })),
                ...(lang === 'de' ? ADDITIONAL_SERVICES.map(s => ({ slug: s.slug, titel: s.title })) : []),
                ...contactTopics[lang],
              ]}
              epost={marke.kontaktEmail}
              privacyPath="/datenschutz/"
            />
          </Suspense>
          <noscript>
            <p className="mt-8">
              <a data-track-id="contact-page-a-3" className="text-link" href={`mailto:${marke.kontaktEmail}`}>
                {marke.kontaktEmail}
              </a>
            </p>
          </noscript>
        </div>
        <div className="contact-aside">
          <dl className="contact-info">
            <div>
              <dt>{t.epost}</dt>
              <dd>
                <a data-track-id="contact-page-a-4" href={`mailto:${marke.kontaktEmail}`}>{marke.kontaktEmail}</a>
              </dd>
            </div>
            {telephone && (
              <div>
                <dt>{t.telefon}</dt>
                <dd>
                  <a data-track-id="contact-page-a-5" href={`tel:${telephone.replace(/\s/g, '')}`}>{telephone}</a>
                  <p className="mt-2 text-sm">{lang === 'de' ? 'Hier antwortet mein KI-Assistent L.U.K.A.S.' : lang === 'en' ? 'My AI assistant L.U.K.A.S. answers here.' : 'Aquí responde mi asistente de IA L.U.K.A.S.'}</p>
                </dd>
              </div>
            )}
            <div>
              <dt>{lang === 'de' ? 'Postanschrift' : lang === 'en' ? 'Postal address' : 'Dirección postal'}</dt>
              <dd>{marke.co}<br />{marke.strasse}<br />{marke.plz} {marke.ort}<br /><span className="text-sm">{lang === 'de' ? 'Postanschrift über Online-Impressum, kein Geschäftssitz' : lang === 'en' ? 'Mailing address via Online-Impressum, not a place of business' : 'Dirección postal a través de Online-Impressum, no es sede comercial'}</span></dd>
            </div>
            <div>
              <dt>{lang === 'de' ? 'Arbeitsort' : lang === 'en' ? 'Working from' : 'Lugar de trabajo'}</dt>
              <dd>
                {marke.arbeitsort}, {lang === 'de' ? 'Deutschland' : lang === 'en' ? 'Germany' : 'Alemania'}
              </dd>
            </div>
            <div>
              <dt>
                {lang === 'de'
                  ? 'Dein Ansprechpartner'
                  : lang === 'en'
                    ? 'Your contact'
                    : 'Tu contacto'}
              </dt>
              <dd>{marke.inhaber}</dd>
            </div>
          </dl>
        </div>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': `${DOMAIN}${localizedPath(lang, '/kontakt/')}#webpage`,
          url: `${DOMAIN}${localizedPath(lang, '/kontakt/')}`,
          name: t.titel,
          inLanguage: lang,
          mainEntity: {
            '@type': 'ProfessionalService',
            '@id': ORGANIZATION_ID,
            name: marke.name,
            email: marke.kontaktEmail,
            url: DOMAIN,
          },
        }}
      />
    </HdUnterseite>
  )
}
