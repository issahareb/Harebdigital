---
name: audio-hoeren
description: Musik und Sounds "hören", also messbar analysieren. Liefert Tempo (BPM), Beat-Zeiten, Bass-Einschläge, Pausen und Drops, den Energieverlauf und ein Spektrogramm-Bild. Nutze den Skill, wenn ein Video auf Musik geschnitten werden soll, wenn ein Track für Werbung, Reels oder TikTok ausgewählt oder gekürzt wird oder wenn jemand fragt, wie ein Audio klingt oder wo der Drop ist.
---

# Audio hören

Claude kann Audio nicht wie ein Mensch hören. Dieser Skill macht den Klang messbar. Daraus lassen sich die Struktur eines Tracks und die Schnittpunkte ablesen.

## Einrichtung (einmal pro Umgebung)

```bash
pip install librosa soundfile matplotlib
```

ffmpeg muss vorhanden sein (zum Schneiden und Muxen).

## Analyse

```bash
python3 -I .claude/skills/audio-hoeren/listen.py pfad/zum/track.mp3
```

Ausgabe:
- **Dauer, Tempo, Beat-Zeiten**: Die Tempo-Schätzung von librosa liegt bei Trap und Phonk oft daneben, etwa bei 2/3 oder der Hälfte. Prüfe deshalb immer den Abstand der Einschläge.
- **Energie und Bass je 0,5 s** als Balken: Lange Balken bedeuten Drop oder Vollgas, Einbrüche zeigen Pausen oder Breaks.
- **Stärkste Einschläge**: Kandidaten für harte Übergänge.
- **Spektrogramm** als `<track>_spec.png`. Lies das Bild mit dem Read-Tool: Senkrechte Linien sind Drums, waagerechte Bänder unter 128 Hz sind 808-Bass, dunkle Spalten sind Pausen.

Genauere Bass-Einsätze und Pausen bekommst du über Low-Band-Onsets (Frequenzen unter 120 Hz) und eine RMS-Schwelle. Das Vorgehen steht in `motion-ad/v2/README.md`.

## Auf Musik schneiden

1. Phrasen finden: Bass-Einschläge nach einer Pause sind die stärksten Schnittpunkte.
2. Den Track in den Pausen kürzen (`ffmpeg atrim` + `concat`). So bleibt das Beat-Raster erhalten.
3. Visuelle Übergänge so legen, dass sie auf dem Beat landen, statt auf ihm zu beginnen: etwa 0,09 s davor starten und 0,2 s danach fertig sein.

## Grenzen

Lizenzfreie Musik verwenden. Virale TikTok-Songs sind fast immer urheberrechtlich geschützt und dürfen nicht in Werbung eingebaut werden. Für TikTok-Posts gibt es die Commercial Music Library, die direkt beim Posten in TikTok gewählt wird.
