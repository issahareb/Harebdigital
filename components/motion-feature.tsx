'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PlaybackIcon } from './control-icons'
import type { HdLang } from '@/lib/hd-texte'

const COPY = {
  de: { label: 'Motion Design & Werbevideos', title: 'Deine Marke.', accent: 'In Bewegung.', text: 'Ich produziere Motion-Videos für Websites, Social Media und Werbekampagnen. Von der Idee über Animation und Schnitt bis zum fertigen Video.', cta: 'Dein Video anfragen', tags: ['Motion Design', 'Social Ads', 'Markenvideos'] },
  en: { label: 'Motion design & advertising videos', title: 'Your brand.', accent: 'In motion.', text: 'I produce motion videos for websites, social media and advertising campaigns. From the idea through animation and editing to the finished video.', cta: 'Enquire about your video', tags: ['Motion design', 'Social ads', 'Brand videos'] },
  es: { label: 'Motion design y videos publicitarios', title: 'Tu marca.', accent: 'En movimiento.', text: 'Produzco videos animados para sitios web, redes sociales y campañas publicitarias. Desde la idea y la animación hasta la edición del video final.', cta: 'Hablemos de tu video', tags: ['Motion design', 'Anuncios sociales', 'Videos de marca'] },
}

export function MotionFeature({ lang }: { lang: HdLang }) {
  const t = COPY[lang]
  const section = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [entered, setEntered] = useState(false)
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const motionLabel = motionPaused
    ? (lang === 'de' ? 'Hintergrund bewegen' : lang === 'en' ? 'Play background animation' : 'Reanudar animación de fondo')
    : (lang === 'de' ? 'Hintergrund anhalten' : lang === 'en' ? 'Pause background animation' : 'Pausar animación de fondo')
  useEffect(() => {
    const area = section.current
    if (!area) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const hero = document.querySelector('.cinematic-stage')
    const sync = () => setMotionAllowed(!preference.matches && hero?.getAttribute('data-motion') !== 'false')
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setEntered(true)
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' })
    const heroObserver = new MutationObserver(sync)
    if (hero) heroObserver.observe(hero, { attributes: true, attributeFilter: ['data-motion'] })
    const visibility = () => { if (document.hidden) setVisible(false); else setVisible(area.getBoundingClientRect().bottom > 0 && area.getBoundingClientRect().top < innerHeight) }
    observer.observe(area)
    preference.addEventListener('change', sync)
    document.addEventListener('visibilitychange', visibility)
    sync()
    return () => { observer.disconnect(); heroObserver.disconnect(); preference.removeEventListener('change', sync); document.removeEventListener('visibilitychange', visibility) }
  }, [])

  return <section data-track-section="motion-feature-section-1" ref={section} id="motion-design" className="motion-feature" aria-labelledby="motion-title" data-entered={entered} data-animate={visible && motionAllowed && !motionPaused} data-motion-allowed={motionAllowed && !motionPaused}>
    <div className="motion-orbits" aria-hidden="true"><i /><i /><i /></div>
    <div className="wrap">
      <div className="motion-feature-heading">
        <div className="motion-feature-title"><span className="eyebrow"><i className="motion-signal" aria-hidden="true" />{t.label}</span>
          <h2 id="motion-title" aria-label={`${t.title} ${t.accent}`}><span className="motion-title-line" aria-hidden="true">{t.title}</span><span className="motion-accent" aria-hidden="true">{t.accent.split(' ').map((word, wi) => <span className="motion-word" key={wi}>{[...word].map((letter, i) => <span className="motion-letter" key={i} style={{ '--letter': i + t.accent.split(' ').slice(0, wi).join(' ').length + wi } as CSSProperties}>{letter}</span>)}{wi < t.accent.split(' ').length - 1 ? '\u00a0' : ''}</span>)}</span></h2>
        </div>
        <div className="motion-feature-copy"><p>{t.text}</p><Link data-track-id="motion-feature-link-2" href={lang === 'de' ? '/kontakt/' : `/${lang}/kontakt/`} className="motion-feature-cta">{t.cta}<ArrowUpRight size={20} aria-hidden /></Link></div>
      </div>
      <div className="motion-feature-caption"><button data-track-id="motion-feature-button-5" type="button" className="motion-feature-animation-toggle" onClick={() => setMotionPaused(value => !value)}><PlaybackIcon playing={!motionPaused} size={14} />{motionLabel}</button><ul>{t.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
    </div>
  </section>
}
