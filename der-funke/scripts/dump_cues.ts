// Dumps cue frames, camera speed and typing word times for the Python sound design.
import fs from 'node:fs';
import {Q} from '../src/cues';
import {camV, PUSHES} from '../src/lib/camera';
import {DURATION_FRAMES, findWord} from '../src/timing';
const V = Array.from({length: DURATION_FRAMES + 1}, (_, f) => camV(f));
const typing = ['ich', 'fühle', 'mich', 'heute', 'nachdenklich.'].map((w) => findWord(w, 1, 47)).map((w) => [w.s, w.e]);
fs.writeFileSync('work/cues.json', JSON.stringify({Q, V, PUSHES, typing}));
console.log('ok', Object.keys(Q).length);
