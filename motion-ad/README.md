# Motion Ad: Hareb Digital (9:16, 25 s)

Ein Werbevideo ohne harte Schnitte. Jedes Element entsteht aus dem vorherigen, und ein limettengrüner Punkt läuft durch den ganzen Film.

| Zeit | Übergang |
| --- | --- |
| 0–2,5 s | Punkt fällt ins Bild, aus ihm wächst **„Idee.“** (der Punkt wird zum Satzpunkt) |
| 2,5–4 s | „Idee“ verformt sich zum **Browser-Symbol**, der Punkt wird zum ersten Fensterknopf |
| 4–7 s | Das Symbol wächst zum Browserfenster, darin erscheint die echte Website (taxibbessen.de). Die Kamera fährt auf „Anfrage absenden“ |
| 7–9,6 s | Das Fenster zieht sich um den Button zusammen, der Button verformt sich zu **„Anfrage.“** |
| 9,6–13 s | „Anfrage.“ wird zum **Briefumschlag**, der einer Linie durch zwei Automatisierungs-Stationen folgt |
| 13–15,8 s | Umschlag → **Kalender**, Punkt → Häkchen, dann Kalender → **„Termin.“** und Häkchen → Satzpunkt |
| 15,8–18 s | „Termin.“ → **Play-Symbol** → Smartphone mit Motion-Bild, der Punkt sitzt genau auf der Kugel |
| 18–19,2 s | Die Kamera fährt in die Kugel, das Bild wird dunkel, nur der Punkt bleibt |
| 19,2–25 s | Der Punkt zeichnet die Linie des **h**, läuft die Grundlinie entlang, die Buchstaben richten sich auf, und der Punkt endet als Punkt hinter **„hareb digital.“** Danach folgen Claim, Domain und der CTA „Projekt anfragen“ |

## Technik

- `motion.js` erzeugt jedes Bild deterministisch mit `renderAt(t)`. Wörter werden mit opentype.js in Konturen zerlegt, Symbole als Konturen gezeichnet. Eine eigene Morph-Engine ordnet die Konturen einander zu und blendet sie Punkt für Punkt über. Innenformen wie Buchstabenpunzen werden dabei ausgestanzt.
- `renderBlur` mittelt fünf Unterbilder pro Frame (180°-Shutter), das ergibt eine echte Bewegungsunschärfe.
- Farben und Schrift stammen aus der Website: Papier `#f3f1eb`, Anthrazit `#20211e`, Lime, Manrope.

## Benutzung

```bash
cd motion-ad
python3 -m http.server 8765          # Vorschau: http://localhost:8765/ (Abspielen, Scrubben)
npm i playwright                      # falls nicht vorhanden
node render.js hareb-motion-ad.mp4    # 1080×1920, 60 fps, H.264 (ffmpeg nötig)
```

Die Zeiten der Szenen stehen als Konstanten in den Abschnitten von `paper()` und `logoScene()`. Texte wie „Idee“, „Anfrage“ und „Termin“ werden in `build()` gesetzt.

Das Video hat noch keinen Ton. Musik und Sounddesign kommen im Schnitt dazu.
