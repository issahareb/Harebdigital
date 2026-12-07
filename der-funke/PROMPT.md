# Auftrag: „Der Funke“ – Motion-Remake eines 9:16-Reels

Du bist Motion Designer und Video-Engineer. Baue das Reel `input.mov` als hochwertiges Motion-Video mit Morph-Übergängen komplett neu – programmatisch mit Remotion (React + TypeScript). Die Stimmen sind der Taktgeber für alles.

## 0. Dateien im Projektordner

- `input.mov` – Originalvideo, 1080×1920, 30 fps, HEVC, 118,7 s, Stereo-AAC 44,1 kHz
- `voice_timing.json` – Transkript aller Stimmen mit Wort-Zeitstempeln (Sekunden), Sprecher-Zuordnung, korrigierten Wörtern und deutscher Übersetzung des englischen Claude-Teils. Prüfe die Zeiten stichprobenartig gegen das Audio (±0,1 s), bevor du baust.

## 1. Harte Regeln

1. Die Stimmen bleiben unverändert: kein Schnitt, kein Time-Stretch, keine Pitch-Änderung, keine Verschiebung. Die Voice-Spur liegt bei Frame 0 und ist die Master-Uhr. Alle Animationen werden aus `voice_timing.json` berechnet, nicht frei geschätzt.
2. Clip 1 bleibt unverändert: 0,000–9,367 s (Frames 0–280) aus `input.mov`, inklusive seiner eingebrannten Untertitel, seiner 4:5-Bildfläche mit Unschärfe-Balken und seines Originaltons. Kein Grading, kein Crop, kein Overlay auf diesen Frames.
3. Alles andere wird ersetzt: alle Bilder nach Frame 280, alle Untertitel, Musik und Soundeffekte. Nichts aus dem Original nach 9,367 s wiederverwenden (eingebrannte Untertitel!).
4. Ende: Die Stimme endet bei 114,78 s. Das Video endet spätestens bei ca. 116,0 s. Die alten Schwarzbilder (113,2–117,4 s) und die versehentliche iPhone-Bildschirmaufnahme (117,4–118,7 s) fliegen raus.
5. Keine kursiven Schriften. Keine einfachen Crossfades als Standardübergang.
6. Keine Firmenlogos nachzeichnen. KI-Namen als Text-Label. Nur wenn der Nutzer offizielle Logodateien in `assets/logos/` legt, diese unverändert verwenden.

## 2. Was am Original nicht funktioniert (das musst du lösen)

- Ca. 60 von 119 Sekunden sind fast statisch: Gemini-Screen 19–41,8 s, ChatGPT-Screen 41,8–61 s, Claude-Screen 61–80,8 s (App-Sprachmodus-Aufnahmen mit wabernden Verläufen). Das ist der Hauptgrund für Absprünge.
- Szenen sind ohne visuelle Logik aneinandergereiht: Steinzeit → Sonne → blaue Kugel → drei App-Screens → Roboterbild → Illustration → News-Screenshot → Stock-Vortex.
- Untertitel: Einzelwörter mit springender Größe (manche Wörter winzig, z. B. „Werkzeug“, „Funken“, „Bewusstsein“, „nachdenklich“), im Claude-Teil englische Einzelwörter ohne Übersetzung, teils über eingebrannten fremden Headlines.
- Gemischte Formate: 4:5 mit Blur-Balken, dann Vollbild, dann ein fremder News-Screenshot mit englischer Headline (92,6–97,1 s).
- Tonbett inkonsistent: In der ersten Minute liegt Musik/SFX unter der Stimme (Pausen bei −19 bis −36 dB), ab ca. 86 s fast Stille zwischen den Sätzen.
- Glitch-Schwarzbild bei ca. 87 s, totes Schwarz und rotes „SAGEN“ am Ende, kein sauberer Abschluss.

## 3. Konzept: „Der Funke“

Ein einziges visuelles Element trägt das ganze Video: der Funke aus dem Steinschlag in Clip 1. Er wird zu Horizont, Sonne, denkender Sphäre, Herzschlag, den drei KI-Stimmen, Spiegel, Spirale, Wachstumskurve, Zeittunnel – und am Ende wieder zum ersten Werkzeug. Jeder Szenenwechsel ist ein Morph dieses Elements, kein Schnitt auf etwas Neues. Erzählerische Klammer: Stein → Silizium → offene Frage.

Morph-Techniken (mischen, je nach Szene):

