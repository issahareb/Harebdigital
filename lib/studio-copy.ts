import { PRICING, WEBSITE_PACKAGE } from './pricing'
import { HOSTING_COPY } from './hosting-copy'
import type { HdLang } from './hd-texte'

export type StudioCopy = {
  title: string
  description: string
  skip: string
  menu: string
  close: string
  nav: [string, string, string]
  project: string
  language: string
  kicker: string
  headline: [string, string]
  intro: string
  scroll: string
  motionOff: string
  motionOn: string
  heroAlt: string
  heroChapters: { label: string; title: string; description: string }[]
  strip: [string, string, string]
  approachLabel: string
  approach: [string, string]
  approachText: string
  servicesTitle: string
  servicesIntro: string
  serviceNames: string[]
  serviceTags: string[]
  workTitle: string
  workIntro: string
  caseType: string
  caseTitle: string
  caseText: string
  caseTags: string[]
  caseLink: string
  moreWork: string
  socialTitle: string
  socialText: string
  socialSource: string
  reach: string
  budget: string
  studioTitle: string
  studioText: string
  studioLink: string
  processTitle: string
  faqTitle: string
  faqIntro: string
  faq: { question: string; answer: string }[]
  contactTitle: [string, string]
  contactText: string
  footerLine: string
  home: string
  breadcrumb: string
  details: string
  contactDescription: string
}

