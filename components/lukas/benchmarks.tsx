import { guidePath } from '@/lib/lukas-guides'
import { DOMAIN } from '@/lib/marke'
import { localizedPath } from '@/lib/locale'
import { developer, JsonLd, SOFTWARE_ID } from '../studio-schema'
import { ArrowUpRight, Clock3, Plus } from 'lucide-react'
import s from './benchmarks.module.css'

const source =
  'https://github.com/issahareb/Lukas_autonom/blob/919c591b88af6061228ba28f1cc2aa985aeaec70/docs/benchmarks/'

const tests = [
  { id: 'tasks', value: '48.44', total: null, path: 'wildclaw-glm5-2026-12-21' },
  { id: 'tau', value: '242', total: '278', path: 'tau2-2026-12-21' },
  { id: 'cases', value: '196', total: '200', path: 'grok-4.7' },
  { id: 'changes', value: '80', total: '90', path: 'grok-4.7-dynamic' },
] as const

const copy = {
  de: {
    credit: 'Entwicklung und redaktionelle Verantwortung',
    note: 'Die Messwerte stammen aus eigenen Testläufen von Hareb Digital. KI half dabei, die verlinkten Berichte zusammenzufassen und zu übersetzen.',
    date: 'Dezember 2026',
    of: 'von',
    report: 'Testbericht lesen',
    cases: {
      title: 'Grok 4.7\nGeschäftsfälle',
      result:
        'Genauso viele richtige Antworten wie bei Grok mit Werkzeugen. Die Modellkosten pro Treffer lagen 28 % niedriger.',
      method:
        'Grok 4.7 bearbeitete 100 fiktive Fälle jeweils zweimal. L.U.K.A.S. lud Fall und Regel anhand bekannter Kennungen vorab, während Grok sie im Vergleichslauf selbst abrief. Gegenüber einem einfachen Programm, das dieselben Daten vorab lieferte, betrug die Ersparnis nur 2,66 %. Das kann Zufall sein. Der Vergleich erfasst allein die Modellgebühren.',
    },
    changes: {
      title: 'Grok 4.7\nRegelwechsel',
      result: 'L.U.K.A.S. entschied 80-mal richtig. Grok kam mit eigener Dokumentauswahl auf 82 Treffer.',
      method:
        'In 60 der 90 Fälle musste das System eine Regel auswählen oder eine Korrektur berücksichtigen. Hier lagen beide Varianten 56-mal richtig. In dieser Teilgruppe lagen die Modellkosten pro Treffer mit L.U.K.A.S. um 31,8 % unter denen von Grok mit Werkzeugen. Gegenüber einem einfachen Vorababruf betrug der Unterschied 4,4 % und ist statistisch unsicher.',
    },
    overview: 'Alle Testberichte und Daten',
    tasks: {
      title: 'WildClawBench',
      result: 'Im dritten Lauf mit GLM-5 lag der Mittelwert über 60 Aufgaben bei 48,435 %. Im zweiten waren es 46,508 %.',
      method:
        'Alle zwölf Nullwertungen zählen mit. L.U.K.A.S. konnte Brave und weitere Medienwerkzeuge nutzen. Für eine Aufgabe kam ein Ersatzprüfer für Ton zum Einsatz. Die Kosten inklusive Suche liegen bei rund 9,48 USD. Der Bericht erklärt die technischen Nachprüfungen und eine noch offene Abrechnung.',
    },
    tau: {
      title: 'τ²-Bench (Tau2)\nExgentic',
      result: 'Mit DeepSeek als Kunde löste L.U.K.A.S. 87,05 % der Fälle in Handel, Flugreisen und Telekommunikation.',
      method:
        'Der Agent nutzte in beiden Läufen DeepSeek V4.1 Flash. Mit demselben Modell als Kunde waren es 242 von 278 Fällen für 1,97 USD. Mit GPT-4.1 als Kunde waren es 180 für 9,73 USD. Auch das Ausgabelimit des Agenten änderte sich. Unbewertete Fälle bleiben in der Gesamtzahl. Beide Messungen stammen vom Projekt.',
    },
  },
  en: {
    credit: 'Development and editorial responsibility',
    note: 'Hareb Digital ran these tests. AI helped summarize and translate the linked reports.',
    date: 'December 2026',
    of: 'out of',
    report: 'Read the report',
    cases: {
      title: 'Grok 4.7\nBusiness cases',
      result:
        'Both approaches got 196 right. Model fees per correct answer were 28% lower with L.U.K.A.S. than with Grok using tools.',
      method:
        'Grok 4.7 handled 100 synthetic cases twice. L.U.K.A.S. fetched the case and rule in advance using known IDs. In the comparison run, Grok fetched them itself. Against a simple program that supplied the same data in advance, the saving fell to 2.66% and could be due to chance. Only model fees were measured.',
    },
    changes: {
      title: 'Grok 4.7\nChanging rules',
      result: 'L.U.K.A.S. made 80 correct decisions. Grok made 82 when it chose which documents to read.',
      method:
        'Of the 90 cases, 60 required choosing a rule or applying a correction. Both approaches got 56 of those right. In that subset, model fees per correct decision were 31.8% lower with L.U.K.A.S. than with Grok using tools. Against a simple program that fetched data in advance, the 4.4% saving was statistically uncertain.',
    },
    overview: 'All benchmark reports and data',
    tasks: {
      title: 'WildClawBench',
      result: 'The third GLM-5 run averaged 48.435% across 60 tasks, up from 46.508% on the second run.',
      method:
        'All twelve zeros count. L.U.K.A.S. had access to Brave and additional media tools. One task used a substitute audio judge. Costs including search were about USD 9.48. The report details the technical rechecks and one unsettled request.',
    },
    tau: {
      title: 'τ²-Bench (Tau2)\nExgentic',
      result: 'With DeepSeek as the customer, L.U.K.A.S. solved 87.05% of the retail, airline and telecom cases.',
      method:
        'Both runs used DeepSeek V4.1 Flash as the agent. With the same model simulating customers it solved 242 of 278 cases for USD 1.97. With GPT-4.1 as the customer it solved 180 for USD 9.73. The agent output limit also changed. Ungraded cases remain in the denominator. Both runs are self-reported.',
    },
  },
  es: {
    credit: 'Desarrollo y responsabilidad editorial',
    note: 'Hareb Digital realizó estas pruebas. La IA ayudó a resumir y traducir los informes enlazados.',
    date: 'Diciembre de 2026',
    of: 'de',
    report: 'Leer el informe',
    cases: {
      title: 'Grok 4.7\nCasos de negocio',
      result:
        'L.U.K.A.S. logró tantos aciertos como Grok con herramientas. El coste del modelo por acierto fue un 28 % menor.',
      method:
        'Grok 4.7 procesó 100 casos ficticios dos veces. L.U.K.A.S. obtuvo de antemano el caso y la regla a partir de identificadores conocidos. En la otra prueba, Grok consultó los datos por su cuenta. Frente a un programa sencillo que preparaba los mismos datos, el ahorro fue del 2,66 % y podría deberse al azar. Solo se midió el coste del modelo.',
    },
    changes: {
      title: 'Grok 4.7\nCambios de reglas',
      result: 'L.U.K.A.S. acertó en 80 decisiones. Grok acertó en 82 cuando eligió qué documentos consultar.',
      method:
        'En 60 de los 90 casos había que elegir una regla o aplicar una corrección. Ambas variantes lograron 56 aciertos. En ese grupo, el coste del modelo por acierto fue un 31,8 % menor con L.U.K.A.S. que con Grok con herramientas. Frente a un programa sencillo que obtenía los datos de antemano, el ahorro del 4,4 % es estadísticamente incierto.',
    },
    overview: 'Todos los informes y datos',
    tasks: {
      title: 'WildClawBench',
      result: 'La media de GLM-5 en 60 tareas pasó del 46,508 % en la segunda ejecución al 48,435 % en la tercera.',
      method:
        'Se incluyen los doce ceros. L.U.K.A.S. tuvo acceso a Brave y a herramientas multimedia adicionales. En una tarea se sustituyó el evaluador de audio. El coste estimado con las búsquedas fue de 9,48 USD. El informe detalla las revisiones técnicas y una solicitud pendiente de facturación.',
    },
    tau: {
      title: 'τ²-Bench (Tau2)\nExgentic',
      result: 'Con DeepSeek como cliente, L.U.K.A.S. resolvió el 87,05 % de los casos de comercio, aerolíneas y telecomunicaciones.',
      method:
        'El agente utilizó DeepSeek V4.1 Flash en ambas pruebas. Con el mismo modelo como cliente resolvió 242 de 278 casos por 1,97 USD. Con GPT-4.1 como cliente resolvió 180 por 9,73 USD. También cambió el límite de salida del agente. El total incluye los casos sin evaluar. Ambas mediciones son propias.',
    },
  },
}

