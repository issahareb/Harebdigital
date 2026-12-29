import type { HdLang } from '@/lib/hd-texte'
import type { TaskId } from './shift-flow'

export type TaskText = { name: string; order: string; say: Record<string, string>; log: Record<string, string>; options: Record<string, string> }
type Money = (n: number) => string
export type ShiftCopy = {
  title: string; lead: string; tasks: string; notice: string
  you: string; skip: string; send: string; keep: string; again: string; next: string; plan: string; more: string
  poke: string[]; idle: string
  sentStamp: string; keptStamp: string; notedStamp: string
  receipt: string; steps: string; decisions: string; unasked: string
  allDone: string; allDoneText: string
  task: Record<TaskId, TaskText>
  mail: { from: string; subject: string; body: string; doc: string; rows: [string, string][]; missing: string; reply: string; replies: Record<string, string>; hello: string; bye: string }
  offers: { item: string; columns: string[]; days: (n: number) => string; site: string; claim: string; quote: string; real: string; draft: (total: string, days: number) => string; order: string; none: string; best: string }
  call: { caller: string; live: string; lines: ['them' | 'lukas', string][]; day: string; entry: string; time: string; other: [string, string][]; draft: string; drafts: Record<string, string>; hear: string }
  post: { photo: string; tone: string; tones: Record<string, string>; when: Record<string, string>; insta: Record<string, string>; linkedin: Record<string, string>; sign: string }
}

export const shiftMoney = (lang: HdLang): Money => {
  const format = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: true })
  return n => format.format(n)
}