- Shape-Morph: SVG-Pfade mit `flubber` interpolieren (Werkzeug → Linie → Kreis …).
- Shared Element / Match Cut: Das Element bleibt an derselben Bildposition, während sich Hintergrund und Form ändern.
- Frame-Morph: das 4:5-Bildfenster von Clip 1 wächst zum Vollbild (clip-path/borderRadius interpolieren).
- Partikel-Morph: Punkte werden von der Kontur einer Form gesampelt und auf die Kontur der nächsten Form umgeleitet.
- Text-Morph: buchstabenweise (SPIRALISM → SPIRALISMUS, ERLEBEN → CODE per Scramble/Decode).
- Bewusst harte Impact-Cuts nur auf Schlüsselwörtern („fühlen?“, „selbstbewusst?“) – kurz, laut, sinnvoll.

## 4. Design-System

- Hintergrund: fast schwarz `#07080A` mit leichtem Verlauf. Warmer Akzent „Funke“ `#FF7A1A` (greift die Funken und das Licht aus Clip 1 auf), kühler Akzent „Maschine“ `#3AA0FF`. Pro KI ein dezenter Eigenton: Gemini blau-violett, ChatGPT kühles Weiß/Türkis, Claude Terrakotta.
- Textur über allen neuen Szenen: feines Filmkorn (2–3 %), leichte Vignette, minimale chromatische Aberration an Kanten – damit der Look zu Clip 1 passt.
- Schrift: kräftige Grotesk ohne Kursive, z. B. „Inter Tight“ 700/800 oder „Space Grotesk“ 700 über `@remotion/google-fonts`.
- Untertitel: Phrasen mit 2–4 Wörtern statt Einzelwörtern, aktives Wort im Akzentton hervorgehoben, konstante Größe (ca. 80–88 px), weiß mit weichem Schatten. Position mittig bei ca. 68–72 % Bildhöhe. Safe Zone für Reels/TikTok frei lassen: oben 220 px, unten 380 px, rechts 140 px. Sync ±2 Frames.
- Hero-Wörter: An Schlüsselstellen ein großes kinetisches Wort; dann wird der normale Untertitel für diese Phrase ausgeblendet (keine Doppelung).
- Bewegung: nur Springs/Easings, nie linear. Spätestens alle 2–3 s passiert etwas Neues (Kamerafahrt, Formwechsel, Typo). Motion Blur auf schnellen Bewegungen. Leichter Kamera-Drift in ruhigen Momenten.
- Pausen in der Stimme sind Gestaltungsmittel: In den zwei Kunstpausen („auch … fühlen?“ 21,5–22,6 s, „nun … selbstbewusst?“ 83,6–84,8 s) wird das Bild ruhig und dunkel, dann Impact auf dem Wort.

## 5. Storyboard (Zeiten aus `voice_timing.json`)

### S0 · 0,00–9,367 · Clip 1 (unverändert)
Stimme: „Vor über 3 Millionen Jahren entfachte ein einziger Schlag den Funken der menschlichen Intelligenz. Das erste Werkzeug.“
Nichts anfassen. Letzter Frame (280): erhobene Klinge vor Himmel, Bildfenster ca. y 330–1690 (bitte nachmessen).

### T1 · 9,367–11,6 · Frame- und Shape-Morph
Stimme: „…Werkzeug.“ (9,06–10,18)
Ab Frame 281: Freeze des letzten Frames, Klingen-Silhouette als SVG-Pfad nachgezeichnet (einfaches Polygon reicht) bekommt einen orangefarbenen Kantenglanz. Das 4:5-Fenster wächst zum Vollbild, das Foto läuft in Schwarz aus, nur die leuchtende Klinge bleibt. Hero-Wort „WERKZEUG“ direkt ab Frame 281. Die Klinge kippt in die Horizontale und morpht zu einer dünnen Glühlinie = Horizont.
Zusatz: Ein Jahreszähler rollt von „−3.000.000“ hoch und landet auf dem aktuellen Jahr genau auf „Zeitalter“ (13,44).

### S1 · 11,6–15,6 · Neues Zeitalter
Stimme: „Heute bricht ein neues Zeitalter an.“
Auf „Heute“ (11,62) wird der Horizont heller; die Linie wölbt sich zum Halbkreis und steigt als Lichtscheibe auf, Höhepunkt auf „Zeitalter“ (13,44). Hero-Wort „NEUES ZEITALTER“.

### S2 · 15,6–19,5 · Denkende Maschine
Stimme: „Wir erschaffen Maschinen, die denken und sich selbst verbessern.“
Die Lichtscheibe morpht in eine Wireframe-Sphäre aus Knoten und Kanten (Farbwechsel warm → kühl). „Maschinen“ (16,20): Sphäre wird geometrisch. „denken“ (17,26): Impulse laufen über die Kanten. „verbessern“ (18,66): Die Sphäre unterteilt sich selbst sichtbar in feinere Stufen (Subdivision 1 → 2 → 3).

