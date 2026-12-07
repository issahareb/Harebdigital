"""Der Funke — soundtrack: clip-1 original audio, level-matched voice, synthesized bed + SFX, ducking, -14 LUFS, <= -1 dBTP.

Everything is generated in code (no downloaded music). Timing comes from work/cues.json (dumped from src/cues.ts and
src/lib/camera.ts by scripts/dump_cues.ts), so every sound sits on the same frame as its visual.
Output: public/media/soundtrack.wav (48 kHz, 24 bit, stereo, exactly 116.0 s), starting at frame 0.
"""
import json
import numpy as np
import soundfile as sf
import pyloudnorm as pyln
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve, resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d

ROOT = '/home/user/Harebdigital/der-funke'
SR = 48000
FPS = 30
CUE = json.load(open(f'{ROOT}/work/cues.json'))
Q = CUE['Q']
V = np.array(CUE['V'])
DUR = 3480 / FPS  # 116.0 s
N = int(round(DUR * SR))
CLIP1_END = 281 / FPS  # 9.3667 s
rs = np.random.default_rng(7)


def t_(frame):
    return frame / FPS


def q(name, off=0):
    return t_(Q[name] + off)


def S(sec):
    return int(round(sec * SR))


def buf():
    return np.zeros((N, 2))


def pan(mono, p):
    """Equal-power pan; p in [-1, 1] scalar or array."""
    p = np.asarray(p)
    a = (p + 1) * np.pi / 4
    return np.stack([mono * np.cos(a), mono * np.sin(a)], axis=-1)


def add(dst, at, sig):
    i = S(at)
    if i >= N:
        return
    j = max(0, -i)
    sig = sig[j:]
    i = max(0, i)
    n = min(len(sig), N - i)
    if n > 0:
        dst[i:i + n] += sig[:n]


def env_adsr(n, a, d, peak=1.0):
    t = np.arange(n) / SR
    e = np.where(t < a, (t / max(a, 1e-4)) ** 1.5, np.exp(-(t - a) / max(d, 1e-4)))
    return e * peak


def noise(n):
    return rs.standard_normal(n)


def pink(n):
    w = np.fft.rfft(rs.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    f[0] = 1
    return np.fft.irfft(w / np.sqrt(f), n) * 30


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x, axis=0)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'lowpass', fs=SR, output='sos'), x, axis=0)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'highpass', fs=SR, output='sos'), x, axis=0)


def sweep_filter(x, f0, f1, q=2.0, block=256):
    """Band-pass whose centre glides from f0 to f1 (exponential), processed in blocks with carried state."""
    out = np.zeros_like(x)
    nb = int(np.ceil(len(x) / block))
    zi = None
    for b in range(nb):
        u = b / max(1, nb - 1)
        fc = f0 * (f1 / f0) ** u
        lo, hi = fc / (1 + 0.5 / q), min(fc * (1 + 0.5 / q), SR * 0.45)
        sos = butter(1, [lo, hi], 'bandpass', fs=SR, output='sos')
        if zi is None:
            zi = np.zeros((sos.shape[0], 2))
        seg = x[b * block:(b + 1) * block]
        y, zi = _sosfilt_zi(sos, seg, zi)
        out[b * block:b * block + len(seg)] = y
    return out


def _sosfilt_zi(sos, x, zi):
    from scipy.signal import sosfilt as sf_
    y, zf = sf_(sos, x, zi=zi)
    return y, zf


