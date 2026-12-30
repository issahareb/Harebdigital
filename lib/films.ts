import type { HdLang } from './hd-texte'

/* Eigene Filme von Hareb Digital. Ein weiterer Film braucht nur einen Eintrag
   hier und drei Dateien in public/videos/filme: Film, Standbild, Szenenstreifen
   (alle Szenen nebeneinander, je 360 x 640). */
type Text = Record<HdLang, string>
export type Film = {
  id: string; src: string; poster: string; sheet: string; seconds: number; uploaded: string; spoken: 'de' | 'en'; tone: string
  title: Text; text: Text; scenes: { at: number; label: Text }[]
  /* Eine Angabe im Film, die eine Einordnung braucht, mit Link zu den Einzelheiten. */
  note?: { text: Text; link: Text; href: string }
}

/* Gilt für alle Filme hier. Wer einen Film mit anderer Urheberschaft einträgt, muss das ändern. */
export const FILM_CREDIT: Record<HdLang, { role: string; by: string; line: string }> = {
  de: { role: 'Skript, Ausführung, Schnitt', by: 'KI-Agent von Hareb Digital', line: 'Skript, Ausführung, Schnitt: L.U.K.A.S., KI-Agent von Hareb Digital' },
  en: { role: 'Script, production, editing', by: 'AI agent by Hareb Digital', line: 'Script, production, editing: L.U.K.A.S., AI agent by Hareb Digital' },
  es: { role: 'Guion, realización, edición', by: 'Agente de IA de Hareb Digital', line: 'Guion, realización, edición: L.U.K.A.S., agente de IA de Hareb Digital' },
}

const base = '/videos/filme/'
export const FILMS = {
  firma: {
    id: 'lukas-firma', src: `${base}lukas-firma-v1.mp4`, poster: `${base}lukas-firma-v1.jpg`, sheet: `${base}lukas-firma-szenen-v1.webp`, seconds: 115, uploaded: '2026-12-29', spoken: 'de', tone: '#ff8a62',
    title: { de: 'Ein Mensch, eine Firma', en: 'One person, one company', es: 'Una persona, una empresa' },
    text: { de: 'Wie bringt man einer KI bei, ein Unternehmen zu führen? Und wer kontrolliert sie dabei?', en: 'How do you teach an AI to run a company? And who keeps it in check?', es: '¿Cómo se enseña a una IA a dirigir una empresa? ¿Y quién la controla?' },
    scenes: [
      { at: 0, label: { de: 'Die Frage', en: 'The question', es: 'La pregunta' } },
      { at: 11, label: { de: 'Firma führen', en: 'Run a company', es: 'Dirigir' } },
      { at: 30, label: { de: 'Team einstellen', en: 'Hire a team', es: 'Crear equipo' } },
      { at: 56.5, label: { de: 'Du entscheidest', en: 'You decide', es: 'Tú decides' } },
      { at: 73, label: { de: 'Benchmark', en: 'Benchmark', es: 'Prueba' } },
      { at: 105, label: { de: 'Und du?', en: 'And you?', es: '¿Y tú?' } },
    ],
    note: {
      text: { de: 'Zum Benchmark: 289 von 350 stammen aus unserem ersten Lauf. Ein späterer mit fester Denktiefe kam auf 277.', en: 'About the benchmark: 289 of 350 comes from our first run. A later one with fixed reasoning effort reached 277.', es: 'Sobre la prueba: 289 de 350 corresponde a la primera ronda. Otra posterior, con esfuerzo fijo, llegó a 277.' },
      link: { de: 'Alle Ergebnisse', en: 'All results', es: 'Todos los resultados' }, href: '/lukas/#benchmarks',
    },
  },
  telefon: {
    id: 'ki-telefon', src: `${base}ki-telefon-v1.mp4`, poster: `${base}ki-telefon-v1.jpg`, sheet: `${base}ki-telefon-szenen-v1.webp`, seconds: 41, uploaded: '2026-12-29', spoken: 'de', tone: '#c9f158',
    title: { de: 'KI am Telefon', en: 'AI on the phone', es: 'IA al teléfono' },
    text: { de: 'L.U.K.A.S. findet einen Termin, eine verschwundene Mail und die Antwort auf extra Käse.', en: 'L.U.K.A.S. finds an appointment, a missing email and an answer to extra cheese.', es: 'L.U.K.A.S. encuentra una cita, un correo perdido y la respuesta al queso extra.' },
    scenes: [
      { at: 0, label: { de: 'Es klingelt', en: 'It rings', es: 'Suena' } },
      { at: 2.4, label: { de: 'Termin finden', en: 'Find a slot', es: 'Buscar cita' } },
      { at: 14.6, label: { de: 'Mail suchen', en: 'Lost email', es: 'Correo perdido' } },
      { at: 25.6, label: { de: 'Pizzeria beraten', en: 'Pizzeria', es: 'Pizzería' } },
      { at: 37.3, label: { de: 'Selbst anrufen', en: 'Call him', es: 'Llámalo' } },
    ],
  },
  team: {
    id: 'lukas-team', src: `${base}lukas-team-v1.mp4`, poster: `${base}lukas-team-v1.jpg`, sheet: `${base}lukas-team-szenen-v1.webp`, seconds: 90, uploaded: '2026-12-29', spoken: 'en', tone: '#a694ff',
    title: { de: 'L.U.K.A.S. stellt sich vor', en: 'Meet L.U.K.A.S.', es: 'Conoce a L.U.K.A.S.' },
    text: { de: 'Er ruft an, wenn es eilt, sucht Kunden und bringt gleich ein ganzes Team mit.', en: 'He calls when it is urgent, finds clients and brings a whole team along.', es: 'Llama cuando hay prisa, busca clientes y trae a todo un equipo.' },
    scenes: [
      { at: 0, label: { de: 'Freunde?', en: 'Friends?', es: '¿Amigos?' } },
      { at: 10.8, label: { de: 'Nie müde', en: 'Never tired', es: 'Nunca cansado' } },
      { at: 22.8, label: { de: 'Unterwegs', en: 'On the move', es: 'En camino' } },
      { at: 39.2, label: { de: 'Geld sparen', en: 'Save money', es: 'Ahorrar' } },
      { at: 45.4, label: { de: 'Das Team', en: 'The team', es: 'El equipo' } },
      { at: 52.6, label: { de: 'Kunden finden', en: 'Find clients', es: 'Buscar clientes' } },
    ],
  },
} satisfies Record<string, Film>
export type FilmId = keyof typeof FILMS
export const film = (id: FilmId): Film => FILMS[id]
