import { ArrowUpRight, Plus } from 'lucide-react'
import s from './benchmarks.module.css'

const source =
  'https://github.com/issahareb/Lukas_autonom/blob/b41313ed183f8ef1a6a1da971121d6ef3ed7fb6f/docs/benchmarks/'

const tests = [
  { id: 'cases', value: '196', total: '200', path: 'grok-4.7' },
  { id: 'changes', value: '80', total: '90', path: 'grok-4.7-dynamic' },
  { id: 'code', value: '270', total: '350', path: 'claw-swe-xhigh-2026-12-19' },
  { id: 'tasks', value: '46.51', total: null, path: 'wildclaw-glm5-2026-12-20' },
] as const

const copy = {
  de: {
    date: 'Dezember 2026',
    heading: 'L.U.K.A.S. im Test',
    intro: 'Vier eigene Tests mit unterschiedlichen Kriterien. Eine unabhängige Bestätigung steht noch aus.',
    of: 'von',
    report: 'Testbericht lesen',
    cases: {
      title: 'Grok 4.7\nGeschäftsfälle',
      result: 'Genauso viele richtige Antworten wie bei Grok mit Werkzeugen. Die Modellkosten pro Treffer lagen 28 % niedriger.',
      method: 'Grok 4.7 bearbeitete 100 fiktive Fälle jeweils zweimal. L.U.K.A.S. lud Fall und Regel anhand bekannter Kennungen vorab, während Grok sie im Vergleichslauf selbst abrief. Gegenüber einem einfachen Programm, das dieselben Daten vorab lieferte, betrug die Ersparnis nur 2,66 %. Das kann Zufall sein. Der Vergleich erfasst allein die Modellgebühren.',
    },
    changes: {
      title: 'Grok 4.7\nRegelwechsel',
      result: 'L.U.K.A.S. entschied 80-mal richtig. Grok kam mit eigener Dokumentauswahl auf 82 Treffer.',
      method: 'In 60 der 90 Fälle musste das System eine Regel auswählen oder eine Korrektur berücksichtigen. Hier lagen beide Varianten 56-mal richtig. In dieser Teilgruppe lagen die Modellkosten pro Treffer mit L.U.K.A.S. um 31,8 % unter denen von Grok mit Werkzeugen. Gegenüber einem einfachen Vorababruf betrug der Unterschied 4,4 % und ist statistisch unsicher.',
    },
    code: {
      title: 'Claw-SWE-Bench',
      result: 'Im ersten Test bestanden 270 Codeänderungen, bei der Nachprüfung 277.',
      method: 'L.U.K.A.S. hatte mit DeepSeek V4.1 Flash auf der Stufe „xhigh“ einen Versuch pro Aufgabe. Für die Nachprüfung wurden Fehler in der Testumgebung behoben. Die eingereichten Lösungen blieben unverändert.',
    },
    tasks: {
      title: 'WildClawBench',
      result: 'Durchschnittliche Punktzahl bei 60 Aufgaben im zweiten Lauf. Im ersten Lauf waren es 33,05 %.',
      method: 'L.U.K.A.S. bearbeitete mit GLM-5 Aufgaben aus sechs Bereichen, darunter Recherche und Sicherheit. Teilpunkte zählten mit. Zwischen den Läufen änderte sich die Agentensoftware. In beiden Läufen bewertete ein Ersatzmodell eine Audioaufgabe. Im zweiten Lauf mussten fünf Aufgaben neu starten. Der Unterschied lässt sich keiner einzelnen Änderung zuschreiben.',
    },
  },
  en: {
    date: 'December 2026',
    heading: 'Testing L.U.K.A.S.',
    intro: 'Four in-house tests, each with its own tasks and scoring criteria. The results have yet to be independently verified.',
    of: 'out of',
    report: 'Read the report',
    cases: {
      title: 'Grok 4.7\nBusiness cases',
      result: 'Both approaches got 196 right. Model fees per correct answer were 28% lower with L.U.K.A.S. than with Grok using tools.',
      method: 'Grok 4.7 handled 100 synthetic cases twice. L.U.K.A.S. fetched the case and rule in advance using known IDs. In the comparison run, Grok fetched them itself. Against a simple program that supplied the same data in advance, the saving fell to 2.66% and could be due to chance. Only model fees were measured.',
    },
    changes: {
      title: 'Grok 4.7\nChanging rules',
      result: 'L.U.K.A.S. made 80 correct decisions. Grok made 82 when it chose which documents to read.',
      method: 'Of the 90 cases, 60 required choosing a rule or applying a correction. Both approaches got 56 of those right. In that subset, model fees per correct decision were 31.8% lower with L.U.K.A.S. than with Grok using tools. Against a simple program that fetched data in advance, the 4.4% saving was statistically uncertain.',
    },
    code: {
      title: 'Claw-SWE-Bench',
      result: '270 code changes passed the original tests. A technical recheck brought the count to 277.',
      method: 'L.U.K.A.S. had one attempt per task with DeepSeek V4.1 Flash and a fixed “xhigh” setting. The recheck used the same code changes after issues in the test environment were fixed.',
    },
    tasks: {
      title: 'WildClawBench',
      result: 'Average score across 60 tasks on the second run. The first run averaged 33.05%.',
      method: 'L.U.K.A.S. used GLM-5 for tasks in six areas including search and safety. Tasks could earn partial credit. The agent software changed between runs. Both runs used a substitute model to grade one audio task. Five tasks had to restart in the second run. The results cannot isolate the effect of any single change.',
    },
  },
  es: {
    date: 'Diciembre de 2026',
    heading: 'L.U.K.A.S. a prueba',
    intro: 'Cuatro pruebas propias con tareas y criterios de evaluación diferentes. Los resultados aún están pendientes de verificación independiente.',
    of: 'de',
    report: 'Leer el informe',
    cases: {
      title: 'Grok 4.7\nCasos de negocio',
      result: 'L.U.K.A.S. logró tantos aciertos como Grok con herramientas. El coste del modelo por acierto fue un 28 % menor.',
      method: 'Grok 4.7 procesó 100 casos ficticios dos veces. L.U.K.A.S. obtuvo de antemano el caso y la regla a partir de identificadores conocidos. En la otra prueba, Grok consultó los datos por su cuenta. Frente a un programa sencillo que preparaba los mismos datos, el ahorro fue del 2,66 % y podría deberse al azar. Solo se midió el coste del modelo.',
    },
    changes: {
      title: 'Grok 4.7\nCambios de reglas',
      result: 'L.U.K.A.S. acertó en 80 decisiones. Grok acertó en 82 cuando eligió qué documentos consultar.',
      method: 'En 60 de los 90 casos había que elegir una regla o aplicar una corrección. Ambas variantes lograron 56 aciertos. En ese grupo, el coste del modelo por acierto fue un 31,8 % menor con L.U.K.A.S. que con Grok con herramientas. Frente a un programa sencillo que obtenía los datos de antemano, el ahorro del 4,4 % es estadísticamente incierto.',
    },
    code: {
      title: 'Claw-SWE-Bench',
      result: '270 cambios de código superaron las pruebas originales. Tras una revisión técnica, la cifra subió a 277.',
      method: 'L.U.K.A.S. dispuso de un intento por tarea con DeepSeek V4.1 Flash y el ajuste «xhigh» fijo. Se corrigieron fallos del entorno de pruebas y se volvieron a evaluar los mismos cambios de código.',
    },
    tasks: {
      title: 'WildClawBench',
      result: 'Puntuación media de 60 tareas en la segunda ronda. En la primera fue del 33,05 %.',
      method: 'L.U.K.A.S. utilizó GLM-5 en seis áreas, entre ellas la búsqueda de información y la seguridad. Las tareas admitían puntuaciones parciales. El software del agente cambió entre rondas. En ambas se usó un modelo alternativo para evaluar una tarea de audio. En la segunda se reiniciaron cinco tareas. No se puede atribuir la diferencia a un único cambio.',
    },
  },
}