const ref = 'https://github.com/issahareb/Lukas_autonom/blob/41d98b5f552d6903474378b57791ffac5248371b/'
const request = 'https://github.com/TokenRhythm/claw-swe-bench/issues/5'
const comparisons = [
  { name: 'L.U.K.A.S.', mode: 'adaptive', rate: 82.6, usd: 21.77 },
  { name: 'L.U.K.A.S.', mode: 'fixed', rate: 79.1, usd: 24.37 },
  { name: 'Hermes Agent', mode: 'mean', rate: 81.7, usd: 36 },
  { name: 'OpenClaw', mode: 'mean', rate: 79.8, usd: 50 },
] as const

const evidence = {
  de: {
    headline: 'Wie schneidet L.U.K.A.S. ab?',
    intro:
      'Bei einem Versuch pro Aufgabe löste L.U.K.A.S. in der Erstwertung 270 von 350 Aufgaben. Der hier gezeigte adaptive Lauf enthält Wiederholungen und folgt anderen Regeln.',
    own: 'Eigener adaptiver Lauf',
    solved: 'Aufgaben gelöst',
    start: '278 im ersten Durchgang, 289 nach 16 Wiederholungen wegen einer Unterbrechung.',
    system: 'Agent',
    rate: 'Gelöst',
    cost: 'Modellkosten',
    adaptive: 'Adaptiv · 1 Lauf',
    fixed: 'xhigh · 270 → 277',
    mean: 'Ø aus 3 Läufen',
    price:
      'Kosten für 350 Aufgaben in US-Dollar zu einheitlichen Referenzpreisen. Unterschiedliche Testbedingungen, keine offizielle Platzierung.',
    highlight: 'Weniger Modellkosten pro Lösung',
    efficiency:
      'Auch beim festen xhigh-Lauf kostete eine gelöste Aufgabe vor der Nachprüfung rechnerisch rund 9 US-Cent. Bei Hermes waren es 13, bei OpenClaw 18. Die veröffentlichten Mittelwerte sind nur bedingt vergleichbar.',
    details: 'Wie die Werte entstanden sind',
    pending: 'Unabhängige Prüfung angefragt · noch offen',
    retry:
      'Am 16. Dezember unterbrach fehlendes Guthaben den adaptiven Lauf. 16 Aufgaben wurden neu gestartet. Die 21,77 USD berücksichtigen nur die gewerteten Versuche. Verworfenes Rechenvolumen fehlt. Für diesen Lauf ist nur die Zusammenfassung erhalten.',
    review:
      'Am 19. Dezember gab es mit festem xhigh einen Versuch pro Aufgabe. Zuerst bestanden 270 von 350 Lösungen. Nach technischen Korrekturen an der Testumgebung bestanden sieben weitere unveränderte Lösungen. Das ergibt 277 von 350 ohne erneute Modellaufrufe.',
    pricing:
      'Die Vergleichszahlen stammen aus Tabelle 2 von Claw-SWE-Bench. Alle vier Zeilen verwenden dasselbe Modell. Die Kosten beruhen auf Tokenmengen und einheitlichen Preisen, ohne Serverkosten. Daraus lässt sich keine allgemeine Ersparnis ableiten.',
    links: ['Adaptiver Lauf', '350 Einzelwerte', 'Kostenrechnung', 'Vergleichsstudie'],
    other: 'Weitere Tests',
    difference:
      'Jeder Test misst etwas anderes. Die Details zeigen die Aufgaben, den Ablauf und die Grenzen der Ergebnisse.',
  },
  en: {
    headline: 'How does L.U.K.A.S. compare?',
    intro:
      'With one attempt per task, L.U.K.A.S. solved 270 of 350 on first grading. The adaptive run shown below includes retries and uses a different protocol.',
    own: 'In-house adaptive run',
    solved: 'tasks solved',
    start: '278 on the first pass, 289 after 16 retries following an interruption.',
    system: 'Agent',
    rate: 'Solved',
    cost: 'Model cost',
    adaptive: 'Adaptive · 1 run',
    fixed: 'xhigh · 270 → 277',
    mean: '3-run average',
    price:
      'US dollars for 350 tasks at common reference prices. The protocols differ. These results do not establish an official rank.',
    highlight: 'Lower model cost per solution',
    efficiency:
      'Even before regrading, the fixed xhigh run cost about 9 US cents per solution at reference prices. The corresponding figures were 13 cents for Hermes and 18 for OpenClaw. Comparability with published averages is limited.',
    details: 'How the scores were calculated',
    pending: 'Independent evaluation requested · pending',
    retry:
      'The adaptive run on 16 December stopped when the account ran out of credits. I reran 16 tasks. The $21.77 covers retained attempts only and excludes discarded work. Only the aggregate results survive.',
    review:
      'On 19 December, fixed xhigh used one attempt per task. The first grading pass counted 270 of 350 solutions. After technical fixes to the test environment, seven more unchanged patches passed. The total rose to 277 without further model calls.',
    pricing:
      'The comparison uses Table 2 of Claw-SWE-Bench. All four entries use the same model. Costs use token counts at common rates and exclude infrastructure. These figures cannot establish general savings.',
    links: ['Adaptive run', '350 task results', 'Cost calculation', 'Original study'],
    other: 'Other tests',
    difference:
      'Each test measures a different outcome. Open a result to see the tasks, the method and the limits of the findings.',
  },
  es: {
    headline: '¿Cómo se compara L.U.K.A.S.?',
    intro:
      'En una prueba propia de programación, L.U.K.A.S. obtuvo resultados cercanos a los de Hermes y OpenClaw, los dos agentes líderes con este modelo.',
    own: 'Prueba propia adaptativa',
    solved: 'tareas resueltas',
    start: '278 en la primera ronda y 289 tras repetir 16 tareas por una interrupción.',
    system: 'Agente',
    rate: 'Aciertos',
    cost: 'Coste del modelo',
    adaptive: 'Adaptativo · 1 vez',
    fixed: 'xhigh · 270 → 277',
    mean: 'Media de 3 pruebas',
    price:
      'Dólares de EE. UU. por 350 tareas a precios de referencia comunes. Los protocolos difieren. Estos resultados no otorgan un puesto oficial.',
    highlight: 'Menor coste del modelo por solución',
    efficiency:
      'Antes de la revisión, el coste calculado por solución con xhigh fijo fue de unos 9 centavos de dólar, frente a 13 en Hermes y 18 en OpenClaw. La comparación con los promedios publicados es limitada.',
    details: 'Cómo se calcularon los resultados',
    pending: 'Evaluación independiente solicitada y pendiente',
    retry:
      'La prueba adaptativa del 16 de diciembre se interrumpió por falta de saldo. Repetí 16 tareas. Los 21,77 USD solo cubren los intentos evaluados. Se excluyeron los descartados. Solo se conserva el resumen.',
    review:
      'El 19 de diciembre se hizo un intento por tarea con xhigh fijo. Al principio se aceptaron 270 de 350 soluciones. Tras corregir fallos técnicos del entorno de prueba, se aceptaron otras siete sin modificar el código. En total fueron 277 sin más consultas al modelo.',
    pricing:
      'Los datos de referencia proceden de la tabla 2 de Claw-SWE-Bench. Los cuatro resultados corresponden al mismo modelo. Los costes se calculan con los tokens y las mismas tarifas, sin incluir servidores. No permiten generalizar el ahorro.',
    links: ['Prueba adaptativa', '350 resultados', 'Cálculo de costes', 'Estudio original'],
    other: 'Otras pruebas',
    difference:
      'Cada prueba mide algo distinto. Abre cada resultado para consultar las tareas, el método y sus limitaciones.',
  },
}

