import type { HdLang } from './hd-texte'
import { HOSTING_MONTHLY_PRICE, ONE_PAGER_PRICE, SHOP_PRICE, WEBSITE_PRICE } from './pricing'

/* Texte der Startseite. Vier Leistungen, L.U.K.A.S. zuerst, dann Arbeiten und Zusammenarbeit.
   Formulierungen stammen weitgehend aus den bisherigen Texten. */

export type HomeItem = { label: string; text: string; href?: string }
export type HomeCategory = {
  id: string
  title: string
  summary: string
  items: HomeItem[]
  lead: string
  proofTitle?: string
  proof?: { value: string; text: string }[]
  proofLink?: { label: string; href: string }
  demos: ('goal' | 'automation' | 'booking' | 'voice')[]
}

const euro = (lang: HdLang, n: number) =>
  `${n.toLocaleString(lang === 'en' ? 'en-GB' : lang === 'es' ? 'es-ES' : 'de-DE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })} €`

export function homeCopy(lang: HdLang) {
  const p = (n: number) => euro(lang, n)
  if (lang === 'de') return {
    more: 'Mehr erfahren',
    less: 'Weniger anzeigen',
    servicesTitle: ['Vier Leistungen.', 'L.U.K.A.S. vorneweg.'],
    servicesIntro: 'Er nimmt deinem Betrieb die Routine ab. Dazu baue ich Websites, Software und Videos. Du kannst alles einzeln beauftragen oder zusammen.',
    tryLukas: 'L.U.K.A.S. ausprobieren',
    categories: [
      {
        id: 'ablaeufe',
        title: 'L.U.K.A.S. & Automatisierung',
        summary: 'Er geht ans Telefon, vergleicht Angebote, automatisiert Abläufe und pflegt Websites. Du bestimmst, was er ohne Rückfrage darf.',
        items: [
          { label: 'L.U.K.A.S.', text: 'KI-Assistent für dein Team', href: '/lukas/' },
          { label: 'Automatisierung', text: 'Weniger Routine. Mehr Freiraum.', href: '/leistungen/automatisierung/' },
          { label: 'KI-Telefonie', text: 'Deine KI nimmt ab, während du arbeitest', href: '/leistungen/ki-telefonie/' },
        ],
        lead: 'Wir legen fest, welche Informationen L.U.K.A.S. nutzen darf, welche Aufgaben er übernimmt und wann er nachfragt.',
        demos: ['automation', 'booking', 'voice'],
      },
      {
        id: 'websites',
        title: 'Websites & Shops',
        summary: 'Gestaltet, entwickelt und so aufgebaut, dass Google und KI-Suchen dein Angebot verstehen.',
        items: [
          { label: 'Webdesign & Entwicklung', text: 'Von der ersten Idee bis zur Veröffentlichung', href: '/leistungen/neue-website/' },
          { label: 'Website-Relaunch', text: 'Bestehendes gezielt besser machen', href: '/leistungen/website-ueberarbeiten/' },
          { label: 'SEO, AEO & GEO', text: 'Sichtbar in Suchmaschinen und KI-Antworten', href: '/leistungen/gefunden-werden/' },
        ],
        lead: 'Jede Website bekommt ihr eigenes Design, eine klare Struktur und saubere Technik. Suchmaschinenoptimierung gehört dazu und ist kein Zusatz: strukturierte Daten, schnelle Ladezeiten und Antworten, die auch ChatGPT, Perplexity und Gemini richtig wiedergeben.',
        proofTitle: 'Gemessen an taxibbessen.de',
        proof: [
          { value: '100 von 100', text: 'Lighthouse SEO in allen Messläufen, Mobile und Desktop' },
          { value: '11', text: 'Landingpages für Leistungen und Stadtteile' },
          { value: '13', text: 'KI-Crawler ausdrücklich zugelassen' },
        ],
        proofLink: { label: 'SEO, AEO & GEO im Detail', href: '/leistungen/gefunden-werden/' },
        demos: ['goal'],
      },
      {
        id: 'anwendungen',
        title: 'Webanwendungen',
        summary: 'Deine eigene Software für Anfragen, Termine und interne Aufgaben.',
        items: [
          { label: 'Webanwendungen', text: 'Buchung, Verwaltung und Schnittstellen', href: '/leistungen/webanwendungen/' },
        ],
        lead: 'Wer darf welche Anfrage sehen und bearbeiten? Daran richte ich Formulare, Benutzerrollen und die Anbindung an deine bestehende Software aus.',
        demos: [],
      },
      {
        id: 'content',
        title: 'Content & Motion',
        summary: 'Videos und Social-Media-Inhalte, die neugierig machen und zur passenden Seite führen.',
        items: [
          { label: 'Social Media Marketing', text: 'Konzept, Kurzvideos und Landingpages', href: '/leistungen/social-media-marketing/' },
          { label: 'Motion Design & Werbevideos', text: 'Bewegte Markenauftritte für Web und Social Media', href: '/leistungen/motion-design/' },
        ],
        lead: 'Bevor jemand deine Website besucht, muss er von dir gehört haben. Video-Einstiege, Schnitt und Erzählweise entscheiden, ob Menschen weiterschauen.',
        proofTitle: 'Eigene Kanäle',
        proof: [
          { value: '129,2 Tsd.', text: 'Aufrufe einer eigenen TikTok-Kampagne nach 17 Stunden' },
          { value: '1,3 Mio.', text: 'erreichte Konten mit einem Instagram-Beitrag von dailyraphood' },
        ],
        proofLink: { label: 'Kampagne und Auswertung ansehen', href: '/leistungen/social-media-marketing/#ttc-heading' },
        demos: [],
      },
    ] as HomeCategory[],
    work: {
      taxiText: 'Fahrgäste fragen ihre Fahrt online an. Taxi B&B erhält eine E-Mail und bearbeitet die Anfrage im geschützten Bereich.',
      taxiCase: 'Umsetzung und Messwerte',
      taxiSite: 'taxibbessen.de besuchen',
      tensa: { text: 'Für die Modemarke TENSA habe ich die Startseite zum ersten Drop gestaltet und entwickelt. Sie ist live. Der Onlineshop mit Kundenkonten, Produktvarianten und Checkout ist im Aufbau.', href: '/projekte/tensa/', tags: ['Onlineshop', 'Launch-Inszenierung', 'Kundenkonten'], case: 'TENSA-Projektbericht lesen', site: 'TENSA-Gate-Seite besuchen', video: 'Vorschauvideo der TENSA-Gate-Seite mit bewegtem Licht' },
    },
    together: {
      title: 'Klar im Ablauf.\nPersönlich im Kontakt.',
      rows: [
        { id: 'preise', title: 'Preise & Pakete', summary: `One-Pager ab ${p(ONE_PAGER_PRICE)}, Websites ab ${p(WEBSITE_PRICE)}, Onlineshops ab ${p(SHOP_PRICE)}. Jeweils einmalig.` },
        { id: 'ablauf', title: 'Ablauf', summary: 'Vom ersten Gespräch bis zum Start in vier Schritten.' },
        { id: 'hosting-wartung', title: 'Hosting & Betreuung', summary: `Hosting, Wartung und Weiterentwicklung für ${p(HOSTING_MONTHLY_PRICE)} im Monat.` },
        { id: 'faq', title: 'Häufige Fragen', summary: 'Kosten, Dauer, Regionen und Zusammenarbeit.' },
      ],
      all: 'Alle Details zur Zusammenarbeit',
    },
  }
  if (lang === 'en') return {
    more: 'Learn more',
    less: 'Show less',
    servicesTitle: ['Four services.', 'L.U.K.A.S. leads.'],
    servicesIntro: 'He takes the routine off your hands. I also build websites, software and videos. Pick one, or combine them.',
    tryLukas: 'Try L.U.K.A.S.',
    categories: [
      {
        id: 'ablaeufe',
        title: 'L.U.K.A.S. & automation',
        summary: 'He answers the phone, compares quotes, automates workflows and maintains websites. You decide what he may do without asking.',
        items: [
          { label: 'L.U.K.A.S.', text: 'AI assistant for your team', href: '/en/lukas/' },
          { label: 'Automation', text: 'Less routine. More room to grow.', href: '/en/leistungen/automatisierung/' },
          { label: 'AI phone assistant', text: 'AI call handling · In German', href: '/leistungen/ki-telefonie/' },
        ],
        lead: 'We define which information L.U.K.A.S. can use, which tasks it takes on and when it needs to ask you.',
        demos: ['voice'],
      },
      {
        id: 'websites',
        title: 'Websites & Shops',
        summary: 'Designed, built and structured so Google and AI search understand what you offer.',
        items: [
          { label: 'Web design & development', text: 'From the first idea to launch', href: '/en/leistungen/neue-website/' },
          { label: 'Website redesign', text: 'Make what exists work better', href: '/en/leistungen/website-ueberarbeiten/' },
          { label: 'SEO, AEO & GEO', text: 'Visible in search engines and AI answers', href: '/en/leistungen/gefunden-werden/' },
        ],
        lead: 'Every website gets its own design, a clear structure and clean code. Search optimisation is part of the build, not an extra: structured data, fast loading and answers that ChatGPT, Perplexity and Gemini can repeat correctly.',
        proofTitle: 'Measured on taxibbessen.de',
        proof: [
          { value: '100 of 100', text: 'Lighthouse SEO in every measured run, mobile and desktop' },
          { value: '11', text: 'landing pages for services and districts' },
          { value: '13', text: 'AI crawlers explicitly allowed' },
        ],
        proofLink: { label: 'SEO, AEO & GEO in detail', href: '/en/leistungen/gefunden-werden/' },
        demos: [],
      },
      {
        id: 'anwendungen',
        title: 'Custom web apps',
        summary: 'Software for your enquiries, appointments and day-to-day operations.',
        items: [
          { label: 'Web applications', text: 'Booking, administration and integrations · In German', href: '/leistungen/webanwendungen/' },
        ],
        lead: 'I design forms, access rights and integrations around the people who actually handle each request.',
        demos: [],
      },
      {
        id: 'content',
        title: 'Content & motion',
        summary: 'Videos and social media content that spark interest and lead to the right page.',
        items: [
          { label: 'Social media marketing', text: 'Concept, short videos and landing pages' },
          { label: 'Motion design & ads', text: 'Animated brand moments for web and social' },
        ],
        lead: 'Before someone visits your website, they need to have heard of you. Openings, editing and storytelling decide whether people keep watching.',
        proofTitle: 'Own channels',
        proof: [
          { value: '129.2k', text: 'views on an own TikTok campaign after 17 hours' },
          { value: '1.3M', text: 'accounts reached by one Instagram post from dailyraphood' },
        ],
        demos: [],
      },
    ] as HomeCategory[],
    work: {
      taxiText: 'Passengers request a ride online. Taxi B&B receives an email and handles the request in a private dashboard.',
      taxiCase: '',
      taxiSite: 'Visit taxibbessen.de',
      tensa: { text: 'I designed and built the live launch page for fashion label TENSA. The online shop, with customer accounts, product variants and checkout, is in development.', href: '/projekte/tensa/', tags: ['Online shop', 'Launch experience', 'Customer accounts'], case: 'Read the TENSA case study (German)', site: 'Visit the TENSA launch page', video: 'Preview video of the TENSA launch page with moving light' },
    },
    together: {
      title: 'A clear process.\nPersonal contact.',
      rows: [
        { id: 'preise', title: 'Prices', summary: `One-pagers from ${p(ONE_PAGER_PRICE)}, websites from ${p(WEBSITE_PRICE)}, online shops from ${p(SHOP_PRICE)}. One-off.` },
        { id: 'ablauf', title: 'Process', summary: 'From the first conversation to launch in four steps.' },
        { id: 'hosting-wartung', title: 'Hosting & support', summary: `Hosting, maintenance and improvements for ${p(HOSTING_MONTHLY_PRICE)} a month.` },
        { id: 'faq', title: 'Questions', summary: 'Costs, timing, regions and working together.' },
      ],
      all: 'All details on working together',
    },
  }
  return {
    more: 'Saber más',
    less: 'Mostrar menos',
    servicesTitle: ['Cuatro servicios.', 'L.U.K.A.S. al frente.'],
    servicesIntro: 'Él se ocupa de la rutina de tu empresa. También creo webs, software y vídeos. Elige uno o combínalos.',
    tryLukas: 'Probar L.U.K.A.S.',
    categories: [
      {
        id: 'ablaeufe',
        title: 'L.U.K.A.S. y automatización',
        summary: 'Atiende el teléfono, compara ofertas, automatiza procesos y mantiene webs. Tú decides qué puede hacer sin preguntar.',
        items: [
          { label: 'L.U.K.A.S.', text: 'Asistente de IA para tu equipo', href: '/es/lukas/' },
          { label: 'Automatización', text: 'Menos rutina. Más libertad.', href: '/es/leistungen/automatisierung/' },
          { label: 'Telefonía con IA', text: 'Atención telefónica · En alemán', href: '/leistungen/ki-telefonie/' },
        ],
        lead: 'Definimos qué información puede usar L.U.K.A.S., qué tareas asume y cuándo debe consultarte.',
        demos: ['voice'],
      },
      {
        id: 'websites',
        title: 'Webs y tiendas',
        summary: 'Diseñadas, desarrolladas y estructuradas para que Google y la búsqueda con IA entiendan tu oferta.',
        items: [
          { label: 'Diseño y desarrollo web', text: 'De la primera idea al lanzamiento', href: '/es/leistungen/neue-website/' },
          { label: 'Rediseño web', text: 'Mejorar lo que ya existe', href: '/es/leistungen/website-ueberarbeiten/' },
          { label: 'SEO, AEO y GEO', text: 'Visible en buscadores y respuestas de IA', href: '/es/leistungen/gefunden-werden/' },
        ],
        lead: 'Cada web tiene su propio diseño, una estructura clara y un código limpio. El SEO forma parte del trabajo, no es un extra: datos estructurados, carga rápida y respuestas que ChatGPT, Perplexity y Gemini reproducen bien.',
        proofTitle: 'Medido en taxibbessen.de',
        proof: [
          { value: '100 de 100', text: 'SEO en Lighthouse en todas las mediciones, móvil y escritorio' },
          { value: '11', text: 'páginas de destino para servicios y barrios' },
          { value: '13', text: 'rastreadores de IA permitidos de forma explícita' },
        ],
        proofLink: { label: 'SEO, AEO y GEO en detalle', href: '/es/leistungen/gefunden-werden/' },
        demos: [],
      },
      {
        id: 'anwendungen',
        title: 'Aplicaciones web',
        summary: 'Software a medida para consultas, citas y tareas internas.',
        items: [
          { label: 'Aplicaciones web', text: 'Reservas, gestión e integraciones · En alemán', href: '/leistungen/webanwendungen/' },
        ],
        lead: 'Diseño los formularios, permisos e integraciones en función de quién puede consultar y tramitar cada solicitud.',
        demos: [],
      },
      {
        id: 'content',
        title: 'Contenido y motion',
        summary: 'Vídeos y contenido para redes que despiertan interés y llevan a la página adecuada.',
        items: [
          { label: 'Marketing en redes sociales', text: 'Concepto, vídeos cortos y páginas de destino' },
          { label: 'Motion design y anuncios', text: 'Marcas en movimiento para web y redes' },
        ],
        lead: 'Antes de visitar tu web, alguien tiene que haber oído hablar de ti. El inicio, el montaje y la narración deciden si la gente sigue mirando.',
        proofTitle: 'Canales propios',
        proof: [
          { value: '129,2 mil', text: 'visualizaciones de una campaña propia en TikTok tras 17 horas' },
          { value: '1,3 M', text: 'cuentas alcanzadas con una publicación de dailyraphood' },
        ],
        demos: [],
      },
    ] as HomeCategory[],
    work: {
      taxiText: 'Los pasajeros solicitan un viaje por internet. Taxi B&B recibe un correo y gestiona la solicitud en un panel privado.',
      taxiCase: '',
      taxiSite: 'Visitar taxibbessen.de',
      tensa: { text: 'Diseñé y desarrollé la página de prelanzamiento de la marca de moda TENSA, que ya está en línea. La tienda, con cuentas, variantes de producto y proceso de compra, está en desarrollo.', href: '/projekte/tensa/', tags: ['Tienda online', 'Prelanzamiento', 'Cuentas de cliente'], case: 'Leer el caso de TENSA (en alemán)', site: 'Visitar el prelanzamiento de TENSA', video: 'Vídeo de la página de prelanzamiento de TENSA con luz en movimiento' },
    },
    together: {
      title: 'Un proceso claro.\nContacto directo.',
      rows: [
        { id: 'preise', title: 'Precios', summary: `One-pager desde ${p(ONE_PAGER_PRICE)}, webs desde ${p(WEBSITE_PRICE)}, tiendas online desde ${p(SHOP_PRICE)}. Pago único.` },
        { id: 'ablauf', title: 'Proceso', summary: 'De la primera conversación al lanzamiento en cuatro pasos.' },
        { id: 'hosting-wartung', title: 'Alojamiento y soporte', summary: `Alojamiento, mantenimiento y mejoras por ${p(HOSTING_MONTHLY_PRICE)} al mes.` },
        { id: 'faq', title: 'Preguntas', summary: 'Costes, plazos, regiones y colaboración.' },
      ],
      all: 'Todos los detalles de la colaboración',
    },
  }
}