export const SHIFT: Record<HdLang, ShiftCopy> = {
  de: {
    title: 'Gib ihm was zu tun.',
    lead: 'Such dir einen Auftrag aus. L.U.K.A.S. legt los, und wenn er nicht weiterweiß, fragt er dich.',
    tasks: 'Auftrag wählen',
    notice: 'Simulation mit erfundenen Daten. Es wird nichts verschickt.',
    you: 'Du', skip: 'Vorspulen', send: 'Freigeben', keep: 'Lieber nicht', again: 'Nochmal, anders', next: 'Nächster Auftrag', plan: 'So was für meinen Betrieb', more: 'Alles über L.U.K.A.S.',
    poke: ['Hey, ich arbeite!', 'Das kitzelt.', 'Der Knopf ist woanders.', 'Okay, einmal noch.'],
    idle: 'Womit fangen wir an?',
    sentStamp: 'Freigegeben', keptStamp: 'Bleibt liegen', notedStamp: 'Eingetragen',
    receipt: 'Schichtzettel', steps: 'Schritte erledigt', decisions: 'Mal nachgefragt', unasked: 'ohne dich verschickt',
    allDone: 'Feierabend!', allDoneText: 'Alle vier Aufträge sind durch. Und jede Entscheidung kam von dir.',
    task: {
      mail: {
        name: 'Kundenmail', order: 'Beantworte die Mail von Frau Seidel.',
        say: {
          start: 'Post! Eine Kundin will wissen, was im Preis steckt.',
          scan: 'Ich schaue in deiner Leistungsbeschreibung nach.',
          gap: 'Vordach ja, Lieferung ja. Zur Montage steht da nichts. Ich rate nicht.',
          ask: 'Wie ist es mit der Montage?',
          write: 'Alles klar, ich schreibe ihr.',
          send: 'So würde ich antworten. Darf das raus?',
          sent: 'Raus damit. Und die Sache mit der Montage merke ich mir.',
          kept: 'Kein Problem. Der Entwurf wartet auf dich.',
        },
        log: { start: 'Mail gelesen', scan: 'Leistungsbeschreibung geprüft', gap: 'Lücke gefunden: Montage', write: 'Antwort entworfen' },
        options: { included: 'Ist im Preis drin', extra: 'Kostet extra', call: 'Ich rufe sie an' },
      },
      offers: {
        name: 'Zwei Angebote', order: 'Welches Angebot für zehn Monitore nehmen wir?',
        say: {
          start: 'Zwei Angebote, gleiche Monitore. Ich rechne den Versand mit.',
          clash: 'Moment. Auf der Website von A steht „sofort lieferbar“. Im Angebot stehen sechs Tage!',
          ask: 'Ich rechne mit den sechs Tagen. Was ist dir wichtiger?',
          stuck: 'Dann passt keins. B liegt 50 € über deinem Limit, und dein Limit ändere ich nicht selbst.',
          write: 'Damit ist es klar. Ich setze die Bestellung auf.',
          send: 'Die Bestellung ist fertig. Darf sie raus?',
          sent: 'Bestellt. Also, im Spiel jedenfalls.',
          kept: 'Gut, dann schlafen wir eine Nacht drüber.',
        },
        log: { start: 'Preise mit Versand verglichen', clash: 'Widerspruch bei der Lieferzeit', write: 'Bestellung entworfen' },
        options: { fast: 'In drei Tagen da', week: 'Günstig, eine Woche reicht', tight: 'Drei Tage, maximal 1.000 €', wait: 'Dann warte ich auf A', more: '50 € drauf für B' },
      },
      call: {
        name: 'Anruf', order: 'Geh ans Telefon, ich stehe auf der Leiter.',
        say: {
          start: 'Es klingelt. Bleib oben, ich geh ran!',
          talk: 'Hallo, hier ist L.U.K.A.S., der KI-Assistent.',
          note: 'Nummer und Uhrzeit habe ich. Der Rückruf steht in deinem Tag.',
          ask: 'Herr Brandt braucht einen neuen Termin. Wie machen wir das?',
          write: 'Ich schreibe ihm den Vorschlag auf.',
          send: 'Soll ich ihm das schicken?',
          sent: 'Ist raus. Du kannst weiterschrauben.',
          kept: 'Dann klärst du es um vier am Telefon.',
          noted: 'Um vier erinnere ich dich. Vorsicht auf der Leiter!',
        },
        log: { start: 'Anruf angenommen', talk: 'Anliegen erfasst', note: 'Rückruf um 16:00 eingetragen', write: 'Terminvorschlag entworfen' },
        options: { self: 'Ich kläre es am Telefon', tue: 'Dienstag, 10 Uhr', thu: 'Donnerstag, 14 Uhr' },
      },
      post: {
        name: 'Foto vom Laden', order: 'Mach daraus einen Post zur Eröffnung.',
        say: {
          start: 'Oh, schick! Ist das die neue Filiale?',
          draft: 'Ein Bild, zwei Texte: einer für Instagram, einer für LinkedIn.',
          ask: 'Eins fehlt mir. Wann macht ihr auf?',
          send: 'Dreh ruhig noch am Ton. Wenn es passt, plane ich beide ein.',
          sent: 'Eingeplant. Ich bringe Konfetti mit.',
          kept: 'Verstehe. Gute Posts laufen nicht weg.',
        },
        log: { start: 'Foto angesehen', draft: 'Zwei Texte entworfen' },
        options: { sat: 'Samstag um 10', fri: 'Freitag um 17 Uhr', open: 'Noch geheim' },
      },
    },
    mail: {
      from: 'Frau Seidel', subject: 'Angebot Vordach', body: 'Guten Tag, ist die Montage im Preis schon drin? Dann würde ich heute zusagen.',
      doc: 'Leistungsbeschreibung', rows: [['Vordach 200 × 90 cm', 'enthalten'], ['Lieferung', 'enthalten'], ['Montage', '']], missing: 'keine Angabe', reply: 'Antwort',
      hello: 'Guten Tag Frau Seidel,', bye: 'Viele Grüße',
      replies: {
        included: 'ja, die Montage ist im Angebot enthalten. Wenn Sie heute zusagen, melden wir uns mit einem Termin.',
        extra: 'die Montage ist nicht enthalten. Den Preis dafür schicken wir Ihnen gern separat, dann können Sie in Ruhe entscheiden.',
        call: 'danke für Ihre Nachricht. Wir rufen Sie heute dazu an und klären die Montage direkt mit Ihnen.',
      },
    },
    offers: {
      item: '10 Monitore, 27 Zoll', columns: ['Preis', 'Versand', 'Lieferung', 'Gesamt'], days: n => `${n} Tage`,
      site: 'Website', claim: 'Sofort lieferbar!', quote: 'Angebot', real: '6 Tage',
      draft: (total, days) => `Wir bestellen zehn Monitore für insgesamt ${total} inklusive Versand. Bitte bestätigen Sie die Lieferung innerhalb von ${days} Tagen.`,
      order: 'Bestellung an', none: 'Limit 1.000 €', best: 'Passt',
    },
    call: {
      caller: 'Herr Brandt', live: 'Im Gespräch',
      lines: [['them', 'Brandt hier. Montag schaffe ich leider nicht.'], ['lukas', 'Kein Problem. Wann dürfen wir zurückrufen?'], ['them', 'Heute so gegen vier.']],
      day: 'Dein Tag', entry: 'Rückruf Herr Brandt', time: '16:00', other: [['09:00', 'Aufmaß Küche'], ['13:30', 'Material holen']],
      draft: 'Nachricht an Herrn Brandt',
      drafts: { tue: 'Guten Tag Herr Brandt, passt Ihnen statt Montag auch Dienstag um 10 Uhr? Sonst rufen wir Sie um 16 Uhr an.', thu: 'Guten Tag Herr Brandt, passt Ihnen statt Montag auch Donnerstag um 14 Uhr? Sonst rufen wir Sie um 16 Uhr an.' },
      hear: 'Seine echte Telefonstimme hören',
    },
    post: {
      photo: 'Illustration: Ladenfront mit Markise und Blumen', tone: 'Ton', tones: { easy: 'Locker', plain: 'Sachlich', cheeky: 'Frech' },
      when: { sat: 'Samstag um 10 Uhr', fri: 'Freitag um 17 Uhr', open: 'bald' }, sign: 'NEU',
      insta: { easy: 'Schlüssel rum, Licht an! {when} machen wir unsere zweite Tür auf. Kommst du vorbei?', plain: 'Unsere zweite Filiale öffnet {when}. Wir freuen uns auf euren Besuch.', cheeky: 'Eine Filiale war uns zu ruhig. {when} geht Nummer zwei auf. Bring Hunger auf Neues mit.' },
      linkedin: { easy: 'Wir wachsen: {when} eröffnet unser zweiter Standort. Danke an alle, die mitgebaut haben.', plain: 'Wir eröffnen {when} unseren zweiten Standort und erweitern damit unser Angebot vor Ort.', cheeky: 'Standort zwei ist da. {when} geht es los. Ja, wir haben genug Kaffee.' },
    },
  },
  en: {
    title: 'Give him a job.',
    lead: 'Pick a task. L.U.K.A.S. gets going, and when he’s stuck he asks you.',
    tasks: 'Choose a task',
    notice: 'Simulation with made-up data. Nothing is sent.',
    you: 'You', skip: 'Skip ahead', send: 'Approve', keep: 'Rather not', again: 'Again, differently', next: 'Next task', plan: 'I want this for my business', more: 'All about L.U.K.A.S.',
    poke: ['Hey, I’m working!', 'That tickles.', 'Wrong button.', 'Fine, one more.'],
    idle: 'Where do we start?',
    sentStamp: 'Approved', keptStamp: 'On hold', notedStamp: 'Noted',
    receipt: 'Shift report', steps: 'steps done', decisions: 'times he asked', unasked: 'sent without you',
    allDone: 'Clocking off!', allDoneText: 'All four tasks are done. And every decision was yours.',
    task: {
      mail: {
        name: 'Customer email', order: 'Answer Ms Seidel’s email.',
        say: {
          start: 'Mail! A customer wants to know what the price covers.',
          scan: 'I’ll check your service description.',
          gap: 'Canopy yes, delivery yes. Nothing about installation. I don’t guess.',
          ask: 'What about installation?',
          write: 'Got it, I’ll write to her.',
          send: 'This is what I’d reply. Can it go out?',
          sent: 'Off it goes. And I’ll remember the bit about installation.',
          kept: 'No problem. The draft is waiting for you.',
        },
        log: { start: 'Read the email', scan: 'Checked the service description', gap: 'Found a gap: installation', write: 'Drafted a reply' },
        options: { included: 'It’s included', extra: 'It costs extra', call: 'I’ll call her' },
      },
      offers: {
        name: 'Two quotes', order: 'Which quote do we take for ten monitors?',
        say: {
          start: 'Two quotes, same monitors. I’m adding the shipping.',
          clash: 'Hang on. Supplier A’s website says “in stock now”. The quote says six days!',
          ask: 'I’ll go with six days. What matters more to you?',
          stuck: 'Then neither fits. B is €50 over your limit, and I don’t change your limit myself.',
          write: 'That settles it. I’ll write the order.',
          send: 'The order is ready. Can it go out?',
          sent: 'Ordered. In this game, at least.',
          kept: 'Fine, let’s sleep on it.',
        },
        log: { start: 'Compared prices with shipping', clash: 'Conflicting delivery times', write: 'Drafted the order' },
        options: { fast: 'Here in three days', week: 'Cheap, a week is fine', tight: 'Three days, €1,000 max', wait: 'I’ll wait for A', more: 'Add €50 for B' },
      },
      call: {
        name: 'Phone call', order: 'Get the phone, I’m up a ladder.',
        say: {
          start: 'It’s ringing. Stay up there, I’ll get it!',
          talk: 'Hello, this is L.U.K.A.S., the AI assistant.',
          note: 'I have the number and the time. The callback is in your day.',
          ask: 'Mr Brandt needs a new date. How do we do this?',
          write: 'I’ll write him the suggestion.',
          send: 'Shall I send him this?',
          sent: 'Sent. You can carry on drilling.',
          kept: 'Then you sort it out on the phone at four.',
          noted: 'I’ll remind you at four. Careful on that ladder!',
        },
        log: { start: 'Took the call', talk: 'Captured the request', note: 'Added a 4 pm callback', write: 'Drafted a new date' },
        options: { self: 'I’ll settle it by phone', tue: 'Tuesday, 10 am', thu: 'Thursday, 2 pm' },
      },
      post: {
        name: 'Shop photo', order: 'Turn this into an opening post.',
        say: {
          start: 'Ooh, nice! Is that the new shop?',
          draft: 'One picture, two texts: one for Instagram, one for LinkedIn.',
          ask: 'One thing’s missing. When do you open?',
          send: 'Feel free to change the tone. When it’s right, I’ll schedule both.',
          sent: 'Scheduled. I’ll bring the confetti.',
          kept: 'Understood. Good posts don’t run away.',
        },
        log: { start: 'Looked at the photo', draft: 'Drafted two texts' },
        options: { sat: 'Saturday at 10', fri: 'Friday at 5 pm', open: 'Still a secret' },
      },
    },
    mail: {
      from: 'Ms Seidel', subject: 'Canopy quote', body: 'Hello, does the price include installation? If so I’d say yes today.',
      doc: 'Service description', rows: [['Canopy 200 × 90 cm', 'included'], ['Delivery', 'included'], ['Installation', '']], missing: 'not stated', reply: 'Reply',
      hello: 'Hello Ms Seidel,', bye: 'Kind regards',
      replies: {
        included: 'yes, installation is part of the quote. If you confirm today, we’ll get back to you with a date.',
        extra: 'installation isn’t included. We’re happy to send you a separate price so you can decide in your own time.',
        call: 'thank you for your message. We’ll call you today and go through the installation with you.',
      },
    },
    offers: {
      item: '10 monitors, 27 inch', columns: ['Price', 'Shipping', 'Delivery', 'Total'], days: n => `${n} days`,
      site: 'Website', claim: 'In stock now!', quote: 'Quote', real: '6 days',
      draft: (total, days) => `We would like to order ten monitors for ${total} including shipping. Please confirm delivery within ${days} days.`,
      order: 'Order for', none: 'Limit €1,000', best: 'Fits',
    },
    call: {
      caller: 'Mr Brandt', live: 'On the call',
      lines: [['them', 'Brandt here. I can’t make Monday, sorry.'], ['lukas', 'No problem. When can we call you back?'], ['them', 'Today, around four.']],
      day: 'Your day', entry: 'Call back Mr Brandt', time: '16:00', other: [['09:00', 'Measure kitchen'], ['13:30', 'Pick up material']],
      draft: 'Message to Mr Brandt',
      drafts: { tue: 'Hello Mr Brandt, would Tuesday at 10 am work instead of Monday? Otherwise we’ll call you at 4 pm.', thu: 'Hello Mr Brandt, would Thursday at 2 pm work instead of Monday? Otherwise we’ll call you at 4 pm.' },
      hear: 'Hear his real phone voice',
    },
    post: {
      photo: 'Illustration: shop front with awning and flowers', tone: 'Tone', tones: { easy: 'Relaxed', plain: 'Factual', cheeky: 'Cheeky' },
      when: { sat: 'Saturday at 10 am', fri: 'Friday at 5 pm', open: 'soon' }, sign: 'NEW',
      insta: { easy: 'Key in, lights on! Our second door opens {when}. Coming over?', plain: 'Our second shop opens {when}. We look forward to seeing you.', cheeky: 'One shop was too quiet for us. Number two opens {when}. Come curious.' },
      linkedin: { easy: 'We’re growing: our second location opens {when}. Thank you to everyone who helped build it.', plain: 'Our second location opens {when}, extending what we offer locally.', cheeky: 'Location two is here. We start {when}. Yes, there is enough coffee.' },
    },
  },
  es: {
    title: 'Dale algo que hacer.',
    lead: 'Elige un encargo. L.U.K.A.S. se pone en marcha y, si se atasca, te pregunta.',
    tasks: 'Elegir encargo',
    notice: 'Simulación con datos inventados. No se envía nada.',
    you: 'Tú', skip: 'Avanzar', send: 'Aprobar', keep: 'Mejor no', again: 'Otra vez, distinto', next: 'Siguiente encargo', plan: 'Quiero esto en mi empresa', more: 'Todo sobre L.U.K.A.S.',
    poke: ['¡Oye, que trabajo!', 'Me haces cosquillas.', 'Ese no es el botón.', 'Vale, una más.'],
    idle: '¿Por dónde empezamos?',
    sentStamp: 'Aprobado', keptStamp: 'En espera', notedStamp: 'Anotado',
    receipt: 'Parte del turno', steps: 'pasos hechos', decisions: 'veces que preguntó', unasked: 'enviados sin ti',
    allDone: '¡A casa!', allDoneText: 'Los cuatro encargos están listos. Y cada decisión fue tuya.',
    task: {
      mail: {
        name: 'Correo de clienta', order: 'Responde al correo de la señora Seidel.',
        say: {
          start: '¡Correo! Una clienta quiere saber qué incluye el precio.',
          scan: 'Miro en tu descripción del servicio.',
          gap: 'Marquesina sí, entrega sí. Del montaje no pone nada. No voy a adivinar.',
          ask: '¿Qué pasa con el montaje?',
          write: 'Entendido, le escribo.',
          send: 'Yo respondería así. ¿Puede salir?',
          sent: 'Enviado. Y lo del montaje me lo apunto.',
          kept: 'Sin problema. El borrador te espera.',
        },
        log: { start: 'Correo leído', scan: 'Descripción revisada', gap: 'Falta un dato: montaje', write: 'Respuesta redactada' },
        options: { included: 'Está incluido', extra: 'Se cobra aparte', call: 'La llamo yo' },
      },
      offers: {
        name: 'Dos ofertas', order: '¿Qué oferta cogemos para diez monitores?',
        say: {
          start: 'Dos ofertas, los mismos monitores. Sumo el envío.',
          clash: 'Un momento. La web de A dice «entrega inmediata». ¡La oferta dice seis días!',
          ask: 'Cuento con los seis días. ¿Qué te importa más?',
          stuck: 'Entonces no encaja ninguna. B supera tu límite en 50 €, y tu límite no lo cambio yo.',
          write: 'Queda claro. Preparo el pedido.',
          send: 'El pedido está listo. ¿Puede salir?',
          sent: 'Pedido. Bueno, al menos en el juego.',
          kept: 'Bien, lo consultamos con la almohada.',
        },
        log: { start: 'Precios comparados con envío', clash: 'Plazos contradictorios', write: 'Pedido redactado' },
        options: { fast: 'Aquí en tres días', week: 'Barato, en una semana', tight: 'Tres días, máximo 1.000 €', wait: 'Espero a A', more: '50 € más para B' },
      },
      call: {
        name: 'Llamada', order: 'Coge el teléfono, estoy en la escalera.',
        say: {
          start: 'Suena el teléfono. ¡Quédate arriba, contesto yo!',
          talk: 'Hola, soy L.U.K.A.S., el asistente de IA.',
          note: 'Tengo el número y la hora. La llamada ya está en tu día.',
          ask: 'El señor Brandt necesita otra fecha. ¿Cómo lo hacemos?',
          write: 'Le escribo la propuesta.',
          send: '¿Se lo envío?',
          sent: 'Enviado. Puedes seguir con lo tuyo.',
          kept: 'Entonces lo aclaras a las cuatro por teléfono.',
          noted: 'Te aviso a las cuatro. ¡Cuidado con la escalera!',
        },
        log: { start: 'Llamada atendida', talk: 'Motivo anotado', note: 'Llamada a las 16:00 apuntada', write: 'Nueva fecha redactada' },
        options: { self: 'Lo aclaro por teléfono', tue: 'Martes a las 10', thu: 'Jueves a las 14' },
      },
      post: {
        name: 'Foto de la tienda', order: 'Haz con esto una publicación para la apertura.',
        say: {
          start: '¡Qué bonita! ¿Es la tienda nueva?',
          draft: 'Una foto, dos textos: uno para Instagram y otro para LinkedIn.',
          ask: 'Me falta una cosa. ¿Cuándo abrís?',
          send: 'Cambia el tono si quieres. Cuando te guste, programo los dos.',
          sent: 'Programado. Yo llevo el confeti.',
          kept: 'Entiendo. Una buena publicación no se escapa.',
        },
        log: { start: 'Foto revisada', draft: 'Dos textos redactados' },
        options: { sat: 'El sábado a las 10', fri: 'El viernes a las 17', open: 'Aún es secreto' },
      },
    },
    mail: {
      from: 'Señora Seidel', subject: 'Oferta marquesina', body: 'Buenos días, ¿el montaje está incluido en el precio? En ese caso confirmaría hoy.',
      doc: 'Descripción del servicio', rows: [['Marquesina 200 × 90 cm', 'incluida'], ['Entrega', 'incluida'], ['Montaje', '']], missing: 'sin datos', reply: 'Respuesta',
      hello: 'Buenos días, señora Seidel:', bye: 'Un saludo',
      replies: {
        included: 'Sí, el montaje está incluido en la oferta. Si confirma hoy, le propondremos una fecha.',
        extra: 'El montaje no está incluido. Le enviamos el precio por separado para que pueda decidir con calma.',
        call: 'Gracias por su mensaje. Hoy la llamamos y aclaramos el montaje con usted.',
      },
    },
    offers: {
      item: '10 monitores, 27 pulgadas', columns: ['Precio', 'Envío', 'Entrega', 'Total'], days: n => `${n} días`,
      site: 'Web', claim: '¡Entrega inmediata!', quote: 'Oferta', real: '6 días',
      draft: (total, days) => `Queremos pedir diez monitores por un total de ${total} con envío incluido. Confirmen la entrega en un plazo de ${days} días, por favor.`,
      order: 'Pedido a', none: 'Límite 1.000 €', best: 'Encaja',
    },
    call: {
      caller: 'Señor Brandt', live: 'En llamada',
      lines: [['them', 'Soy Brandt. El lunes no puedo, lo siento.'], ['lukas', 'Sin problema. ¿Cuándo podemos llamarle?'], ['them', 'Hoy, sobre las cuatro.']],
      day: 'Tu día', entry: 'Llamar al señor Brandt', time: '16:00', other: [['09:00', 'Medir cocina'], ['13:30', 'Recoger material']],
      draft: 'Mensaje al señor Brandt',
      drafts: { tue: 'Buenos días, señor Brandt: ¿le va bien el martes a las 10 en vez del lunes? Si no, le llamamos a las 16 horas.', thu: 'Buenos días, señor Brandt: ¿le va bien el jueves a las 14 en vez del lunes? Si no, le llamamos a las 16 horas.' },
      hear: 'Escuchar su voz real',
    },
    post: {
      photo: 'Ilustración: tienda con toldo y flores', tone: 'Tono', tones: { easy: 'Cercano', plain: 'Neutro', cheeky: 'Pícaro' },
      when: { sat: 'el sábado a las 10', fri: 'el viernes a las 17', open: 'pronto' }, sign: 'NUEVO',
      insta: { easy: '¡Llave, luz y listo! Nuestra segunda puerta se abre {when}. ¿Te pasas?', plain: 'Nuestra segunda tienda abre {when}. Os esperamos.', cheeky: 'Una sola tienda nos aburría. La segunda abre {when}. Ven con curiosidad.' },
      linkedin: { easy: 'Crecemos: nuestro segundo local abre {when}. Gracias a quienes lo han hecho posible.', plain: 'Abrimos nuestro segundo local {when} y ampliamos nuestra oferta en la zona.', cheeky: 'El segundo local ya está aquí. Empezamos {when}. Sí, hay café de sobra.' },
    },
  },
}
/* Setzt den Termin ein und schreibt ihn am Satzanfang groß. */
export const withDate = (text: string, when: string) =>
  text.replace(/(^|[.!?] )\{when\}/g, (_, start: string) => start + when[0].toUpperCase() + when.slice(1)).replaceAll('{when}', when)