const reports = [
  ref + 'artifacts/api-server/bench/swe/claw/results/lukas-v3-350-1.md',
  ref + 'docs/benchmarks/claw-swe-xhigh-2026-12-19/README.md',
  ref + 'docs/benchmark-costs.md',
  'https://arxiv.org/html/2606.12344v2',
]

function reportUrl(lang: keyof typeof copy, test: typeof tests[number]) {
  const german = lang === 'de' && test.id === 'cases'
  return `${source}${test.path}/${german ? 'README.de.md' : 'README.md'}`
}

function Comparison({ lang, author }: { lang: keyof typeof evidence; author: { name: string; url: string } }) {
  const t = evidence[lang]
  const local = (value: number) => (lang === 'en' ? String(value) : String(value).replace('.', ','))
  return (
    <>
      <div className={s.intro}>
        <div>
          <p className={s.label}>Claw-SWE-Bench · {copy[lang].date}</p>
          <h2 id="benchmarks-heading">{t.headline}</h2>
        </div>
        <div className={s.context}>
          <p>{t.intro}</p>
          {lang !== 'es' && <a className={s.directory} href={localizedPath(lang, guidePath('benchmarks'))}>
            {lang === 'de' ? 'Warum 270, 277 und 289 Lösungen?' : 'Why 270, 277 and 289 passes?'}
            <ArrowUpRight size={16} aria-hidden />
          </a>}
          <p className={s.credit}>
            {copy[lang].credit}{' '}
            <a href={author.url} rel="author">{author.name}</a>
            <br />
            {copy[lang].note}
          </p>
        </div>
      </div>
      <div className={s.panel}>
        <div className={s.leader}>
          <p className={s.model}>DeepSeek V4.1 Flash</p>
          <div className={s.readout}>
            <div>
              <span className={s.kicker}>{t.own}</span>
              <p className={s.big}>
                289<span>/350</span>
              </p>
              <p className={s.solved}>{t.solved}</p>
            </div>
            <span className={s.dial}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" pathLength="100" />
                <circle cx="60" cy="60" r="52" pathLength="100" strokeDasharray="82.57 100" />
                <circle cx="60" cy="60" r="44" pathLength="100" strokeDasharray=".22 1.78" />
              </svg>
              {local(82.6)}
              <small>%</small>
            </span>
          </div>
          <p className={s.first}>{t.start}</p>
        </div>
        <div className={s.matrix}>
          <table aria-label="Claw-SWE-Bench · DeepSeek V4.1 Flash">
            <thead>
              <tr>
                <th scope="col">{t.system}</th>
                <th scope="col">{t.rate}</th>
                <th scope="col">{t.cost}</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map(({ name, mode, rate, usd }) => (
                <tr key={name + mode} data-own={mode !== 'mean'}>
                  <th scope="row">
                    {name}
                    <span>{t[mode]}</span>
                  </th>
                  <td>{local(rate)} %</td>
                  <td>
                    <span>{local(usd)} $</span>
                    <span className={s.track} aria-hidden="true">
                      <i style={{ width: usd * 2 + '%' }} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={s.price}>{t.price}</p>
        </div>
        <div className={s.insight}>
          <h3>{t.highlight}</h3>
          <p>{t.efficiency}</p>
        </div>
        <details className={s.study}>
          <summary>
            {t.details}
            <Plus size={19} aria-hidden="true" />
          </summary>
          <div>
            <p>{t.retry}</p>
            <p>{t.review}</p>
            <p>{t.pricing}</p>
          </div>
          <div className={s.references}>
            {reports.map((href, i) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                {t.links[i]}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </details>
        <a className={s.pending} href={request} target="_blank" rel="noopener noreferrer">
          <Clock3 size={16} aria-hidden="true" />
          <span>{t.pending}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className={s.secondary}>
        <h3>{t.other}</h3>
        <div>
          <p>{t.difference}</p>
          <a className={s.directory} href={lang === 'de' ? 'https://issahareb.github.io/Lukas_autonom/de/' : 'https://issahareb.github.io/Lukas_autonom/'}>
            {copy[lang].overview} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  )
}

export function Benchmarks({ lang }: { lang: 'de' | 'en' | 'es' }) {
  const t = copy[lang]
  const author = developer(lang)
  const url = DOMAIN + localizedPath(lang, '/lukas/') + '#benchmarks'
  const summary = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': url,
    url,
    name: evidence[lang].headline,
    inLanguage: lang,
    author,
    about: { '@type': 'SoftwareApplication', '@id': SOFTWARE_ID, name: 'L.U.K.A.S.' },
    citation: [...reports, ...tests.map(test => reportUrl(lang, test))],
  }

  return (
    <section id="benchmarks" aria-labelledby="benchmarks-heading" className={`wrap ${s.section}`}>
      <JsonLd data={summary} />
      <Comparison lang={lang} author={author} />
      {tests.map((entry) => {
        const { id, value, total } = entry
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
                href={reportUrl(lang, entry)}
                hrefLang={german ? 'de' : 'en'}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.report}
                <span className="sr-only"> · {test.title}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </details>
        )
      })}
    </section>
  )
}
