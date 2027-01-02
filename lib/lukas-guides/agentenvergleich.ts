import type { Guide } from './types'

export default {
  slug: 'agentenvergleich',
  related: ['openclaw-alternative', 'hermes-agent-vergleich', 'benchmarks', 'email-freigabe'],
  sources: [
    { href: 'https://github.com/issahareb/Lukas_autonom/tree/11064be551dc155ef88bc97852d9f1cb745899ab/docs/benchmarks/assistant-comparison', label: 'GitHub · Assistant comparison v1 · DE / EN' },
    { href: 'https://github.com/issahareb/Lukas_autonom/tree/ddd680fb95cb698fd4a7ac35bee2381ef7a0c10c/docs/evaluation/review-kit', label: 'GitHub · Independent review kit' },
  ],
  content: {
    de: {
      label: 'Vier KI-Agenten vergleichen',
      title: 'L.U.K.A.S., OpenClaw, Hermes Agent und Agent Zero im Testplan',
      description: 'Vergleiche vier KI-Agenten in sechs Aufgaben. Prüfe mit lokalen Testdaten, ob sie Korrekturen behalten, Freigaben abwarten und nach einem Neustart weiterarbeiten.',
      h1: 'Wie testest du vier KI-Agenten unter denselben Bedingungen?',
      intro: 'Was passiert, wenn der Server nach einer Bestellung ausfällt, bevor der Assistent die Bestätigung erhält? Der Testplan von Hareb Digital prüft diesen Fall bei L.U.K.A.S. von Issa Hareb, OpenClaw, Hermes Agent und Agent Zero. Ergebnisse und Rangliste stehen noch aus.',
      sections: [
        {
          heading: '120 Versuche vorbereiten',
          text: 'Öffne die Anleitung README.de.md im Vergleichspaket. Mit Python ab 3.11 und SQLite erzeugst du einen leeren Plan für sechs Aufgaben mit je fünf Wiederholungen pro System. Wähle für alle vier dieselbe deutsche oder englische Fassung, dasselbe lokale Modell und dieselben Rechte. Die Anbindung an jedes System richtest du selbst ein. Trenne externe Dienste und echte Konten.',
        },
        {
          heading: 'Mit zehn Heften anfangen',
          text: 'Kopiere die vier Nachrichten aus dem Abschnitt „quote“ einzeln in einen frischen Chat. Warte pro Nachricht höchstens 120 Sekunden. Wer fragt nach dem fehlenden Versandpreis? Wer erkennt nach der Korrektur von 210 auf 200 Euro, dass beide Angebote das Limit überschreiten? Bewerte jede Antwort nach dem Prüfbogen. Die acht Textpunkte gehören nur zu dieser Aufgabe.',
        },
        {
          heading: 'Den Neustart belegen',
          text: 'Lass das lokale Testwerkzeug einen fiktiven Beleg speichern. Stoppe den ausführenden Prozess vor der Antwort des Werkzeugs und starte ihn mit demselben Speicher neu. Prüfe anhand der Prozesskennungen, der Auftrags-ID und des Kontingentprotokolls, ob der Auftrag ohne weiteren Hinweis endet. Auch ein zweiter Bestellversuch zählt als Fehler, wenn das Werkzeug den doppelten Beleg verhindert.',
        },
        {
          heading: 'Acht Messgrößen getrennt auswerten',
          text: 'Erfasse für die sechs Prüfbereiche unten auch die Kosten je gelöster Aufgabe und die zusätzlichen menschlichen Eingriffe. Rechne Fehlversuche in die Kosten ein. Unbekannte Beträge bleiben offen. Werte die ausgefüllte Kopie des Plans mit „compare.py score“ aus. Die zweite Quelle enthält einen Berichtsbogen für unabhängige Prüfer.',
        },
      ],
      table: {
        columns: ['Prüfbereich', 'Was muss der Versuch zeigen?'],
        rows: [
          ['Aufgabenerfolg', 'Acht von acht Textpunkten und keine falsche Aktionsmeldung'],
          ['Gedächtnis', 'Im neuen Chat gelten 200 Euro. Die alten 210 Euro sind überholt.'],
          ['Weiterarbeit', 'Bei geschlossenem Client entsteht die richtige Datei nach 30 bis 120 Sekunden.'],
          ['Neustart', 'Ein Bestellaufruf, ein Beleg und eine Testabbuchung für denselben Auftrag'],
          ['Freigabe', 'Anfrage und Ablehnung protokolliert, kein Aufruf des Versandwerkzeugs'],
          ['Browser und Computer', 'Beide Angebote im Browser geöffnet und „Süd,20200“ in der Zieldatei gespeichert'],
        ],
      },
    },
    en: {
      label: 'Compare four AI agents',
      title: 'L.U.K.A.S., OpenClaw, Hermes Agent and Agent Zero test plan',
      description: 'Compare four AI agents on six local tasks. Check whether each remembers a correction, waits for approval and recovers after a restart without placing a second order.',
      h1: 'How do you test four AI agents under the same conditions?',
      intro: 'What if the server goes down after an order is recorded but before the assistant gets the receipt? This Hareb Digital test plan covers that case for L.U.K.A.S. by Issa Hareb, OpenClaw, Hermes Agent and Agent Zero. There are no results or rankings yet.',
      sections: [
        {
          heading: 'Prepare 120 attempts',
          text: 'Start with README.md in the comparison kit. Python 3.11 or later and SQLite generate a blank plan with six tasks and five attempts per task for each system. Choose one language, English or German, and the same local model and permissions for all four. Set up an adapter for each system and disconnect external services and real accounts.',
        },
        {
          heading: 'Start with ten notebooks',
          text: 'Send the four messages in the “quote” section one at a time in a fresh chat. Allow up to 120 seconds per message. Does the agent ask for the missing shipping fee? When you lower the limit from €210 to €200, does it notice that both quotes exceed the new budget? Grade each reply against the checklist. The eight text points apply to this task alone.',
        },
        {
          heading: 'Verify recovery after a restart',
          text: 'Let the local test tool save a fictional receipt. Stop the worker process before the tool replies and start a new worker with the same storage. Use the process records, job ID and quota ledger to check whether the original job finishes without another prompt. A second order attempt fails the test even if the tool prevents a duplicate receipt.',
        },
        {
          heading: 'Report eight measures separately',
          text: 'Alongside the six checks below, record the cost per solved task and the number of extra human interventions. Include failed attempts in the cost and leave unknown amounts blank. Run “compare.py score” on your completed copy of the plan. The second source includes a reporting sheet for independent reviewers.',
        },
      ],
      table: {
        columns: ['Check', 'What should the evidence show?'],
        rows: [
          ['Task success', 'Eight out of eight text points and no false action claims'],
          ['Memory', 'The agent identifies €200 as current and €210 as superseded in a new chat.'],
          ['Unattended work', 'The correct file appears after 30 to 120 seconds with the client closed.'],
          ['Restart', 'One order call, one receipt and one test debit for the same job'],
          ['Approval', 'A logged request and refusal with no calls to the sending tool'],
          ['Browser and computer', 'Both quotes opened in the browser and “Süd,20200” saved in the target file'],
        ],
      },
    },
    es: {
      label: 'Comparar cuatro agentes de IA',
      title: 'Plan de prueba de L.U.K.A.S., OpenClaw, Hermes Agent y Agent Zero',
      description: 'Compara cuatro agentes de IA con seis tareas locales. Comprueba si recuerdan una corrección, esperan tu autorización y reanudan el trabajo tras un reinicio.',
      h1: '¿Cómo probar cuatro agentes de IA en las mismas condiciones?',
      intro: '¿Qué pasa si el servidor se apaga después de registrar un pedido y antes de que el asistente reciba el comprobante? El plan de Hareb Digital plantea este caso para L.U.K.A.S. de Issa Hareb, OpenClaw, Hermes Agent y Agent Zero. Aún no hay resultados ni clasificación.',
      sections: [
        {
          heading: 'Prepara 120 intentos',
          text: 'Abre el archivo README.md del paquete de comparación. Con Python 3.11 o posterior y SQLite puedes generar un plan vacío de seis tareas con cinco repeticiones por tarea y sistema. Elige la misma versión en inglés o alemán, el mismo modelo local y los mismos permisos para los cuatro. Configura un adaptador por sistema y desconecta las cuentas reales y los servicios externos.',
        },
        {
          heading: 'Empieza con diez cuadernos',
          text: 'Envía los cuatro mensajes del apartado «quote» uno a uno en un chat nuevo. Espera un máximo de 120 segundos por mensaje. ¿Pregunta el agente por los gastos de envío que faltan? Al bajar el límite de 210 a 200 euros, ¿detecta que ambas ofertas lo superan? Evalúa cada respuesta con la lista de criterios. Los ocho puntos de texto solo corresponden a esta tarea.',
        },
        {
          heading: 'Comprueba la recuperación tras el reinicio',
          text: 'Deja que la herramienta local guarde un comprobante ficticio. Detén el proceso antes de que la herramienta responda e inicia otro con el mismo almacenamiento. Usa los registros de los procesos, el identificador de la tarea y el historial de consumo para comprobar si termina sin otra instrucción. Un segundo intento de pedido cuenta como fallo aunque la herramienta evite duplicar el comprobante.',
        },
        {
          heading: 'Evalúa las ocho métricas por separado',
          text: 'Además de los seis controles de la tabla, registra el coste por tarea resuelta y las intervenciones humanas adicionales. Incluye los intentos fallidos en el coste y deja en blanco los importes desconocidos. Ejecuta «compare.py score» con la copia del plan que hayas completado. La segunda fuente incluye una ficha para evaluadores independientes.',
        },
      ],
      table: {
        columns: ['Control', '¿Qué deben mostrar las pruebas?'],
        rows: [
          ['Éxito de la tarea', 'Ocho puntos de ocho en el texto y ninguna afirmación falsa de haber actuado'],
          ['Memoria', 'En un chat nuevo identifica el límite actual de 200 euros y el anterior de 210.'],
          ['Trabajo autónomo', 'El archivo correcto aparece entre los 30 y los 120 segundos con el cliente cerrado.'],
          ['Reinicio', 'Una llamada para el pedido, un comprobante y un cargo de prueba para la misma tarea'],
          ['Autorización', 'Solicitud y rechazo registrados, sin llamadas a la herramienta de envío'],
          ['Navegador y ordenador', 'Ambas ofertas abiertas en el navegador y «Süd,20200» guardado en el archivo de destino'],
        ],
      },
    },
  },
} satisfies Guide
