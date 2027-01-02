import type { Guide } from './types'

const repo = 'https://github.com/issahareb/Lukas_autonom'

export default {
  slug: 'selbst-hosten',
  related: ['dokumentation', 'iphone', 'openclaw-alternative'],
  sources: [
    { href: repo + '#running-it', label: 'GitHub · L.U.K.A.S. Personal' },
    { href: repo + '/blob/main/docs/operations/README.de.md', label: 'Docker Compose · DE' },
    { href: repo + '/blob/main/docs/operations/README.md', label: 'Docker Compose · EN' },
    { href: repo + '/blob/main/docs/model-routing.md', label: 'Model routing' },
    { href: repo + '#current-limits', label: 'GitHub · Current limits' },
  ],
  content: {
    de: {
      label: 'Selbst hosten',
      title: 'L.U.K.A.S. selbst hosten mit Docker und PostgreSQL',
      description: 'Richte L.U.K.A.S. Personal auf deinem Server ein. Prüfe Docker, wähle ein lokales Modell oder einen API-Anbieter und teste die erste Freigabe.',
      h1: 'Wie kann ich L.U.K.A.S. selbst hosten?',
      intro: 'L.U.K.A.S. Personal ist für eine Person auf einem eigenen Rechner oder Server ausgelegt. Der Installer von Hareb Digital startet den KI-Assistenten, PostgreSQL für das Gedächtnis und einen separaten Browserdienst mit Playwright.',
      sections: [
        {
          heading: 'Welcher Rechner eignet sich?',
          text: 'Für einen ersten Test reicht ein Rechner mit Bash, curl und Docker Compose ab Version 2.24. Unter Windows kannst du Ubuntu in WSL 2 verwenden. Prüfe mit docker compose version, welche Version läuft. Soll Lukas auch bei geschlossenem Laptop arbeiten, wähle einen Server, der eingeschaltet bleibt.',
        },
        {
          heading: 'Installation und erster Zugang',
          text: 'Lade install.sh aus dem verlinkten GitHub-Projekt, prüfe die Datei und starte sie mit bash install.sh. Der Installer sucht standardmäßig nach einer veröffentlichten stabilen Version und bricht ab, falls keine vorliegt. Bewahre den einmal angezeigten Zugangscode sicher auf. Öffne auf demselben Rechner 127.0.0.1:8080 im Browser. Für einen entfernten Server nutze HTTPS oder einen SSH-Tunnel.',
        },
        {
          heading: 'Welche Daten verlassen meinen Server?',
          text: 'Du kannst ein lokales Modell einbinden oder einen Anbieter per API nutzen. Externe Dienste können Anfragen, Dokumente und Browserbilder erhalten. Mit LUKAS_BROWSER_BILDER=aus unterbindest du die Übertragung von Screenshots. Seitentext kann weiterhin nach außen gelangen. Prüfe deshalb auch bei einem lokalen Modell die angebundenen Dienste.',
        },
        {
          heading: 'Erster Test mit fiktiven Daten',
          text: 'Teste vor dem Anschluss eines Postfachs die lokale Bestelldemo aus der Dokumentation. Lehne den Kauf ab und prüfe, ob die Bestellliste leer bleibt. Lege vor dem ersten Hintergrundauftrag das Monatsbudget fest. Direkte Anfragen können zusätzlich Kosten auslösen. Setze dafür ein Limit beim Modellanbieter.',
        },
        {
          heading: 'Was sichere ich vor einem Update?',
          text: 'Sichere die Datenbank, das Datenverzeichnis und die Zugangsdaten getrennt vom laufenden System. Prüfe die Wiederherstellung an einer Kopie mit Testdaten. Die Anleitung zum Betrieb erklärt, bei welchen offenen Aktionen Lukas einen Wechsel zur vorherigen Version blockiert.',
        },
      ],
    },
    en: {
      label: 'Self-hosting',
      title: 'Self-host L.U.K.A.S. with Docker and PostgreSQL',
      description: 'Set up L.U.K.A.S. Personal on your server. Check Docker, choose a local model or an API provider and try your first approval with fictional data.',
      h1: 'How do I self-host L.U.K.A.S.?',
      intro: 'L.U.K.A.S. Personal runs on your own computer or server for one person. The installer from Hareb Digital starts the AI assistant, a PostgreSQL database for memory and a separate Playwright browser service.',
      sections: [
        {
          heading: 'Which machine should I use?',
          text: 'To try Personal, use a computer with Bash, curl and Docker Compose 2.24 or later. On Windows you can use Ubuntu in WSL 2. Run docker compose version to check the installed version. If you want Lukas to keep working when you close your laptop, choose a server that stays on.',
        },
        {
          heading: 'Install and sign in',
          text: 'Download install.sh from the linked GitHub project, review the script and run bash install.sh. The default installer looks for a published stable release and stops if none is available. Save the access code shown once in the terminal. Open 127.0.0.1:8080 in a browser on the same machine. For a remote server, use HTTPS or an SSH tunnel.',
        },
        {
          heading: 'What data leaves my server?',
          text: 'You can connect a local model or use a provider via API. External services can receive prompts, documents and browser screenshots. Set LUKAS_BROWSER_BILDER=aus to stop screenshots from being sent. Page text can still leave your server. Check the services you connect even when the model runs locally.',
        },
        {
          heading: 'Try a fictional order first',
          text: 'Before connecting a mailbox, run the local checkout demo in the documentation. Decline the purchase and check that the order list stays empty. Set a monthly budget before scheduling background work. Direct requests can incur additional charges, so set a separate limit with your model provider.',
        },
        {
          heading: 'What should I back up before updating?',
          text: 'Keep a backup of your database, data directory and credentials separate from the running system. Test recovery on a copy with fictional data. The operating guide explains which pending actions can prevent Lukas from switching back to a previous version.',
        },
      ],
    },
    es: {
      label: 'Servidor propio',
      title: 'Aloja L.U.K.A.S. con Docker y PostgreSQL en tu servidor',
      description: 'Instala L.U.K.A.S. Personal en tu servidor. Comprueba Docker, elige un modelo local o un proveedor de API y prueba una autorización con datos ficticios.',
      h1: '¿Cómo instalo L.U.K.A.S. en mi servidor?',
      intro: 'L.U.K.A.S. Personal está pensado para una persona y funciona en tu propio ordenador o servidor. El instalador de Hareb Digital inicia el asistente de IA, una base de datos PostgreSQL para la memoria y un servicio de navegación independiente con Playwright.',
      sections: [
        {
          heading: '¿Qué equipo necesito?',
          text: 'Para probar Personal necesitas Bash, curl y Docker Compose 2.24 o una versión posterior. En Windows puedes usar Ubuntu con WSL 2. Ejecuta docker compose version para consultar la versión instalada. Si quieres que Lukas siga trabajando cuando cierres el portátil, elige un servidor que permanezca encendido.',
        },
        {
          heading: 'Instalación y primer acceso',
          text: 'Descarga install.sh desde el proyecto de GitHub, revisa el archivo y ejecuta bash install.sh. Por defecto, el instalador busca una versión estable publicada y se detiene si no la encuentra. Guarda el código de acceso que aparece una sola vez. Abre 127.0.0.1:8080 en el navegador del mismo equipo. Para un servidor remoto utiliza HTTPS o un túnel SSH.',
        },
        {
          heading: '¿Qué datos salen de mi servidor?',
          text: 'Puedes conectar un modelo local o usar la API de un proveedor. Los servicios externos pueden recibir consultas, documentos y capturas del navegador. La opción LUKAS_BROWSER_BILDER=aus impide enviar capturas. El texto de las páginas aún puede salir del servidor. Revisa los servicios conectados incluso si el modelo es local.',
        },
        {
          heading: 'Prueba primero un pedido ficticio',
          text: 'Antes de conectar el correo, abre la demo local de pedidos que figura en la documentación. Rechaza la compra y comprueba que la lista de pedidos siga vacía. Fija un presupuesto mensual para las tareas en segundo plano. Las consultas directas pueden generar gastos adicionales. Establece otro límite con el proveedor del modelo.',
        },
        {
          heading: '¿Qué debo guardar antes de actualizar?',
          text: 'Guarda una copia de la base de datos, el directorio de datos y las credenciales fuera del sistema en uso. Prueba la restauración en una copia con datos ficticios. La guía de administración explica qué acciones pendientes pueden impedir que Lukas vuelva a una versión anterior.',
        },
      ],
    },
  },
} satisfies Guide
