# "Hören": Tempo, Beats, Onsets, Energieverlauf, Drops, Spektrogramm-Bild
import sys, numpy as np, librosa, librosa.display
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
f = sys.argv[1]
y, sr = librosa.load(f, sr=22050, mono=True)
dur = len(y)/sr
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units='time')
onset_env = librosa.onset.onset_strength(y=y, sr=sr)
onsets = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, units='time')
rms = librosa.feature.rms(y=y, hop_length=512)[0]; tr = librosa.times_like(rms, sr=sr, hop_length=512)
S = np.abs(librosa.stft(y)); freqs = librosa.fft_frequencies(sr=sr)
low = S[freqs<150].mean(0); lt = librosa.times_like(low, sr=sr)
print(f"Dauer {dur:.2f}s  Tempo {float(np.atleast_1d(tempo)[0]):.1f} BPM  Beats {len(beats)}")
print("Beats:", ' '.join(f"{b:.2f}" for b in beats))
# loudness per 0.5s
print("Energie (RMS) / Bass je 0,5 s:")
for s in np.arange(0, dur, .5):
    m = (tr>=s)&(tr<s+.5); n=(lt>=s)&(lt<s+.5)
    r = rms[m].mean() if m.any() else 0; b = low[n].mean() if n.any() else 0
    print(f"  {s:5.1f}s  rms {'#'*int(r*120):40s} bass {'*'*int(b/ (low.max()+1e-9)*30)}")
# strong hits: top onset strengths
ot = librosa.times_like(onset_env, sr=sr)
idx = np.argsort(onset_env)[::-1]; hits=[]
for i in idx:
    if all(abs(ot[i]-h)>.3 for h in hits): hits.append(ot[i])
    if len(hits)>=12: break
print("Stärkste Einschläge:", ' '.join(f"{h:.2f}" for h in sorted(hits)))
fig, ax = plt.subplots(2,1, figsize=(14,6), sharex=True)
librosa.display.specshow(librosa.amplitude_to_db(S, ref=np.max), sr=sr, x_axis='time', y_axis='log', ax=ax[0])
ax[1].plot(tr, rms); [ax[1].axvline(b, color='r', alpha=.3) for b in beats]
plt.tight_layout(); plt.savefig(f.rsplit('.',1)[0]+'_spec.png', dpi=70)
