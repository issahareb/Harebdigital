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
import { CinematicHero } from './cinematic-hero'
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
import { VoiceStage } from './voice-stage'
import { ServiceObject } from './service-object'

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
          <CinematicHero
            lang={lang}
            copy={{
              headline: t.headline,
              kicker: t.kicker,
              intro: t.intro,
              project: lang === 'de' ? 'Deine Idee besprechen' : lang === 'en' ? 'Discuss your idea' : 'Hablemos de tu idea',
              scroll: t.scroll,
              motionOff: t.motionOff,
              motionOn: t.motionOn,
              heroAlt: t.heroAlt,
              heroChapters: t.heroChapters,
            }}
          />

          <Glide>
            <section id="arbeiten" className="home-work" aria-labelledby="work-title">
              <header id={lang === 'de' ? 'website-erleben' : undefined} className="home-heading wrap">
                <h2 id="work-title" data-motion="lines"><Lines text={t.workTitle} /></h2>
              </header>
              <article className="work-feature work-taxi" data-spotlight>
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
                <div className="work-feature-copy" data-motion="fade" style={{ '--d': '220ms' } as React.CSSProperties}>
                  <span className="project-index" aria-hidden>01 / 03</span>
                  <h3>Taxi B&amp;B Essen</h3>
                  <p>{h.work.taxiText}</p>
                  <ul className="tag-list">{t.caseTags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                  <div className="work-links">
                    {lang === 'de' && <Link className="text-link" href="/projekte/taxi-bb-essen/" transitionTypes={['nav-forward']}>{h.work.taxiCase}<ArrowUpRight size={16} aria-hidden /></Link>}
                    <a className="text-link" href="https://www.taxibbessen.de/" data-track-id="hd-landing-a-2">{h.work.taxiSite}<ArrowUpRight size={16} aria-hidden /></a>
                  </div>
                </div>
              </article>
              <article className="work-feature work-tensa" data-spotlight>
                <Link href={h.work.tensa.href} transitionTypes={['nav-forward']} className="work-feature-visual" aria-label={h.work.tensa.case} data-motion="media" data-parallax data-tilt="5" data-cursor={lang === 'de' ? 'Ansehen' : lang === 'en' ? 'View' : 'Ver'}>
                  <ViewTransition name="project-tensa" share="morph" default="none">
                    <div className="work-feature-screen">
                      <AutoplayVideo poster="/projekte/tensa/launch-poster.webp" width={884} height={438} aria-label={h.work.tensa.video}>
                        <source src="/projekte/tensa/launch-einblick.mp4" type="video/mp4" />
                      </AutoplayVideo>
                    </div>
                  </ViewTransition>
                </Link>
                <div className="work-feature-copy" data-motion="fade" style={{ '--d': '220ms' } as React.CSSProperties}>
                  <span className="project-index" aria-hidden>02 / 03</span>
                  <h3>TENSA</h3>
                  <p>{h.work.tensa.text}</p>
                  <ul className="tag-list">{h.work.tensa.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                  <div className="work-links">
                    <Link className="text-link" href={h.work.tensa.href} transitionTypes={['nav-forward']}>{h.work.tensa.case}<ArrowUpRight size={16} aria-hidden /></Link>
                    <a className="text-link" href={TENSA_GATE_URL} data-track-id="hd-landing-tensa-site">{h.work.tensa.site}<ArrowUpRight size={16} aria-hidden /></a>
                  </div>
                </div>
              </article>
              <article className="work-feature work-guardian" data-spotlight>
                <div className="work-feature-visual" data-motion="media" data-parallax data-tilt="5">
                  <Image src="/projekte/guardiangrid-login.jpg" alt="" width={1280} height={800} sizes="(max-width: 800px) 92vw, 61vw" className="work-feature-desktop" />
                </div>
                <div className="work-feature-copy" data-motion="fade">
                  <span className="project-index" aria-hidden>03 / 03</span>
                  <h3>GuardianGrid</h3>
                  <span className="project-status">{h.work.guardian.meta}</span>
                  <p>{original.arbeiten.projekte[0].text}</p>
                </div>
              </article>
            </section>
          </Glide>

          <section id="anspruch" className="home-approach wrap" aria-labelledby="approach-title">
            <h2 id="approach-title">
              {t.approach[0]}
              <br />
              <ScrollAccent text={t.approach[1]} />
            </h2>
            <p data-motion="fade">{lang === 'de' ? 'Zeig, was dich ausmacht. Schaffe Vertrauen. Mach den nächsten Schritt einfach. Genau dafür entwickle ich deine Website.' : t.approachText}</p>
          </section>

          <Marquee lang={lang} />

          <section id="leistungen" className="home-services wrap" aria-labelledby="services-title">
            <header className="home-heading">
              <h2 id="services-title" data-motion="lines"><Lines text={t.servicesTitle} /></h2>
              <p>
                <Link href={localizedPath(lang, '/leistungen/neue-website/')} transitionTypes={['nav-forward']} data-track-id="home-local-webdesign">{h.servicesLink}</Link>{' '}
                {h.servicesIntro}
              </p>
            </header>
            <div className="category-list">
              {h.categories.map(category => (
                <Disclosure
                  key={category.id}
                  id={category.id}
                  className="category"
                  motion="rule fade"
                  cursor={lang === 'de' ? ['Öffnen', 'Schließen'] : lang === 'en' ? ['Open', 'Close'] : ['Abrir', 'Cerrar']}
                  title={<><ServiceObject id={category.id} /><span>{category.title}</span></>}
                  summary={category.summary}
                  moreLabel={h.more}
                  lessLabel={h.less}
                  aside={
                    <ul className="category-items">
                      {category.items.map(item => (
                        <li key={item.label}>
                          {item.href
                            ? <Link href={item.href} transitionTypes={['nav-forward']}>
                                <ViewTransition name={`service-${item.href.replace(/^\/(en|es)/, '').replace(/[^a-z]+/g, '-')}`} share="text-morph" default="none">
                                  <span className="category-item-label">{item.label}</span>
                                </ViewTransition>
                                <span className="category-item-text">{item.text}</span>
                                <ArrowUpRight size={16} aria-hidden />
                              </Link>
                            : <span className="category-item-static"><span className="category-item-label">{item.label}</span><span className="category-item-text">{item.text}</span></span>}
                        </li>
                      ))}
                    </ul>
                  }
                  lazy={category.demos.length > 0 && (lang === 'de' || category.demos.includes('voice'))
                    ? <>{category.demos.filter(d => lang === 'de' || d === 'voice').map(demo => <HomeDemo key={demo} name={demo} lang={lang} />)}</>
                    : undefined}
                >
                  <div className="category-body">
                    <p className="category-lead">{category.lead}</p>
                    {category.proof && (
                      <div className="category-proof">
                        <h4>{category.proofTitle}</h4>
                        <dl>
                          {category.proof.map(row => (
                            <div key={row.text}><dt>{row.text}</dt><dd>{row.value}</dd></div>
                          ))}
                        </dl>
                        {category.proofLink && (
                          <Link className="text-link" href={category.proofLink.href} transitionTypes={['nav-forward']}>
                            {category.proofLink.label}<ArrowUpRight size={16} aria-hidden />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </Disclosure>
              ))}
            </div>
          </section>

          <ProofBand lang={lang} />
          <VoiceStage lang={lang} />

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
