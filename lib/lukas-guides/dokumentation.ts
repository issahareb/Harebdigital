import type { Guide } from './types'

const repo = 'https://github.com/issahareb/Lukas_autonom'

export default {
  slug: 'dokumentation',
  related: ['n8n', 'selbst-hosten', 'unternehmen', 'benchmarks'],
  sources: [
    { href: repo + '/blob/main/docs/README.md', label: 'GitHub · Docs' },
    { href: repo + '#try-a-checkout', label: 'GitHub · Quick start' },
    { href: repo + '/blob/main/scripts/approval-demo/README.md', label: 'Demo · Checkout' },
    { href: repo + '/blob/main/docs/engineering/RESEARCH.md', label: 'Personal · /research' },
    { href: repo + '/blob/main/docs/engineering/CONNECTOR-CONTRACTS.md', label: 'MCP · Connector permissions' },
    { href: repo + '#license', label: 'AGPL-3.0-only · Apache-2.0' },
  ],
  content: {
    de: {
      label: 'Dokumentation',
      title: 'L.U.K.A.S. Dokumentation – Freigaben, Recherche und MCP',
      description: 'Teste eine Freigabe in L.U.K.A.S. ohne Modellschlüssel. Prüfe, welche Quellen Lukas gelesen hat und auf welche MCP-Werkzeuge er zugreifen darf.',
      h1: 'L.U.K.A.S. Dokumentation für den ersten Test',
      intro: 'Wie prüfst du, ob Lukas eine Entscheidung wirklich abwartet? Im öffentlichen GitHub-Projekt von Issa Hareb findest du eine lokale Demo mit einem fiktiven Shop. Für die Demo brauchst du weder ein Konto noch einen KI-Schlüssel oder Zahlungsdaten.',
      sections: [
        {
          heading: 'Die lokale Demo starten',
          text: 'Öffne eine frische Kopie des Projekts mit Node.js ab 22.21 und npm ab 10. Führe im Projektordner zuerst npm ci --no-audit --no-fund aus und danach npx playwright install chromium. Beide Schritte laden Software herunter. Starte npm run demo:approval und öffne die angezeigte Adresse auf demselben Rechner.',
        },
        {
          heading: 'Eine Bestellung ablehnen und einmal zulassen',
          text: 'Klicke auf „Request order“. Lukas schlägt ein Set Notizbücher für 49 € vor. Ein simuliertes „Ja“ im Chat lässt die Entscheidung offen. Prüfe über „Take over browser“ die Lieferdetails und lehne die Bestellung ab. Im Testshop müssen null Bestellungen stehen. Setze die Demo zurück und wiederhole den Versuch mit „Approve once“. Jetzt erwartest du genau eine Bestellung und einen Eintrag im Aktionsprotokoll.',
        },
        {
          heading: 'Quellen in Personal prüfen',
          text: 'Probiere in einem neuen Personal-Chat „/recherche Welche USB-C-Regeln gelten in der EU für Laptops? Vergleiche die Verordnung mit den Verbraucherhinweisen.“ Öffne die Quellenprüfung unter der Antwort. Unterscheide zwischen gelesenem Seitentext und einem bloßen Suchtreffer. Prüfe Zitate im Original. Der Befehl gilt für eine Nachricht und kann Modellkosten verursachen.',
        },
        {
          heading: 'Werkzeuge über MCP anbinden',
          text: 'Das Model Context Protocol (MCP) verbindet Lukas mit weiteren Diensten. In Personal startet eine neue externe Verbindung ohne erteilte Werkzeugrechte. Prüfe zuerst die Adresse und die Beschreibung des Werkzeugs. Erlaube für einen Lesetest nur die benötigte Abfrage. Kontrolliere die Zugriffsrechte separat von der Auswahl, welche Werkzeuge Lukas leicht finden kann.',
        },
        {
          heading: 'Welcher Code gehört zu welcher Lizenz?',
          text: 'Für die vollständige Anwendung und Enterprise nennt das Projekt AGPL-3.0-only. Für die separat nutzbaren Core-Module gilt Apache-2.0. Wenn du eigene Software auf den Modulen aufbaust, findest du im Lizenzabschnitt die Dateien für das jeweilige Paket.',
        },
      ],
    },
    en: {
      label: 'Documentation',
      title: 'L.U.K.A.S. documentation – approvals, research and MCP',
      description: 'Test a L.U.K.A.S. approval without a model key. Check which sources Lukas actually read and which MCP tools he has permission to use.',
      h1: 'L.U.K.A.S. documentation for your first test',
      intro: 'How do you check that Lukas really waits for a decision? The public GitHub project by Issa Hareb includes a local demo with a fictional shop. You can try it without an account, a model key or payment details.',
      sections: [
        {
          heading: 'Run the local demo',
          text: 'Use a fresh checkout with Node.js 22.21 or later and npm 10 or later. In the project folder run npm ci --no-audit --no-fund followed by npx playwright install chromium. Both commands download software. Run npm run demo:approval and open the address shown in your terminal on the same machine.',
        },
        {
          heading: 'Decline an order and approve it once',
          text: 'Select “Request order”. Lukas proposes a €49 set of notebooks. A simulated “yes” in chat leaves the decision pending. Use “Take over browser” to review the delivery details and decline the order. The test shop should show zero orders. Reset the demo and repeat with “Approve once”. You should now see exactly one order and one entry in the action ledger.',
        },
        {
          heading: 'Check sources in Personal',
          text: 'In a new Personal chat, try “/research Which EU rules apply to USB-C charging on laptops? Compare the regulation with the consumer guidance.” Open the source check below the reply. See which pages Lukas read and which links only appeared in search results. Verify quotations in the originals. The command applies to one message and can incur model charges.',
        },
        {
          heading: 'Connect tools over MCP',
          text: 'The Model Context Protocol (MCP) lets Lukas connect to other services. In Personal, a new remote connection starts with zero tool permissions. Review the address and tool description first. To test a read, allow just the query you need. Check access permissions separately from the picker that makes tools easier for Lukas to find.',
        },
        {
          heading: 'Which licence covers which code?',
          text: 'The project lists AGPL-3.0-only for the full application and Enterprise. The standalone Core modules use Apache-2.0. If you are building software with the modules, follow the links in the licence section to the files for each package.',
        },
      ],
    },
    es: {
      label: 'Documentación',
      title: 'Documentación de L.U.K.A.S. – permisos, fuentes y MCP',
      description: 'Prueba una autorización en L.U.K.A.S. sin clave de IA. Comprueba qué fuentes ha leído Lukas y qué herramientas de MCP tiene permiso para usar.',
      h1: 'Documentación de L.U.K.A.S. para tu primera prueba',
      intro: '¿Cómo compruebas que Lukas espera tu decisión? El proyecto público de Issa Hareb en GitHub incluye una demo local con una tienda ficticia. Puedes probarla sin cuenta, clave de IA ni datos de pago.',
      sections: [
        {
          heading: 'Inicia la demo local',
          text: 'Usa una copia nueva del proyecto con Node.js 22.21 o posterior y npm 10 o posterior. En la carpeta del proyecto ejecuta npm ci --no-audit --no-fund y después npx playwright install chromium. Ambos comandos descargan software. Ejecuta npm run demo:approval y abre la dirección que aparece en la terminal en ese mismo equipo.',
        },
        {
          heading: 'Rechaza un pedido y autorízalo una sola vez',
          text: 'Pulsa «Request order». Lukas propone un juego de cuadernos por 49 €. Un «sí» simulado en el chat deja la decisión pendiente. Abre «Take over browser», revisa los datos de entrega y rechaza el pedido. La tienda debe mostrar cero pedidos. Reinicia la demo y repite la prueba con «Approve once». Ahora debe aparecer un solo pedido y una entrada en el registro de acciones.',
        },
        {
          heading: 'Comprueba las fuentes en Personal',
          text: 'Abre un chat nuevo en Personal y prueba «/research ¿Qué normas de la UE se aplican a la carga por USB-C en portátiles? Compara el reglamento con las recomendaciones para consumidores». Abre la comprobación de fuentes bajo la respuesta. Distingue las páginas leídas de los enlaces que solo aparecieron en los resultados. Verifica las citas en el original. El comando se aplica a un mensaje y puede generar gastos de IA.',
        },
        {
          heading: 'Conecta herramientas mediante MCP',
          text: 'El protocolo de contexto de modelos (MCP) conecta a Lukas con otros servicios. En Personal, una conexión remota nueva empieza sin permisos para usar herramientas. Revisa primero la dirección y la descripción de la herramienta. Para una prueba de lectura autoriza solo la consulta necesaria. Revisa los permisos por separado del selector que facilita a Lukas encontrar las herramientas.',
        },
        {
          heading: '¿Qué licencia se aplica a cada parte del código?',
          text: 'El proyecto indica AGPL-3.0-only para la aplicación completa y Enterprise. Los módulos independientes de Core usan Apache-2.0. Si desarrollas tu propio programa con estos módulos, la sección de licencias enlaza los archivos de cada paquete.',
        },
      ],
    },
  },
} satisfies Guide