export const STUDIO_COPY: Record<HdLang, StudioCopy> = {
  de: {
    title: 'L.U.K.A.S., Software & Webdesign Essen | Hareb Digital',
    description:
      'L.U.K.A.S. plant Aufgaben, recherchiert und prüft Ergebnisse. Hareb Digital entwickelt KI-Lösungen, individuelle Software und Onepager ab 490 €.',
    skip: 'Zum Inhalt springen',
    menu: 'Menü öffnen',
    close: 'Menü schließen',
    nav: ['Arbeiten', 'Leistungen', 'Über Hareb Digital'],
    project: 'Projekt anfragen',
    language: 'Sprache wählen',
    kicker: 'Software und KI aus Essen',
    headline: ['Digitale Lösungen', 'für dein Unternehmen.'],
    intro:
      'L.U.K.A.S. ist mein KI-Assistent für dein Team. Er plant Aufgaben, recherchiert und prüft Ergebnisse. Du legst die Regeln fest.',
    scroll: 'Scrollen & entdecken',
    motionOff: 'Animation ausschalten',
    motionOn: 'Animation einschalten',
    heroAlt:
      'Ein Lichtfaden führt durch eine räumliche Landschaft aus Glas und gebürstetem Metall.',
    heroChapters: [
      { label: '01 / Digitale Lösungen', title: 'Alles greift\nineinander.', description: 'Ich verbinde deine Website mit den Systemen, die dein Team täglich nutzt. So entfällt doppelte Arbeit.' },
      { label: '02 / L.U.K.A.S.', title: 'Aufgaben abgeben.\nKontrolle behalten.', description: 'Mein KI-Assistent arbeitet selbstständig weiter. Du legst fest, wann er deine Freigabe braucht.' },
    ],
    strip: ['Strategie & Design', 'Entwicklung & Automatisierung', 'SEO, AEO & GEO'],
    approachLabel: 'Wie ich plane',
    approach: ['Was weiß dein Team?', 'Was fehlt noch?'],
    approachText:
      'L.U.K.A.S. führt Informationen aus deinen freigegebenen Quellen zusammen. Dein Team sieht, was schon geklärt ist, woher die Angaben stammen und welche Fragen offen sind.',
    servicesTitle: 'Software, KI\nund Webdesign.',
    servicesIntro:
      'Webdesign und Webentwicklung für Unternehmen in Essen, Bonn und darüber hinaus. Dazu kommen Webanwendungen, Automatisierung und Social-Media-Inhalte, passend zu deinem Projekt.',
    serviceNames: ['Webdesign & Entwicklung', 'Website-Relaunch', 'Automatisierung', 'SEO, AEO & GEO'],
    serviceTags: [
      'Von der ersten Idee bis zur Veröffentlichung',
      'Bestehendes gezielt besser machen',
      'Weniger Routine. Mehr Freiraum.',
      'Sichtbarkeit in Suchmaschinen und KI-Antworten',
    ],
    workTitle: 'Echte Projekte.\nDirekte Einblicke.',
    workIntro:
      'Veröffentlichte Kundenprojekte, laufende Entwicklungen und eigene Webanwendungen. Hier siehst du, wie Gestaltung und Funktionen zusammenkommen.',
    caseType: 'Kundenprojekt · Mobilität',
    caseTitle: 'Taxi anfragen.\nEinfach online.',
    caseText:
      'Bei Taxi B&B Essen fragen Fahrgäste ihre Fahrt online an. Der Betrieb erhält eine E-Mail und prüft die Anfrage im geschützten Verwaltungsbereich.',
    caseTags: ['Webdesign', 'Fahrtanfragen', 'Lokale Suche'],
    caseLink: 'Taxi B&B Essen besuchen',
    moreWork: 'Experiment & eigenes Produkt',
    socialTitle: 'Aufmerksamkeit\nbeginnt vor dem Klick.',
    socialText:
      'Video-Einstiege, Schnitt und Erzählweise prägen, ob Menschen weiterschauen. Damit habe ich auf meinem früheren Instagram-Account dailyraphood und meinem TikTok-Profil Mr Han praktische Erfahrung gesammelt. Diese Erfahrung fließt in die Konzeption von Social-Media-Inhalten und Werbevideos ein.',
    socialSource:
      'Archivierte Instagram-Statistik von dailyraphood: Ein Beitrag erreichte rund 1,3 Millionen Konten ohne Werbebudget.',
    reach: 'erreichte Konten mit einem Beitrag',
    budget: 'Werbebudget',
    studioTitle: 'Dein Ansprechpartner.\nVon Anfang an.',
    studioText:
      'Ich bin Issa Hareb, Gründer von Hareb Digital in Essen. Vom ersten Gespräch über den Entwurf bis zur fertigen Anwendung arbeitest du direkt mit mir.',
    studioLink: 'Mehr über Issa',
    processTitle: 'Klar im Ablauf.\nPersönlich im Kontakt.',
    faqTitle: 'Gute Fragen.\nKlare Antworten.',
    faqIntro: 'Das Wichtigste vor dem ersten Gespräch.',
    faq: [
      {
        question: 'Was macht Hareb Digital?',
        answer:
          'Ich bin Issa Hareb und entwickle in Essen digitale Lösungen für Unternehmen. Im Mittelpunkt steht mein KI-Assistent L.U.K.A.S. Ich baue auch individuelle Anwendungen, Websites und Shops.',
      },
      {
        question: 'Was kann ich an L.U.K.A.S. abgeben?',
        answer:
          'Du kannst zum Beispiel eine Recherche oder die Vorbereitung eines Kundentermins abgeben. L.U.K.A.S. verteilt Teilaufgaben, merkt sich deine Vorgaben und prüft die Ergebnisse. Du entscheidest, wann er deine Freigabe braucht.',
      },
      {
        question: 'Wie viel kostet eine Website?',
        answer: PRICING.de[2],
      },
      {
        question: 'Wie lange dauert eine Website?',
        answer:
          WEBSITE_PACKAGE.de.timeline,
      },
      {
        question: 'Was ist der Unterschied zwischen SEO, AEO und GEO?',
        answer:
          'SEO verbessert die Voraussetzungen dafür, dass deine Website bei passenden Suchanfragen gefunden wird. AEO steht für Answer Engine Optimization: Inhalte werden so aufbereitet, dass KI-Antwortsysteme wie ChatGPT sie leichter verstehen und als Quelle nutzen können. GEO steht für Generative Engine Optimization und meint dasselbe Ziel aus Sicht der generativen Suche, etwa in Google AI Overviews, Perplexity oder Gemini. Dazu gehören klare Antworten, eindeutige Unternehmensangaben und strukturierte Daten. Platzierungen oder Nennungen lassen sich nicht garantieren.',
      },
      {
        question: 'In welchen Regionen arbeitest du?',
        answer:
          'Ich arbeite aus Essen und betreue Unternehmen im Ruhrgebiet, im Raum Bonn und deutschlandweit. Planung, Entwürfe und Abstimmungen können digital stattfinden.',
      },
      {
        question: 'Kann meine bestehende Website erhalten bleiben?',
        answer:
          'Ja. Bei einem Relaunch prüfe ich zuerst, welche Inhalte, Adressen und Funktionen erhalten bleiben können. Sinnvolle Bestandteile werden weitergenutzt; notwendige URL-Änderungen werden mit Weiterleitungen geplant.',
      },
      ...HOSTING_COPY.de.faq,
    ],
    contactTitle: ['Was hast du vor?', 'Lass uns sprechen.'],
    contactText:
      'Was sollen deine Kunden online erledigen können? Oder welcher Arbeitsschritt kostet dich gerade viel Zeit? Ein paar Sätze genügen.',
    footerLine: 'Gestaltung mit Haltung. Technik mit Verstand.',
    home: 'Startseite',
    breadcrumb: 'Brotkrumennavigation',
    details: 'Leistung entdecken',
    contactDescription:
      'Teste L.U.K.A.S. in deinem Unternehmen oder sprich mit Issa Hareb über ein Softwareprojekt, eine Website oder eine technische Zusammenarbeit.',
  },
  en: {
    title: 'L.U.K.A.S., Software & Web Design in Essen | Hareb Digital',
    description:
      'L.U.K.A.S. plans tasks, researches topics and checks results. Hareb Digital builds AI tools, custom software and websites in Essen.',
    skip: 'Skip to content',
    menu: 'Open menu',
    close: 'Close menu',
    nav: ['Work', 'Services', 'About Hareb Digital'],
    project: 'Start a project',
    language: 'Choose language',
    kicker: 'Software and AI from Essen',
    headline: ['Digital solutions', 'for your business.'],
    intro:
      'L.U.K.A.S. is my AI assistant for your team. It plans tasks, does research and checks results. You set the rules.',
    scroll: 'Scroll to explore',
    motionOff: 'Turn animation off',
    motionOn: 'Turn animation on',
    heroAlt: 'A thread of light winds through a landscape of glass and brushed metal.',
    heroChapters: [
      { label: '01 / Digital solutions', title: 'Everything works\ntogether.', description: 'I connect your website to the tools your team uses every day, so nobody has to do the same work twice.' },
      { label: '02 / L.U.K.A.S.', title: 'Delegate the work.\nStay in control.', description: 'My AI assistant works independently. You decide when it needs your approval.' },
    ],
    strip: ['Strategy & design', 'Development & automation', 'SEO, AEO & GEO'],
    approachLabel: 'How I plan your project',
    approach: ['What do you know?', 'What’s missing?'],
    approachText:
      'L.U.K.A.S. brings together information from sources you approve. Your team sees what’s been settled, where each detail came from and which questions remain open.',
    servicesTitle: 'Software, AI\nand web design.',
    servicesIntro:
      'A new website, a focused redesign or an automated workflow: together, we work out what will help your business.',
    serviceNames: ['Web design & development', 'Website redesign', 'Automation', 'SEO, AEO & GEO'],
    serviceTags: [
      'From the first idea to launch',
      'Make what exists work better',
      'Less routine. More room to grow.',
      'Visibility in search engines and AI answers',
    ],
    workTitle: 'Real projects.\nA closer look.',
    workIntro: 'Published client projects, work in progress and independent web applications show how I connect design and functionality.',
    caseType: 'Client project · Mobility',
    caseTitle: 'Request a taxi.\nSimply online.',
    caseText:
      'Passengers request a ride online. Taxi B&B Essen gets an email and reviews the request in a private dashboard.',
    caseTags: ['Web design', 'Ride requests', 'Local SEO'],
    caseLink: 'Visit Taxi B&B Essen',
    moreWork: 'Experiment & independent product',
    socialTitle: 'Attention starts\nbefore the click.',
    socialText:
      'Video openings, editing and storytelling shape whether people keep watching. I gained hands-on experience through my former Instagram account dailyraphood and my TikTok profile Mr Han. That experience informs how I plan social media content and promotional videos.',
    socialSource:
      'Archived Instagram statistics from dailyraphood: one post reached around 1.3 million accounts with no advertising spend.',
    reach: 'accounts reached with one post',
    budget: 'advertising spend',
    studioTitle: 'One point of contact.\nFrom day one.',
    studioText:
      'I’m Issa Hareb, founder of Hareb Digital in Essen. You work directly with me from the first conversation through design, development and launch.',
    studioLink: 'More about Issa',
    processTitle: 'Clear process.\nPersonal contact.',
    faqTitle: 'Good questions.\nStraight answers.',
    faqIntro: 'The essentials before our first conversation.',
    faq: [
      {
        question: 'What does Hareb Digital do?',
        answer:
          'I’m Issa Hareb. I build digital solutions for businesses in Essen and beyond. My main product is L.U.K.A.S., an AI assistant for teams. I also build custom applications, websites and online stores.',
      },
      {
        question: 'What can I delegate to L.U.K.A.S.?',
        answer:
          'You can delegate research or preparation for a client meeting. L.U.K.A.S. assigns subtasks, remembers your instructions and checks the results. You decide when it needs your approval.',
      },
      {
        question: 'How much does a website cost?',
        answer: PRICING.en[2],
      },
      {
        question: 'How long does a website take?',
        answer:
          WEBSITE_PACKAGE.en.timeline,
      },
      {
        question: 'What is the difference between SEO, AEO and GEO?',
        answer:
          'SEO helps your website become discoverable for relevant searches. AEO stands for Answer Engine Optimization: it prepares content so AI answer systems such as ChatGPT can understand it and use it as a source. GEO stands for Generative Engine Optimization and describes the same goal for generative search, such as Google AI Overviews, Perplexity or Gemini. This includes clear answers, consistent business details and structured data. Rankings and mentions cannot be guaranteed.',
      },
      {
        question: 'Which regions do you work with?',
        answer:
          'I work from Essen with businesses in the Ruhr area, Bonn and throughout Germany. Planning, reviews and meetings can all happen online.',
      },
      {
        question: 'Can my existing website be preserved?',
        answer:
          'Yes. A redesign begins by reviewing which content, URLs and features should be retained. Useful elements are reused, and necessary URL changes are planned with redirects.',
      },
      ...HOSTING_COPY.en.faq,
    ],
    contactTitle: ['What do you have in mind?', 'Let’s talk.'],
    contactText:
      'What should customers be able to do on your site? Which tasks take up most of your time? A few lines are enough to get started.',
    footerLine: 'Considered design. Thoughtful engineering.',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    details: 'Explore service',
    contactDescription:
      'Try L.U.K.A.S. in your business or talk to Issa Hareb about custom software, a website or a technology partnership.',
  },
  es: {
    title: 'L.U.K.A.S., software y diseño web en Essen | Hareb Digital',
    description:
      'L.U.K.A.S. planifica tareas, investiga y verifica resultados. Hareb Digital desarrolla soluciones de IA, software a medida y sitios web en Essen.',
    skip: 'Saltar al contenido',
    menu: 'Abrir menú',
    close: 'Cerrar menú',
    nav: ['Proyectos', 'Servicios', 'Sobre Hareb Digital'],
    project: 'Iniciar un proyecto',
    language: 'Elegir idioma',
    kicker: 'Software e IA desde Essen',
    headline: ['Soluciones digitales', 'para tu empresa.'],
    intro:
      'L.U.K.A.S. es mi asistente de IA para tu equipo. Planifica tareas, investiga y verifica resultados. Tú defines las reglas.',
    scroll: 'Desliza para descubrir',
    motionOff: 'Desactivar animación',
    motionOn: 'Activar animación',
    heroAlt: 'Un hilo de luz recorre un paisaje de vidrio y metal cepillado.',
    heroChapters: [
      { label: '01 / Soluciones digitales', title: 'Todo funciona\nen conjunto.', description: 'Conecto tu web con las herramientas que tu equipo usa a diario para evitar el trabajo duplicado.' },
      { label: '02 / L.U.K.A.S.', title: 'Delega tareas.\nMantén el control.', description: 'Mi asistente de IA trabaja de forma autónoma. Tú decides cuándo necesita tu autorización.' },
    ],
    strip: ['Estrategia y diseño', 'Desarrollo y automatización', 'SEO, AEO y GEO'],
    approachLabel: 'Cómo planifico tu proyecto',
    approach: ['¿Qué sabe tu equipo?', '¿Qué falta?'],
    approachText:
      'L.U.K.A.S. reúne información de las fuentes que autorizas. Tu equipo ve qué se ha resuelto, de dónde procede cada dato y qué preguntas quedan abiertas.',
    servicesTitle: 'Software, IA\ny diseño web.',
    servicesIntro:
      'Una web nueva, una renovación puntual o un proceso automatizado: juntos definimos qué necesita tu negocio.',
    serviceNames: ['Diseño y desarrollo web', 'Rediseño web', 'Automatización', 'SEO, AEO y GEO'],
    serviceTags: [
      'De la primera idea al lanzamiento',
      'Mejorar lo que ya existe',
      'Menos rutina. Más tiempo.',
      'Visibilidad en buscadores y respuestas de IA',
    ],
    workTitle: 'Proyectos reales.\nUna mirada de cerca.',
    workIntro:
      'Proyectos publicados, trabajos en desarrollo y aplicaciones propias muestran cómo conecto diseño y funcionalidad.',
    caseType: 'Proyecto de cliente · Movilidad',
    caseTitle: 'Solicita tu taxi.\nFácil y en línea.',
    caseText:
      'Los pasajeros solicitan un viaje en línea. Taxi B&B Essen recibe un correo y revisa la solicitud en su panel privado.',
    caseTags: ['Diseño web', 'Solicitudes de viaje', 'SEO local'],
    caseLink: 'Visitar Taxi B&B Essen',
    moreWork: 'Experimento y producto propio',
    socialTitle: 'La atención empieza\nantes del clic.',
    socialText:
      'El inicio de un video, la edición y la narrativa influyen en que la gente siga mirando. Adquirí experiencia práctica con mi antigua cuenta de Instagram dailyraphood y mi perfil de TikTok Mr Han. Esa experiencia guía la creación de conceptos para redes sociales y videos publicitarios.',
    socialSource:
      'Estadísticas archivadas de Instagram de dailyraphood: una publicación alcanzó alrededor de 1,3 millones de cuentas sin inversión publicitaria.',
    reach: 'cuentas alcanzadas con una publicación',
    budget: 'inversión publicitaria',
    studioTitle: 'Un solo contacto.\nDesde el primer día.',
    studioText:
      'Soy Issa Hareb, fundador de Hareb Digital en Essen. Desde la primera conversación hasta el diseño, el desarrollo y la publicación, trabajas directamente conmigo.',
    studioLink: 'Más sobre Issa',
    processTitle: 'Un proceso claro.\nUn trato personal.',
    faqTitle: 'Buenas preguntas.\nRespuestas claras.',
    faqIntro: 'Lo esencial antes de nuestra primera conversación.',
    faq: [
      {
        question: '¿Qué hace Hareb Digital?',
        answer:
          'Soy Issa Hareb y desarrollo soluciones digitales para empresas desde Essen. Mi producto principal es L.U.K.A.S., un asistente de IA para equipos. También creo aplicaciones a medida, webs y tiendas en línea.',
      },
      {
        question: '¿Qué tareas puedo delegar en L.U.K.A.S.?',
        answer:
          'Por ejemplo, investigar un tema o preparar una reunión con un cliente. L.U.K.A.S. reparte las tareas, recuerda tus indicaciones y verifica los resultados. Tú decides cuándo necesita tu autorización.',
      },
      {
        question: '¿Cuánto cuesta una web?',
        answer: PRICING.es[2],
      },
      {
        question: '¿Cuánto tarda el desarrollo de una web?',
        answer:
          WEBSITE_PACKAGE.es.timeline,
      },
      {
        question: '¿Cuál es la diferencia entre SEO, AEO y GEO?',
        answer:
          'El SEO ayuda a que tu web pueda encontrarse en búsquedas relevantes. AEO significa Answer Engine Optimization: prepara los contenidos para que sistemas de respuesta con IA, como ChatGPT, puedan comprenderlos y usarlos como fuente. GEO significa Generative Engine Optimization y describe el mismo objetivo en la búsqueda generativa, por ejemplo en Google AI Overviews, Perplexity o Gemini. Incluye respuestas claras, datos coherentes de la empresa y datos estructurados. No se pueden garantizar posiciones ni menciones.',
      },
      {
        question: '¿En qué regiones trabajas?',
        answer:
          'Trabajo desde Essen con empresas del Ruhr, de Bonn y de toda Alemania. La planificación y las revisiones también pueden hacerse online.',
      },
      {
        question: '¿Se puede conservar mi web actual?',
        answer:
          'Sí. Un rediseño comienza revisando qué contenidos, URLs y funciones conviene conservar. Se reutilizan los elementos útiles y se planifican redirecciones para los cambios de URL necesarios.',
      },
      ...HOSTING_COPY.es.faq,
    ],
    contactTitle: ['¿Qué tienes en mente?', 'Hablemos.'],
    contactText:
      '¿Qué te gustaría que tus clientes pudieran hacer en tu web? ¿Qué tarea te lleva demasiado tiempo? Con unas líneas basta para empezar.',
    footerLine: 'Diseño con criterio. Tecnología con sentido.',
    home: 'Inicio',
    breadcrumb: 'Ruta de navegación',
    details: 'Explorar servicio',
    contactDescription:
      'Prueba L.U.K.A.S. en tu empresa o habla con Issa Hareb sobre software a medida, un sitio web o una colaboración tecnológica.',
  },
}
