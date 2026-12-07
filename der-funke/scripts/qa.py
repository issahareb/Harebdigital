"""QA for a rendered video: clip-1 PSNR, voice sync (cross-correlation lag), loudness/true peak, duration."""
import json, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy.signal import correlate, resample_poly
src = sys.argv[1] if len(sys.argv) > 1 else 'out/final.mp4'
probe = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', src], capture_output=True, text=True).stdout)
vs = next(s for s in probe['streams'] if s['codec_type'] == 'video')
W, H = vs['width'], vs['height']
print(f'video {W}x{H} {vs["r_frame_rate"]} | duration {float(probe["format"]["duration"]):.3f} s | frames {vs.get("nb_frames")}')
# 1) clip 1 untouched: PSNR of frames 0..280 against input.mov (scaled to output size)
r = subprocess.run(['ffmpeg', '-v', 'info', '-i', src, '-i', 'input.mov', '-lavfi',
                    f'[0:v]trim=end_frame=281,setpts=PTS-STARTPTS[a];[1:v]trim=end_frame=281,setpts=PTS-STARTPTS,scale={W}:{H}:flags=bicubic[b];[a][b]psnr',
                    '-f', 'null', '-'], capture_output=True, text=True)
m = re.search(r'PSNR .*average:([\d.inf]+)', r.stderr)
print('clip-1 PSNR (frames 0–280):', m.group(1) if m else r.stderr[-400:], 'dB')
# 2) audio
tmp = tempfile.mkdtemp()
subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vn', '-ac', '2', '-ar', '48000', f'{tmp}/a.wav'], check=True)
a, sr = sf.read(f'{tmp}/a.wav')
meter = pyln.Meter(sr)
up = resample_poly(a, 4, 1, axis=0)
print(f'loudness {meter.integrated_loudness(a):.2f} LUFS | true peak {20*np.log10(np.abs(up).max()):.2f} dBTP | audio {len(a)/sr:.3f} s')
# voice sync: cross-correlate output against the original voice (demucs vocals) in several windows
v, vsr = sf.read('work/sep/htdemucs/full_48k/vocals.wav')
v = resample_poly(v.mean(1), 160, 147)
o = a.mean(1)
for t0 in (2.0, 12.0, 30.0, 50.0, 70.0, 95.0, 110.0):
    i0, n = int(t0 * sr), int(4 * sr)
    x, y = o[i0:i0 + n], v[i0:i0 + n]
    c = correlate(x, y, mode='full', method='fft')
    lag = np.argmax(np.abs(c[n - 1 - 2400:n - 1 + 2401])) - 2400
    print(f'voice sync @ {t0:5.1f}s: lag {lag:+d} samples ({lag/sr*1000:+.2f} ms)')
