import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { film as filmById, FILM_CREDIT, type FilmId } from '@/lib/films'
import type { HdLang } from '@/lib/hd-texte'
import { DOMAIN } from '@/lib/marke'
import { FilmGallery } from './film-gallery'
import { JsonLd, ORGANIZATION_ID, SOFTWARE_ID } from './studio-schema'

const PLACES = {
  motion: {
    id: 'motion-design', order: ['telefon', 'firma', 'team'] as FilmId[],
    de: ['Deine Marke.\nIn Bewegung.', 'Die Adresse deiner Website genügt. L.U.K.A.S. analysiert dein Angebot, schreibt das Skript, animiert und schneidet das Video. Für Websites, Social Media und Werbekampagnen.', 'Dein Video anfragen', 'Ausgeführt mit Claude Opus 5.6 oder GPT-6.3 Astra. Du siehst den Film, bevor er online geht.'],
    en: ['Your brand.\nIn motion.', 'Your web address is all he needs. L.U.K.A.S. analyses your offer, writes the script, animates and edits the video. For websites, social media and advertising campaigns.', 'Enquire about your video', 'Made with Claude Opus 5.6 or GPT-6.3 Astra. You see the film before it goes online.'],
    es: ['Tu marca.\nEn movimiento.', 'Basta con la dirección de tu web. L.U.K.A.S. analiza tu oferta, escribe el guion, anima y edita el video. Para sitios web, redes sociales y campañas publicitarias.', 'Hablemos de tu video', 'Realizado con Claude Opus 5.6 o GPT-6.3 Astra. Ves el video antes de que se publique.'],
  },
  lukas: {
    id: 'lukas-film', order: ['firma', 'team', 'telefon'] as FilmId[],
    de: ['L.U.K.A.S. im Film', 'Drei Filme über ihn und von ihm. Mit Ton ansehen.'],
    en: ['L.U.K.A.S. on film', 'Three films about him, made by him. Watch them with sound.'],
    es: ['L.U.K.A.S. en video', 'Tres videos sobre él, hechos por él. Míralos con sonido.'],
  },
  telefon: {
    id: 'telefon-film', order: ['telefon', 'team', 'firma'] as FilmId[],
    de: ['So klingt das am Telefon', 'Drei Anrufe, drei Anliegen. Mit Ton ansehen.'],
    en: ['This is how it sounds', 'Three calls, three requests. Watch it with sound.'],
    es: ['Así suena al teléfono', 'Tres llamadas, tres asuntos. Míralo con sonido.'],
  },
} satisfies Record<string, { id: string; order: FilmId[] } & Record<HdLang, string[]>>

export function MotionFeature({ lang, place = 'motion' }: { lang: HdLang; place?: keyof typeof PLACES }) {
  const spot = PLACES[place]
  const [title, text, cta, models] = spot[lang]
  return <>
    <FilmGallery lang={lang} id={spot.id} order={spot.order} heading={<>
      <h2>{title}</h2><p>{text}</p>{models && <p><small>{models}</small></p>}
      {cta && <Link data-track-id="motion-feature-link-2" href={lang === 'de' ? '/kontakt/?leistung=motion-design' : `/${lang}/kontakt/`} className="button button-dark">{cta}<ArrowUpRight size={20} aria-hidden /></Link>}
    </>} />
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': spot.order.map(filmById).map(film => ({
      '@type': 'VideoObject', '@id': `${DOMAIN}${film.src}#video`, name: film.title[lang], description: film.text[lang], thumbnailUrl: `${DOMAIN}${film.poster}`, contentUrl: `${DOMAIN}${film.src}`,
      about: { '@id': SOFTWARE_ID },
      uploadDate: `${film.uploaded}T08:00:00+01:00`, duration: `PT${film.seconds}S`, inLanguage: film.spoken, creditText: FILM_CREDIT[lang].line, publisher: { '@id': ORGANIZATION_ID },
    })) }} />
  </>
}
