import type { Guide } from './types'

const repo = 'https://github.com/issahareb/Lukas_autonom'

export default {
  slug: 'iphone',
  related: ['selbst-hosten', 'autonomer-ki-assistent', 'dokumentation'],
  sources: [
    { href: repo + '#iphone-app', label: 'GitHub · TestFlight' },
    { href: repo + '/blob/main/apps/ios/README.md', label: 'L.U.K.A.S. · iOS' },
    { href: repo + '/blob/main/apps/ios/README.md#import-memories-after-setup', label: 'iOS · Import memories' },
    { href: repo + '#cloud-accounts', label: 'L.U.K.A.S. Cloud' },
  ],
  content: {
    de: {
      label: 'iPhone-App',
      title: 'L.U.K.A.S. auf dem iPhone – TestFlight und Freigaben',
      description: 'So testest du die iPhone-App von L.U.K.A.S. mit einer TestFlight-Einladung, verbindest deinen Server und prüfst Freigaben und Erinnerungen.',
      h1: 'Wie nutze ich L.U.K.A.S. auf dem iPhone?',
      intro: 'Issa Hareb entwickelt bei Hareb Digital eine native iPhone-App für L.U.K.A.S. Sie läuft ab iOS 17 auf Deutsch und Englisch. Die Testversion ist per Einladung über TestFlight verfügbar. Eine öffentliche Version im App Store steht noch aus.',
      sections: [
        {
          heading: 'Was kann ich ohne Konto ausprobieren?',
          text: 'Öffne nach der Installation die integrierte Demo. Sie zeigt erfundene Daten und braucht weder ein Konto noch einen eigenen Server. Schau dir eine offene Entscheidung an und prüfe, welche Aktion Lukas ausführen möchte. Die Webdemo auf der Produktseite kannst du auch ohne TestFlight öffnen.',
        },
        {
          heading: 'Wie verbinde ich meinen Server?',
          text: 'Öffne im Dashboard von L.U.K.A.S. Personal unter Einstellungen den Bereich für die iPhone-App. Scanne den Code oder gib Serveradresse und Zugangscode in der App ein. Außerhalb eines privaten Netzwerks verlangt die App HTTPS. Der Zugangscode liegt im Schlüsselbund des iPhones. Ein Cloud-Konto kannst du nutzen, wenn deine Testversion dafür eingerichtet ist.',
        },
        {
          heading: 'Was muss ich unterwegs entscheiden?',
          text: 'Angenommen, Lukas hat eine Antwort an einen Kunden vorbereitet und braucht deine Freigabe. Die Benachrichtigung meldet eine offene Entscheidung, ohne den Inhalt anzuzeigen. Öffne den Vorgang in der App und prüfe Empfänger und Text. Fehlt im Angebot ein Preis, lehne den Versand ab und lass Lukas zuerst den Preis klären.',
        },
        {
          heading: 'Kann ich Erinnerungen aus anderen KI-Apps mitnehmen?',
          text: 'Gehe zu Einstellungen → Deine Daten → Erinnerungen importieren. Du kannst Text aus ChatGPT, Claude oder Gemini einfügen. Die Vorschau entsteht auf dem iPhone. Wähle gezielt die Einträge aus, die dein Server erhalten soll. Entferne Zugangsdaten und vertrauliche Anweisungen. Gespeicherte Einträge können später an das gewählte KI-Modell gehen.',
        },
      ],
    },
    en: {
      label: 'iPhone app',
      title: 'L.U.K.A.S. on iPhone – TestFlight access and approvals',
      description: 'Try the L.U.K.A.S. iPhone app with a TestFlight invitation. Connect your server, review an approval and choose which memories to import.',
      h1: 'How do I use L.U.K.A.S. on my iPhone?',
      intro: 'Issa Hareb at Hareb Digital is developing the native L.U.K.A.S. iPhone app. It supports English and German on iOS 17 or later. Testing is by invitation through TestFlight. A public App Store release is still pending.',
      sections: [
        {
          heading: 'What can I try without an account?',
          text: 'After installation, open the built-in demo. It uses fictional data and works without an account or a server of your own. Open a pending decision and check which action Lukas wants to take. You can also try the web demo on the product page without TestFlight.',
        },
        {
          heading: 'How do I connect my own server?',
          text: 'In your L.U.K.A.S. Personal dashboard, go to Settings → iPhone app. Scan the code or enter the server address and access code in the app. Outside a private network, the app requires HTTPS. Your access code stays in the iPhone keychain. You can also use a Cloud account if your test build supports it.',
        },
        {
          heading: 'What can I decide on the go?',
          text: 'Suppose Lukas has drafted a customer reply and needs approval to send it. A notification tells you that a decision is waiting and keeps the details private. Open the request in the app and check the recipient and wording. If the quote is missing a price, decline the send request and ask Lukas to check the price first.',
        },
        {
          heading: 'Can I bring memories from another AI app?',
          text: 'Go to Settings → Your data → Import memories. You can paste text from ChatGPT, Claude or Gemini. The preview runs on your iPhone. Select the entries you want your server to receive. Remove credentials and confidential instructions. Later chats may share saved entries with the model you choose.',
        },
      ],
    },
    es: {
      label: 'App para iPhone',
      title: 'L.U.K.A.S. en el iPhone – TestFlight y autorizaciones',
      description: 'Prueba la app de L.U.K.A.S. para iPhone con una invitación a TestFlight. Conecta tu servidor, revisa una solicitud y elige qué recuerdos importar.',
      h1: '¿Cómo uso L.U.K.A.S. en el iPhone?',
      intro: 'Issa Hareb desarrolla en Hareb Digital la app nativa de L.U.K.A.S. para iPhone. Funciona en inglés y alemán a partir de iOS 17. Para probarla hace falta una invitación a TestFlight. La versión pública para la App Store sigue pendiente.',
      sections: [
        {
          heading: '¿Qué puedo probar sin cuenta?',
          text: 'Después de instalar la app, abre la demo integrada. Usa datos ficticios y funciona sin cuenta ni servidor propio. Abre una decisión pendiente y revisa qué quiere hacer Lukas. También puedes probar la demo web de la página del producto sin pasar por TestFlight.',
        },
        {
          heading: '¿Cómo conecto mi servidor?',
          text: 'En el panel de L.U.K.A.S. Personal, abre Settings → iPhone app. Escanea el código o introduce la dirección del servidor y el código de acceso en la app. Fuera de una red privada, la app exige HTTPS. El código de acceso se guarda en el llavero del iPhone. También puedes usar una cuenta de Cloud si tu versión de prueba lo permite.',
        },
        {
          heading: '¿Qué puedo decidir desde el móvil?',
          text: 'Imagina que Lukas ha preparado una respuesta para un cliente y necesita tu permiso para enviarla. La notificación indica que hay una decisión pendiente y oculta los detalles. Abre la solicitud en la app y revisa el destinatario y el texto. Si falta un precio en el presupuesto, rechaza el envío y pídele a Lukas que lo compruebe primero.',
        },
        {
          heading: '¿Puedo importar recuerdos de otras aplicaciones de IA?',
          text: 'Abre Settings → Your data → Import memories. Puedes pegar texto de ChatGPT, Claude o Gemini. La vista previa se genera en el iPhone. Selecciona solo las entradas que quieras enviar al servidor. Elimina las claves y las instrucciones confidenciales. En futuras conversaciones, el modelo elegido puede recibir los datos guardados.',
        },
      ],
    },
  },
} satisfies Guide
