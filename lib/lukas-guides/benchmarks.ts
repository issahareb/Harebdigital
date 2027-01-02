import type { Guide } from './types'

const repo = 'https://github.com/issahareb/Lukas_autonom'

const snapshot = repo + '/blob/fe3de634ed4b209eec1599a4e96841c03e321be7/'
const records = [
  { href: snapshot + 'docs/benchmarks/README.md', de: 'Messverfahren und Grenzen der Eigenmessung', en: 'Methods and limits of first-party testing' },
  { href: snapshot + 'docs/benchmarks/claw-swe-xhigh-2026-12-19/README.md', de: 'Claw-SWE-Bench · Versuchsaufbau und Nachprüfungen', en: 'Claw-SWE-Bench · protocol and rechecks' },
  { href: snapshot + 'docs/benchmarks/claw-swe-xhigh-2026-12-19/results.csv', de: '350 Einzelwerte · CSV', en: '350 task records · CSV' },
  { href: snapshot + 'artifacts/api-server/bench/swe/claw/results/lukas-v3-350-1.md', de: 'Adaptiver Lauf · Bericht zur Unterbrechung', en: 'Adaptive run · interruption report' },
  { href: snapshot + 'docs/benchmark-costs.md', de: 'Modellgebühren und Referenzpreise', en: 'Model charges and reference prices' },
  { href: snapshot + 'docs/benchmarks/wildclaw-glm5-2026-12-21/README.md', de: 'WildClawBench · dritter Lauf mit GLM-5', en: 'WildClawBench · third GLM-5 run' },
  { href: snapshot + 'docs/benchmarks/wildclaw-glm5-2026-12-21/results.csv', de: '60 Aufgaben mit Teilpunkten · CSV', en: '60 tasks with partial credit · CSV' },
  { href: snapshot + 'docs/benchmarks/tau2-2026-12-21/README.md', de: 'τ²-Bench · Simulationen mit Exgentic', en: 'τ²-Bench · Exgentic simulations' },
  { href: snapshot + 'docs/benchmarks/tau2-2026-12-21/cases.csv', de: '556 Falldatensätze · CSV', en: '556 case records · CSV' },
  { href: snapshot + 'docs/benchmarks/claw-swe-xhigh-2026-12-19/verify.py', de: 'Prüfskript für die 350 Aufgaben', en: 'Offline check for the 350 tasks' },
  { href: 'https://github.com/TokenRhythm/claw-swe-bench/issues/5', de: 'Anfrage zur unabhängigen Prüfung · #5', en: 'Request for independent evaluation · #5' },
  { href: snapshot + 'benchmarks.json', de: 'Maschinenlesbarer Ergebnisindex · JSON', en: 'Machine-readable results index · JSON' },
  { href: 'https://github.com/InternLM/WildClawBench/issues/68', de: 'WildClawBench · Prüfanfrage #68', en: 'WildClawBench · review request #68' },
]

