"""Build voice_timing.corrected.json: JSON times corrected where forced alignment (bias-corrected,
cross-checked with Whisper and spectrogram) deviates by > 0.1 s. Original file stays untouched."""
import json, copy
root = '/home/user/Harebdigital/der-funke'
T = json.load(open(f'{root}/voice_timing.json'))
C = json.load(open(f'{root}/work/consolidated.json'))
# Manual overrides from spectrogram / original subtitles (seconds)
MANUAL = {
    ('Werkzeug.', 9.06): 9.50,      # original burned-in subtitle switches at 9.5; FA 9.51
    ('I', 60.5): 61.00,             # silence 60.78–61.0; Claude screen starts ~61.0
    ("don't", 61.1): 61.10,
    ('oder', 55.38): 55.38,         # zero-length in source; keep, end fixed below
    ('kann', 113.32): 113.36,       # FA lands in a gap; keep source (+ minor)
}
ci = iter(C)
changes = []
out = copy.deepcopy(T)
flat = []
for seg in out['segments']:
    for w in seg['words']:
        if w['w'] == '...':
            flat.append(w); continue
        c = next(ci)
        assert c['w'] == w['w']
        key = (w['w'], w['s'])
        new = MANUAL.get(key)
        if new is None:
            new = c['est_s'] if abs(c['d']) > 0.1 else w['s']
        new = round(new, 2)
        if new != w['s']:
            changes.append((w['s'], new, w['w'], seg['speaker']))
            w['orig_s'] = w['s']
            w['s'] = new
        flat.append(w)
# keep order, fix ends: each end ≥ start + 0.08 and ≤ next start; '...' spans the gap
for i, w in enumerate(flat):
    nxt = flat[i+1] if i + 1 < len(flat) else None
    if w['w'] == '...':
        prev = flat[i-1]; w['s'] = prev['e']; w['e'] = nxt['s'] if nxt else w['e']; continue
    if nxt and nxt['w'] != '...' and w['e'] > nxt['s'] and nxt['s'] - w['s'] < 1.5:
        w.setdefault('orig_e', w['e']); w['e'] = nxt['s']
    if w['e'] < w['s'] + 0.08:
        w.setdefault('orig_e', w['e']); w['e'] = round(w['s'] + 0.3, 2) if not nxt else round(min(w['s'] + 0.3, nxt['s']), 2)
for w in flat:
    if w['w'] == 'sagen.' and w['s'] > 114:
        w['orig_e'] = w['e']; w['e'] = 114.98  # measured: vocals stem < -50 dBFS after 114.98
for seg in out['segments']:
    seg['start'] = seg['words'][0]['s']; seg['end'] = seg['words'][-1]['e']
# measured voice end (vocals stem falls below -50 dBFS)
out['voice_end_measured'] = 114.98
out['note_corrected'] = ('Korrigiert per Forced Alignment (torchaudio MMS_FA, Bias −0,104 s), gegengeprüft mit Whisper large-v3 '
                         '(Bias +0,10 s), Spektrogramm und eingebrannten Original-Untertiteln. Felder orig_s/orig_e = Ausgangswerte.')
json.dump(out, open(f'{root}/voice_timing.corrected.json', 'w'), ensure_ascii=False, indent=1)
print(f'{len(changes)} Wortstarts korrigiert:')
for o, n, w, spk in changes:
    print(f'  {o:7.2f} → {n:7.2f}  ({(n-o)*30:+.0f} Frames)  {spk:8s} {w}')
