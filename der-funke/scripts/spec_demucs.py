import numpy as np, soundfile as sf, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
root = '/home/user/Harebdigital/der-funke'
mix = sf.read(f'{root}/work/full_48k.wav')[0].mean(1); sr = 48000
voc = sf.read(f'{root}/work/sep/htdemucs/full_48k/vocals.wav')[0].mean(1)
acc = sf.read(f'{root}/work/sep/htdemucs/full_48k/no_vocals.wav')[0].mean(1)
wins = [(9.4, 24.0, 'Erzähler über lauter Musik'), (24.0, 34.0, 'Gemini'), (97.0, 107.0, 'Erzähler ohne Musik (Referenz)')]
fig, axes = plt.subplots(3, 3, figsize=(18, 10))
for col, (a, b, t) in enumerate(wins):
    for row, (sig, name) in enumerate([(mix, 'Original-Mix'), (voc, 'vocals (demucs)'), (acc, 'no_vocals (demucs)')]):
        ax = axes[row][col]
        ax.specgram(sig[int(a*sr):int(b*sr)], NFFT=2048, Fs=sr, noverlap=1536, cmap='magma', vmin=-140, vmax=-40, xextent=(a, b))
        ax.set_ylim(0, 12000); ax.set_title(f'{name} · {t}', fontsize=9, loc='left')
plt.tight_layout(); plt.savefig(f'{root}/work/spec_demucs.png', dpi=60)