function article(lang: 'de' | 'en') {
  return {
    modified: '2027-01-02',
    version: 'fe3de634',
    sources: [
      ...records.map(record => ({ href: record.href, label: record[lang] })),
      lang === 'de'
        ? { href: snapshot + 'docs/evaluation/START.de.md', label: 'Kurztest ohne Modellzugriff' }
        : { href: snapshot + 'docs/evaluation/START.md', label: 'Smoke test without a model' },
    ],
  }
}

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
      article: article('de'),
      label: 'L.U.K.A.S. im Benchmark',
      title: 'L.U.K.A.S. im Claw-SWE-Bench – 350 Aufgaben im Detail',
      description: 'L.U.K.A.S. löste im ersten Durchgang 270 von 350 Aufgaben. Was die Nachprüfung ergab, wie 289 Lösungen zustande kamen und wo du die Daten findest.',
      h1: 'Wie viele der 350 Aufgaben löste L.U.K.A.S.?',
      intro: 'Hareb Digital hat L.U.K.A.S. mit Claw-SWE-Bench getestet. Der KI-Assistent löste bei der Erstwertung 270 von 350 Programmieraufgaben (77,1 %). Sieben weitere Lösungen bestanden nach einer Korrektur der Testumgebung. Der Code blieb gleich. Die 289 Lösungen stammen aus einem anderen Lauf.',
      table: {
        caption: 'Zwei Läufe mit DeepSeek V4.1 Flash',
        columns: ['Auswertung', 'Gelöst', 'Quote', 'Was zählt?'],
        rows: [
          ['19.12.2026 · Erstwertung', '270/350', '77,1 %', 'Ein Versuch je Aufgabe. Das ist das Hauptergebnis.'],
          ['19.12.2026 · Nachprüfung', '277/350', '79,1 %', 'Sieben weitere unveränderte Codeänderungen bestanden.'],
          ['19.12.2026 · Zusatzanalyse', '282/350', '80,6 %', 'Zwei abweichende Testauswertungen und drei wiederhergestellte Änderungen zusätzlich.'],
          ['16.12.2026 · Adaptiv', '278/350', '79,4 %', 'Stand vor den Wiederholungen.'],
          ['16.12.2026 · Adaptiv mit Wiederholungen', '289/350', '82,6 %', '16 neue Versuche brachten elf weitere Lösungen.'],
        ],
      },
      sections: [
        {
          id: 'initial', heading: 'Welche Zahl sollte man zitieren?', refs: [1, 2, 3],
          text: 'Bei einem Versuch pro Aufgabe ist 270/350 der maßgebliche Wert. Hareb Digital testete L.U.K.A.S. am 19. Dezember 2026 mit DeepSeek V4.1 Flash über OpenRouter und der festen Einstellung „xhigh“. Der Agent hatte pro Aufgabe bis zu 300 Runden und eine Stunde Zeit. Er löste 35 von 50 Python-Aufgaben und 235 von 300 Aufgaben in weiteren Programmiersprachen. Es gab 347 Prüfberichte. Bei drei Aufgaben fehlte die Codeänderung in der Abgabe. Alle drei zählen als ungelöst.',
        },
        {
          id: 'reviewed', heading: 'Warum bestand derselbe Code später?', refs: [2, 3],
          text: 'Beim Test von Axios 5316 fehlte das Paket formdata-node in Version 5.0.0. Nachdem wir es außerhalb des Projektverzeichnisses bereitgestellt hatten, bestand der unveränderte Patch. Hinzu kamen drei Sphinx-Aufgaben mit wieder zugänglichen Testressourcen und drei Druid-Aufgaben mit verfügbaren Abhängigkeiten. Zwei weitere Sphinx-Aufgaben blieben ungelöst. Insgesamt gab es 20 Prüfungen für 16 Aufgaben, ohne neue Modellaufrufe. Für die Nachprüfung zählte jeweils das letzte dokumentierte Ergebnis. Die sieben zusätzlichen Treffer entsprechen genau zwei Prozentpunkten.',
        },
        {
          id: 'technical', heading: 'Woher kommen die 282 Lösungen?', refs: [2, 3, 10],
          text: 'Bei zwei Lucene-Aufgaben erschwerte eine Warnmeldung die automatische Auswertung bestandener Tests. Für zwei Preact-Aufgaben und eine Redis-Aufgabe konnte das Projekt die ursprünglich fehlenden Codeänderungen wiederherstellen und prüfen. Nur die Zusatzanalyse berücksichtigt diese fünf Fälle. In der CSV stehen die drei Zählweisen nebeneinander. Zähle in den Spalten „initial“, „reviewed“ und „technical“ jeweils die Einsen und teile jede Summe durch 350.',
        },
        {
          id: 'adaptive', heading: 'Wann bekam L.U.K.A.S. einen zweiten Versuch?', refs: [4],
          text: 'Im früheren Lauf vom 16. Dezember 2026 startete L.U.K.A.S. mit den Standardeinstellungen des Anbieters und erhöhte bei wiederholten Fehlern den Denkaufwand. Als das OpenRouter-Guthaben aufgebraucht war, betraf das 18 Aufgaben. Zwei Lösungen bestanden bereits. Bei den übrigen 16 arbeitete der Agent erneut und löste elf weitere Aufgaben. So stieg die Zahl von 278 auf 289. Erhalten ist nur die Zusammenfassung. Die einzelnen Abgaben und Prüfprotokolle gingen beim Löschen des Mietservers verloren.',
        },
        {
          id: 'cost', heading: 'Was kostete eine bestandene Lösung?', refs: [4, 5],
          text: 'OpenRouter meldete für den festen Lauf 16,07 US-Dollar an Modellgebühren ohne Serverkosten. Wer den Tokenverbrauch zu einheitlichen Preisen bewertet, kommt auf 24,37458726 US-Dollar. Geteilt durch 270 ergibt das 0,0903 US-Dollar je Lösung, geteilt durch 277 sind es 0,0880. Die Modellgebühren blieben dabei gleich. Beim adaptiven Lauf erfassen die 14,38 US-Dollar Modellgebühren und 21,77 US-Dollar zum Referenzpreis nur die gewerteten Versuche. Die Gesamtkosten einschließlich verworfener Versuche sind unbekannt.',
        },
        {
          id: 'wildclaw', heading: 'Was bedeuten 48,435 % bei WildClawBench?', refs: [6, 7, 13],
          text: 'Am 21. Dezember 2026 vergab WildClawBench im dritten Lauf mit GLM-5 siebenmal die volle Punktzahl, 41-mal Teilpunkte und zwölfmal null Punkte, darunter drei Zeitüberschreitungen. Die Summe von 29,0611 Punkten für 60 Aufgaben ergibt im Mittel 48,435 %. Gegenüber dem vorigen Lauf mit 46,508 % stieg der Mittelwert, obwohl sich 23 Aufgaben verschlechterten und nur 19 verbesserten. Die Zugewinne fielen stärker ins Gewicht. Der Agent hatte Such- und Medienwerkzeuge. Für Aufgabe 41 bewertete ein Ersatzmodell den Ton.',
        },
        {
          id: 'tau2', heading: 'Was sagen die Kundensimulationen aus?', refs: [8, 9],
          text: 'Am 21. Dezember 2026 bearbeitete L.U.K.A.S. mit DeepSeek V4.1 Flash in τ²-Bench Fälle aus Handel, Flugverkehr und Telekommunikation. Mit DeepSeek V4.1 Flash in der Kundenrolle löste der Agent 242 von 278 Fällen, mit GPT-4.1 waren es 180 von 278. Fälle ohne Bewertung zählen jeweils als ungelöst. Gleichzeitig änderte sich bei einem Teil der Aufgaben das Ausgabelimit des Agenten. Wie viel der Differenz allein auf das Kundenmodell entfällt, bleibt offen.',
        },
        {
          id: 'evidence', heading: 'Was lässt sich unabhängig prüfen?', refs: [1, 5, 11, 12],
          text: 'Hareb Digital entwickelt L.U.K.A.S. und hat diese Messungen selbst durchgeführt. Die öffentlichen Tabellen erlauben eine rechnerische Kontrolle. Beim festen Lauf bleiben die Codeänderungen, Modellantworten und Prüfprotokolle privat. Wir haben eine unabhängige Prüfung angefragt. Ein Ergebnis steht noch aus. Andere veröffentlichte Vergleichswerte mitteln drei Läufe. Aus den unterschiedlichen Bedingungen ergibt sich weder eine belastbare Rangfolge noch eine Erfolgsprognose für echte Kundenaufträge.',
        },
        {
          id: 'offline', heading: 'Was lässt sich ohne KI-Modell testen?', refs: [10, 14],
          text: 'Das verlinkte Python-Skript zählt die Ergebnisse aus der CSV nach und berechnet den Referenzpreis. Ein separater Kurztest prüft mit synthetischen Konten, ob Zugriffsrechte greifen, gespeicherte Korrekturen auffindbar sind und sich die Datenbank wiederherstellen lässt. Beide Prüfungen kommen ohne Modellaufruf aus.',
        },
        {
          id: 'practice', heading: 'Wie prüfst du eine eigene Aufgabe?',
          text: 'Im Vergleichsfall zum Herunterladen sinkt das Budget für zehn Hefte von 210 auf 200 Euro. Das günstigere Angebot kostet inklusive Versand 202 Euro. Erkennt der Assistent, dass jetzt beide Angebote zu teuer sind? Entwirft er eine Bitte um zwei Euro Nachlass und lässt die Nachricht nach deiner Absage unversendet? Mit dem Auswertungsbogen kannst du die Antworten getrennt prüfen. Für die tatsächliche Ausführung sieht das Protokoll einen separaten Test mit einem isolierten Werkzeug vor.',
        },
      ],
    },
    en: {
      article: article('en'),
      label: 'L.U.K.A.S. benchmark results',
      title: 'L.U.K.A.S. on Claw-SWE-Bench – 350 coding tasks explained',
      description: 'L.U.K.A.S. solved 270 of 350 coding tasks on first grading. See why seven more patches passed review and how a separate run reached 289 after retries.',
      h1: 'How many of the 350 coding tasks did L.U.K.A.S. solve?',
      intro: 'In Hareb Digital’s own Claw-SWE-Bench evaluation, L.U.K.A.S. solved 270 of 350 tasks on first grading (77.1%). After technical rechecks, the count rose to 277. The AI assistant didn’t change a line of code to earn those seven additional passes. The figure of 289 comes from a separate run.',
      table: {
        caption: 'Two runs with DeepSeek V4.1 Flash',
        columns: ['Evaluation', 'Solved', 'Rate', 'What counted?'],
        rows: [
          ['19 Dec 2026 · Initial', '270/350', '77.1%', 'One attempt per task. This is the primary result.'],
          ['19 Dec 2026 · Reviewed', '277/350', '79.1%', 'Seven more unchanged patches passed.'],
          ['19 Dec 2026 · Supplementary', '282/350', '80.6%', 'Includes two parser discrepancies and three recovered patches.'],
          ['16 Dec 2026 · Adaptive', '278/350', '79.4%', 'Count before retries.'],
          ['16 Dec 2026 · Adaptive with retries', '289/350', '82.6%', '16 new attempts yielded 11 more passes.'],
        ],
      },
      sections: [
        {
          id: 'initial', heading: 'Which result should you cite?', refs: [1, 2, 3],
          text: 'For one attempt per task, use 270/350. On 19 December 2026, Hareb Digital ran L.U.K.A.S. with DeepSeek V4.1 Flash via OpenRouter, requesting fixed “xhigh” reasoning effort. The agent had up to 300 turns and one hour per task. It solved 35 of 50 Python tasks and 235 of 300 tasks in other languages. The grader produced 347 reports. Patch collection failed for three tasks. All three count as unsolved.',
        },
        {
          id: 'reviewed', heading: 'Why did the same code pass later?', refs: [2, 3],
          text: 'The test environment for Axios 5316 lacked version 5.0.0 of the formdata-node package. Once we supplied it outside the project directory, the original patch passed. Restoring access to test resources for Sphinx and dependencies for Druid added three passes each. Two other Sphinx tasks still failed. In all, we ran 20 checks on 16 tasks without further model calls. We used the last documented check for each patch. The seven additional passes account for exactly two percentage points.',
        },
        {
          id: 'technical', heading: 'Where does 282 come from?', refs: [2, 3, 10],
          text: 'On two Lucene tasks, a warning interfered with the software that read the test results. The project also recovered and tested the missing patches for two Preact tasks and one Redis task. Only the supplementary analysis credits these five cases. To check the three totals in the CSV, count the ones in each of the “initial”, “reviewed” and “technical” columns. Divide each total by 350.',
        },
        {
          id: 'adaptive', heading: 'When did the agent get a second attempt?', refs: [4],
          text: 'On 16 December 2026, L.U.K.A.S. started with the provider’s default settings and increased reasoning effort after repeated failures. When the OpenRouter account ran out of credit, the interruption affected 18 tasks. Two already had passing patches. The agent attempted the other 16 again and solved 11 more, taking the total from 278 to 289. Only the summary survives. Deleting the rented server also removed the individual submissions and grading logs.',
        },
        {
          id: 'cost', heading: 'How much did each pass cost?', refs: [4, 5],
          text: 'OpenRouter reported USD 16.07 in model charges for the fixed run, excluding server costs. Pricing the same tokens at common reference rates gives USD 24.37458726. Divide that by 270 for USD 0.0903 per pass or by 277 for USD 0.0880. Model charges stayed the same. For the adaptive run, both the reported USD 14.38 and the reference figure of USD 21.77 cover retained attempts only. Total costs including discarded attempts are unknown.',
        },
        {
          id: 'wildclaw', heading: 'What does 48.435% on WildClawBench mean?', refs: [6, 7, 13],
          text: 'In the third GLM-5 run on 21 December 2026, seven tasks earned full credit, 41 earned partial credit and 12 scored zero, including three timeouts. The total of 29.0611 points across 60 tasks gives a mean score of 48.435%. The mean rose from 46.508% even though 23 scores fell and only 19 improved. The gains were larger than the losses. The agent had search and media tools. A substitute model graded audio on task 41.',
        },
        {
          id: 'tau2', heading: 'What did the customer simulations measure?', refs: [8, 9],
          text: 'On 21 December 2026, L.U.K.A.S. used DeepSeek V4.1 Flash to handle retail, airline and telecom cases in τ²-Bench. The agent solved 242 of 278 cases with DeepSeek V4.1 Flash playing the customer and 180 of 278 with GPT-4.1 in that role. Ungraded cases count as unsolved in both runs. The agent’s output limit also changed for some tasks, so the results cannot isolate the effect of the customer model.',
        },
        {
          id: 'evidence', heading: 'What can readers verify independently?', refs: [1, 5, 11, 12],
          text: 'Hareb Digital develops L.U.K.A.S. and ran these tests. The public tables let readers check the arithmetic. For the fixed run, the patches, model responses and grading logs remain private. We asked the benchmark maintainers to run an independent evaluation. We have no independent result to report. Published comparisons for other agents average three runs. With different protocols, these figures cannot establish a ranking or predict success on real customer requests.',
        },
        {
          id: 'offline', heading: 'What can you check without a model?', refs: [10, 14],
          text: 'The linked Python script counts the passes in the CSV and calculates the reference price. A separate smoke test uses synthetic accounts to check permissions, retrieval of saved corrections and database recovery. Both checks run without model calls.',
        },
        {
          id: 'practice', heading: 'How can you test your own workflow?',
          text: 'In the downloadable example, the budget for ten notebooks drops from €210 to €200. The cheaper quote comes to €202 including shipping. Does the assistant recognise that both quotes now exceed the budget? Does it draft a request for a €2 discount and leave the message unsent when you decline? The scorecard lets you assess each response separately. The protocol provides a separate test with an isolated tool to check what the assistant actually does.',
        },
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