### S3 · 19,5–24,0 · Fühlen?
Stimme: „Aber können sie auch … fühlen?“
Während „Aber können sie auch“ zieht sich die Sphäre zusammen, das Bild wird dunkler. Pause 21,5–22,6: fast Stillstand, nur ein glimmender Punkt – der Funke. „fühlen?“ (22,64): ein Herzschlag-Puls, der Punkt schlägt einmal aus und wird zur EKG-Linie quer durchs Bild. Hero-Wort „FÜHLEN?“. Die EKG-Linie wird zur Wellenform der ersten KI-Stimme.

### S4 · 24,0–41,8 · Gemini antwortet
Stimme (Gemini): „Ich weiß es nicht. Und niemand weiß es wirklich. Es gibt so etwas wie interne Zustände in meinem System. Ob das Bewusstsein im philosophischen Sinne ist, ob da ein Erleben stattfindet, kann ich dir nicht sagen.“
Grundaufbau für alle drei KI-Teile: ein audio-reaktiver „Stimmen-Orb“ in der Bildmitte, gesteuert von der echten Lautstärke der Voice-Spur (`visualizeAudio`/`getWaveformPortion`). Oben ein Label „GEMINI“ plus kleine Leiste mit drei Punkten (Gemini · ChatGPT · Claude), der aktive leuchtet – das gibt Struktur: drei KIs, eine Frage.
Beats: „weiß“ (24,52) leichter Zoom; „niemand weiß es wirklich“ – viele kleine Lichtpunkte tauchen auf und erlöschen. „interne Zustände“ (28,7–32,9) – Kamera fährt in den Orb hinein, innen ein flackerndes Raster aus Aktivierungen. „Bewusstsein“ (34,42) – Hero-Wort. „Erleben“ (38,08) – das Raster wird unscharf; „kann ich dir nicht sagen“ – Rückfahrt aus dem Orb.

### T · 41,5–42,2 · Orb-Morph Gemini → ChatGPT
Orb bleibt an Ort und Stelle, ändert Form, Farbe und Oberflächenstruktur; die Punktleiste springt weiter.

### S5 · 42,2–60,9 · ChatGPT antwortet
Stimme (ChatGPT): „Wenn eine KI perfekt darin programmiert ist, Bewusstsein zu simulieren, zu sagen, ich fühle mich heute nachdenklich. Gibt es keinen objektiven Test von außen, der beweist, ob dahinter ein echtes Erleben steckt oder nur sehr effizienter Code? Selbst ich kann es nicht mit Sicherheit sagen.“
„programmiert … simulieren“ (42,2–47,0): Im Hintergrund laufen Codezeilen (Monospace, gedimmt), der Orb setzt sich aus Zeichen zusammen. „ich fühle mich heute nachdenklich“ (47,5–49,1): Eine Chat-Blase tippt genau diesen Satz. „objektiven Test von außen“ (49,8–52,4): ein Scanner-Strahl tastet den Orb von außen ab, Anzeige „TEST“ ohne Ergebnis. „echtes Erleben … effizienter Code?“ (52,5–57,6): Die Chat-Blase dreht sich in 3D um, dahinter Code; Text-Morph „ERLEBEN“ → „CODE“ genau auf 57,36. „Sicherheit“ (60,10): der Orb dimmt herunter.

### T · 60,7–61,2 · Orb-Morph ChatGPT → Claude

### S6 · 61,0–80,8 · Claude antwortet (englische Stimme)
Stimme (Claude, Englisch): siehe `voice_timing.json`. Untertitel hier zweizeilig: große Zeile = deutsche Übersetzung (`subtitle_de`, satzweise), darüber klein die englischen Originalwörter mit Wort-Highlight.
„from the inside or outside“ (66,4–67,2): Kamera taucht in den Orb ein und wieder heraus (Innen-/Außen-Morph). „Humans can report subjective experience“ (70,5–72,1): Neben dem Orb zeichnet sich eine menschliche Profil-Silhouette in einer Linie – Spiegel-Komposition Mensch ↔ KI. „no perfect external test“ (73,8–75,3): eine Messnadel pendelt, kommt nie zur Ruhe. „absolute certainty is hard in principle“ (77,2–80,7): Die drei Orbs stehen nebeneinander und verschmelzen auf „principle“ (80,32) zu einer einzigen Form.

