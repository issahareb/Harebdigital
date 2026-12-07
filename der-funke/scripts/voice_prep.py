"""Level-matched voice track (static block gains only, ramped in pauses) + per-frame envelope for visuals."""
import json, numpy as np, soundfile as sf, pyloudnorm as pyln
root = '/home/user/Harebdigital/der-funke'
voc, sr = sf.read(f'{root}/work/sep/htdemucs/full_48k/vocals.wav')
T = json.load(open(f'{root}/voice_timing.corrected.json'))
segs = T['segments']
def blk(spk_first, spk_last=None):
    pass
# gain curve: piecewise; ramps placed inside measured pauses
first_claude = next(s for s in segs if s['speaker'] == 'Claude')
last_claude = [s for s in segs if s['speaker'] == 'Claude'][-1]
first_narr2 = next(s for s in segs if s['speaker'] == 'Erzähler' and s['start'] > last_claude['end'])
meter = pyln.Meter(sr)
def lufs(a, b): return meter.integrated_loudness(voc[int(a*sr):int(b*sr)])
ref = lufs(9.367, first_claude['start'] - 0.2)               # narrator 1 + Gemini + ChatGPT
g_claude = ref - lufs(first_claude['start'], last_claude['end'])
g_narr2 = ref - lufs(first_narr2['start'], segs[-1]['end'])
print(f'Referenz {ref:.1f} LUFS | Claude {g_claude:+.1f} dB | Erzähler 2 {g_narr2:+.1f} dB')
t = np.arange(len(voc)) / sr
gdb = np.zeros_like(t)
def ramp(t0, t1, a, b):
    m = (t >= t0) & (t < t1); gdb[m] = a + (b - a) * (t[m] - t0) / (t1 - t0); gdb[t >= t1] = b
ramp(first_claude['start'] - 0.18, first_claude['start'] - 0.02, 0, g_claude)
ramp(last_claude['end'] + 0.08, first_narr2['start'] - 0.05, g_claude, g_narr2)
lev = voc * (10 ** (gdb / 20))[:, None]
sf.write(f'{root}/work/voice_leveled.wav', lev, sr, subtype='FLOAT')
json.dump({'g_claude': g_claude, 'g_narr2': g_narr2, 'ref_lufs': ref}, open(f'{root}/work/voice_gains.json', 'w'))
# per-frame envelope (30 fps): rms + 8 log bands, normalised
mono = lev.mean(1); fps = 30; hop = sr // fps; n = int(np.ceil(len(mono) / hop))
mono = np.pad(mono, (0, n * hop - len(mono) + 2048))
win = np.hanning(2048)
edges = np.geomspace(80, 8000, 9)
freqs = np.fft.rfftfreq(2048, 1 / sr)
rms, bands = [], []
for i in range(n):
    c = i * hop + hop // 2
    seg = mono[max(0, c - 1024):c + 1024]
    if len(seg) < 2048: seg = np.pad(seg, (0, 2048 - len(seg)))
    rms.append(np.sqrt(np.mean(seg ** 2)))
    sp = np.abs(np.fft.rfft(seg * win))
    bands.append([sp[(freqs >= lo) & (freqs < hi)].mean() for lo, hi in zip(edges[:-1], edges[1:])])
rms = np.array(rms); bands = np.array(bands)
db = 20 * np.log10(rms + 1e-9)
lvl = np.clip((db + 60) / 42, 0, 1)            # -60 dBFS → 0, -18 dBFS → 1
bdb = 20 * np.log10(bands + 1e-9); bdb -= np.percentile(bdb, 99, axis=0)
bl = np.clip((bdb + 40) / 40, 0, 1)
out = {'fps': fps, 'level': [round(float(x), 3) for x in lvl], 'bands': [[round(float(v), 2) for v in r] for r in bl]}
json.dump(out, open(f'{root}/src/data/voice_env.json', 'w'), separators=(',', ':'))
print('frames', n, 'level p50/p95', np.percentile(lvl, 50).round(2), np.percentile(lvl, 95).round(2))
