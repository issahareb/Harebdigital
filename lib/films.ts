import type { HdLang } from './hd-texte'

/* Eigene Filme von Hareb Digital. Ein weiterer Film braucht nur einen Eintrag
   hier und drei Dateien in public/videos/filme: Film, Standbild, Szenenstreifen
   (alle Szenen nebeneinander, je 360 x 640). */
type Text = Record<HdLang, string>
export type Film = {
  id: string; src: string; poster: string; sheet: string; seconds: number; uploaded: string; spoken: 'de' | 'en'; tone: string
  title: Text; text: Text; scenes: { at: number; label: Text }[]
}

const base = '/videos/filme/'
export const FILMS = {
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