def tv_lowpass(x, cutoff, block=512):
    """Time-varying 2-pole low-pass (stereo); cutoff: array per sample."""
    out = np.zeros_like(x)
    zi = None
    for i in range(0, len(x), block):
        fc = float(np.clip(cutoff[min(i + block // 2, len(cutoff) - 1)], 40, SR * 0.45))
        sos = butter(2, fc, 'lowpass', fs=SR, output='sos')
        if zi is None:
            zi = np.zeros((sos.shape[0], 2, x.shape[1]))
        y, zi = sosfilt(sos, x[i:i + block], axis=0, zi=zi)
        out[i:i + block] = y
    return out


def frames_to_samples(arr):
    """Per-frame curve → per-sample (linear interp)."""
    tf = np.arange(len(arr)) / FPS
    ts = np.arange(N) / SR
    return np.interp(ts, tf, arr)


def smoothstep(x):
    x = np.clip(x, 0, 1)
    return x * x * (3 - 2 * x)


TS = np.arange(N) / SR

# ------------------------------------------------------------------ voice + clip 1
voc, vsr = sf.read(f'{ROOT}/work/voice_leveled.wav')
nov, _ = sf.read(f'{ROOT}/work/sep/htdemucs/full_48k/no_vocals.wav')
assert vsr == 44100
voc = resample_poly(voc, 160, 147, axis=0)
nov = resample_poly(nov, 160, 147, axis=0)


def fit(x):
    if len(x) >= N:
        return x[:N]
    return np.vstack([x, np.zeros((N - len(x), 2))])


voc, nov = fit(voc), fit(nov)
clip1, csr = sf.read(f'{ROOT}/public/media/clip1_audio.wav')
assert csr == SR
c1 = S(CLIP1_END)
XF = S(0.02)
voice = voc.copy()
voice[:c1] = 0
# original music bed after clip 1: continues and fades out over 1.2 s
orig_bed = nov.copy()
orig_bed[:c1] = 0
fo = np.clip((TS - CLIP1_END) / 1.2, 0, 1)
orig_bed *= (np.cos(fo * np.pi / 2) ** 2 * (TS < CLIP1_END + 1.2))[:, None]
clip = np.zeros((N, 2))
clip[:len(clip1)] = clip1[:N]
# 20 ms equal-power seam (lands inside the pause before "Werkzeug")
seam = np.clip((TS - (CLIP1_END - 0.02)) / 0.02, 0, 1)
clip *= np.cos(seam * np.pi / 2)[:, None]
voice *= np.sin(seam * np.pi / 2)[:, None]
orig_bed *= np.sin(seam * np.pi / 2)[:, None]
voice_mono = voc.mean(1)

# ------------------------------------------------------------------ drone / pad bed
# chord voicings (Hz) per section; crossfaded with smooth ramps
CH = [
    (CLIP1_END - 0.3, [73.42, 110.0, 146.83, 174.61, 220.0]),          # Opening: D minor (open)
    (q('zeitalter', -10), [73.42, 110.0, 146.83, 185.0, 220.0, 329.63]),  # dawn opens to D major/add9
    (q('maschinen', -12), [58.27, 87.31, 146.83, 220.0, 261.63]),       # machine: Bb maj7 (cool)
    (q('aber', -6), [73.42, 110.0]),                                     # stillness before "fühlen"
    (q('gemStart', -10), [49.0, 73.42, 116.54, 220.0, 293.66]),         # Gemini: G minor 9
    (q('gptStart', -10), [87.31, 130.81, 164.81, 220.0, 329.63]),       # ChatGPT: F maj7
    (q('claStart', -10), [73.42, 110.0, 174.61, 261.63, 220.0]),        # Claude: D minor 7
    (q('principleEnd', -6), [58.27, 87.31, 220.0, 329.63, 174.61]),     # mirror: Bb maj7#11
    (q('spiralism', -24), [49.0, 73.42, 116.54, 146.83, 196.0]),        # spiral/religion: G minor
    (q('ai', -10), [55.0, 82.41, 110.0, 146.83, 164.81]),               # hype/curve: A sus4
    (q('verdoppelt', 0), [55.0, 82.41, 110.0, 138.59, 164.81, 220.0]),  # doubling: A major (lift)
    (q('wir2', -10), [73.42, 110.0, 146.83, 185.0, 220.0, 329.63]),     # Wandel: D major add9
    (q('nur', 10), [73.42, 110.0, 185.0, 220.0]),                       # ending: sparse D major
]
pad = np.zeros((N, 2))
for k, (t0, notes) in enumerate(CH):
    t1 = CH[k + 1][0] if k + 1 < len(CH) else DUR
    a0, a1 = max(0, t0 - 1.6), min(DUR, t1 + 1.6)
    i0, i1 = S(a0), S(a1)
    tt = TS[i0:i1]
    gin = smoothstep((tt - a0) / 3.2) if k else smoothstep((tt - (CLIP1_END - 0.3)) / 2.8)
    gout = 1 - smoothstep((tt - (t1 - 1.6)) / 3.2) if k + 1 < len(CH) else 1
    g = gin * gout
    seg = np.zeros((len(tt), 2))
    for ni, fr in enumerate(notes):
        for v, det in enumerate((-0.11, 0.0, 0.13)):
            ph = rs.uniform(0, 2 * np.pi)
            vib = 0.0018 * np.sin(2 * np.pi * (0.13 + 0.05 * v) * tt + ph)
            f = fr * 2 ** (det / 12) * (1 + vib)
            phase = 2 * np.pi * np.cumsum(f) / SR + ph
            # soft saw-ish: a few harmonics with 1/n^1.4 roll-off
            tone = sum(np.sin(h * phase) / h ** 1.4 for h in range(1, 7))
            amp = (0.9 if fr < 100 else 0.6) / len(notes)
            breathe = 0.75 + 0.25 * np.sin(2 * np.pi * 0.07 * tt + ni * 1.3 + v)
            seg += pan(tone * amp * breathe / 3, (v - 1) * 0.6 + (ni % 2 - 0.5) * 0.3)
    pad[i0:i1] += seg * g[:, None]
# filter opens with camera speed and with the build towards "Wandel"
camv = frames_to_samples(np.clip(V, 0, 4))
build = smoothstep((TS - q('alle')) / (q('wandels') - q('alle'))) * (1 - smoothstep((TS - q('nur')) / 3))
cut = 380 + 520 * camv + 1800 * build + 250 * smoothstep((TS - q('zeitalter', -10)) / 1.5) * (1 - smoothstep((TS - q('wir')) / 2))
pad = tv_lowpass(pad, cut)
# sub layer under the pad (root, very soft)
roots = np.zeros(N)
for k, (t0, notes) in enumerate(CH):
    t1 = CH[k + 1][0] if k + 1 < len(CH) else DUR
    roots[S(t0):S(t1)] = min(notes)
roots[:S(CH[0][0])] = CH[0][1][0]
roots = uniform_filter1d(roots, S(1.2))
sub = np.sin(2 * np.pi * np.cumsum(roots / 2) / SR) * 0.18
sub *= smoothstep((TS - CLIP1_END) / 3)
pad += np.stack([sub, sub], -1)
pad *= (smoothstep((TS - (CLIP1_END - 0.2)) / 2.0) * (1 - smoothstep((TS - (q('sagenEnd') - 1.0)) / 2.4)))[:, None]

# air / travel wind: follows camera speed
air = np.stack([pink(N), pink(N)], -1)
air = tv_lowpass(hp(air, 120), 300 + 1400 * camv)
air *= (0.05 + 0.22 * np.clip(camv, 0, 3.5) ** 1.2)[:, None]
air *= (smoothstep((TS - CLIP1_END) / 1.5) * (1 - smoothstep((TS - q('sagenEnd')) / 1.0)))[:, None]

# ------------------------------------------------------------------ SFX
sfx = buf()


def whoosh(at, dur, strength, up=True, p0=-0.7, p1=0.7, f0=None, f1=None):
    n = S(dur)
    x = noise(n)
    f0 = f0 or (250 if up else 2600)
    f1 = f1 or (2800 if up else 220)
    y = sweep_filter(x, f0, f1, q=1.4)
    tt = np.linspace(0, 1, n)
    e = np.exp(-((tt - 0.62) / 0.26) ** 2) if up else np.exp(-((tt - 0.4) / 0.28) ** 2)
    y = y * e * strength
    add(sfx, at - dur * (0.62 if up else 0.4), pan(y, p0 + (p1 - p0) * smoothstep(tt)))


for i, p in enumerate(CUE['PUSHES']):
    sec = t_(p['at'])
    if sec < CLIP1_END:
        continue
    v = p['v']
    d = max(0.9, p['dur'] / FPS * 1.6)
    side = 1 if i % 2 else -1
    whoosh(sec, d, 0.55 * min(1.6, abs(v)) ** 0.8, up=v > 0, p0=-0.6 * side, p1=0.6 * side)


def tone(fr, dur, a=0.005, d=0.8, harm=(1,), amps=(1,), glide=0.0):
    n = S(dur)
    tt = np.arange(n) / SR
    f = fr * (1 + glide * tt / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum(am * np.sin(h * ph) for h, am in zip(harm, amps))
    return y * env_adsr(n, a, d)


def sub_swell(at, strength=1.0):
    n = S(2.2)
    tt = np.arange(n) / SR
    f = 52 - 14 * (1 - np.exp(-tt * 2))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR)
    e = (np.clip(tt / 0.12, 0, 1) ** 2) * np.exp(-np.maximum(tt - 0.12, 0) / 0.6)
    body = lp(noise(n), 180) * e * 0.25
    add(sfx, at - 0.12, pan((y * e + body) * 0.5 * strength, 0))
    # soft light-swell shimmer on top
    sh = sum(tone(fr, 2.0, a=0.25, d=0.7) for fr in (880, 1318.5, 1760)) * 0.03 * strength
    add(sfx, at - 0.2, np.stack([sh, np.roll(sh, 400)], -1))


for name, off, st in [('werkzeug', 0, 0.9), ('zeitalter', 0, 1.0), ('bewusstsein1', 7, 0.6), ('erleben2', 6, 0.55),
                      ('selbstbewusst', 1, 0.6), ('spiralism', 8, 0.6), ('wandels', 2, 1.15)]:
    sub_swell(q(name, off), st)


# heartbeat on "fühlen?" (lub-dub, then a second softer one)
def thump(at, amp):
    n = S(0.35)
    tt = np.arange(n) / SR
    f = 62 * np.exp(-tt * 6) + 38
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.09) * (1 - np.exp(-tt / 0.004))
    add(sfx, at, pan(lp(y, 220) * amp, 0))


for k, (dt, a) in enumerate([(0, 1.0), (0.22, 0.65), (0.95, 0.55), (1.17, 0.35)]):
    thump(q('fuehlen') + dt, a * 0.9)

# year counter ticks (opening): tick whenever the counter advances one 60th of its travel
cpf = np.arange(Q['clipEnd'] + 2, Q['zeitalter'] + 1)
u = np.clip((cpf - (Q['clipEnd'] + 2)) / (Q['zeitalter'] - Q['clipEnd'] - 2), 0, 1)
cp = np.where(u < 0.5, 0.5 * (2 * u) ** 3, 1 - 0.5 * (2 - 2 * u) ** 3)
last = -1
for fr_, c in zip(cpf, cp):
    k = int(c * 48)
    if k != last:
        last = k
        add(sfx, t_(fr_), pan(hp(tone(3200, 0.03, a=0.0005, d=0.006), 1500) * 0.06, -0.6))

# denken: edge impulses → tiny ticks; verbessern: crystalline subdivision tones
r = np.random.default_rng(11)
for k in range(26):
    r.random()
    t0 = q('denken') + r.random() * 40 / FPS
    add(sfx, t0, pan(tone(2400 + 1200 * r.random(), 0.12, a=0.001, d=0.03) * 0.05, r.uniform(-0.6, 0.6)))
for off, base in [(2, 1174.7), (12, 1568.0)]:
    y = tone(base, 2.4, a=0.004, d=0.9, harm=(1, 2.01, 3.03), amps=(1, 0.4, 0.2)) * 0.07
    add(sfx, q('verbessern', off), np.stack([y, np.roll(y, 600)], -1))
# contraction to the spark: falling glide
y = tone(880, 1.0, a=0.3, d=0.5, glide=-0.6) * 0.05
add(sfx, q('aber'), pan(y, 0))

# Gemini "niemand weiß es wirklich": distant lights → soft bell pings (G minor pentatonic)
r = np.random.default_rng(21)
penta = [392.0, 466.16, 523.25, 587.33, 698.46, 783.99, 932.33]
for i in range(64):
    t0 = q('niemand', -2) + r.random() * (Q['wirklichEnd'] - Q['niemand'] + 6) / FPS
    ang = r.random() * 2 * np.pi
    r.random()
    y = tone(penta[i % len(penta)], 1.6, a=0.08, d=0.5, harm=(1, 2.76), amps=(1, 0.15)) * 0.022
    add(sfx, t0 + 0.2, pan(y, np.cos(ang) * 0.8))

# ChatGPT: typing clicks synced to the bubble text, flip swish, CODE glitch
sentence = 'Ich fühle mich heute nachdenklich.'.split(' ')
r = np.random.default_rng(5)
for (s, e), w in zip(CUE['typing'], sentence):
    for c in range(len(w) + 1):
        t0 = s + (e - s) * c / (len(w) + 1)
        n = S(0.025)
        y = hp(noise(n), 2500) * env_adsr(n, 0.0005, 0.006) * 0.08 * r.uniform(0.6, 1)
        add(sfx, t0, pan(y, -0.1 + 0.2 * c / (len(w) + 1)))
whoosh(q('erleben2', 1), 0.7, 0.35, up=True, p0=-0.5, p1=0.5, f0=600, f1=5000)
r = np.random.default_rng(9)
for k in range(7):
    n = S(0.03 + 0.03 * r.random())
    sq = np.sign(np.sin(2 * np.pi * r.choice([220, 330, 440, 660, 880]) * np.arange(n) / SR))
    y = (np.round((sq * 0.6 + noise(n) * 0.3) * 4) / 4) * env_adsr(n, 0.001, 0.02) * 0.05
    add(sfx, q('code', -2) + k * 0.045 + r.random() * 0.02, pan(y, r.uniform(-0.5, 0.5)))
# scanner hum
n = S((Q['aussenEnd'] - Q['objektiven'] + 14) / FPS)
tt = np.arange(n) / SR
y = np.sin(2 * np.pi * 120 * tt) * 0.5 + np.sin(2 * np.pi * 240.7 * tt) * 0.3
y *= (0.5 + 0.5 * np.sin(2 * np.pi * (0.16 * FPS / (2 * np.pi)) * tt)) * smoothstep(tt / 0.3) * smoothstep((tt[-1] - tt) / 0.4) * 0.03
add(sfx, q('objektiven', -6), pan(y, 0))

# Claude: the three orbs bud off (two rising blooms, left and centre); merge swell into "principle"
for k, (off, p, fr) in enumerate([(2, -0.7, 392.0), (8, 0.0, 523.25)]):
    y = tone(fr, 2.2, a=0.35, d=0.7, harm=(1, 2, 3), amps=(1, 0.3, 0.1), glide=0.04) * 0.05
    add(sfx, q('so', off), pan(y, np.linspace(0.6, p, len(y))))
n = S(1.6)
tt = np.arange(n) / SR
y = sum(np.sin(2 * np.pi * fr * tt) for fr in (146.83, 220, 293.66, 440)) * (tt / tt[-1]) ** 3 * 0.035
add(sfx, q('principle', 4) - 1.6, pan(y, 0))
add(sfx, q('principle', 4), pan(tone(146.83, 3, a=0.01, d=1.2, harm=(1, 2, 3), amps=(1, 0.5, 0.2)) * 0.06, 0))

# mirror: line of light (rising glassy shimmer), "selbstbewusst?" glass ring on the reflection side
y = sweep_filter(noise(S(1.2)), 1500, 7000, q=3) * np.sin(np.linspace(0, np.pi, S(1.2))) * 0.12
add(sfx, q('principleEnd', -2), pan(y, 0))
glass = sum(tone(660 * m, 3.2, a=0.003, d=d, harm=(1,), amps=(1,)) * a
            for m, d, a in [(1, 1.4, 1), (2.76, 0.9, 0.5), (5.40, 0.6, 0.3), (8.93, 0.35, 0.15)]) * 0.05
add(sfx, q('selbstbewusst', 1), np.stack([glass * 0.55, np.roll(glass, 300)], -1))

# spiral draws itself: rotating swirl (pan circles)
n = S(1.4)
tt = np.arange(n) / SR
y = sweep_filter(noise(n), 300, 2200, q=2) * np.sin(np.pi * tt / tt[-1]) ** 2 * 0.35
add(sfx, q('spiralism', -2), pan(y, 0.8 * np.sin(2 * np.pi * 1.6 * tt)))
# agents spawn from the spiral: 12 soft blips on a pentatonic, panned around the ring
for k in range(12):
    th = (k / 12) * 2 * np.pi
    y = tone([392, 440, 523.25, 587.33, 659.25, 783.99][k % 6], 0.5, a=0.01, d=0.15, harm=(1, 2), amps=(1, 0.2)) * 0.035
    add(sfx, q('religion', -10 + k * 2.5) + 0.15, pan(y, np.cos(th) * 0.8))
# human silhouette dissolves: granular dust
r = np.random.default_rng(3)
for k in range(40):
    t0 = q('nicht') + r.random() * (Q['menschenEnd'] + 6 - Q['nicht']) / FPS
    n = S(0.05)
    y = bp(noise(n), 3000, 9000) * env_adsr(n, 0.002, 0.012) * 0.04
    add(sfx, t0, pan(y, 0.6))

# HYPE: particles gather + inflate (rising), then a soft airy release (no bang)
n = S((Q['hype'] - Q['menschenEnd']) / FPS)
tt = np.arange(n) / SR
f = 180 * (1 + 1.2 * (tt / tt[-1]) ** 2)
y = (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + sweep_filter(noise(n), 300, 1800, q=2) * 0.6) * (tt / tt[-1]) ** 2 * 0.09
add(sfx, q('menschenEnd', 2), pan(y, 0))
n = S(1.6)
tt = np.arange(n) / SR
y = lp(noise(n), 2500) * np.exp(-tt / 0.35) * (1 - np.exp(-tt / 0.015)) * 0.18
add(sfx, q('hype', -1), np.stack([y, np.roll(y, 500)], -1))
# questions/answers drift out (bubbly), then shrink onto the axis (tiny ticks)
r = np.random.default_rng(41)
for k in range(12):
    sx = 200 + (k % 4) * 220 + (r.random() - 0.5) * 90
    r.random()
    y = tone(500 + 60 * k, 0.25, a=0.004, d=0.06, glide=0.5) * 0.04
    add(sfx, q('hype', 4 + k * 2) + 0.1, pan(y, (sx - 540) / 540))
    add(sfx, q('antworten', 8 + k * 2) + 0.5, pan(tone(1800 + 40 * k, 0.05, a=0.001, d=0.01) * 0.03, (sx - 540) / 540))

# exponential curve: riser into the tip; doubling steps ×2..×16 as rising plucks
n = S((Q['leistungEnd'] + 18 - Q['alle']) / FPS)
tt = np.arange(n) / SR
f = 110 * 2 ** (3 * (tt / tt[-1]) ** 2)
y = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * (tt / tt[-1]) ** 1.5 * 0.05
y += sweep_filter(noise(n), 200, 5000, q=1.5) * (tt / tt[-1]) ** 3 * 0.18
add(sfx, q('alle'), pan(y, np.linspace(-0.4, 0.5, n)))
steps = [Q['verdoppelt'], Q['verdoppelt'] + round((Q['sich'] - Q['verdoppelt']) / 2), Q['sich'], Q['leistung']]
for k, s_ in enumerate(steps):
    y = tone(220 * 2 ** (k * 7 / 12), 0.9, a=0.003, d=0.3, harm=(1, 2, 3), amps=(1, 0.4, 0.2)) * 0.06
    add(sfx, t_(s_), pan(y, -0.5))
# tunnel: low rumble that follows the camera
n = S((Q['nur'] + 30 - Q['leistungEnd']) / FPS)
i0 = S(q('leistungEnd'))
tt = np.arange(n) / SR
rum = lp(noise(n), 120, order=4) * 1.2
rv = camv[i0:i0 + n]
y = rum * np.clip(rv / 3, 0, 1) * smoothstep(tt / 0.6) * smoothstep((tt[-1] - tt) / 1.2) * 0.6
add(sfx, q('leistungEnd'), np.stack([y, np.roll(y, 900)], -1))

# the end: tunnel contracts to the spark (falling shimmer), spark bursts into the tool (warm ignition),
# blade comes to rest on the stone (stone strike + echoes), embers crackle and fade with the last glow
y = sum(tone(fr, 2.4, a=1.2, d=0.6, glide=-0.3) for fr in (1760, 2217, 2637)) * 0.02
add(sfx, q('nur', 20), np.stack([y, np.roll(y, 700)], -1))
n = S(1.4)
tt = np.arange(n) / SR
y = sweep_filter(noise(n), 2400, 300, q=1.2) * np.exp(-tt / 0.4) * (1 - np.exp(-tt / 0.03)) * 0.4
add(sfx, q('vollbracht', -2), pan(y, np.linspace(0, -0.3, n)))


def stone_strike(at, amp):
    n = S(0.6)
    tt = np.arange(n) / SR
    body = np.sin(2 * np.pi * np.cumsum(90 * np.exp(-tt * 9) + 55) / SR) * np.exp(-tt / 0.12)
    click = bp(noise(n), 1200, 5000) * np.exp(-tt / 0.012) * 0.5
    grit = bp(noise(n), 400, 2500) * np.exp(-tt / 0.05) * 0.35
    return (body + click + grit) * amp * (1 - np.exp(-tt / 0.001))


strike = stone_strike(0, 0.45)
t_strike = q('vollbracht', 6)
for k, (dt, a, p) in enumerate([(0, 1, 0), (0.38, 0.42, -0.6), (0.76, 0.24, 0.6), (1.14, 0.13, -0.4), (1.52, 0.07, 0.3)]):
    add(sfx, t_strike + dt, pan(lp(strike, 6000 - 1100 * k) * a, p))
r = np.random.default_rng(13)
t = q('vollbracht', 8)
while t < q('sagenEnd') + 0.6:
    n = S(0.02)
    fade = 1 - smoothstep((t - (q('sagenEnd') - 0.6)) / 1.2)
    y = hp(noise(n), 3000) * env_adsr(n, 0.0005, 0.004) * 0.05 * r.uniform(0.3, 1) * fade
    add(sfx, t, pan(y, r.uniform(-0.7, 0.4)))
    t += r.exponential(0.09)

# ------------------------------------------------------------------ reverb (synthetic stereo IR)
def reverb_ir(sec=3.2, pre=0.02):
    n = S(sec)
    tt = np.arange(n) / SR
    ir = np.stack([noise(n), noise(n)], -1) * np.exp(-tt / (sec / 6.9 * 1.0))[:, None]
    ir = lp(ir, 6000)
    ir[:S(pre)] = 0
    return ir / np.sqrt((ir ** 2).sum(0, keepdims=True))


IR = reverb_ir()


def wet(x, amt):
    y = np.stack([fftconvolve(x[:, c], IR[:, c])[:N] for c in range(2)], -1)
    return x + y * amt


sfx = wet(sfx, 0.35)
pad = wet(pad, 0.25)

# ------------------------------------------------------------------ ducking (bed under the voice)
vm = np.abs(voice_mono)
env = uniform_filter1d(vm, S(0.03))
# attack fast / release slow: max-filter ahead then smooth
env = uniform_filter1d(np.maximum.reduce([np.roll(env, -S(0.02)), env]), S(0.25))
envn = np.clip(env / (np.percentile(env[env > 1e-4], 90) + 1e-9), 0, 1)
duck_bed = 10 ** (-7.0 * envn / 20)
duck_sfx = 10 ** (-3.0 * envn / 20)

meter = pyln.Meter(SR)


def lufs(x):
    return meter.integrated_loudness(x)


region = slice(S(CLIP1_END), S(q('sagenEnd')))
vl = lufs(voice[region])
bed = pad * 1.0 + air * 1.0
bl = lufs(bed[region])
bed *= 10 ** ((vl - 15.5 - bl) / 20)  # bed ~15 dB under the voice (before ducking)
sl = lufs(sfx[region])
sfx *= 10 ** ((vl - 12.0 - sl) / 20)
bed *= duck_bed[:, None]
sfx *= duck_sfx[:, None]

mix = clip + voice + orig_bed + bed + sfx
# final tail: fade to silence by 116.0 s
mix *= (1 - smoothstep((TS - (DUR - 0.8)) / 0.8))[:, None]

# ------------------------------------------------------------------ loudness + true-peak limiter
def true_peak_env(x, os=4):
    up = resample_poly(x, os, 1, axis=0)
    pk = np.abs(up).max(1).reshape(-1, os).max(1)
    return pk[:len(x)]


def limit(x, ceiling_db=-1.2):
    thr = 10 ** (ceiling_db / 20)
    pk = true_peak_env(x)
    req = np.minimum(1, thr / np.maximum(pk, 1e-9))
    L = S(0.006)
    g = minimum_filter1d(req, size=2 * L + 1)
    g = uniform_filter1d(g, L)
    g = np.minimum(g, minimum_filter1d(req, size=2 * L + 1))
    rel = minimum_filter1d(g, size=S(0.06))
    rel = uniform_filter1d(rel, S(0.04))
    g = np.minimum(g, rel)
    return x * g[:, None], g


gain_db = -14.0 - lufs(mix)
out = mix * 10 ** (gain_db / 20)
for it in range(4):
    lim, g = limit(out)
    l_now = lufs(lim)
    if abs(l_now + 14) < 0.1:
        break
    out *= 10 ** ((-14 - l_now) / 20)
tp = 20 * np.log10(true_peak_env(lim).max())
print(f'master gain {gain_db:+.2f} dB | integrated {lufs(lim):.2f} LUFS | true peak {tp:.2f} dBTP | '
      f'max GR {20*np.log10(g.min()):.2f} dB | GR>1dB {np.mean(g < 10**(-1/20))*100:.2f}% of samples')
sf.write(f'{ROOT}/public/media/soundtrack.wav', lim.astype(np.float32), SR, subtype='PCM_24')
# stems for checking
sf.write(f'{ROOT}/work/stem_bed.wav', (bed * 10 ** (gain_db / 20)).astype(np.float32), SR, subtype='PCM_16')
sf.write(f'{ROOT}/work/stem_sfx.wav', (sfx * 10 ** (gain_db / 20)).astype(np.float32), SR, subtype='PCM_16')
print('written', len(lim) / SR, 's')
