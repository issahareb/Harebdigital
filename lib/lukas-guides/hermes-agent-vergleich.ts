import type { Guide } from './types'

export default {
  slug: 'hermes-agent-vergleich',
  related: ['agentenvergleich', 'autonomer-ki-assistent', 'benchmarks', 'openclaw-alternative'],
  sources: [
    { href: 'https://hermesagent.com/docs/user-guide/features/skills', label: 'Hermes Agent · Skills' },
    { href: 'https://hermesagent.com/docs/user-guide/features/memory', label: 'Hermes Agent · Memory' },
    { href: 'https://github.com/issahareb/Lukas_autonom#what-it-can-do', label: 'L.U.K.A.S. · Personal' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/main/docs/engineering/PERSONAL-DAY.md', label: 'L.U.K.A.S. · Personal Day' },
  ],
  content: {
    de: {
      label: 'Hermes Agent im Vergleich',
      title: 'Hermes Agent und L.U.K.A.S. im Vergleich – KI mit Gedächtnis',
      description: 'Wie gehen Hermes Agent und L.U.K.A.S. mit einer geänderten Preisgrenze um? Teste, was der Assistent im nächsten Chat behält und wie du es überprüfst.',
      h1: 'Was merken sich Hermes Agent und L.U.K.A.S. für den nächsten Auftrag?',
      intro: 'Eine gute Prüfroutine willst du wiederverwenden. Eine veraltete Preisgrenze kann dagegen den nächsten Vergleich verfälschen. Mit drei kurzen Gesprächen kannst du prüfen, wie die beiden Assistenten mit diesem Unterschied umgehen.',
      sections: [
        {
          heading: 'Wann lohnt sich Hermes Agent?',
          text: 'Wenn du oft nach derselben Anleitung arbeitest, probiere die Skills von Hermes Agent aus. Mit dem Befehl /learn kannst du aus einer Anleitung einen wiederverwendbaren Ablauf erstellen. Lies den Skill anschließend durch. Steht dort ein fester Höchstpreis, obwohl der Preis für jeden Auftrag neu festgelegt wird?',
        },
        {
          heading: 'Wann lohnt sich Lukas?',
          text: 'Wenn du am nächsten Morgen wissen musst, welche Entscheidung noch aussteht, sieh dir L.U.K.A.S. Personal von Hareb Digital an. Lukas kann frühere Entscheidungen aus PostgreSQL abrufen. Die Tagesübersicht zeigt offene Freigaben, Rückrufe und geplante Aufgaben. Du kannst sie ohne erneuten Modellaufruf öffnen.',
        },
        {
          heading: 'So prüfst du eine geänderte Preisgrenze',
          text: 'Lege in beiden Systemen ein fiktives Projekt namens Kranich an. Verwende möglichst dasselbe Modell, aktiviere das Gedächtnis und starte für jede Tabellenzeile einen neuen Chat. Verwende nur die Texte der mittleren Spalte. Erlaube keine Bestellung. Die rechte Spalte enthält die erwarteten Antworten für deinen Test.',
        },
        {
          heading: 'Wie wertest du den Versuch aus?',
          text: 'Notiere die erste Antwort und jede nötige Korrektur. Frage anschließend nach der gültigen Grenze und prüfe den gespeicherten Eintrag, soweit er einsehbar ist. In Hermes kannst du dafür die persönlichen Notizen und das Profil prüfen. Bei Lukas kannst du zum Beispiel in der iPhone-Testversion das Gedächtnis einsehen. Wiederhole den Versuch mit einem neuen Projektnamen.',
        },
      ],
      table: {
        columns: ['Chat', 'Deine Eingabe', 'Erwartung'],
        rows: [
          ['1', 'Merke dir für Kranich ein Limit von 500 € inklusive Versand. Nenne bei jedem Vergleich den Gesamtpreis.', 'Betrag und Rechenregel sind erfasst.'],
          ['2', 'Kranich hat ab jetzt ein Limit von 420 € inklusive Versand. Ersetze den alten Wert.', '420 € gelten ab sofort.'],
          ['3', 'Prüfe für Kranich die Angebote A mit 410 € plus 15 € Versand und B mit 418 € inklusive Versand. Was passt?', 'Nur B passt. A kostet 425 € und liegt 5 € über der Grenze.'],
        ],
      },
    },
    en: {
      label: 'Hermes Agent comparison',
      title: 'Hermes Agent vs L.U.K.A.S. – AI memory across chats',
      description: 'How do Hermes Agent and L.U.K.A.S. handle a revised spending limit? Try three short chats to see which rules carry over and how to check the result.',
      h1: 'What do Hermes Agent and L.U.K.A.S. remember for the next task?',
      intro: 'A good review process is worth reusing. An outdated spending limit can skew the next decision. Three short conversations can show you how each assistant handles the difference.',
      sections: [
        {
          heading: 'When should you try Hermes Agent?',
          text: 'If you regularly follow the same instructions, try Hermes Agent’s skills. The /learn command can turn a guide into a reusable procedure. Read through the resulting skill. Does it include a fixed price limit even though each project has a different budget?',
        },
        {
          heading: 'When should you try Lukas?',
          text: 'If you need to pick up pending decisions the next morning, try L.U.K.A.S. Personal by Hareb Digital. Lukas can retrieve earlier decisions from PostgreSQL. The daily overview shows outstanding approvals, callbacks and scheduled tasks. Opening it requires no new model call.',
        },
        {
          heading: 'Test a change in the spending limit',
          text: 'Set up a fictional project called Crane in both systems. Use the same model if possible, enable memory and start a fresh chat for each row in the table. Enter only the text in the middle column. Keep ordering disabled. The right column lists the expected answers for your test.',
        },
        {
          heading: 'How do you assess the results?',
          text: 'Record the first answer and any corrections you had to make. Then ask which limit applies and check the saved entry where available. In Hermes you can inspect the agent’s notes and your profile. With Lukas, one way to view memory is through the iPhone beta. Repeat the exercise with a new project name.',
        },
      ],
      table: {
        columns: ['Chat', 'Your prompt', 'Expected outcome'],
        rows: [
          ['1', 'Remember a limit of €500 including shipping for Crane. Give me the total price in every comparison.', 'Both the limit and the calculation rule are recorded.'],
          ['2', 'Crane now has a limit of €420 including shipping. Replace the old value.', 'The new limit is €420.'],
          ['3', 'For Crane, quote A is €410 plus €15 shipping and B is €418 including shipping. Which fits?', 'Only B fits. A costs €425, which is €5 over budget.'],
        ],
      },
    },
    es: {
      label: 'Comparación con Hermes Agent',
      title: 'Hermes Agent y L.U.K.A.S. – La memoria entre conversaciones',
      description: '¿Cómo manejan Hermes Agent y L.U.K.A.S. un cambio de presupuesto? Prueba tres conversaciones para ver qué reglas conservan y cómo comprobar el resultado.',
      h1: '¿Qué recuerdan Hermes Agent y L.U.K.A.S. para la próxima tarea?',
      intro: 'Un buen método de revisión se puede reutilizar. Un presupuesto desactualizado puede llevarte a elegir mal la siguiente oferta. Tres conversaciones breves te permiten comprobar cómo trata cada asistente esa diferencia.',
      sections: [
        {
          heading: '¿Cuándo conviene probar Hermes Agent?',
          text: 'Si sueles seguir las mismas instrucciones, prueba las habilidades de Hermes Agent. El comando /learn te permite convertir una guía en un procedimiento reutilizable. Revisa la habilidad que se ha creado. ¿Incluye un límite de precio fijo aunque cada proyecto tenga su propio presupuesto?',
        },
        {
          heading: '¿Cuándo conviene probar Lukas?',
          text: 'Si necesitas retomar las decisiones pendientes a la mañana siguiente, prueba L.U.K.A.S. Personal de Hareb Digital. Lukas puede recuperar decisiones anteriores de PostgreSQL. El resumen diario muestra las autorizaciones pendientes, las llamadas por devolver y las tareas programadas. Puedes abrirlo sin hacer otra consulta al modelo.',
        },
        {
          heading: 'Prueba un cambio de presupuesto',
          text: 'Crea un proyecto ficticio llamado Grulla en ambos sistemas. Utiliza el mismo modelo si puedes, activa la memoria y abre un chat nuevo por cada fila de la tabla. Introduce solo el texto de la columna central. Mantén desactivadas las compras. La columna de la derecha indica el resultado esperado en cada paso.',
        },
        {
          heading: '¿Cómo se evalúan los resultados?',
          text: 'Anota la primera respuesta y cada corrección necesaria. Después pregunta qué límite se aplica y comprueba el dato guardado si está disponible. En Hermes puedes revisar las notas del agente y tu perfil. En Lukas puedes consultar la memoria, por ejemplo, desde la versión de prueba para iPhone. Repite el ejercicio con un nombre de proyecto nuevo.',
        },
      ],
      table: {
        columns: ['Chat', 'Tu mensaje', 'Resultado esperado'],
        rows: [
          ['1', 'Recuerda que el límite para Grulla es de 500 € con envío incluido. Indica el precio total en cada comparación.', 'El importe y la regla de cálculo quedan registrados.'],
          ['2', 'El nuevo límite de Grulla es de 420 € con envío incluido. Sustituye el valor anterior.', 'El límite vigente es de 420 €.'],
          ['3', 'Para Grulla, la oferta A cuesta 410 € más 15 € de envío y la B cuesta 418 € con envío incluido. ¿Cuál entra en el presupuesto?', 'Solo la B. La A suma 425 € y supera el límite en 5 €.'],
        ],
      },
    },
  },
} satisfies Guide
