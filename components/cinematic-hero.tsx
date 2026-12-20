'use client'
import { RollText } from './roll-text'

import { Fragment, useCallback, useEffect, useState, type CSSProperties } from 'react'
import { preload } from 'react-dom'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { PlaybackIcon } from './control-icons'
import type { HdLang } from '@/lib/hd-texte'
import type { StudioCopy } from '@/lib/studio-copy'
import { localizedPath } from '@/lib/locale'
import { ScrollFilm } from './scroll-film'

type HeroCopy = Pick<
  StudioCopy,
  | 'headline'
  | 'kicker'
  | 'intro'
  | 'project'
  | 'scroll'
  | 'motionOff'
  | 'motionOn'
  | 'heroAlt'
  | 'heroChapters'
>

const HERO_AVIF_SRCSET = '/studio/impulse/hero-768.avif 768w, /studio/impulse/hero-1280.avif 1280w, /studio/impulse/hero-1920.avif 1920w'
const EXAMPLE_LABEL = { de: 'Beispiel ansehen', en: 'See an example', es: 'Ver ejemplo' }

/** The page stays native-scrollable; an actual camera journey drives the frames. */
/* Jedes Wort steigt beim Laden aus seiner eigenen Maske. Der Text steht
   vollständig im HTML; ohne Animation ist er sofort lesbar. */
function HeroWords({ text, start }: { text: string; start: number }) {
  return <>{text.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="hero-word"><span style={{ '--w': start + i } as CSSProperties}>{word}</span></span></Fragment>)}</>
}

export function CinematicHero({ lang, copy: t }: { lang: HdLang; copy: HeroCopy }) {
  // React does not automatically preload images inside <picture>. Start the
  // exact responsive AVIF candidate in the head, without also fetching WebP.
  preload('/studio/impulse/hero-1280.avif', {
    as: 'image',
    type: 'image/avif',
    imageSrcSet: HERO_AVIF_SRCSET,
    imageSizes: '100vw',
    fetchPriority: 'high',
  })
  const [enabled, setEnabled] = useState(true)
  const [allowed, setAllowed] = useState(false)
  // Bis die Einstellungen geprüft sind, hat die Bühne schon ihre volle Höhe.
  // Sonst wächst sie nach dem Laden um fast zwei Bildschirmhöhen, und der
  // Browser setzt die wiederhergestellte Scrollposition bei jedem Neuladen
  // ein Stück weiter nach unten.
  const [checked, setChecked] = useState(false)
  const unavailable = useCallback(() => setAllowed(false), [])
  const active = enabled && allowed
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const sync = () => setAllowed(!preference.matches && !connection?.saveData)
    sync()
    setChecked(true)
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])
  return (
    <section
      className="cinematic-stage"
      data-pointer-depth
      data-motion={checked ? String(active) : 'true'}
      data-chapter="0"
      aria-labelledby="hero-title"
    >
      {/* Ohne JavaScript gibt es keine Kamerafahrt: dann keine lange Scrollstrecke. */}
      <noscript><style>{'.cinematic-stage[data-motion]{height:auto}.cinematic-stage[data-motion] .cinematic-frame{min-height:700px}'}</style></noscript>
      <div className="cinematic-frame">
        <div className="hero-copy">
          <p className="hero-kicker">{t.kicker}</p>
          <h1 id="hero-title">
            <HeroWords text={t.headline[0]} start={0} />{' '}<br />
            <span className="hero-accent"><HeroWords text={t.headline[1]} start={t.headline[0].split(' ').length} /></span>
          </h1>
          <p>{t.intro}</p>
          <div className="hero-actions">
            <Link
              prefetch={false}
              href={localizedPath(lang, '/kontakt/')}
              className="button button-accent"
              data-magnetic
              data-fill
            >
              <RollText>{t.project}</RollText>
              <span className="cta-arrow"><ArrowUpRight size={18} aria-hidden /></span>
            </Link>
            <a className="hero-example" href="#arbeiten" data-track-id="cinematic-hero-example">
              <RollText>{EXAMPLE_LABEL[lang]}</RollText>
              <ArrowDown size={16} aria-hidden />
            </a>
          </div>
        </div>
        <div className="hero-artwork">
          <div className="hero-motion-surface">
          <picture>
            <source
              type="image/avif"
              srcSet={HERO_AVIF_SRCSET}
              sizes="100vw"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="hero-poster"
              src="/studio/impulse/hero-1280.webp"
              srcSet="/studio/impulse/hero-768.webp 768w, /studio/impulse/hero-1280.webp 1280w, /studio/impulse/hero-1920.webp 1920w"
              sizes="100vw"
              width="1920"
              height="1080"
              fetchPriority="high"
              alt={t.heroAlt}
            />
          </picture>
          <ScrollFilm enabled={active} onUnavailable={unavailable} />
          </div>
        </div>
        <div className="journey-caption" aria-hidden="true">
          {t.heroChapters.map((chapter, i) => (
            <span key={chapter.label} data-scene={i + 1}>
              <small>{chapter.label}</small>
              <span className="journey-title">{chapter.title.split('\n').map((line, index) => <span className="journey-line-mask" key={line}><span style={{ '--line': index } as React.CSSProperties}>{line}</span></span>)}</span>
              <span className="journey-description">{chapter.description}</span>
            </span>
          ))}
        </div>
        <div className="hero-bottomline">
          <a data-track-id="cinematic-hero-a-1" href={lang === 'de' ? '#website-erleben' : '#anspruch'} className="scroll-cue">
            <ArrowDown size={15} aria-hidden />
            <span>{t.scroll}</span>
          </a>
          {allowed && (
            <button
              className="motion-toggle"
              type="button"
              aria-label={active ? t.motionOff : t.motionOn}
              onClick={() => setEnabled(!enabled)}
            >
              <PlaybackIcon playing={active} size={14} />
            </button>
          )}
        </div>
        <div className="journey-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
