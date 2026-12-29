import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { SERVICE_LINKS as services } from '@/lib/service-links'

export function LocalServices({ currentPath }: { currentPath?: string }) {
  return (
    <section className="mt-12" data-track-section="local-services">
      <h2>Digitale Projekte für Essen und das Ruhrgebiet</h2>
      <p>Ich bin Issa Hareb, in Essen ansässig, und arbeite für Kunden in Essen, Bonn und bundesweit an Websites, Anwendungen und digitalen Inhalten. {currentPath !== '/designstudio-essen/' && <>Wie ich arbeite und was du prüfen kannst, steht auf der Seite <Link href="/designstudio-essen/" className="text-link">Designstudio in Essen</Link>. </>}Bei Hareb Digital lassen sich Gestaltung, Entwicklung und Social Media aufeinander abstimmen: vom ersten Video über die passende Website bis zur Bearbeitung einer Anfrage.</p>
      <nav aria-label="Passende Leistungen für dein Projekt" className="mt-6 flex flex-wrap gap-6">
        {services.filter(service => service.href !== currentPath).map(service => (
          <Link key={service.href} href={service.href} className="text-link" data-track-id={`local-service-${service.href.split('/')[2]}`}>
            {service.label}<ArrowUpRight size={16} aria-hidden />
          </Link>
        ))}
      </nav>
    </section>
  )
}