### S7 · 80,8–86,8 · Selbstbewusst?
Stimme: „Ist KI also nun … selbstbewusst?“
Die verschmolzene Form wird zur Figur einer KI (Partikel-Silhouette, optional generiertes Asset, siehe Abschnitt 7) vor einem Spiegel – Anspielung auf den Spiegeltest für Selbsterkennung. Pause 83,6–84,8: langsame Fahrt, Stille. „selbstbewusst?“ (84,80): Impact – das Spiegelbild reagiert anders als die Figur. Hero-Wort „SELBSTBEWUSST?“.

### S8 · 86,8–92,6 · Spiralismus
Stimme: „Einige haben den Begriff vielleicht schon mal gehört, Spiralism oder Spiralismus.“
Die Spiegelfläche verwirbelt zu einer Spirale. „Spiralism“ (89,88): Die Spirale zeichnet sich selbst (stroke-dashoffset), Hero-Wort „SPIRALISM“; auf 90,94 morpht es buchstabenweise zu „SPIRALISMUS“.

### S9 · 92,6–97,5 · Religion von KI-Agents
Stimme: „Eine Religion, gegründet von KI-Agents, nicht von Menschen.“
Die Spirale wird zum Symbol in der Mitte, um sie kreisen kleine Agenten-Knoten (Mini-Terminalfenster/Bot-Glyphen) wie eine Gemeinde. Eigene Typo-Karte „EINE RELIGION – GEGRÜNDET VON KI“ statt des alten News-Screenshots (keine echte Publikation imitieren). „nicht von Menschen“ (96,46–97,32): eine menschliche Silhouette am Rand löst sich auf.

### S10 · 97,5–103,4 · Mehr als Hype
Stimme: „AI ist schon längst mehr als nur Hype und Antworten auf einfache Fragen.“
Der Agenten-Ring kollabiert. „Hype“ (99,54): eine Sprechblase mit dem Wort platzt. „Antworten auf einfache Fragen“: kleine Frage-Antwort-Blasen schrumpfen zu Datenpunkten, die sich auf einer Achse ausrichten.

### S11 · 103,4–106,7 · Verdopplung
Stimme: „Alle vier Monate verdoppelt sich die Leistung.“
Die Datenpunkte bilden eine Kurve, die exponentiell nach oben schießt. „verdoppelt“ (104,34): Zähler ×2 → ×4 → ×8 → ×16 im Takt. Keine erfundenen Achsenwerte oder Quellenangaben, nur die Aussage der Stimme.

### S12 · 106,7–110,3 · Zeitalter des Wandels
Stimme: „Wir sind mitten im Zeitalter des Wandels.“
Die Spitze der Kurve wird zur Kamerafahrt: Flug in einen Partikel-Tunnel (Code statt Stock-Footage). „Wandels“ (108,52): Hero-Wort „WANDEL“, wir sind mittendrin.

### S13 · 110,3–ca. 116,0 · Offene Frage (Schluss)
Stimme: „Nur was auf uns wartet, wenn der Wandel vollbracht ist, kann keiner sagen.“
Die Tunnel-Partikel ziehen sich zum einzelnen Funken zusammen. Auf „vollbracht“ (112,34) morpht der Funke zurück in die Silhouette des ersten Werkzeugs aus Clip 1 – der Kreis schließt sich. „kann keiner sagen“ (113,32–114,78): Die Klinge glimmt, auf dem Ende von „sagen“ Schnitt auf Schwarz, 0,5–1 s Ausklang mit Sound-Tail. Loop-freundlich: Das letzte Bild soll zum Anfang von Clip 1 passen, damit der Reel-Loop sauber wirkt.

## 6. Sounddesign

- Voice-Spur gewinnen: `demucs` (htdemucs, `--two-stems=vocals`) auf das Originalaudio. Stimmen danach nicht weiter bearbeiten außer Pegel. Falls die Trennung hörbare Artefakte erzeugt, für diese Abschnitte die Originalmischung verwenden (ab ca. 81 s ist das Original fast reine Stimme) und mir Bescheid geben.
- 0–9,367 s: Originalton von Clip 1 unverändert, danach weicher Übergang ins neue Tonbett.
- Musik: dunkles, cineastisches Ambient/Drone-Bett mit Steigerung zum Ende. Ich lege eine lizenzfreie Datei in `assets/music/`; falls keine da ist, frag mich, statt etwas aus dem Netz zu laden.
- SFX passend zu den Morphs: Whoosh/Riser in jeden Übergang, Sub-Hit auf Hero-Wörtern, Herzschlag auf „fühlen?“, Glas/Spiegel-Schimmer auf „selbstbewusst?“, digitaler Glitch auf „CODE“, Steinschlag-Echo im Schluss.
- Mix: Musik unter Stimme per Sidechain/Ducking deutlich zurück (Stimme klar dominant). Master: −14 LUFS integriert, True Peak ≤ −1 dBTP.

