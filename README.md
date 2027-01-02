# Hareb Digital | hareb.digital

Website des Designstudios Hareb Digital von Issa Hareb in Essen: Webdesign, Software, Motion Design und der KI-Agent L.U.K.A.S. Next.js 16, React 19 und Tailwind 4. Alle Inhaltsseiten werden beim Build als HTML vorgerendert; `next start` übernimmt die Auslieferung und Bildoptimierung.

## Entwicklung und Prüfung

```bash
npm ci
npm run dev
npm run build
npm run typecheck
npm run start
# Gegen den laufenden Produktionsserver, standardmäßig localhost:3000:
npm run check:seo
# Browserprüfung nach Installation des Testbrowsers:
npx playwright install chromium
npm run check:browser
npm run check:motion
# Lukas-Demo in drei Sprachen, alle Entscheidungen, ohne Außenwirkung:
npm run check:lukas
# Separater Check der tatsächlichen Veröffentlichungsbereitschaft:
npm run pruefen
```

`SEO_BASE_URL` kann für `check:seo` einen anderen Testserver setzen. Der Test prüft die tatsächlich ausgelieferte HTML-Ausgabe der 60 mehrsprachigen Seiten (20 Adressen in drei Sprachen): Status, Sprache, genau eine H1, individuelle Titel, Beschreibungen, Canonicals, wechselseitige hreflang-Links, Open Graph, sichtbare FAQ-Inhalte und JSON-LD. Auf den acht ausschließlich deutschen Seiten (`germanOnlyPaths` im Test) prüft er zusätzlich Status, Sprache, Canonical und die Sprachschalter: EN und ES führen auf vorhandene Startseiten. Sitemap, Robots, interne Links, Fehlerseiten und Asset-Caching werden ebenfalls geprüft.

## Adressen und Sprachen

| Inhalt | Deutsch | Englisch | Spanisch |
| --- | --- | --- | --- |
| Startseite | `/` | `/en/` | `/es/` |
| Kontakt | `/kontakt/` | `/en/kontakt/` | `/es/kontakt/` |
| Leistungen | `/leistungen/[slug]/` | `/en/leistungen/[slug]/` | `/es/leistungen/[slug]/` |

`app/(de)` und `app/[lang]` haben eigene Root-Layouts mit korrektem HTML-Sprachattribut. Die Adresse legt die Sprache fest; Cookies, Geolocation und Accept-Language ändern den Seiteninhalt nicht. Alte deutsche Leistungsadressen bleiben erhalten. Impressum und Datenschutz bleiben deutsch und tragen `noindex, follow`; sie sind crawlbar, damit dieses Signal gelesen werden kann.

Die Sitemap enthält die 60 mehrsprachigen und die acht ausschließlich deutschen Seiten. Eine neue deutsche Seite braucht einen Eintrag in `app/sitemap.ts`, in `germanOnlyPaths` und mindestens einen Link von einer bestehenden Seite. Kein künstliches `lastmod` bei jedem Build. `public/llms.txt` ist eine zusätzliche Navigationshilfe, kein Ranking-Signal und keine AEO-Garantie.

## Auffindbarkeit in Essen

`/designstudio-essen/` beantwortet die Suche nach einem Designstudio in Essen: Arbeitsweise, Messwerte eines Kundenprojekts, Preise, Eckdaten und fünf Fragen, mit denen sich jedes Studio prüfen lässt. Die Lupe (`components/studio-lens.tsx`) zeigt an der echten Website von Taxi B&B Essen, welche Technik hinter der Gestaltung steckt. Messwerte kommen aus `data/performance-20261016.json`, Preise aus `lib/pricing.ts`. Superlative, Bewertungen und Kundenzahlen ohne Beleg gehören nicht auf die Seite.

Welche Vorgaben von Google erfüllt sind und was nur außerhalb des Codes geht, steht in [docs/seo-abgleich-2026-12-29.md](docs/seo-abgleich-2026-12-29.md).

## Gestaltung und Animation

Hareb Digital verkauft vier Leistungen, und L.U.K.A.S. führt sie an. Er ist Gastgeber der Website: im Startbild nimmt er Aufträge entgegen, in der Demo arbeitet er sie ab, im Fußbereich schaut er über den Schriftzug. Farben, Schrift und Flächen stehen in `app/auftritt.css`, das nach allen anderen globalen Styles geladen wird. Überschriften laufen in Anybody, Text in Manrope; beide Schriften liefert die eigene Domain aus.