export function Benchmarks({ lang }: { lang: 'de' | 'en' | 'es' }) {
  const t = copy[lang]

  return (
    <section id="benchmarks" aria-labelledby="benchmarks-heading" className={`wrap ${s.section}`}>
      <div className={s.intro}>
        <div>
          <p className={s.label}>Benchmarks · {t.date}</p>
          <h2 id="benchmarks-heading">{t.heading}</h2>
        </div>
        <p className={s.context}>{t.intro}</p>
      </div>
      {tests.map(({ id, path, value, total }) => {
        const test = t[id]
        const german = lang === 'de' && id === 'cases'
        return (
          <details key={id} className={s.row}>
            <summary>
              <span className={s.score}>
                {lang === 'en' ? value : value.replace('.', ',')}
                {total ? (
                  <span className={s.unit}>
                    <span aria-hidden="true">/</span>
                    <span className="sr-only"> {t.of} </span>
                    {total}
                  </span>
                ) : (
                  <span className={s.unit}>%</span>
                )}
              </span>
              <span className={s.title}>{test.title}</span>
              <span className={s.result}>{test.result}</span>
              <Plus className={s.toggle} aria-hidden="true" />
            </summary>
            <div className={s.method}>
              <p>{test.method}</p>
              <a
                href={`${source}${path}/${german ? 'README.de.md' : 'README.md'}`}
                hrefLang={german ? 'de' : 'en'}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.report}<span className="sr-only"> · {test.title}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </details>
        )
      })}
    </section>
  )
}