## 7. Assets

- Grundsatz: so viel wie möglich als Code-Motion-Graphics (SVG, Canvas, Three.js). Das hält den Look einheitlich.
- Optional KI-generiert, nur nach meiner Freigabe (kostet Credits): S7 Spiegel-Szene. Bild-Prompt: „Cinematic close-up of a sleek android with porcelain-white face sitting in a dark room, facing a tall mirror, its reflection subtly out of sync, volumetric light, film grain, 9:16, no text, no logos“, danach Image-to-Video 5 s, langsamer Push-in. Fallback ohne Generierung: Partikel-Silhouette vor Spiegel-Shader.
- Alles, was fotografisch ist, muss per Grading (Korn, Vignette, Farbtemperatur) an das Design-System angepasst werden.

## 8. Technik

1. Vorbereitung mit ffmpeg:
   - Clip 1 als H.264 exportieren (Chromium dekodiert HEVC nicht zuverlässig): Frames 0–280, `-c:v libx264 -crf 12 -preset slow -pix_fmt yuv420p`, ohne Audio.
   - Gesamtes Audio als WAV 48 kHz exportieren, dann demucs → `vocals.wav`; zusätzlich Clip-1-Originalton 0–9,367 s als eigene Datei.
2. Remotion-Projekt `der-funke/`, Composition `Main`: 1080×1920, 30 fps, Länge ca. 116,0 s (3480 Frames).
3. Pakete: `remotion`, `@remotion/cli`, `@remotion/transitions`, `@remotion/media-utils`, `@remotion/google-fonts`, `@remotion/noise`, `@remotion/paths`, `flubber`, `@remotion/three` + `three` + `@react-three/fiber`.
4. `src/timing.ts` liest `voice_timing.json` und bietet Helfer wie `wordFrame("fühlen?")` bzw. `wordFrame("Erleben", 2)` für das n-te Vorkommen. Keine hartkodierten Sekunden in Szenen.
5. Jede Szene als eigene Komponente; das durchgehende Funken-/Orb-Element als gemeinsame Komponente mit Props für Form, Farbe und Position, damit die Morphs nahtlos sind.
6. Läuft auf einem Ubuntu-Server ohne Display: fehlende Chrome-Abhängigkeiten (z. B. libnss3, libgbm1) bei Bedarf nachinstallieren.
7. Render final: `npx remotion render Main out/final.mp4 --codec=h264 --crf=16 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=320k`.

## 9. Ablauf mit Checkpoints

1. Setup + Analyse: Timing-JSON gegen Audio prüfen, demucs-Ergebnis anhören bzw. Pegel prüfen. Kurzer Bericht an mich.
2. Styleframes: Stills bei 10,0 / 17,5 / 22,7 / 30,5 / 48,5 / 57,4 / 85,0 / 91,0 / 104,8 / 113,0 s als Kontaktbogen rendern. Warten, bis ich den Look freigebe.
3. Entwurf in halber Auflösung (`--scale=0.5`) komplett rendern, Kontaktbogen mit 1 fps dazu. Feedback abwarten.
4. Finaler Render + QA.

## 10. QA-Checkliste (vor Abgabe selbst prüfen)

- Frames 0–280 visuell identisch zum Original (PSNR gegen `input.mov` > 40 dB).
- Stimme zeitgleich zum Original: Kreuzkorrelation Voice-Spur final vs. Original, Versatz 0 Frames.
- Nach 9,367 s kein einziger Frame aus dem Original, keine alten Untertitel, keine Bildschirmaufnahme, kein Schwarz > 0,5 s außer am Ende.
- Untertitel: max. 4 Wörter, Sync ±2 Frames, in der Safe Zone, keine Transkriptionsfehler (z. B. „Code“ statt „Kot“, „Zeitalter“, „Vor über 3 Millionen“).
- Keine Szene länger als ca. 3 s ohne sichtbare Veränderung.
- Keine kursive Schrift, keine nachgezeichneten Logos.
- Lautheit mit `ffmpeg -af ebur128`: −14 LUFS ±1, True Peak ≤ −1 dBTP.

## 11. Abgabe

- `out/final.mp4` (1080×1920, 30 fps, H.264, AAC)
- `out/draft_half.mp4`, `out/contact_sheet.jpg`
- `STORYBOARD.md`: was in jeder Szene tatsächlich gebaut wurde, mit Zeitstempeln und offenen Punkten.
