import json, numpy as np, soundfile as sf
root = '/home/user/Harebdigital/der-funke'
x, sr = sf.read(f'{root}/work/sep/htdemucs/full_48k/vocals.wav'); x = x.mean(axis=1)
hop = sr // 200  # 5 ms
n = len(x)//hop
e = 20*np.log10(np.sqrt((x[:n*hop].reshape(n,hop)**2).mean(1))+1e-9)
T = json.load(open(f'{root}/voice_timing.json'))
W = [dict(w, spk=s['speaker']) for s in T['segments'] for w in s['words']]
def onset(a, b, thr):
    i0, i1 = int(a*200), int(b*200)
    for i in range(i0, i1):
        if (e[i:i+10] > thr).all(): return i/200
    return None
def offset(a, b, thr):
    i0, i1 = int(a*200), int(b*200)
    for i in range(i1, i0, -1):
        if (e[i-10:i] > thr).all(): return i/200
    return None
print('Wort nach Pause | JSON s | gemessen | Δ | Pegel Pause')
rows=[]
for k, w in enumerate(W):
    if w['w']=='...': continue
    prev = W[k-1] if k else None
    if prev and prev['w']=='...': prev = W[k-2]; gapstart = prev['e']
    elif prev: gapstart = prev['e']
    else: gapstart = 0
    gap = w['s'] - gapstart
    if k==0 or gap >= 0.25 or W[k-1]['w']=='...':
        floor = np.percentile(e[int((gapstart+0.1)*200):int((w['s']-0.05)*200)] if gap>0.3 else e[int((w['s']-0.6)*200):int((w['s']-0.3)*200)], 50)
        thr = max(floor + 12, -50)
        on = onset(max(gapstart+0.05, w['s']-0.6), w['s']+0.6, thr)
        d = None if on is None else on - w['s']
        flag = '' if d is not None and abs(d) <= 0.1 else '  <==='
        print(f"{w['s']:7.2f}  {w['w']:16s} {w['spk']:8s} gemessen {on}  Δ{d:+.2f}  floor {floor:.0f} dB{flag}" if d is not None else f"{w['s']:7.2f} {w['w']} none")
