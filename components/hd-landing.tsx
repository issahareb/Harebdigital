import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { HD_TEXTE, type HdLang } from '@/lib/hd-texte'
import { STUDIO_COPY } from '@/lib/studio-copy'
import { HOSTING_COPY } from '@/lib/hosting-copy'
import { PRICING, WEBSITE_PACKAGE } from '@/lib/pricing'
import { homeCopy } from '@/lib/home-copy'
import { VISUAL_COPY } from '@/lib/service-visuals'
import { localizedPath } from '@/lib/locale'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { PlayHero } from './play/hero'
import { ShiftDemo } from './play/shift-demo'
import { Services } from './play/services'
import { StudioSchema } from './studio-schema'
import { ScrollAccent } from './scroll-accent'
import { Disclosure } from './disclosure'
import { HomeDemo } from './home-demos'
import { ProjectConfigurator } from './interactive-studio'
import { Glide, PageTransition } from './page-transition'
import { Marquee } from './marquee'
import { ProofBand } from './proof-band'
import { AutoplayVideo } from './autoplay-video'
import { TENSA_GATE_URL } from './tensa-case'
import { Capabilities } from './lukas/capabilities'
import './studio-opening.css'

function Lines({ text }: { text: string }) {
  return <>{text.split('\n').map((line, i) => <span className="heading-line" key={i}>{line}</span>)}</>
}

