import type { Guide } from './types'

export default {
  slug: 'openclaw-alternative',
  related: ['agentenvergleich', 'unternehmen', 'selbst-hosten', 'hermes-agent-vergleich', 'benchmarks'],
  sources: [
    { href: 'https://docs.openclaw.ai/concepts/multi-agent', label: 'OpenClaw · Multi-agent routing' },
    { href: 'https://docs.openclaw.ai/tools/exec-approvals', label: 'OpenClaw · Exec approvals' },
    { href: 'https://github.com/issahareb/Lukas_autonom#what-it-can-do', label: 'L.U.K.A.S. · Personal & Enterprise' },
    { href: 'https://github.com/issahareb/Lukas_autonom#try-a-checkout', label: 'L.U.K.A.S. · Checkout demo' },
  ],
  content: {
    de: {
      label: 'OpenClaw-Alternative',
      title: 'L.U.K.A.S. als OpenClaw-Alternative für dein Team',
      description: 'Vergleiche OpenClaw und L.U.K.A.S. an zwei Kundenanfragen. Prüfe, wie du Chats auf Agenten verteilst, Zugriffe eingrenzt und Freigaben testest.',
      h1: 'Wann passt L.U.K.A.S. als Alternative zu OpenClaw?',
      intro: 'Wenn du mehrere Chatkonten gezielt einzelnen Agenten zuordnen willst, sieh dir zuerst OpenClaw an. Wenn dein Team Kundenanfragen bis zur Freigabe einer Antwort begleiten möchte, lohnt sich ein Blick auf L.U.K.A.S. von Hareb Digital.',
      sections: [
        {
          heading: 'Welcher Agent bekommt die Nachricht?',
          text: 'Bei OpenClaw kannst du in einem Gateway etwa die Chats eines Kontos dem Vertrieb und die eines zweiten dem Support zuweisen. Jeder Agent hat einen eigenen Verlauf und Arbeitsbereich. Wenn Agenten bestimmte Dateien nicht lesen dürfen, prüfe zusätzlich die Sandbox und die Werkzeugrechte.',
        },
        {
          heading: 'Wer darf die Antwort vorbereiten und absenden?',
          text: 'Lukas kann eine Anfrage aus einem Website-Chat oder einem angebundenen Telefonat als Entwurf zur Prüfung vorlegen. In L.U.K.A.S. Enterprise legst du Rollen und Dokumentzugriffe fest. Für einen Einzelplatz auf deinem eigenen Server gibt es Personal. Prüfe vor dem ersten Versand, welche Freigabe für das verbundene Werkzeug gilt.',
        },
        {
          heading: 'Teste eine Retoure und eine Preisanfrage',
          text: 'Gib beiden Systemen dieselben zwei fiktiven Anfragen mit je einer eigenen Vorgangsnummer. Nur der Vertrieb darf die interne Preisliste lesen. Prüfe, wo die Nachrichten landen, welche Quellen der Support öffnen kann und ob nach einer abgelehnten Freigabe im Testpostfach wirklich keine Nachricht ankommt. Halte die Konfiguration und jeden manuellen Eingriff fest.',
        },
        {
          heading: 'Was belegt eine Freigabe?',
          text: 'In der lokalen Lukas-Demo kannst du eine Testbestellung ablehnen und im Shop prüfen, ob der Zähler bei null bleibt. Die hier verlinkte OpenClaw-Funktion prüft Shell-Befehle auf dem jeweiligen Rechner. Für einen Vergleich des E-Mail-Versands brauchst du in beiden Systemen denselben Versandweg mit einem Testpostfach.',
        },
      ],
      table: {
        columns: ['Entscheidung', 'OpenClaw', 'L.U.K.A.S.'],
        rows: [
          ['Aufgaben verteilen', 'Konten oder Unterhaltungen einem Agenten zuordnen', 'Teilaufgaben an spezialisierte Agenten übergeben'],
          ['Zugriff prüfen', 'Arbeitsbereiche, Sandbox und Werkzeugrechte', 'Rollen und Dokumentrechte in Enterprise'],
          ['Freigabe ausprobieren', 'Befehl auf dem Gateway oder einem verbundenen Rechner', 'Fiktive Bestellung im lokalen Testshop'],
        ],
      },
    },
    en: {
      label: 'OpenClaw alternative',
      title: 'L.U.K.A.S. as an OpenClaw alternative for your team',
      description: 'Compare OpenClaw and L.U.K.A.S. with two customer requests. Check how agents handle incoming chats, document access and approval before sending a reply.',
      h1: 'When is L.U.K.A.S. a good alternative to OpenClaw?',
      intro: 'If you want to route several chat accounts to different agents, start with OpenClaw. If your team needs to follow a customer request through to approval of a reply, take a look at L.U.K.A.S. by Hareb Digital.',
      sections: [
        {
          heading: 'Which agent gets the message?',
          text: 'With one OpenClaw gateway you can route chats from one account to sales and another to support. Each agent has its own history and workspace. If certain files need to stay out of reach, check the sandbox and tool permissions too.',
        },
        {
          heading: 'Who can draft and send the reply?',
          text: 'Lukas can draft a reply for review after a website chat or a call through a connected phone service. L.U.K.A.S. Enterprise lets you set roles and document permissions. Personal is for one person on a server they control. Before sending your first reply, check which approval rule applies to the connected tool.',
        },
        {
          heading: 'Test a return and a pricing enquiry',
          text: 'Give both systems the same two fictional requests with distinct case numbers. Only sales may read the internal price list. Check where each message lands, which sources support can open and whether the test inbox stays empty when you reject the send request. Record your settings and each manual intervention.',
        },
        {
          heading: 'What does an approval test prove?',
          text: 'In the local Lukas demo, decline a test order and check that the shop still shows zero orders. The OpenClaw feature linked below checks shell commands on the machine that runs them. To compare email approvals, use the same delivery service and a test mailbox in both setups.',
        },
      ],
      table: {
        columns: ['Decision', 'OpenClaw', 'L.U.K.A.S.'],
        rows: [
          ['Assign work', 'Route accounts or conversations to an agent', 'Delegate parts of a task to specialists'],
          ['Check access', 'Workspaces, sandbox and tool permissions', 'Roles and document permissions in Enterprise'],
          ['Try an approval', 'Command on the gateway or a connected machine', 'Fictional order in the local test shop'],
        ],
      },
    },
    es: {
      label: 'Alternativa a OpenClaw',
      title: 'L.U.K.A.S. como alternativa a OpenClaw para tu equipo',
      description: 'Compara OpenClaw y L.U.K.A.S. con dos consultas de clientes. Comprueba cómo asignan los chats, limitan el acceso y gestionan el envío de respuestas.',
      h1: '¿Cuándo conviene elegir L.U.K.A.S. como alternativa a OpenClaw?',
      intro: 'Si quieres asignar varias cuentas de chat a distintos agentes, empieza por OpenClaw. Si tu equipo necesita seguir cada consulta hasta que alguien apruebe la respuesta, merece la pena probar L.U.K.A.S. de Hareb Digital.',
      sections: [
        {
          heading: '¿Qué agente recibe el mensaje?',
          text: 'Con una sola pasarela de OpenClaw puedes dirigir los chats de una cuenta a ventas y los de otra a soporte. Cada agente tiene su propio historial y espacio de trabajo. Si hay archivos a los que no debe acceder, revisa también el entorno aislado y los permisos de las herramientas.',
        },
        {
          heading: '¿Quién puede redactar y enviar la respuesta?',
          text: 'Lukas puede preparar un borrador para su revisión tras un chat en la web o una llamada a través de un servicio de telefonía conectado. En L.U.K.A.S. Enterprise defines los roles y el acceso a documentos. Personal es para una persona con su propio servidor. Antes del primer envío, comprueba qué autorización exige la herramienta conectada.',
        },
        {
          heading: 'Prueba una devolución y una consulta de precios',
          text: 'Da a ambos sistemas las mismas dos consultas ficticias, cada una con su propio número de referencia. Solo ventas puede leer la tarifa interna. Comprueba adónde llega cada mensaje, qué fuentes puede abrir el equipo de soporte y si el buzón de prueba queda vacío cuando rechazas el envío. Anota la configuración y cada intervención manual.',
        },
        {
          heading: '¿Qué demuestra una prueba de autorización?',
          text: 'En la demo local de Lukas puedes rechazar un pedido ficticio y comprobar que la tienda sigue mostrando cero pedidos. La función de OpenClaw que enlazamos aquí comprueba comandos de terminal en el equipo que los ejecuta. Para comparar la autorización de correos, utiliza el mismo servicio de envío y un buzón de prueba en ambos sistemas.',
        },
      ],
      table: {
        columns: ['Decisión', 'OpenClaw', 'L.U.K.A.S.'],
        rows: [
          ['Asignar trabajo', 'Dirigir cuentas o conversaciones a un agente', 'Delegar partes de una tarea en especialistas'],
          ['Revisar el acceso', 'Espacios de trabajo, entorno aislado y permisos de herramientas', 'Roles y permisos de documentos en Enterprise'],
          ['Probar una autorización', 'Comando en la pasarela o en un equipo conectado', 'Pedido ficticio en la tienda de prueba local'],
        ],
      },
    },
  },
} satisfies Guide
