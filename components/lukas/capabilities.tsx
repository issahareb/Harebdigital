import type { HdLang } from '@/lib/hd-texte'
import { Disclosure } from '../disclosure'
import { VoiceStage } from '../voice-stage'
import { CapabilityArt } from '../play/capability-art'
import s from './capabilities.module.css'

const capabilities = ['lukas-social', 'lukas-vertrieb', 'lukas-nachrichten', 'lukas-video', 'lukas-ablaeufe', 'lukas-website', 'lukas', 'lukas-werbung', 'lukas-recherche', 'lukas-buero', 'lukas-technik', 'lukas-aufgaben', 'lukas-gedaechtnis', 'lukas-freigaben'] as const

/* Karten über die ganze Breite. */
const wide = new Set<string>(['lukas-video', 'lukas', 'lukas-freigaben'])

type Row = [title: string, summary: string, example: string]
type Copy = {
  title: string
  intro: string
  more: string
  less: string
  listen: string
  films: string
  rows: Record<(typeof capabilities)[number], Row>
}

const copy: Record<HdLang, Copy> = {
  de: {
    title: 'Was übernimmt L.U.K.A.S.?',
    intro:
      'Du willst eine neue Filiale eröffnen. L.U.K.A.S. kann die Konkurrenz vor Ort prüfen, Beiträge für die Eröffnung vorbereiten und später Kundenfragen beantworten. Du legst fest, welche Dienste er nutzen darf und wann er nachfragen muss.',
    more: 'Beispiel',
    less: 'Schließen',
    listen: 'Hörbeispiele',
    films: 'Filme von L.U.K.A.S. ansehen',
    rows: {
      'lukas-social': [
        'Social Media',
        'Profiltexte schreiben und Beiträge für die automatische Veröffentlichung vorbereiten.',
        'Du eröffnest eine zweite Filiale. L.U.K.A.S. schreibt die Profilbeschreibung, plant die erste Woche und macht aus einem Foto einen Instagram-Text und einen LinkedIn-Beitrag. Ein angebundenes Planungstool kann die freigegebenen Beiträge automatisch veröffentlichen, wenn es die nötigen Kontorechte hat.',
      ],
      'lukas-vertrieb': [
        'Vertrieb',
        'Passende Firmen recherchieren und den ersten Kontakt vorbereiten.',
        '„Finde fünf Hotels in Essen mit Tagungsräumen.“ L.U.K.A.S. sammelt Links zu den Räumen, vermerkt fehlende Angaben und entwirft für jedes Hotel eine persönliche Anfrage. Du entscheidest, wen du anschreibst.',
      ],
      'lukas-nachrichten': [
        'Kundenservice',
        'Anfragen aus Website-Chat, WhatsApp und E-Mail mit deinen Unterlagen beantworten.',
        'Eine Kundin fragt, ob die Montage im Preis steckt. L.U.K.A.S. prüft die freigegebene Leistungsbeschreibung. Fehlt darin der Preis, kann er eine Rückfrage für dein Team vorbereiten. Im Website-Chat kann eine zusätzliche Prüfung unbelegte Preisangaben vor der Antwort abfangen.',
      ],
      'lukas-video': [
        'Motion-Videos',
        'Aus der Adresse einer Website einen Werbefilm machen, vom Skript bis zum Schnitt.',
        'Du gibst L.U.K.A.S. die Adresse deiner Website. Er liest die Seite, sammelt Angebot, Farben und Bilder, schreibt das Skript, animiert die Szenen und schneidet sie mit Ton zu einem Film. Ein Programm vergleicht Zitate und Zahlen im Film mit deiner Website. Für diese Arbeit nutzt er Claude Opus 5.6 oder GPT-6.3 Astra. Du siehst den Film, bevor er irgendwo erscheint.',
      ],
      'lukas-ablaeufe': [
        'Automatisierungen',
        'Wiederkehrende Abläufe übernehmen und deine Programme miteinander verbinden.',
        'Jeden Montag um acht sammelt L.U.K.A.S. die offenen Angebote, vergleicht sie mit deiner Auftragsliste und legt dir die Erinnerungen an deine Kunden zur Freigabe vor. Welche Programme er dafür nutzen darf, bestimmst du. Angebunden wird über Plugins oder eine eigene Schnittstelle.',
      ],
      'lukas-website': [
        'Websites',
        'Texte schreiben, Seiten bauen und Änderungen testen.',
        'Dein Restaurant bekommt eine Mittagskarte. Mit Zugriff auf den Code und einer eingerichteten Testumgebung schreibt L.U.K.A.S. die neue Seite, testet sie und legt dir die Änderung vor. Online geht sie nach deiner Freigabe. Die Gestaltung deines Auftritts entwickle ich mit dir.',
      ],
      'lukas': [
        'Telefon & Rückrufe',
        'Anrufe annehmen, Anliegen erfassen und Rückrufe einplanen.',
        'Während du auf der Baustelle bist, möchte ein Kunde den Montagstermin verschieben. Mit eingerichteter Telefonie nimmt L.U.K.A.S. die Nummer und den Rückrufwunsch für 16 Uhr auf. Der Rückruf erscheint in deiner Tagesübersicht. Den neuen Termin vereinbarst du im Gespräch.',
      ],
      'lukas-werbung': [
        'Werbung & Umsatz',
        'Ausgaben für Google Ads und Meta Ads mit Anfragen und Umsatz vergleichen.',
        'Eine Kampagne bringt mehr Klicks. Bringt sie auch mehr Aufträge? Aus deinen Kampagnen- und Verkaufsdaten kann L.U.K.A.S. die Kosten je Auftrag berechnen, wenn sich die Verkäufe zuordnen lassen. Änderungen an Kampagnen sind standardmäßig deaktiviert.',
      ],
      'lukas-recherche': [
        'Einkauf & Recherche',
        'Angebote vergleichen und Aussagen bis zur Quelle zurückverfolgen.',
        'Ein Anbieter verspricht auf seiner Website sofortige Lieferung, im Angebot stehen vier Wochen. L.U.K.A.S. zeigt dir beide Fundstellen, kennzeichnet fehlende Versandkosten und entwirft die Rückfrage. Du siehst auch, welche Webseiten er tatsächlich gelesen hat.',
      ],
      'lukas-buero': [
        'Büro & Tagesplanung',
        'Fällige Rückrufe, offene Freigaben und geplante Aufgaben auf einen Blick sehen.',
        'Im privaten Personal-Chat tippst du morgens „/heute“ ein und siehst, welcher Rückruf ansteht und welcher Entwurf auf deine Entscheidung wartet. L.U.K.A.S. liest dafür die gespeicherten Einträge direkt aus. Für diese Übersicht fallen keine KI-Modellkosten an.',
      ],
      'lukas-technik': [
        'Softwareentwicklung',
        'Code prüfen, Fehler eingrenzen und Korrekturen in einer Testumgebung erproben.',
        'Nach einem Update scheitert die Buchung auf dem Handy. Mit Zugriff auf den Code und einer eingerichteten Testumgebung kann L.U.K.A.S. den Fehler mit Beispieldaten nachstellen, eine Änderung vorschlagen und das Testergebnis zur Prüfung vorlegen.',
      ],
      'lukas-aufgaben': [
        'Projektarbeit',
        'Spezialisierte KI-Agenten parallel an einem Auftrag arbeiten lassen.',
        'Du planst einen Produktstart. Ein Agent untersucht die Angebote der Konkurrenz, ein zweiter prüft eure Produktunterlagen. L.U.K.A.S. führt beides in einem Entwurf für die Verkaufsseite zusammen und markiert Aussagen, für die noch ein Beleg fehlt.',
      ],
      'lukas-gedaechtnis': [
        'Firmenwissen',
        'Entscheidungen festhalten und bewährte Abläufe wiederverwenden.',
        'Ab April gilt eine neue Preisliste. L.U.K.A.S. kann die Änderung für künftige Angebote speichern. Die alte Fassung bleibt nachvollziehbar. Aus wiederkehrenden Schritten kann er eine Arbeitsanleitung entwerfen, die du vor dem Einsatz prüfst.',
      ],
      'lukas-freigaben': [
        'Rechte & Kosten',
        'Zugriffe begrenzen, Freigaben verlangen und KI-Ausgaben kontrollieren.',
        'Du erlaubst die Recherche und setzt ein Budget. Für den E-Mail-Versand verlangst du eine separate Freigabe. Der Code prüft die Berechtigung vor der Aktion. L.U.K.A.S. kann sich die Freigabe nicht selbst erteilen. Im Tagesbericht siehst du Aktionen und Verbrauch.',
      ],
    },
  },
  en: {
    title: 'What can L.U.K.A.S. do?',
    intro:
      'Opening a new location? L.U.K.A.S. can research local competitors, prepare launch posts and answer customer questions once you open. You decide which services he can use and when he needs to ask.',
    more: 'Example',
    less: 'Close',
    listen: 'Voice samples',
    films: 'Watch films by L.U.K.A.S.',
    rows: {
      'lukas-social': [
        'Social media',
        'Write profile bios and prepare posts for automatic publishing.',
        'Opening a second location? L.U.K.A.S. writes the bio, plans the first week and turns one photo into an Instagram caption and a LinkedIn post. A connected scheduling tool with the required account permissions can publish approved posts automatically.',
      ],
      'lukas-vertrieb': [
        'Sales',
        'Find prospective customers and prepare a personal introduction.',
        '“Find five hotels in Essen with meeting rooms.” L.U.K.A.S. links to each venue, flags missing details and drafts an individual enquiry for each hotel. You choose whom to contact.',
      ],
      'lukas-nachrichten': [
        'Customer service',
        'Use your documents to answer website chats, WhatsApp messages and emails.',
        'A customer asks if installation is included. L.U.K.A.S. checks the service description you shared. If pricing is missing, he can prepare a question for your team. In website chat, an extra check can catch unsupported prices before a reply goes out.',
      ],
      'lukas-video': [
        'Motion videos',
        'Turn a website address into a promo film, from the script to the final cut.',
        'You give L.U.K.A.S. the address of your website. He reads the page, collects your offer, colours and pictures, writes the script, animates the scenes and cuts them into a film with sound. A program compares quotes and numbers in the film with your website. He uses Claude Opus 5.6 or GPT-6.3 Astra for this work. You see the film before it appears anywhere.',
      ],
      'lukas-ablaeufe': [
        'Automation',
        'Take over recurring workflows and connect the programs you use.',
        'Every Monday at eight, L.U.K.A.S. collects your open quotes, compares them with your order list and puts the customer reminders up for approval. You decide which programs he may use. They are connected through plugins or a custom interface.',
      ],
      'lukas-website': [
        'Websites',
        'Write copy, build pages and test changes.',
        'Your restaurant needs a lunch menu page. With access to the code and a configured test environment, L.U.K.A.S. writes the page, tests it and presents the change. It goes live once you approve it. I design your overall look together with you.',
      ],
      'lukas': [
        'Calls & callbacks',
        'Answer calls, capture the request and schedule a callback.',
        'While you’re on site, a customer calls to move Monday’s appointment. With telephony connected, L.U.K.A.S. takes their number and records a 4 pm callback in your daily overview. You agree on a new date during the call.',
      ],
      'lukas-werbung': [
        'Ads & revenue',
        'Compare Google Ads and Meta Ads spend with enquiries and revenue.',
        'One campaign gets more clicks. Does it win more orders? When your sales records link orders to campaigns, L.U.K.A.S. can calculate cost per order from your ad and sales data. Campaign changes are disabled by default.',
      ],
      'lukas-recherche': [
        'Purchasing & research',
        'Compare quotes and trace claims back to their sources.',
        'A supplier promises immediate delivery online but quotes four weeks. L.U.K.A.S. shows both sources, flags missing shipping costs and drafts a follow-up. You can also see which pages he actually read.',
      ],
      'lukas-buero': [
        'Daily planning',
        'See due callbacks, pending approvals and scheduled work together.',
        'In a private Personal chat, type “/today” to see which call is due and which draft needs a decision. L.U.K.A.S. reads the saved entries directly, so this overview incurs no AI model charges.',
      ],
      'lukas-technik': [
        'Software development',
        'Review code, isolate bugs and try fixes in a test environment.',
        'After an update, mobile bookings fail. With code access and a configured sandbox, L.U.K.A.S. can reproduce the problem with sample data, propose a fix and present the test result for review.',
      ],
      'lukas-aufgaben': [
        'Project work',
        'Put specialist AI agents to work on different parts of the same project.',
        'You’re launching a product. One agent researches competing offers while another reviews your product documents. L.U.K.A.S. combines their findings in a draft sales page and flags claims that still need evidence.',
      ],
      'lukas-gedaechtnis': [
        'Company knowledge',
        'Keep track of decisions and reuse proven workflows.',
        'Your prices change in April. L.U.K.A.S. can save the update for future quotes while retaining the previous version. Repeated steps can become a draft procedure for you to review before use.',
      ],
      'lukas-freigaben': [
        'Access & costs',
        'Limit access, require approval and control AI spending.',
        'You allow research and set a budget. Sending the email requires separate approval. The software checks permission before acting. L.U.K.A.S. cannot grant himself approval. Your daily report shows actions and usage.',
      ],
    },
  },
  es: {
    title: '¿Qué hace L.U.K.A.S.?',
    intro:
      '¿Abres un nuevo local? L.U.K.A.S. puede estudiar a la competencia, preparar publicaciones para la apertura y atender consultas después. Tú decides qué servicios puede usar y cuándo debe pedir permiso.',
    more: 'Ejemplo',
    less: 'Cerrar',
    listen: 'Escuchar ejemplos',
    films: 'Ver videos de L.U.K.A.S.',
    rows: {
      'lukas-social': [
        'Redes sociales',
        'Redactar biografías y preparar contenido para su publicación automática.',
        'Abres un segundo local. L.U.K.A.S. redacta la biografía, organiza la primera semana y prepara textos distintos para Instagram y LinkedIn a partir de una foto. Una herramienta de programación conectada con los permisos necesarios puede publicar automáticamente el contenido aprobado.',
      ],
      'lukas-vertrieb': [
        'Ventas',
        'Buscar posibles clientes y preparar un primer contacto personalizado.',
        '«Busca cinco hoteles en Essen con salas de reuniones». L.U.K.A.S. reúne los enlaces, señala los datos que faltan y redacta una consulta para cada hotel. Tú eliges a quién escribir.',
      ],
      'lukas-nachrichten': [
        'Atención al cliente',
        'Responder por chat web, WhatsApp y correo con la información de tus documentos.',
        'Una clienta pregunta si el montaje está incluido. L.U.K.A.S. consulta la descripción del servicio y puede preparar una pregunta para tu equipo si falta el precio. En el chat web, una comprobación adicional puede detectar precios sin respaldo antes de responder.',
      ],
      'lukas-video': [
        'Videos animados',
        'Convertir la dirección de una web en un video publicitario, del guion al montaje.',
        'Le das a L.U.K.A.S. la dirección de tu web. Lee la página, reúne tu oferta, los colores y las imágenes, escribe el guion, anima las escenas y las monta con sonido. Un programa compara las citas y las cifras del video con tu web. Para este trabajo usa Claude Opus 5.6 o GPT-6.3 Astra. Ves el video antes de que aparezca en ningún sitio.',
      ],
      'lukas-ablaeufe': [
        'Automatizaciones',
        'Encargarse de procesos repetitivos y conectar tus programas.',
        'Cada lunes a las ocho, L.U.K.A.S. reúne los presupuestos abiertos, los compara con tu lista de pedidos y te presenta los recordatorios para tus clientes. Tú decides qué programas puede usar. Se conectan mediante plugins o una interfaz propia.',
      ],
      'lukas-website': [
        'Sitios web',
        'Redactar textos, crear páginas y probar cambios.',
        'Tu restaurante necesita una página con el menú del día. Con acceso al código y un entorno de pruebas configurado, L.U.K.A.S. escribe la página, la prueba y te presenta el cambio. Se publica cuando lo apruebas. El diseño general lo desarrollo contigo.',
      ],
      'lukas': [
        'Llamadas',
        'Atender llamadas, recoger el motivo y programar la devolución.',
        'Estás en una obra y un cliente quiere cambiar la cita del lunes. Con la telefonía conectada, L.U.K.A.S. anota su número y la petición de llamarle a las 16 horas. La llamada aparece en tu resumen diario. Tú acuerdas la nueva fecha por teléfono.',
      ],
      'lukas-werbung': [
        'Anuncios y ventas',
        'Comparar el gasto en Google Ads y Meta Ads con las consultas y los ingresos.',
        'Una campaña recibe más clics. ¿Consigue más pedidos? Si tus datos vinculan cada venta con su campaña, L.U.K.A.S. puede calcular el coste por pedido. Los cambios en campañas están desactivados por defecto.',
      ],
      'lukas-recherche': [
        'Compras y análisis',
        'Comparar presupuestos y consultar las fuentes de cada afirmación.',
        'Un proveedor promete entrega inmediata en la web y cuatro semanas en su oferta. L.U.K.A.S. muestra ambas fuentes, indica si faltan los gastos de envío y redacta una consulta. También ves qué páginas ha leído.',
      ],
      'lukas-buero': [
        'Planificación diaria',
        'Ver llamadas pendientes, solicitudes de aprobación y tareas programadas.',
        'En un chat privado de Personal, escribe «/today» (en inglés) para ver a quién debes llamar y qué borrador espera tu decisión. L.U.K.A.S. consulta los registros guardados directamente. Este resumen no genera costes de uso del modelo de IA.',
      ],
      'lukas-technik': [
        'Desarrollo de software',
        'Revisar código, localizar errores y probar correcciones en un entorno de pruebas.',
        'Tras una actualización fallan las reservas desde el móvil. Con acceso al código y un entorno de pruebas configurado, L.U.K.A.S. puede reproducir el fallo con datos ficticios, proponer una corrección y mostrarte el resultado de la prueba.',
      ],
      'lukas-aufgaben': [
        'Proyectos',
        'Repartir un proyecto entre varios agentes de IA que trabajan en paralelo.',
        'Preparas un lanzamiento. Un agente estudia a la competencia y otro revisa la documentación del producto. L.U.K.A.S. reúne los resultados en un borrador de la página de ventas y destaca las afirmaciones que aún necesitan respaldo.',
      ],
      'lukas-gedaechtnis': [
        'Conocimiento interno',
        'Conservar decisiones y reutilizar procesos que ya funcionan.',
        'En abril cambian tus tarifas. L.U.K.A.S. puede guardar el cambio para próximos presupuestos y conservar la versión anterior. Los pasos habituales pueden convertirse en un procedimiento que revisas antes de usarlo.',
      ],
      'lukas-freigaben': [
        'Permisos y costes',
        'Limitar accesos, exigir autorización y controlar el gasto en IA.',
        'Autorizas la investigación y fijas un presupuesto. Enviar el correo requiere otra autorización. El código comprueba los permisos antes de actuar. L.U.K.A.S. no puede autorizarse a sí mismo. El informe diario muestra las acciones y el consumo.',
      ],
    },
  },
}

