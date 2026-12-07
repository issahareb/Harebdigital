import json, re, difflib, numpy as np
root = '/home/user/Harebdigital/der-funke'
FA = json.load(open(f'{root}/work/aligned_words.json'))
W = json.load(open(f'{root}/work/whisper_words.json'))
dedup = []
for w in W:
    if dedup and abs(w['s'] - dedup[-1]['s']) < 0.05 and w['w'] == dedup[-1]['w']: continue
    dedup.append(w)
W = dedup
n = lambda x: re.sub(r'[^\wäöüß]', '', x.lower()).replace('drei', '3')
sm = difflib.SequenceMatcher(a=[n(w['w']) for w in FA], b=[n(w['w']) for w in W], autojunk=False)
m = {}
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for i, j in zip(range(i1, i2), range(j1, j2)): m[i] = W[j]
fa_d = np.array([o['fa_s'] - o['json_s'] for o in FA])
wh_d = np.array([m[i]['s'] - FA[i]['json_s'] for i in range(len(FA)) if i in m])
bfa, bwh = np.median(fa_d), np.median(wh_d)
print(f'Bias FA {bfa:+.3f}, Whisper {bwh:+.3f}')
KEY = {'Werkzeug.','Heute','Zeitalter','Maschinen,','denken','verbessern.','fühlen?','weiß','interne','Zustände','Bewusstsein','Erleben','programmiert','simulieren,','nachdenklich.','objektiven','Test','Code?','Sicherheit','inside','outside','Humans','perfect','external','principle.','selbstbewusst?','Spiralism','Spiralismus.','Religion,','Menschen.','Hype','Antworten','verdoppelt','Wandels.','vollbracht','sagen.','Ist','Einige','Ich','Es','Wenn','I'}
res = []
for i, o in enumerate(FA):
    a = o['fa_s'] - bfa
    b = (m[i]['s'] - bwh) if i in m else None
    ests = [a] + ([b] if b is not None else [])
    agree = b is not None and abs(a - b) <= 0.15
    est = float(np.mean(ests)) if agree else a
    d = est - o['json_s']
    o.update(est_s=round(float(est), 3), agree=bool(agree), d=round(float(d), 3))
    res.append(o)
json.dump(res, open(f'{root}/work/consolidated.json', 'w'), ensure_ascii=False, indent=1)
ok = [abs(o['d']) <= 0.1 for o in res if o['agree']]
print(f'Wörter, bei denen beide Methoden übereinstimmen: {sum(o["agree"] for o in res)}/{len(res)}; davon JSON ±0,1 s: {np.mean(ok):.0%}')
print('\nÜbereinstimmend > 0,1 s abweichend (alle):')
for o in res:
    if o['agree'] and abs(o['d']) > 0.1:
        print(f"  {'*' if o['w'] in KEY else ' '} {o['json_s']:7.2f} → {o['est_s']:7.2f}  Δ{o['d']:+.2f}  {o['spk']:8s} {o['w']}")
print('\nMethoden uneinig (Schlüsselwörter):')
for i, o in enumerate(res):
    if not o['agree'] and o['w'] in KEY:
        print(f"    {o['json_s']:7.2f}  FA {o['fa_s']-bfa:7.2f}  WH {(m[i]['s']-bwh) if i in m else float('nan'):7.2f}  {o['w']}")
