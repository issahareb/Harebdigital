"""Forced alignment of voice_timing.json text against vocals.wav (MMS_FA, char-level CTC).
Writes work/aligned_words.json and prints deviations > 0.1 s."""
import json, re, numpy as np, soundfile as sf, torch, torchaudio
from torchaudio.pipelines import MMS_FA as bundle
root = '/home/user/Harebdigital/der-funke'
x, sr = sf.read(f'{root}/work/sep/htdemucs/full_48k/vocals.wav', dtype='float32')
wav = torch.from_numpy(x.mean(1))[None]
wav = torchaudio.functional.resample(wav, sr, bundle.sample_rate)
SR = bundle.sample_rate
model = bundle.get_model(with_star=False).eval()
tok = bundle.get_tokenizer(); aligner = bundle.get_aligner()
SPOKEN = {'3': 'drei', 'ki': 'kai', 'ai': 'eiai', '-agents': 'ejdschents', "don't": 'dont', "there's": 'theres'}
def roman(w):
    k = w.lower().strip('.,?!')
    if k in SPOKEN: return SPOKEN[k]
    k = k.replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss')
    return re.sub(r"[^a-z]", '', k)
T = json.load(open(f'{root}/voice_timing.json'))
segs = T['segments']
out = []
for i, s in enumerate(segs):
    words = [w for w in s['words'] if w['w'] != '...']
    prev_end = segs[i-1]['end'] if i else 0.0
    next_start = segs[i+1]['start'] if i+1 < len(segs) else s['end'] + 1.0
    a = max(0.0, min(s['start'] - 0.6, prev_end - 0.1) if i else 0.0)
    a = max(a, s['start'] - 1.5)
    b = min(len(x)/sr, max(s['end'] + 0.6, next_start + 0.1)); b = min(b, s['end'] + 1.5)
    chunk = wav[:, int(a*SR):int(b*SR)]
    toks = [roman(w['w']) for w in words]
    with torch.inference_mode():
        em, _ = model(chunk)
        spans = aligner(em[0], tok(toks))
    ratio = chunk.shape[1] / em.shape[1] / SR
    for w, sp in zip(words, spans):
        st, en = sp[0].start * ratio + a, sp[-1].end * ratio + a
        score = float(np.mean([t.score for t in sp]))
        out.append({'w': w['w'], 'json_s': w['s'], 'json_e': w['e'], 'fa_s': round(st, 3), 'fa_e': round(en, 3), 'score': round(score, 2), 'spk': s['speaker']})
json.dump(out, open(f'{root}/work/aligned_words.json', 'w'), ensure_ascii=False, indent=1)
d = np.array([o['fa_s'] - o['json_s'] for o in out])
de = np.array([o['fa_e'] - o['json_e'] for o in out])
print(f'{len(out)} Wörter | Start: median Δ {np.median(d):+.3f}, |Δ|≤0,1 s: {np.mean(abs(d)<=0.1):.0%} | Ende: |Δ|≤0,1 s: {np.mean(abs(de)<=0.1):.0%}')
print('\nAbweichungen Start > 0,1 s:')
for o in out:
    dd = o['fa_s'] - o['json_s']
    if abs(dd) > 0.1:
        print(f"  {o['json_s']:7.2f} → {o['fa_s']:7.2f}  Δ{dd:+.2f}  (score {o['score']:.2f})  {o['spk']:8s} {o['w']}")