// Keep structured product features in sync with the visible card summaries.
export function capabilitySummaries(lang: HdLang) {
  return capabilities.map(id => copy[lang].rows[id][1])
}

export function Capabilities({ lang }: { lang: HdLang }) {
  const t = copy[lang]
  return (
    <section className={`wrap ${s.section}`} id="funktionen" aria-labelledby="functions-title">
      <header className={s.intro} data-motion="fade">
        <h2 id="functions-title">{t.title}</h2>
        <p>{t.intro}</p>
      </header>
      <div className={s.grid}>
        {capabilities.map((id) => {
          const [title, summary, example] = t.rows[id]
          const phone = id === 'lukas'
          return (
            <Disclosure
              id={id}
              key={id}
              className={`${s.card} ${wide.has(id) ? s.wide : ''}`}
              title={
                <>
                  <span className={s.art}><CapabilityArt id={id} /></span>
                  <span className={s.name}>{title}</span>
                </>
              }
              summary={summary}
              moreLabel={phone ? t.listen : t.more}
              lessLabel={t.less}
              motion="fade"
              lazy={phone ? <VoiceStage lang={lang} /> : undefined}
            >
              <p className={s.example}>{example}</p>
              {id === 'lukas-video' && <p className={s.films}><a className="text-link" href="#lukas-film">{t.films}</a></p>}
            </Disclosure>
          )
        })}
      </div>
    </section>
  )
}
