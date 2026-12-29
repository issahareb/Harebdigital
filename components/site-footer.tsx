import { RollText } from './roll-text'
import Link from 'next/link'
import { SERVICE_LINKS } from '@/lib/service-links'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { HdLang } from '@/lib/hd-texte'
import { HD_TEXTE } from '@/lib/hd-texte'
import { STUDIO_COPY } from '@/lib/studio-copy'
import { localizedPath } from '@/lib/locale'
import { profiles } from '@/lib/profiles'
import { marke, PORTFOLIO } from '@/lib/marke'
import { PrivacySettingsLink } from './privacy-settings-link'
import { Robot } from './play/robot'

export function SiteFooter({ lang, compact = false }: { lang: HdLang; compact?: boolean }) {
  const t = STUDIO_COPY[lang]
  const services = lang === 'de' ? SERVICE_LINKS : HD_TEXTE[lang].leistungen.punkte.map(({ slug, titel }) => ({
    href: localizedPath(lang, `/leistungen/${slug}/`),
    label: titel,
  }))
  return (
    <footer data-track-section="site-footer-footer-1" className={`site-footer${compact ? ' site-footer--compact' : ''}`} data-spotlight>
      {!compact && (
        <div className="footer-invite wrap" data-reveal>
          <div>
            <span className="eyebrow">{t.project}</span>
            <h2 data-motion="rise">
              {t.contactTitle[0]}
              <br />
              <span>{t.contactTitle[1]}</span>
            </h2>
          </div>
          <div className="footer-invite-right">
            <p>{t.contactText}</p>
            <div className="footer-actions">
              <Link data-track-id="site-footer-link-2" data-magnetic data-fill className="button button-dark" href={localizedPath(lang, '/kontakt/')}>
                <RollText>{lang === 'de' ? 'Kontakt aufnehmen' : lang === 'en' ? 'Get in touch' : 'Contactar'}</RollText>
                <span className="cta-arrow"><ArrowUpRight size={18} aria-hidden /></span>
              </Link>
              <a data-track-id="site-footer-portfolio" data-magnetic className="text-link" href={PORTFOLIO + localizedPath(lang)} rel="me">
                <RollText>{lang === 'de' ? 'Zum Portfolio' : lang === 'en' ? 'View portfolio' : 'Ver portfolio'}</RollText>
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
            <a data-track-id="site-footer-a-3" className="footer-email" href={`mailto:${marke.kontaktEmail}`}>
              {marke.kontaktEmail}
            </a>
          </div>
        </div>
      )}
      {!compact && (
        <div className="footer-wordmark" data-motion="rise">
          <span className="footer-peek" aria-hidden><Robot face="happy" /></span>
          <span className="footer-brand-frame" data-parallax data-tilt="3">
            <Image src="/brand/hareb-digital-dark-v3.png" alt="Hareb Digital" fill sizes="94vw" className="brand-image" />
          </span>
        </div>
      )}
      <nav className="footer-services wrap" aria-label={t.nav[1]}>
        <span className="eyebrow">{t.nav[1]}</span>
        <div>
          {services.map(service => <Link key={service.href} href={service.href}>{service.label}<ArrowUpRight size={14} aria-hidden /></Link>)}
          {lang === 'de' && <Link href="/designstudio-essen/" data-track-id="site-footer-designstudio">Designstudio in Essen<ArrowUpRight size={14} aria-hidden /></Link>}
          <Link href={localizedPath(lang, '/lukas/')} data-track-id="site-footer-lukas">L.U.K.A.S.<ArrowUpRight size={14} aria-hidden /></Link>
        </div>
      </nav>
      <div className="footer-bottom wrap">
        <p>
          © {new Date().getFullYear()} Hareb Digital ·{' '}
          <a data-track-id="site-footer-a-4" href={PORTFOLIO + localizedPath(lang, '/portfolio')} rel="me">
            Issa Hareb
          </a>
          {' · '}<a href={profiles.github} rel="me">GitHub</a>
          {' · '}<a href={profiles.linkedin} rel="me">LinkedIn</a>
          <br />
          {lang === 'de'
            ? 'In Essen ansässig · Projekte in Essen, Bonn und bundesweit'
            : lang === 'en'
              ? 'Based in Essen · Projects in Essen, Bonn and across Germany'
              : 'Con base en Essen · Proyectos en Essen, Bonn y toda Alemania'}
        </p>
        <nav
          aria-label={
            lang === 'de'
              ? 'Rechtliche Informationen'
              : lang === 'es'
                ? 'Información legal'
                : 'Legal information'
          }
        >
          <Link data-track-id="site-footer-link-5" href="/impressum/">{HD_TEXTE[lang].fuss.impressum}</Link>
          <Link data-track-id="site-footer-link-6" href="/datenschutz/">{HD_TEXTE[lang].fuss.datenschutz}</Link>
          <PrivacySettingsLink lang={lang} />
          <a data-track-id="site-footer-a-7" href={`mailto:${marke.kontaktEmail}`}>
            {lang === 'de' ? 'Kontakt' : lang === 'es' ? 'Contacto' : 'Contact'}
            <ArrowUpRight size={13} aria-hidden />
          </a>
        </nav>
      </div>
    </footer>
  )
}
