# Google-Vorgaben und Stand von hareb.digital (29.12.2026)

Grundlage: [Search Essentials](https://developers.google.com/search/docs/essentials), [technische Anforderungen](https://developers.google.com/search/docs/essentials/technical), [Hinweise für KI-Funktionen](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) und die [Bots von OpenAI](https://developers.openai.com/api/docs/bots). Gelesen am 29.12.2026.

## Technische Anforderungen

| Vorgabe | Stand | Nachweis |
| --- | --- | --- |
| Googlebot ist nicht ausgesperrt | erfüllt | `app/robots.ts` erlaubt alle Bots, auch OAI-SearchBot, GPTBot, PerplexityBot und ClaudeBot |
| Seiten antworten mit Status 200 | erfüllt | `npm run check:seo` |
| Inhalt ist indexierbar | erfüllt | Vorgerendertes HTML, kein `noindex` außer Impressum und Datenschutz |

## Empfehlungen

| Vorgabe | Stand | Anmerkung |
| --- | --- | --- |
| Hilfreiche, eigene Inhalte | erfüllt | Kundenprojekt mit Messreihe, offene Preise, prüfbare Auswahlkriterien |
| Suchbegriffe in Titel, Überschrift, Alternativtext und Linktext | seit heute erfüllt | „Designstudio“ kam vorher auf keiner Seite vor. Jetzt: Startseite, `/designstudio-essen/`, Links im Fußbereich und auf den Leistungsseiten |
| Verlinkungen sind lesbar für Suchmaschinen | erfüllt | Normale Links im HTML, Sitemap |
| Bilder, Videos und strukturierte Daten nach Vorgabe | erfüllt | Alternativtexte, `VideoObject`, `ProfessionalService`, `BreadcrumbList` |
| Website anderswo bekannt machen | offen | Geht nur außerhalb des Codes, siehe unten |
| Darstellung in Suchergebnissen steuern | erfüllt | Individuelle Titel und Beschreibungen, Canonicals, hreflang |

Für die KI-Funktionen der Google-Suche verlangt Google keine `llms.txt`, keine besondere Auszeichnung und keine Texte eigens für KI. Die vorhandene `llms.txt` bleibt eine Navigationshilfe.

## Außerhalb des Codes

1. Search Console: Inhaberschaft bestätigen, Sitemap einreichen und prüfen, ob die Website für die [KI-Funktionen der Suche](https://support.google.com/webmasters/answer/16908024) zugelassen ist.
2. Google-Unternehmensprofil: Kategorie, Leistungen und Fotos vollständig halten. Echte Kunden um eine Bewertung bitten.
3. Eigenständige Verzeichnisse und Vergleiche für Essen: Eintrag vorschlagen. Bezahlte Plätze sind dort meist als Anzeige gekennzeichnet.

Eine Empfehlung durch ChatGPT, Gemini oder die Google-Suche lässt sich nicht garantieren.
