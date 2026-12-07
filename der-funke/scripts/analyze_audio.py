import json, sys, numpy as np, soundfile as sf
root = '/home/user/Harebdigital/der-funke'
voc, sr = sf.read(f'{root}/work/sep/htdemucs/full_48k/vocals.wav')
acc, _ = sf.read(f'{root}/work/sep/htdemucs/full_48k/no_vocals.wav')
mix, _ = sf.read(f'{root}/work/full_48k.wav')
mono = lambda x: x.mean(axis=1)
voc, acc, mix = mono(voc), mono(acc), mono(mix)
hop = sr // 100  # 10 ms
def env(x):
    n = len(x) // hop
    return 20*np.log10(np.sqrt((x[:n*hop].reshape(n, hop)**2).mean(axis=1)) + 1e-9)
ev, ea, em = env(voc), env(acc), env(mix)
T = json.load(open(f'{root}/voice_timing.json'))
segs = T['segments']

def db(x0, x1, e):
    a, b = int(x0*100), int(x1*100)
    v = e[a:b]
    return np.percentile(v, 90) if len(v) else -120

print('== Onset/Offset-Check (Stimmspur, Schwelle = Sprachpegel -25 dB)')
speech_ref = np.percentile(ev[ev > -60], 90)
thr = speech_ref - 25
print(f'Sprach-Referenz {speech_ref:.1f} dBFS, Schwelle {thr:.1f}')
devs = []
for s in segs:
    # onset: first 10ms frame above thr within [start-0.4, start+0.4]
    a = int((s['start']-0.4)*100); b = int((s['start']+0.4)*100)
    w = ev[a:b]
    idx = np.where(w > thr)[0]
    on = (a + idx[0]) / 100 if len(idx) else None
    a2 = int((s['end']-0.4)*100); b2 = int((s['end']+0.4)*100)
    w2 = ev[a2:b2]
    idx2 = np.where(w2 > thr)[0]
    off = (a2 + idx2[-1] + 1) / 100 if len(idx2) else None
    d_on = None if on is None else on - s['start']
    d_off = None if off is None else off - s['end']
    devs.append((s['start'], d_on, d_off))
    flag = '' if (d_on is not None and abs(d_on) <= 0.1) else '  <-- ON'
    flag2 = '' if (d_off is not None and abs(d_off) <= 0.12) else '  <-- OFF'
    print(f"{s['start']:7.2f}-{s['end']:7.2f} {s['speaker']:8s} on {on} (Δ{d_on if d_on is None else round(d_on,2)}){flag}  off {off} (Δ{d_off if d_off is None else round(d_off,2)}){flag2}  | {s['text'][:40]}")

print('\n== Pegel pro Abschnitt (p90 dBFS): Stimme | Rest(no_vocals) | Mix')
blocks = [(0,9.367,'Clip1'),(9.367,24,'Erzähler 1'),(24,41.8,'Gemini'),(41.8,60.9,'ChatGPT'),(60.9,80.8,'Claude'),(80.8,97.5,'Erzähler 2'),(97.5,114.8,'Erzähler 3'),(114.8,118.7,'Ende')]
for a,b,n in blocks:
    print(f'{n:12s} {a:6.1f}-{b:6.1f}  voc {db(a,b,ev):6.1f}  rest {db(a,b,ea):6.1f}  mix {db(a,b,em):6.1f}')

print('\n== Pausen (zwischen Segmenten): Restpegel in Stimmspur vs. Musik')
for s0, s1 in zip(segs, segs[1:]):
    a, b = s0['end']+0.08, s1['start']-0.08
    if b - a > 0.3:
        print(f'{a:7.2f}-{b:7.2f}  voc {db(a,b,ev):6.1f}  rest {db(a,b,ea):6.1f}  mix {db(a,b,em):6.1f}')

print('\n== Bleed: Rest-Spur während Sprache, ab 81 s (Original fast reine Stimme)')
for s in segs:
    if s['start'] > 60:
        print(f"{s['start']:7.2f} {s['speaker']:8s} voc {db(s['start'],s['end'],ev):6.1f} rest {db(s['start'],s['end'],ea):6.1f}")
