import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FILMS, type FilmId } from '@/lib/films'
import type { HdLang } from '@/lib/hd-texte'
import { DOMAIN } from '@/lib/marke'
import { FilmGallery } from './film-gallery'
import { JsonLd, ORGANIZATION_ID } from './studio-schema'

const PLACES = {
  motion: {
    id: 'motion-design', order: ['telefon', 'team'] as FilmId[],
    de: ['Deine Marke.\nIn Bewegung.', 'Ich produziere Motion-Videos für Websites, Social Media und Werbekampagnen. Von der Idee über Animation und Schnitt bis zum fertigen Video.', 'Dein Video anfragen'],
    en: ['Your brand.\nIn motion.', 'I produce motion videos for websites, social media and advertising campaigns. From the idea through animation and editing to the finished video.', 'Enquire about your video'],
    es: ['Tu marca.\nEn movimiento.', 'Produzco videos animados para sitios web, redes sociales y campañas publicitarias. Desde la idea y la animación hasta la edición del video final.', 'Hablemos de tu video'],
  },
  lukas: {
    id: 'lukas-film', order: ['team', 'telefon'] as FilmId[],
    de: ['L.U.K.A.S. im Film', 'In 90 Sekunden erzählt er selbst, was er dir abnimmt.'],
    en: ['L.U.K.A.S. on film', 'In 90 seconds he tells you himself what he takes off your hands.'],
    es: ['L.U.K.A.S. en video', 'En 90 segundos te cuenta él mismo de qué se encarga.'],
  },
  telefon: {
    id: 'telefon-film', order: ['telefon', 'team'] as FilmId[],
    de: ['So klingt das am Telefon', 'Drei Anrufe, drei Anliegen. Mit Ton ansehen.'],
    en: ['This is how it sounds', 'Three calls, three requests. Watch it with sound.'],
    es: ['Así suena al teléfono', 'Tres llamadas, tres asuntos. Míralo con sonido.'],
  },
} satisfies Record<string, { id: string; order: FilmId[] } & Record<HdLang, string[]>>

export function MotionFeature({ lang, place = 'motion' }: { lang: HdLang; place?: keyof typeof PLACES }) {
  const spot = PLACES[place]
  const [title, text, cta] = spot[lang]
  return <>
    <FilmGallery lang={lang} id={spot.id} order={spot.order} heading={<>
      <h2>{title}</h2><p>{text}</p>
      {cta && <Link data-track-id="motion-feature-link-2" href={lang === 'de' ? '/kontakt/?leistung=motion-design' : `/${lang}/kontakt/`} className="button button-dark">{cta}<ArrowUpRight size={20} aria-hidden /></Link>}
    </>} />
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': spot.order.map(key => FILMS[key]).map(film => ({
      '@type': 'VideoObject', '@id': `${DOMAIN}${film.src}#video`, name: film.title[lang], description: film.text[lang], thumbnailUrl: `${DOMAIN}${film.poster}`, contentUrl: `${DOMAIN}${film.src}`,
      uploadDate: `${film.uploaded}T08:00:00+01:00`, duration: `PT${film.seconds}S`, inLanguage: film.spoken, publisher: { '@id': ORGANIZATION_ID },
    })) }} />
  </>
}
