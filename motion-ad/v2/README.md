# Motion Ad v2: schneller, auf den Beat (9:16, 15,45 s, 140 BPM)

Neuer Anlauf nach Feedback zu v1: zu langsam, das generierte Bild passte nicht, mehr Wumms gewünscht.

- **Musik:** eigens erzeugter Phonk-/Trap-Track (ElevenLabs Music über Higgsfield), gekürzt auf 15,45 s. Die Schnitte liegen in den Pausen, deshalb bleibt das Beat-Raster erhalten.
- **Takt:** Jede Phrase hat 8 Schläge (3,43 s) und beginnt mit einem Bass-Einschlag bei 0 s, 3,43 s, 6,86 s und 10,29 s. In der Pause davor wird alles in den Punkt zurückgesaugt, dann explodiert die nächste Szene aus ihm.
- **Wumms:** Zoom-Punch auf jeden Beat, Kamera-Shake, Lime-Blitz, RGB-Split und Schockwelle auf den Einschlägen. Der Hintergrund flutet aus dem Punkt um (dunkel → hell → dunkel).
- **Nur echte Bilder:** TENSA-Gate-Seite, taxibbessen.de und die echten Instagram-Insights (1.322.523 erreichte Konten, im Darkmode invertiert). Das generierte Wellenbild ist entfernt.

| Phrase | Inhalt |
| --- | --- |
| 0–3,4 s | Punkt → **„Idee.“** → Browser → TENSA → taxibbessen.de → Anfrage-Button → Punkt |
| 3,4–6,9 s | Hell: **„Anfrage.“** → Brief → Ablauf mit „Anfrage erkannt“ / „Kunde zugeordnet“ → Kalender ✓ → **„Termin.“** → Punkt |
| 6,9–10,3 s | Dunkel: Punkt → Smartphone mit echten Insights → Zoom auf **1.322.523** → **„1,3 Mio.“** → Punkt |
| 10,3–15,45 s | Logo-Aufbau, „Websites. Abläufe. Motion.“ Wort für Wort auf den Beat, CTA „Projekt anfragen“, hareb.digital |

```bash
cd motion-ad/v2
python3 -m http.server 8766   # Vorschau mit Ton: http://localhost:8766/
node render.js hareb-motion-ad-v2.mp4
```

Die Audioanalyse liegt in `.claude/skills/audio-hoeren/`.
