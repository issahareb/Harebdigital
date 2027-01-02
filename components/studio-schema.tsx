import { ADDITIONAL_SERVICES } from '@/lib/additional-services'
import { HD_TEXTE, type HdLang } from '@/lib/hd-texte'
import { STUDIO_COPY } from '@/lib/studio-copy'
import { DOMAIN, marke, PORTFOLIO } from '@/lib/marke'
import { profiles } from '@/lib/profiles'
import { localizedPath } from '@/lib/locale'
import { ONE_PAGER_PRICE, HOSTING_MONTHLY_PRICE } from '@/lib/pricing'

// Preserve the entity IDs already used by the portfolio and Taxi B&B.
export const ORGANIZATION_ID = `${PORTFOLIO}/#hareb-digital`
export const PERSON_ID = `${PORTFOLIO}/#issa-hareb`
export const SOFTWARE_ID = `${DOMAIN}/lukas/#software`
/* Themen, für die das Studio und Issa Hareb als Quelle gelten sollen.
   Hilft Such- und Antwortsystemen, die Entität einzuordnen. */
const KNOWS_ABOUT = ['Designstudio', 'Webdesign', 'Webentwicklung', 'L.U.K.A.S.', 'KI-Assistenten', 'Softwareentwicklung', 'Suchmaschinenoptimierung', 'Answer Engine Optimization', 'Generative Engine Optimization', 'Strukturierte Daten', 'Webanwendungen', 'Prozessautomatisierung', 'KI-Telefonassistenz', 'Motion Design']

export function developer(lang: HdLang) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: marke.inhaber,
    url: PORTFOLIO + localizedPath(lang, '/portfolio'),
    jobTitle: {
      de: 'Designer, Entwickler von L.U.K.A.S. und Gründer von Hareb Digital',
      en: 'Designer, developer of L.U.K.A.S. and founder of Hareb Digital',
      es: 'Diseñador, creador de L.U.K.A.S. y fundador de Hareb Digital',
    }[lang],
    worksFor: { '@id': ORGANIZATION_ID },
    sameAs: Object.values(profiles),
  }
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
export function StudioSchema({ lang }: { lang: HdLang }) {
  const t = STUDIO_COPY[lang]
  const url = `${DOMAIN}${localizedPath(lang)}`
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
            '@id': ORGANIZATION_ID,
            name: marke.name,
            url: `${DOMAIN}/`,
            logo: `${DOMAIN}/studio/logo-v1.png`,
            email: marke.kontaktEmail,
            telephone: marke.telefon,
            foundingDate: marke.gruendungsjahr,
            founder: { '@id': PERSON_ID },
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'Nordrhein-Westfalen',
              addressLocality: marke.arbeitsort,
              addressCountry: marke.land,
            },
            areaServed: [{ '@type': 'City', name: marke.arbeitsort }, { '@type': 'City', name: 'Bonn' }, { '@type': 'Place', name: 'Ruhrgebiet' }, { '@type': 'Country', name: 'Germany' }],
            description: t.description,
            knowsAbout: KNOWS_ABOUT,
            sameAs: ['https://share.google/EUZlSQOOkoXIK0AMM', 'https://clutch.co/profile/hareb-digital', 'https://www.sortlist.com/fr/agency/hareb-digital'],
          },
          {
            ...developer(lang),
            knowsAbout: KNOWS_ABOUT,
          },
          {
            '@type': 'WebSite',
            '@id': `${DOMAIN}/#website`,
            name: marke.name,
            url: `${DOMAIN}/`,
            inLanguage: ['de', 'en', 'es'],
            publisher: { '@id': ORGANIZATION_ID },
          },
          {
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: t.title,
            description: t.description,
            inLanguage: lang,
            isPartOf: { '@id': `${DOMAIN}/#website` },
            about: { '@id': ORGANIZATION_ID },
            mentions: {
              '@type': 'SoftwareApplication',
              '@id': SOFTWARE_ID,
              name: 'L.U.K.A.S.',
              url: DOMAIN + localizedPath(lang, '/lukas/'),
              creator: { '@id': PERSON_ID },
              publisher: { '@id': ORGANIZATION_ID },
            },
            author: { '@id': PERSON_ID },
            mainEntity: { '@id': `${url}#services` },
          },
          {
            '@type': 'OfferCatalog',
            '@id': `${url}#services`,
            name: HD_TEXTE[lang].leistungen.label,
            itemListElement: [...HD_TEXTE[lang].leistungen.punkte.map((service, i) => ({
              '@type': 'Offer',
              ...(i === 0 ? {
                priceCurrency: 'EUR',
                priceSpecification: { '@type': 'PriceSpecification', minPrice: ONE_PAGER_PRICE, priceCurrency: 'EUR' },
              } : {}),
              itemOffered: {
                '@type': 'Service',
                name: t.serviceNames[i],
                description: service.detail.vorspann,
                url: `${DOMAIN}${localizedPath(lang, `/leistungen/${service.slug}/`)}`,
                provider: { '@id': ORGANIZATION_ID },
              },
            })), {
              '@type': 'Offer',
              name: { de: 'Optional auf Wunsch: Verwaltung, Hosting und Pflege', en: 'Optional if you want: administration, hosting and maintenance', es: 'Opcional si lo deseas: administración, alojamiento y mantenimiento' }[lang],
              description: { de: 'Freiwilliges Paket, nur wenn du die Website von Hareb Digital verwalten lassen möchtest. 39,99 € im Monat.', en: 'A voluntary package only if you want Hareb Digital to manage your website. €39.99 per month.', es: 'Paquete voluntario solo si deseas que Hareb Digital administre tu web. 39,99 € al mes.' }[lang],
              price: HOSTING_MONTHLY_PRICE,
              priceCurrency: 'EUR',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: HOSTING_MONTHLY_PRICE,
                priceCurrency: 'EUR',
                unitCode: 'MON',
                unitText: { de: 'im Monat', en: 'per month', es: 'al mes' }[lang],
                referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
              },
              itemOffered: { '@type': 'Service', name: { de: 'Verwaltung, Hosting und Pflege', en: 'Administration, hosting and maintenance', es: 'Administración, alojamiento y mantenimiento' }[lang], description: { de: 'Optional auf Wunsch, kein Pflichtbestandteil der Website-Angebote.', en: 'Optional if you want, not a required part of the website packages.', es: 'Opcional si lo deseas, no forma parte obligatoria de las ofertas de web.' }[lang], provider: { '@id': ORGANIZATION_ID } },
            }, ...(lang === 'de' ? ADDITIONAL_SERVICES.map(s => ({'@type':'Offer',itemOffered:{'@type':'Service',name:s.title,description:s.description,url:`${DOMAIN}/leistungen/${s.slug}/`,provider:{'@id':ORGANIZATION_ID}}})) : [])],
          },

        ],
      }}
    />
  )
}