`components/play/` enthält alles Spielerische. `robot.tsx` zeichnet L.U.K.A.S. als SVG mit Gesichtsausdrücken und Blick zum Zeiger. `hero.tsx` ist das Startbild: Mail, Angebote, Anruf und Foto lassen sich antippen oder mit der Maus zu ihm ziehen und starten dann den passenden Auftrag. `shift-demo.tsx` spielt ihn durch. Die Ablauflogik steht getrennt von den Texten in `shift-flow.ts`, die Texte in `shift-copy.ts`. Jeder Auftrag hält mindestens einmal an und wartet auf eine Entscheidung. Alle Daten sind erfunden, die Demo sendet nichts. Solange sie nicht im Bild ist, steht sie still.

Die zwölf Ratgeber in `lib/lukas-guides/` haben je eine deutsche, englische und spanische Fassung. Die statischen Routen und die Sitemap verwenden dieselbe Themenliste. Die drei Dateien `public/lukas/vergleich-*.txt` enthalten synthetische Aufgaben und Auswertungsbögen. Bei Änderungen alle drei Fassungen und die erwarteten Pfade im SEO-Test abgleichen. Die Beispiele für Rückrufe, E-Mail, n8n und den Vergleich von vier Assistenten verlinken feste GitHub-Versionen. Beim Aktualisieren die Anleitungen und die erwarteten Ergebnisse mit der neuen Version vergleichen.

L.U.K.A.S. ist auf der ganzen Website vielseitig beschrieben: 14 Einsatzbereiche in `components/lukas/capabilities.tsx`, darunter Motion-Videos, Automatisierungen und Arbeiten an Websites. Ein neuer Bereich braucht Texte in drei Sprachen, eine Zeichnung in `capability-art.tsx` und eine Farbe in `capabilities.module.css`.

Die Grafiken der Leistungen und Einsatzgebiete sind gezeichnete SVGs (`service-art.tsx`, `capability-art.tsx`), es werden dafür keine Bilder geladen. Unterseiten bekommen über `components/page-head.tsx` einen farbigen Kopf mit derselben Bildwelt.

Der Pauseknopf im Startbild hält dessen Bewegung an. Bei `prefers-reduced-motion` erscheinen Auftrag und Ergebnis ohne Flug und Zeitablauf, die Demo startet dann auch nicht von selbst. `check:motion` prüft Startbild, Pause, Menü und reduzierte Bewegung, `check:lukas` alle Wege durch die Demo. Der frühere Scrollfilm ist entfernt; seine Mediendateien liegen als Quellen weiter in `public/studio/impulse/`.

Sieben zusätzliche Motive begleiten Leistungen, Studio, Social Media und Kontakt. Reale Projekt- und Instagram-Nachweise bleiben erhalten. Quellen, Prompts, Job-IDs und Dateigrößen stehen in `docs/asset-provenance.json`. Responsive AVIF-/WebP-Dateien und der Film liegen versioniert in `public/studio/impulse/`. Schriften und eigene Medien werden über die eigene Domain ausgeliefert.

Die Startseite ist seit dem 03.12.2026 bewusst knapp: Startbild, vier Leistungen (L.U.K.A.S. & Automatisierung, Websites & Shops, Webanwendungen, Content & Motion), Demo, Einsatzgebiete, Projekte, Zahlen, Zusammenarbeit und Projektkonfigurator. Jeder Bereich öffnet sich über das Plus an Ort und Stelle (`components/disclosure.tsx`). Der Inhalt steht weiter im HTML (`hidden="until-found"`), Google liest ihn und die Seitensuche des Browsers klappt ihn von selbst auf. Ein Anker wie `/#preise` öffnet den passenden Bereich. Die interaktiven Demos laden erst beim Öffnen (`components/home-demos.tsx`). Texte stehen in `lib/home-copy.ts`.

Seitenwechsel und Aufklappen laufen über Reacts `<ViewTransition>` (`experimental.viewTransition` in `next.config.mjs`, Regeln in `app/transitions.css`). Links nach innen gleiten vorwärts, Brotkrumen und Rücklinks zurück. Leistungstitel und Projektbilder morphen von der Startseite in ihre Unterseite. Das Menü öffnet sich als Kreis aus dem Menüknopf. Bei reduzierter Bewegung bleiben nur Überblendungen. Die frühere Pinterest-Werkschau ist entfernt.

Das animierte Vollbildmenü nutzt ein natives modales Dialogelement mit Fokusbegrenzung, Escape und Wiederherstellung des Fokus. Für einen vorhandenen Chromium-Browser kann `PLAYWRIGHT_CHROMIUM_EXECUTABLE` gesetzt werden.

