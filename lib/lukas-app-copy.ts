import type { HdLang } from './hd-texte'

/*
 * Hilfe und Datenschutz der iPhone-App von L.U.K.A.S. Beide Adressen stehen in der App und im App Store:
 * /lukas-app/ und /lukas-app/datenschutz/. Ändert sich, was die App speichert oder sendet, ändert sich
 * zuerst dieser Text. Der Code dazu: github.com/issahareb/Lukas_autonom, Ordner apps/ios.
 */
type Section = { title: string; text: string[] }
export type AppCopy = {
  help: { title: string; description: string; h1: string; lead: string; steps: { title: string; items: string[] }; faqTitle: string; faq: Section[]; contact: Section; privacy: string; source: string }
  privacy: { title: string; description: string; h1: string; date: string; intro: string; sections: Section[]; responsible: string; mail: string; phone: string; back: string; site: string }
}

export const LUKAS_APP: Record<HdLang, AppCopy> = {
  de: {
    help: {
      title: 'L.U.K.A.S. für iPhone: Hilfe | Hareb Digital',
      description: 'So verbindest du die iPhone-App mit deinem eigenen L.U.K.A.S.-Server, was du dafür brauchst und wie du uns bei Fragen oder Problemen erreichst.',
      h1: 'L.U.K.A.S. auf dem iPhone.',
      lead: 'Mit der App schreibst du mit deinem eigenen Lukas, entscheidest über Freigaben, liest Meldungen und hältst ihn an, wenn nötig. Deine Nachrichten gehen nur an deinen Server.',
      steps: { title: 'So verbindest du die App', items: [
        'Du brauchst einen eigenen L.U.K.A.S.-Server und ein iPhone mit iOS 17 oder neuer.',
        'Öffne im Browser dein Dashboard, dann Einstellungen und iPhone-App. Dort lässt du den Code anzeigen.',
        'Tippe in der App auf „Meinen Lukas verbinden“ und scanne den Code. Du kannst Adresse und Zugangscode auch eintippen.',
        'Die App zeigt dir, welche KI-Anbieter dein Server nutzt. Erst nach deiner Zustimmung verbindet sie sich.',
      ] },
      faqTitle: 'Wenn etwas nicht klappt',
      faq: [
        { title: 'Ich habe noch keinen Server.', text: ['Tippe auf „Erst umsehen“. Die Demo zeigt alles mit erfundenen Daten und braucht weder Server noch Konto. Wie du einen Server einrichtest, steht im öffentlichen Quellcode.'] },
        { title: 'Der Zugangscode stimmt angeblich nicht.', text: ['Nimm den Code, mit dem du dich im Dashboard anmeldest. Auf dem Server heißt er LUKAS_API_TOKEN. Am sichersten scannst du ihn aus dem Dashboard.'] },
        { title: 'Die App findet meinen Server nicht.', text: ['Prüfe, ob das Dashboard im Browser desselben iPhones öffnet. Außerhalb deines Heimnetzes nimmt die App nur Adressen mit https an. Läuft Lukas im Heimnetz, erlaube der App in den iPhone-Einstellungen den Zugriff auf das lokale Netzwerk.'] },
        { title: 'Hinweise kommen verspätet.', text: ['Die App fragt im Hintergrund nach, ob etwas auf dich wartet. Wann das passiert, bestimmt iOS. Beim Öffnen der App ist der Stand sofort aktuell.'] },
        { title: 'Lukas hat etwas Falsches oder Unpassendes geschrieben.', text: ['Tippe unter der Antwort auf den Daumen nach unten. Deine Anmerkung bleibt auf deinem Server. Schädliche Inhalte kannst du von dort auch per Mail an uns melden.'] },
        { title: 'Ich möchte alles vom iPhone entfernen.', text: ['Tippe auf der Seite „Lukas“ auf „Verbindung trennen“. Adresse und Zugangscode werden gelöscht. Gespräche liegen auf deinem Server, dort kannst du sie löschen.'] },
      ],
      contact: { title: 'Hilfe per Mail', text: ['Beschreibe kurz, was passiert ist, und nenne die Version der App und von iOS. Schick bitte niemals deinen Zugangscode mit.'] },
      privacy: 'Datenschutz der App', source: 'Quellcode und Einrichtung',
    },
    privacy: {
      title: 'Datenschutz der iPhone-App L.U.K.A.S. | Hareb Digital',
      description: 'Welche Daten die iPhone-App L.U.K.A.S. speichert, wohin sie sie sendet und warum Hareb Digital deine Gespräche, Dateien und Freigaben nicht sieht.',
      h1: 'Datenschutz der iPhone-App', date: 'Stand: 30. Dezember 2026',
      intro: 'Kurz gesagt: Die App verbindet dein iPhone mit deinem eigenen Server. Wir betreiben keinen Server dazwischen, führen kein Konto für dich und erhalten weder Gespräche noch Dateien noch Nutzungszahlen aus der App.',
      sections: [
        { title: '2. Was die App an deinen Server sendet', text: ['Nachrichten, angehängte Fotos, Videos und Dateien, deine Entscheidungen über Freigaben, Rückmeldungen zu Antworten und den Zugangscode, mit dem sich die App anmeldet. Empfänger ist ausschließlich der Server, dessen Adresse du eingetragen hast. Außerhalb deines Heimnetzes ist die Verbindung verschlüsselt.', 'Für diesen Server ist verantwortlich, wer ihn betreibt. Betreibst du ihn selbst, bist du das. Hat ein Unternehmen ihn für dich eingerichtet, gelten dessen Datenschutzhinweise.'] },
        { title: '3. KI-Anbieter', text: ['Dein Server gibt Nachrichten und die nötigen Zusammenhänge an die KI-Anbieter weiter, die du dort eingerichtet hast, zum Beispiel OpenAI oder Anthropic. Die App nennt diese Anbieter, bevor du die erste Nachricht schreibst, und verbindet sich erst nach deiner Zustimmung. Kommt ein Anbieter dazu, fragt sie erneut. Du kannst die Zustimmung jederzeit widerrufen, indem du die Verbindung trennst.', 'Die App selbst nimmt nur dann Kontakt zu einem Anbieter auf, wenn du mit L.U.K.A.S. sprichst. Dann geht der Ton vom Mikrofon direkt und verschlüsselt an den Sprachdienst, den dein Server benutzt, heute OpenAI. Dabei erfährt dieser Dienst auch die Internetadresse deines iPhones. Die App nimmt nichts auf. Das Gespräch endet, sobald du das Fenster schließt oder die App verlässt.'] },
        { title: '4. Was auf deinem iPhone bleibt', text: ['Der Zugangscode liegt im Schlüsselbund, nur auf diesem Gerät. Er kommt nicht in die iCloud und nicht in Sicherungen, die auf anderen Geräten eingespielt werden. Die Serveradresse, deine Einstellungen und die Namen der bestätigten KI-Anbieter speichert die App in ihrem eigenen Bereich. Geöffnete Dateien liegen vorübergehend auf dem Gerät und werden beim nächsten Start entfernt.', 'Mit „Verbindung trennen“ löschst du Adresse, Zugangscode und Zustimmung. Gespräche bleiben auf deinem Server, bis du sie dort löschst.'] },
        { title: '5. Kamera, Mikrofon, Fotos, Face ID, lokales Netzwerk und Mitteilungen', text: ['Die Kamera nutzt die App für den Verbindungscode und für Fotos, die du anhängst. Das Mikrofon nutzt sie nur, solange du mit L.U.K.A.S. sprichst. Von deinen Fotos sieht sie nur die, die du auswählst. Sie gehen als neues Bild ohne Aufnahmeort, Uhrzeit und Kameradaten an deinen Server. Videos und Dateien gehen unverändert dorthin, auch mit einem Ort, falls er darin gespeichert ist. Face ID prüft iOS, die App erfährt nur, ob es geklappt hat. Auf das lokale Netzwerk greift sie nur zu, wenn dein Server dort steht. Für Mitteilungen fragt sie im Hintergrund deinen Server, ob etwas wartet. Die Mitteilung nennt keinen Inhalt.', 'Jede dieser Erlaubnisse ist freiwillig und lässt sich in den iPhone-Einstellungen zurücknehmen.'] },
        { title: '6. Was wir erhalten', text: ['Aus der App: nichts. Sie enthält keine Werbung, keine Analyse, keinen Absturzdienst und keinen Code von Werbe- oder Analysefirmen.', 'Lädst du die App über den App Store, verarbeitet Apple deine Daten nach den eigenen Bestimmungen. Apple stellt uns zusammengefasste Zahlen zu Downloads bereit und, nur wenn du das in iOS erlaubt hast, technische Absturzberichte ohne deinen Namen.', 'Schreibst du uns eine Mail oder meldest du eine Antwort an uns, erhalten wir, was du sendest. Wir nutzen es, um dir zu helfen und Fehler zu beheben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b oder f DSGVO. Wir löschen es, wenn es dafür nicht mehr gebraucht wird und keine gesetzliche Pflicht entgegensteht.'] },
        { title: '7. Rechtsgrundlagen und deine Rechte', text: ['Soweit die App Daten verarbeitet, geschieht das, um die von dir gewünschte Verbindung herzustellen (Art. 6 Abs. 1 lit. b DSGVO). Die Weitergabe an KI-Anbieter beruht auf deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).', 'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch und kannst dich bei einer Datenschutzaufsicht beschweren. Zu den Daten auf deinem Server können wir keine Auskunft geben, weil wir keinen Zugriff darauf haben.'] },
        { title: '8. Kinder und Änderungen', text: ['Die App richtet sich nicht an Kinder. Ändert sich, was die App speichert oder sendet, passen wir diesen Text vorher an.'] },
      ],
      responsible: '1. Verantwortlich für die App', mail: 'E-Mail', phone: 'Telefon', back: 'Zur Hilfe', site: 'Datenschutz dieser Website',
    },
  },
  en: {
    help: {
      title: 'L.U.K.A.S. for iPhone: help | Hareb Digital',
      description: 'How to connect the iPhone app to your own L.U.K.A.S. server, what you need for it, and how to reach us when you have a question or a problem.',
      h1: 'L.U.K.A.S. on your iPhone.',
      lead: 'Use the app to chat with your own Lukas, decide on approvals, read notifications and stop it when you need to. Your messages go only to your server.',
      steps: { title: 'Connect the app', items: [
        'You need your own L.U.K.A.S. server and an iPhone with iOS 17 or newer.',
        'Open your dashboard in a browser, then Settings and iPhone app. Show the code there.',
        'In the app tap “Connect my Lukas” and scan the code. You can also type in the address and the access code.',
        'The app shows which AI providers your server uses. It connects only after you agree.',
      ] },
      faqTitle: 'When something does not work',
      faq: [
        { title: 'I do not have a server yet.', text: ['Tap “Look around first”. The demo shows everything with invented data and needs neither a server nor an account. The public source code explains how to set up a server.'] },
        { title: 'The app says the access code is wrong.', text: ['Use the code you sign in to the dashboard with. On the server it is called LUKAS_API_TOKEN. Scanning it from the dashboard is the safest way.'] },
        { title: 'The app cannot find my server.', text: ['Check whether the dashboard opens in the browser of the same iPhone. Outside your home network the app accepts only addresses with https. If Lukas runs in your home network, allow the app to use the local network in the iPhone settings.'] },
        { title: 'Notifications arrive late.', text: ['The app checks in the background whether something is waiting for you. iOS decides when that happens. When you open the app, everything is up to date at once.'] },
        { title: 'Lukas wrote something wrong or inappropriate.', text: ['Tap the thumbs-down below the answer. Your note stays on your server. From there you can also report harmful content to us by email.'] },
        { title: 'I want to remove everything from the iPhone.', text: ['On the “Lukas” page tap “Disconnect”. The address and the access code are deleted. Conversations are on your server, and you can delete them there.'] },
      ],
      contact: { title: 'Help by email', text: ['Tell us briefly what happened, and which version of the app and of iOS you use. Please never send your access code.'] },
      privacy: 'App privacy policy', source: 'Source code and setup',
    },
    privacy: {
      title: 'Privacy policy of the L.U.K.A.S. iPhone app | Hareb Digital',
      description: 'What the L.U.K.A.S. iPhone app stores, where it sends data, and why Hareb Digital does not see your conversations, files or approvals.',
      h1: 'Privacy policy of the iPhone app', date: 'As of 30 December 2026',
      intro: 'In short: the app connects your iPhone to your own server. We run no server in between, keep no account for you and receive no conversations, files or usage figures from the app.',
      sections: [
        { title: '2. What the app sends to your server', text: ['Messages, attached photos, videos and files, your decisions on approvals, feedback on answers and the access code the app signs in with. The only recipient is the server whose address you entered. Outside your home network the connection is encrypted.', 'Whoever runs that server is responsible for it. If you run it yourself, that is you. If a company set it up for you, its privacy policy applies.'] },
        { title: '3. AI providers', text: ['Your server passes messages and the context they need to the AI providers you set up there, for example OpenAI or Anthropic. The app names these providers before you write the first message and connects only after you agree. When a provider is added, it asks again. You can withdraw your consent at any time by disconnecting.', 'The app itself contacts a provider only while you talk with L.U.K.A.S. The sound from the microphone then goes directly and encrypted to the voice service your server uses, today OpenAI. That service also learns the internet address of your iPhone. The app records nothing. The conversation ends as soon as you close the window or leave the app.'] },
        { title: '4. What stays on your iPhone', text: ['The access code is kept in the keychain, on this device only. It does not go to iCloud or into backups restored on other devices. The app stores the server address, your settings and the names of the AI providers you agreed to in its own area. Files you open are kept temporarily and removed at the next start.', '“Disconnect” deletes the address, the access code and your consent. Conversations stay on your server until you delete them there.'] },
        { title: '5. Camera, microphone, photos, Face ID, local network and notifications', text: ['The app uses the camera for the connection code and for photos you attach. It uses the microphone only while you talk with L.U.K.A.S. Of your photos it sees only those you choose. They go to your server as a new picture without place, time and camera details. Videos and files go there unchanged, including a place if one is stored in them. iOS checks Face ID, and the app only learns whether it worked. It uses the local network only if your server is there. For notifications it asks your server in the background whether something is waiting. The notification does not say what it is about.', 'Each of these permissions is optional. You can take it back in the iPhone settings.'] },
        { title: '6. What we receive', text: ['From the app: nothing. It contains no advertising, no analytics, no crash service and no code from advertising or analytics companies.', 'When you download the app from the App Store, Apple processes your data under its own terms. Apple gives us summarised download figures and, only if you allowed it in iOS, technical crash reports without your name.', 'If you email us or report an answer to us, we receive what you send. We use it to help you and to fix errors. The legal basis is Art. 6(1)(b) or (f) GDPR. We delete it when it is no longer needed for this and no legal duty prevents it.'] },
        { title: '7. Legal basis and your rights', text: ['Where the app processes data, it does so to establish the connection you asked for (Art. 6(1)(b) GDPR). Passing data to AI providers is based on your consent (Art. 6(1)(a) GDPR).', 'You have the right to access, rectification, erasure, restriction, data portability and objection, and you can complain to a data protection authority. We cannot give information about the data on your server, because we have no access to it.'] },
        { title: '8. Children and changes', text: ['The app is not aimed at children. If what the app stores or sends changes, we update this text first.'] },
      ],
      responsible: '1. Responsible for the app', mail: 'Email', phone: 'Phone', back: 'Back to help', site: 'Privacy policy of this website (German)',
    },
  },
  es: {
    help: {
      title: 'L.U.K.A.S. para iPhone: ayuda | Hareb Digital',
      description: 'Cómo conectar la app para iPhone con tu propio servidor de L.U.K.A.S., qué necesitas y cómo contactarnos si tienes una pregunta o un problema.',
      h1: 'L.U.K.A.S. en tu iPhone.',
      lead: 'Con la app escribes a tu propio Lukas, decides sobre las autorizaciones, lees sus avisos y lo detienes si hace falta. Tus mensajes solo van a tu servidor. La app está en inglés y alemán.',
      steps: { title: 'Cómo conectar la app', items: [
        'Necesitas tu propio servidor de L.U.K.A.S. y un iPhone con iOS 17 o posterior.',
        'Abre tu panel en el navegador, ve a «Settings» y luego a «iPhone app». Allí puedes mostrar el código.',
        'En la app, toca «Connect my Lukas» y escanea el código. También puedes escribir la dirección y el código de acceso.',
        'La app muestra qué proveedores de IA usa tu servidor. Solo se conecta después de que aceptes.',
      ] },
      faqTitle: 'Si algo no funciona',
      faq: [
        { title: 'Todavía no tengo servidor.', text: ['Toca «Look around first». La demo lo muestra todo con datos inventados y no necesita servidor ni cuenta. El código público explica cómo instalar un servidor.'] },
        { title: 'La app dice que el código de acceso no es correcto.', text: ['Usa el código con el que entras en el panel. En el servidor se llama LUKAS_API_TOKEN. Lo más seguro es escanearlo desde el panel.'] },
        { title: 'La app no encuentra mi servidor.', text: ['Comprueba si el panel se abre en el navegador del mismo iPhone. Fuera de tu red doméstica, la app solo acepta direcciones con https. Si Lukas está en tu red doméstica, permite el acceso a la red local en los ajustes del iPhone.'] },
        { title: 'Los avisos llegan tarde.', text: ['La app comprueba en segundo plano si hay algo pendiente. iOS decide cuándo. Al abrir la app, todo se actualiza al momento.'] },
        { title: 'Lukas ha escrito algo incorrecto o inadecuado.', text: ['Toca el pulgar hacia abajo debajo de la respuesta. Tu nota se queda en tu servidor. Desde ahí también puedes enviarnos un correo si el contenido es dañino.'] },
        { title: 'Quiero borrar todo del iPhone.', text: ['En la página «Lukas», toca «Disconnect». Se borran la dirección y el código de acceso. Las conversaciones están en tu servidor y puedes borrarlas allí.'] },
      ],
      contact: { title: 'Ayuda por correo', text: ['Cuéntanos brevemente qué ha pasado y qué versión de la app y de iOS usas. No envíes nunca tu código de acceso.'] },
      privacy: 'Privacidad de la app', source: 'Código fuente e instalación',
    },
    privacy: {
      title: 'Privacidad de la app L.U.K.A.S. para iPhone | Hareb Digital',
      description: 'Qué datos guarda la app L.U.K.A.S. para iPhone, adónde los envía y por qué Hareb Digital no ve tus conversaciones, archivos ni autorizaciones.',
      h1: 'Privacidad de la app para iPhone', date: 'Versión del 30 de diciembre de 2026',
      intro: 'En pocas palabras: la app conecta tu iPhone con tu propio servidor. No tenemos ningún servidor intermedio, no creamos una cuenta para ti y no recibimos conversaciones, archivos ni datos de uso de la app.',
      sections: [
        { title: '2. Qué envía la app a tu servidor', text: ['Mensajes, fotos, vídeos y archivos adjuntos, tus decisiones sobre autorizaciones, tus comentarios sobre las respuestas y el código de acceso de la app. El único destinatario es el servidor cuya dirección has introducido. Fuera de tu red doméstica, la conexión va cifrada.', 'El responsable de ese servidor es quien lo gestiona. Si lo gestionas tú, eres tú. Si una empresa lo instaló para ti, se aplica su política de privacidad.'] },
        { title: '3. Proveedores de IA', text: ['Tu servidor envía los mensajes y el contexto necesario a los proveedores de IA que hayas configurado, por ejemplo OpenAI o Anthropic. La app los nombra antes de tu primer mensaje y solo se conecta si aceptas. Si se añade un proveedor, vuelve a preguntar. Puedes retirar tu consentimiento en cualquier momento desconectando la app.', 'La app solo contacta por sí misma con un proveedor mientras hablas con L.U.K.A.S. Entonces el sonido del micrófono va directamente y cifrado al servicio de voz que usa tu servidor, hoy OpenAI. Ese servicio también conoce la dirección de internet de tu iPhone. La app no graba nada. La conversación termina en cuanto cierras la ventana o sales de la app.'] },
        { title: '4. Qué se queda en tu iPhone', text: ['El código de acceso se guarda en el llavero, solo en este dispositivo. No va a iCloud ni a copias que se restauren en otros dispositivos. La app guarda en su propio espacio la dirección del servidor, tus ajustes y los nombres de los proveedores de IA aceptados. Los archivos que abres se guardan temporalmente y se eliminan en el siguiente inicio.', '«Disconnect» borra la dirección, el código de acceso y tu consentimiento. Las conversaciones siguen en tu servidor hasta que las borres allí.'] },
        { title: '5. Cámara, micrófono, fotos, Face ID, red local y avisos', text: ['La app usa la cámara para el código de conexión y para las fotos que adjuntas. Usa el micrófono solo mientras hablas con L.U.K.A.S. De tus fotos solo ve las que eliges. Se envían a tu servidor como una imagen nueva, sin lugar, hora ni datos de la cámara. Los vídeos y archivos se envían sin cambios, también con el lugar si está guardado en ellos. iOS comprueba Face ID y la app solo sabe si ha funcionado. Usa la red local solo si tu servidor está en ella. Para los avisos pregunta en segundo plano a tu servidor si hay algo pendiente. El aviso no dice de qué se trata.', 'Todos estos permisos son opcionales y puedes retirarlos en los ajustes del iPhone.'] },
        { title: '6. Qué recibimos nosotros', text: ['De la app: nada. No contiene publicidad, analítica, servicios de informes de fallos ni código de empresas de publicidad o analítica.', 'Si descargas la app del App Store, Apple trata tus datos según sus propias condiciones. Apple nos ofrece cifras agregadas de descargas y, solo si lo has permitido en iOS, informes técnicos de fallos sin tu nombre.', 'Si nos escribes o nos envías una respuesta, recibimos lo que envías. Lo usamos para ayudarte y corregir errores. La base jurídica es el art. 6.1 b) o f) del RGPD. Lo borramos cuando ya no hace falta y ninguna obligación legal lo impide.'] },
        { title: '7. Base jurídica y tus derechos', text: ['Cuando la app trata datos, lo hace para establecer la conexión que has pedido (art. 6.1 b) del RGPD). El envío a proveedores de IA se basa en tu consentimiento (art. 6.1 a) del RGPD).', 'Tienes derecho de acceso, rectificación, supresión, limitación, portabilidad y oposición, y puedes reclamar ante una autoridad de protección de datos. No podemos informar sobre los datos de tu servidor porque no tenemos acceso a ellos.'] },
        { title: '8. Menores y cambios', text: ['La app no está dirigida a menores. Si cambia lo que la app guarda o envía, actualizamos antes este texto.'] },
      ],
      responsible: '1. Responsable de la app', mail: 'Correo', phone: 'Teléfono', back: 'Volver a la ayuda', site: 'Privacidad de este sitio web (en alemán)',
    },
  },
}