export function HdLanding({ lang }: { lang: HdLang }) {
  const t = STUDIO_COPY[lang]
  const original = HD_TEXTE[lang]
  const h = homeCopy(lang)
  const steps = original.ablauf.schritte
  const hosting = HOSTING_COPY[lang]
  return (
    <>
      <SiteHeader lang={lang} />
      <PageTransition>
        <main id="main" className="home" style={{ position: 'relative' }}>
          <PlayHero lang={lang} copy={{ headline: t.headline, kicker: t.kicker, intro: t.intro, project: t.project, motionOff: t.motionOff, motionOn: t.motionOn }} />
          <Services lang={lang} copy={h} />
          <ShiftDemo lang={lang} home />
          <Capabilities lang={lang} />

          <section id="anspruch" className="home-approach wrap" aria-labelledby="approach-title">
            <h2 id="approach-title">
              {t.approach[0]}
              <br />
              <ScrollAccent text={t.approach[1]} />
            </h2>
            <div className="approach-evidence" data-motion="fade">
              <p>{t.approachText}</p>
              <Link className="text-link" href={localizedPath(lang, '/lukas/#benchmarks')} data-track-id="home-benchmarks">
                {{ de: 'Testergebnisse ansehen', en: 'View test results', es: 'Ver resultados de las pruebas' }[lang]}
                <ArrowUpRight size={18} aria-hidden />
              </Link>
            </div>
          </section>

          <Marquee lang={lang} />

          <Glide>
            <section id="arbeiten" className="home-work" aria-labelledby="work-title">
              <header id={lang === 'de' ? 'website-erleben' : undefined} className="home-heading wrap">
                <h2 id="work-title" data-motion="lines"><Lines text={t.workTitle} /></h2>
                <p>{t.workIntro}</p>
              </header>
              <article id="taxi-bb" className="work-feature work-taxi" data-spotlight>
                <a href="https://www.taxibbessen.de/" className="work-feature-visual" aria-label={h.work.taxiSite} data-motion="media" data-parallax data-tilt="5" data-cursor={lang === 'de' ? 'Ansehen' : lang === 'en' ? 'View' : 'Ver'}>
                  <ViewTransition name="project-taxi" share="morph" default="none">
                    <Image
                      src="/studio/evidence/taxi-desktop-20261016-v9.webp"
                      alt={VISUAL_COPY[lang].taxiDesktopAlt}
                      width={1440}
                      height={940}
                      sizes="(max-width: 800px) 92vw, 61vw"
                      className="work-feature-desktop"
                    />
                  </ViewTransition>
                  <Image
                    src="/studio/evidence/taxi-mobile-20261016-v9.webp"
                    alt={VISUAL_COPY[lang].taxiMobileAlt}
                    width={390}
                    height={844}
                    sizes="(max-width: 800px) 24vw, 16vw"
                    className="work-feature-mobile"
                  />
                </a>
                <div className="work-feature-copy" data-motion="fade">
                  <h3>Taxi B&amp;B Essen</h3>
                  <p>{h.work.taxiText}</p>
                  <ul className="tag-list">{t.caseTags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                  <div className="work-links">
                    {lang === 'de' && <Link className="text-link" href="/projekte/taxi-bb-essen/" transitionTypes={['nav-forward']}>{h.work.taxiCase}<ArrowUpRight size={16} aria-hidden /></Link>}
                    <a className="text-link" href="https://www.taxibbessen.de/" data-track-id="hd-landing-a-2">{h.work.taxiSite}<ArrowUpRight size={16} aria-hidden /></a>
                  </div>
                </div>
              </article>
              <article id="tensa" className="work-feature work-tensa" data-spotlight>
                <Link href={h.work.tensa.href} transitionTypes={['nav-forward']} className="work-feature-visual" aria-label={h.work.tensa.case} data-motion="media" data-parallax data-tilt="5" data-cursor={lang === 'de' ? 'Ansehen' : lang === 'en' ? 'View' : 'Ver'}>
                  <ViewTransition name="project-tensa" share="morph" default="none">
                    <div className="work-feature-screen">
                      <AutoplayVideo poster="/projekte/tensa/launch-poster.webp" width={884} height={438} aria-label={h.work.tensa.video}>
                        <source src="/projekte/tensa/launch-einblick.mp4" type="video/mp4" />
                      </AutoplayVideo>
                    </div>
                  </ViewTransition>
                </Link>
                <div className="work-feature-copy" data-motion="fade">
                  <h3>TENSA</h3>
                  <p>{h.work.tensa.text}</p>
                  <ul className="tag-list">{h.work.tensa.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                  <div className="work-links">
                    <Link className="text-link" href={h.work.tensa.href} transitionTypes={['nav-forward']}>{h.work.tensa.case}<ArrowUpRight size={16} aria-hidden /></Link>
                    <a className="text-link" href={TENSA_GATE_URL} data-track-id="hd-landing-tensa-site">{h.work.tensa.site}<ArrowUpRight size={16} aria-hidden /></a>
                  </div>
                </div>
              </article>
            </section>
          </Glide>

          <ProofBand lang={lang} />

          <Glide>
            <section id="zusammenarbeit" className="home-together wrap" aria-labelledby="together-title">
              <header className="home-heading">
                <h2 id="together-title" data-motion="lines"><Lines text={h.together.title} /></h2>
              </header>
              <div className="together-list">
                {h.together.rows.map(row => (
                  <Disclosure
                    key={row.id}
                    id={row.id}
                    className="together"
                    motion="rule"
                    title={row.title}
                    summary={row.summary}
                    moreLabel={h.more}
                    lessLabel={h.less}
                    lazy={row.id === 'preise' && lang === 'de' ? <HomeDemo name="offers" lang={lang} /> : undefined}
                  >
                    {row.id === 'preise' && (
                      <div className="together-body">
                        <p>{PRICING[lang][2]}</p>
                        <p>{WEBSITE_PACKAGE[lang].timeline}</p>
                      </div>
                    )}
                    {row.id === 'ablauf' && (
                      <ol className="together-steps">
                        {steps.map(step => <li key={step.n}><h4>{step.t}</h4><p>{step.b}</p></li>)}
                      </ol>
                    )}
                    {row.id === 'hosting-wartung' && (
                      <div className="together-columns">
                        {hosting.cards.map(card => <div key={card.title}><h4>{card.title}</h4><p>{card.text}</p></div>)}
                      </div>
                    )}
                    {row.id === 'faq' && (
                      <div className="together-faq">
                        {t.faq.map(item => <div key={item.question}><h4>{item.question}</h4><p>{item.answer}</p></div>)}
                      </div>
                    )}
                  </Disclosure>
                ))}
              </div>
              <Link className="text-link together-all" href={localizedPath(lang, '/zusammenarbeit/')} transitionTypes={['nav-forward']}>
                {h.together.all}<ArrowUpRight size={16} aria-hidden />
              </Link>
            </section>
          </Glide>

          {lang === 'de' && <Glide><ProjectConfigurator /></Glide>}
        </main>
        <SiteFooter lang={lang} />
      </PageTransition>
      <StudioSchema lang={lang} />
    </>
  )
}