`components/scroll-accent.tsx` färbt die zweite Zeile von „Was kann er? Wo hakt es?“ beim Scrollen Buchstabe für Buchstabe ein. Die vollständige Überschrift bleibt im HTML; bei reduzierter Bewegung steht sie sofort in voller Farbe.

## Inhalte und Kontakt

`lib/studio-copy.ts` enthält die neuen redaktionellen Texte und FAQ in drei Sprachen. `lib/hd-texte.ts` enthält die vorhandenen Leistungsdetails, Projekttexte und Formularbeschriftungen. Projektdaten werden nicht als aktuelle Ergebnisse oder garantierte Kundenerfolge ausgegeben. Die Organisation und der Gründer behalten die bereits im Portfolio und im Taxi-Projekt verwendeten Schema-IDs.

Die Social-Nachweise stammen vom ehemaligen Instagram-Account dailyraphood und sind entsprechend als Archiv gekennzeichnet. Der sichtbare Profil-Link „Mr Han“ führt zu TikTok (`@issa3701`).

Das Formular sendet die Anfrage direkt über `app/api/kontakt/route.ts` (`lib/contact-mail.ts`) per Resend an die fest im Server hinterlegte Adresse. Dafür muss `RESEND_API_KEY` gesetzt sein, sonst antwortet der Server mit 503. Erfolg wird erst nach bestätigter Antwort des Servers angezeigt. Bei einem Fehler bleibt ein vorbereiteter E-Mail-Link als Ausweg. Die Auswahl kann mit `?leistung=automatisierung` vorbelegt werden. Der Projektkonfigurator der deutschen Startseite übergibt seine Angaben an dieses Formular und sendet selbst nichts.

## Noch offene Angaben vor einer Veröffentlichung

Die ladungsfähige Postanschrift (c/o Online-Impressum, Sankt Augustin) steht im Impressum. Sie ist kein Geschäftssitz und darf nirgends als Sitz oder Standort auftauchen. Weitere Angaben werden nicht aus dem Design abgeleitet oder erfunden; `npm run pruefen` meldet die noch offenen Geschäftsdaten und rechtlichen Textprüfungen. Auf der Kontaktseite wird eine fehlende Telefonnummer nicht als defekter Telefonlink angeboten.

Die aktuellen Prüfergebnisse und ihre Grenzen stehen in `docs/verification.json`. Visuelle Vorschauen: `docs/preview-desktop.png`, `docs/preview-mobile.png`, `docs/preview-flight.png`, `docs/preview-fullscreen.webp` und `docs/preview-menu.png`.

Die bestehende Railway-Konfiguration deployt `npm run build` aus `main`.

Die Telefonie-Sektion verwendet eine offene Gestaltung auf dem Seitenhintergrund, ohne äußere Karte, verschachtelte Rahmen oder Status-Kacheln. Angebotsgalerie, Navigation und Datenschutzschalter verzichten ebenfalls auf zusätzliche dekorative Umrandungen; Fokusmarkierungen bleiben erhalten.

Das Menü (`components/site-menu.tsx`) zeigt die vier Leistungen als farbige Kacheln mit denselben Grafiken wie die Startseite: auf dem Handy im ganzen Dialogfeld, am Rechner im Feld unter „Leistungen“. Eine Kachel mit Plus öffnet ihre Unterseiten.

`components/service-labs.tsx` enthält die beiden Beispiele zum Ausprobieren auf den Seiten SEO und Automatisierung. Suche und KI-Antwort zeigen genau die Angaben, die auf der erfundenen Website eingeschaltet sind. Der Automatisierungsablauf wartet auf die Freigabe des Besuchers.

`components/film-gallery.tsx` zeigt eigene Filme im Hochformat auf den Seiten Motion Design, Social Media, KI-Telefonie, Zusammenarbeit und L.U.K.A.S. Ein weiterer Film braucht einen Eintrag in `lib/films.ts` und drei Dateien in `public/videos/filme`: Film (H.264, 720 × 1280, crf 27, AAC, faststart), Standbild und Szenenstreifen. Vor dem Abspielen lädt nur der Szenenstreifen, der Film erst beim Antippen.

Animationen respektieren reduzierte Bewegung, Sichtbarkeit und Hintergrund-Tabs. Die Designgalerie ist wieder an vertikales Scrollen gekoppelt; auf kurzen Bildschirmen und bei reduzierter Bewegung bleibt sie direkt wischbar. Nur der aktive sichtbare Clip spielt. Der ChatGPT-Beleg zeigt einen als Auszug markierten Ausschnitt bis vor dem separaten Einordnung-Absatz; die unveränderte Originalaufnahme bleibt verlinkt. Unicode-Pfeile in sichtbaren Verweisen sind durch SVG-Symbole ersetzt.
