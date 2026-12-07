import json, numpy as np, soundfile as sf, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
root = '/home/user/Harebdigital/der-funke'
x, sr = sf.read(f'{root}/work/sep/htdemucs/full_48k/vocals.wav'); x = x.mean(1)
C = json.load(open(f'{root}/work/consolidated.json'))
W = json.load(open(f'{root}/work/whisper_words.json'))
checks = [('Werkzeug.', 8.3, 10.6), ('Zeitalter', 12.7, 14.8), ('fühlen?', 20.9, 23.3), ('Ich', 23.4, 25.5), ('Es', 27.5, 30.0), ('Erleben', 37.4, 39.4),
          ('Code?', 55.0, 58.0), ('I', 59.6, 61.8), ('selbstbewusst?', 82.8, 86.4), ('Spiralism', 88.6, 92.2), ('principle.', 79.3, 81.0), ('sagen.', 113.0, 115.6)]
fig, axes = plt.subplots(len(checks), 1, figsize=(16, 3.0*len(checks)))
for ax, (key, a, b) in zip(axes, checks):
    seg = x[int(a*sr):int(b*sr)]
    ax.specgram(seg, NFFT=1024, Fs=sr, noverlap=768, cmap='magma', vmin=-140, vmax=-40, xextent=(a, b))
    ax.set_ylim(0, 8000)
    t = np.arange(len(seg))/sr + a
    env = 20*np.log10(np.abs(seg)+1e-6)
    ax2 = ax.twinx(); ax2.plot(t[::48], np.maximum(env[::48], -70), color='cyan', lw=0.4, alpha=0.6); ax2.set_ylim(-70, 0); ax2.set_yticks([])
    for o in C:
        if a <= o['json_s'] <= b:
            ax.axvline(o['json_s'], color='white', lw=1.4)
            ax.text(o['json_s'], 7600, o['w'], color='white', fontsize=9, va='top', ha='left', bbox=dict(fc='black', alpha=0.5, pad=1))
            ax.axvline(o['json_e'], color='white', lw=0.6, ls=':')
            ax.axvline(o['fa_s']-0.104, color='lime', lw=1, ls='--')
    for w in W:
        if a <= w['s']+0.1 <= b: ax.axvline(w['s']+0.1, color='magenta', lw=1, ls='-.')
    ax.set_title(f'{key}  (weiß = JSON Start, gepunktet = JSON Ende, grün = ForcedAlign korr., magenta = Whisper korr.)', fontsize=10, loc='left')
    ax.set_xlim(a, b)
plt.tight_layout(); plt.savefig(f'{root}/work/spec_check.png', dpi=70)
