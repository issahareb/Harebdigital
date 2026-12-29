export const SERVICE_LINKS = [
  { href: '/leistungen/neue-website/', label: 'Webdesign & Entwicklung' },
  { href: '/leistungen/website-ueberarbeiten/', label: 'Website-Relaunch' },
  { href: '/leistungen/automatisierung/', label: 'Automatisierung' },
  { href: '/leistungen/gefunden-werden/', label: 'SEO, AEO & GEO' },
  { href: '/leistungen/webanwendungen/', label: 'Webanwendungen' },
  { href: '/leistungen/ki-telefonie/', label: 'KI-Telefonassistenz' },
  { href: '/leistungen/social-media-marketing/', label: 'Social Media Marketing' },
  { href: '/leistungen/motion-design/', label: 'Motion Design & Werbevideos' },
] as const

/* Navigation nach den vier Leistungen der Startseite, L.U.K.A.S. zuerst. */
export const SERVICE_GROUPS = [
  { href: '/#ablaeufe', label: 'L.U.K.A.S.', links: [{ href: '/lukas/', label: 'L.U.K.A.S. kennenlernen' }, SERVICE_LINKS[2], SERVICE_LINKS[5]] },
  { href: '/#websites', label: 'Websites & Shops', links: [SERVICE_LINKS[0], SERVICE_LINKS[1], SERVICE_LINKS[3]] },
  { href: '/#anwendungen', label: 'Webanwendungen', links: [SERVICE_LINKS[4]] },
  { href: '/#content', label: 'Content & Motion', links: [SERVICE_LINKS[6], SERVICE_LINKS[7]] },
] as const
