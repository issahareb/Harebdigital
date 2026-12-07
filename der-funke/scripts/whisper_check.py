import json, sys
from faster_whisper import WhisperModel
root = '/home/user/Harebdigital/der-funke'
m = WhisperModel('large-v3', device='cpu', compute_type='int8', cpu_threads=4)
import soundfile as sf, numpy as np
AUDIO = sf.read(f'{root}/work/vocals16k.wav', dtype='float32')[0]
out = []
# German narration + DE AIs, Claude part EN -> run per language window
for lang, a, b in [('de', 0, 60.9), ('en', 60.0, 81.0), ('de', 80.9, 118.7)]:
    segs, _ = m.transcribe(AUDIO, language=lang, word_timestamps=True, clip_timestamps=[a, b], vad_filter=False, beam_size=5)
    for s in segs:
        for w in s.words:
            out.append({'w': w.word.strip(), 's': round(w.start, 2), 'e': round(w.end, 2), 'lang': lang})
json.dump(out, open(f'{root}/work/whisper_words.json', 'w'), ensure_ascii=False, indent=0)
print(len(out))
