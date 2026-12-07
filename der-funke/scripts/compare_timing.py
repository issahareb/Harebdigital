import json, re, difflib
root = '/home/user/Harebdigital/der-funke'
T = json.load(open(f'{root}/voice_timing.json'))
J = [dict(w, spk=s['speaker']) for s in T['segments'] for w in s['words'] if w['w'] != '...']
W = json.load(open(f'{root}/work/whisper_words.json'))
# drop overlap duplicates between windows
dedup = []
for w in W:
    if dedup and abs(w['s'] - dedup[-1]['s']) < 0.05 and w['w'] == dedup[-1]['w']: continue
    dedup.append(w)
W = dedup
n = lambda x: re.sub(r'[^\wäöüß]', '', x.lower()).replace('drei', '3')
sm = difflib.SequenceMatcher(a=[n(w['w']) for w in J], b=[n(w['w']) for w in W], autojunk=False)
pairs = []
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        pairs += list(zip(range(i1, i2), range(j1, j2)))
    else:
        print(f'  [{tag}] JSON: {" ".join(w["w"] for w in J[i1:i2])!r:50}  Whisper: {" ".join(w["w"] for w in W[j1:j2])!r} @ {W[j1]["s"] if j1<len(W) else "-"}')
print(f'\nJSON-Wörter {len(J)}, Whisper {len(W)}, gematcht {len(pairs)}')
big = []
ds = []
for i, j in pairs:
    d = W[j]['s'] - J[i]['s']
    ds.append(abs(d))
    if abs(d) > 0.1:
        big.append((J[i]['s'], J[i]['w'], J[i]['spk'], W[j]['s'], d))
import statistics
print(f'Median |Δstart| {statistics.median(ds):.3f}s, Anteil ≤0,1 s: {sum(d<=0.1 for d in ds)/len(ds):.0%}')
print('\nWörter mit |Δstart| > 0,1 s:')
for js, w, spk, ws, d in big:
    print(f'  {js:7.2f} → {ws:7.2f}  Δ{d:+.2f}  {spk:8s} {w}')
