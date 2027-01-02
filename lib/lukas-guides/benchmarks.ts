import type { Guide } from './types'

const repo = 'https://github.com/issahareb/Lukas_autonom'

export default {
  slug: 'benchmarks',
  related: ['hermes-agent-vergleich', 'openclaw-alternative', 'unternehmen'],
  sources: [
    { href: repo + '/tree/main/docs/benchmarks/wildclaw-glm5-2026-12-21', label: 'WildClawBench · GLM-5' },
    { href: repo + '/blob/fe3de634ed4b209eec1599a4e96841c03e321be7/docs/benchmarks/wildclaw-glm5-2026-12-21/results.csv', label: 'WildClawBench · results.csv' },
    { href: 'https://github.com/InternLM/WildClawBench/issues/68', label: 'WildClawBench · #68' },
    { href: repo + '/blob/main/docs/evaluation/START.de.md', label: 'GitHub · START.de.md' },
    { href: repo + '/blob/main/docs/evaluation/START.md', label: 'GitHub · START.md' },
    { href: repo + '/tree/main/docs/benchmarks', label: 'GitHub · Benchmarks' },
  ],
  content: {
    de: {
      label: 'Benchmarks und Testdaten',
      title: 'L.U.K.A.S. im Test – Benchmarks, Daten und Grenzen',
      description: 'Was bedeuten 48,435 % bei WildClawBench? Prüfe die Messwerte von Hareb Digital, lade den Vergleichsfall herunter und teste KI-Assistenten selbst.',
      h1: 'Was sagen die Benchmarks über Lukas aus?',
      intro: 'Hareb Digital hat L.U.K.A.S. mit GLM-5 im dritten Durchlauf auf 60 Aufgaben getestet. WildClawBench vergibt auch Teilpunkte. Die erreichten 29,0611 von 60 Punkten ergeben im Mittel 48,435 %. Aus diesem Wert kannst du keine Erfolgsquote für deine Kundenanfragen ableiten.',
      sections: [
        { heading: 'Welche Versuche zählen?', text: 'In der CSV-Datei findest du sieben Aufgaben mit voller Punktzahl, 41 mit Teilpunkten und zwölf mit null Punkten. Drei davon liefen ins Zeitlimit. Die Suche und zusätzliche Medienwerkzeuge waren verfügbar. Für die Tonbewertung einer Aufgabe kam ein Ersatzmodell zum Einsatz. Im verlinkten Bericht stehen die technischen Wiederholungen und die Einzelwerte.' },
        { heading: 'Wer hat das überprüft?', text: 'Das Ergebnis stammt vom Entwickler. Die Anfrage zur unabhängigen Prüfung findest du unter WildClawBench #68. Sie dokumentiert die Abweichungen vom ursprünglichen Aufbau. Eine Anfrage ist noch keine Bestätigung oder offizielle Platzierung.' },
        { heading: 'Wie testest du deinen eigenen Fall?', text: 'Lade den Vergleichsfall herunter und gib jedem Assistenten dieselben fiktiven Angebote. Ändere das Budget und lehne die Aktion ab. Protokolliere auch Fehlversuche. Verwende für einen direkten Vergleich dasselbe Modell, dieselben Werkzeuge und dasselbe Zeitlimit. Halte jede Abweichung fest.' },
        { heading: 'Was kannst du ohne Modell prüfen?', text: 'Der separate Kurztest in START.de.md prüft mit synthetischen Konten, ob Rechte greifen, Korrekturen wieder auffindbar sind und sich die Datenbank wiederherstellen lässt. Er erfordert keinen Modellschlüssel. Für die Qualität frei formulierter Antworten brauchst du einen eigenen Test mit einem Modell.' },
      ],
    },
    en: {
      label: 'Benchmarks and test data',
      title: 'Testing L.U.K.A.S. – benchmarks, data and limitations',
      description: 'What does 48.435% on WildClawBench mean? Inspect the figures from Hareb Digital and download a sample case to run your own AI assistant comparison.',
      h1: 'What do the benchmarks tell you about Lukas?',
      intro: 'Hareb Digital tested L.U.K.A.S. with GLM-5 on 60 tasks in its third run. WildClawBench awards partial credit. The total of 29.0611 points out of 60 gives a mean score of 48.435%. It cannot predict how many of your customer requests Lukas will resolve.',
      sections: [
        { heading: 'Which attempts count?', text: 'The CSV lists seven tasks with full credit, 41 with partial credit and twelve with zero points. Three of the zeros were timeouts. The agent had search and additional media tools. One task used a substitute model to grade audio. The report lists technical retries and individual scores.' },
        { heading: 'Who checked the result?', text: 'The developer reported the result. WildClawBench issue #68 requests an independent review and records differences from the original setup. A request alone establishes neither independent validation nor an official ranking.' },
        { heading: 'How do you test your own workflow?', text: 'Download the comparison case and give each assistant the same fictional quotes. Change the budget and decline the action. Record failed attempts too. Use the same model, tools and time limit for a direct comparison. Document every difference.' },
        { heading: 'What can you check without a model?', text: 'The separate quick test in START.md uses synthetic accounts to check permissions, retrieval of corrections and database recovery. It requires no model key. To assess the quality of free-form replies, run a separate test with a model.' },
      ],
    },
    es: {
      label: 'Resultados y datos de prueba',
      title: 'L.U.K.A.S. a prueba – resultados, datos y límites',
      description: '¿Qué significa un 48,435 % en WildClawBench? Revisa los datos de Hareb Digital y descarga un caso de prueba para comparar asistentes de IA.',
      h1: '¿Qué demuestran las pruebas de Lukas?',
      intro: 'Hareb Digital evaluó L.U.K.A.S. con GLM-5 en 60 tareas durante la tercera ejecución. WildClawBench concede puntos parciales. Los 29,0611 puntos sobre 60 equivalen a una media del 48,435 %. Este dato no permite prever cuántas consultas de tus clientes resolverá Lukas.',
      sections: [
        { heading: '¿Qué intentos se incluyen?', text: 'El archivo CSV contiene siete tareas con puntuación completa, 41 con puntuación parcial y doce con cero puntos. En tres se agotó el tiempo. El agente disponía de búsqueda y herramientas multimedia adicionales. En una tarea se utilizó otro modelo para evaluar el audio. El informe detalla las repeticiones técnicas y los resultados individuales.' },
        { heading: '¿Quién verificó los resultados?', text: 'El desarrollador publicó el resultado. La solicitud de revisión independiente figura en WildClawBench, en el número 68, y detalla las diferencias con la configuración original. La solicitud por sí sola no acredita una validación independiente ni una posición oficial.' },
        { heading: '¿Cómo puedes probar tu propio proceso?', text: 'Descarga el caso de prueba y entrega los mismos presupuestos ficticios a cada asistente. Cambia el límite y rechaza la acción. Registra también los fallos. Utiliza el mismo modelo, las mismas herramientas y el mismo tiempo límite. Anota cualquier diferencia.' },
        { heading: '¿Qué puedes comprobar sin un modelo?', text: 'La prueba breve de START.md utiliza cuentas ficticias para verificar permisos, recuperar correcciones y restaurar la base de datos. No requiere una clave de modelo. Para evaluar la calidad de las respuestas libres necesitas otra prueba con un modelo.' },
      ],
    },
  },
} satisfies Guide
