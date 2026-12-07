/** One continuous camera travelling through the whole film (frames ≥ 281).
 *  Speed rises smoothly during morphs/transitions and settles in calm moments — this drives
 *  the atmosphere (fog, dust, bokeh) so every scene change feels like moving through one space. */
import {Q} from '../cues';
import {DURATION_FRAMES} from '../timing';

type Push = {at: number; dur: number; v: number}; // gaussian speed bump (v may be negative = pull back)
export const PUSHES: Push[] = [
  {at: Q.clipEnd + 30, dur: 50, v: 0.45},
  {at: Q.heute + 30, dur: 50, v: 0.3},
  {at: Q.wir + 8, dur: 22, v: 0.8},
  {at: Q.auch, dur: 30, v: -0.5},
  {at: Q.gemStart - 6, dur: 24, v: 0.9},
  {at: Q.interne - 20, dur: 26, v: 2.4},
  {at: Q.kann1 + 10, dur: 22, v: -1.6},
  {at: Q.gptStart - 6, dur: 22, v: 1.0},
  {at: Q.claStart - 6, dur: 22, v: 1.0},
  {at: Q.inside, dur: 20, v: 1.8},
  {at: Q.outside + 8, dur: 18, v: -1.4},
  {at: Q.humans - 4, dur: 22, v: 0.5},
  {at: Q.so + 8, dur: 22, v: 0.6},
  {at: Q.principle + 4, dur: 24, v: 1.0},
  {at: Q.spiralism - 20, dur: 30, v: 0.9},
  {at: Q.spiralEnd + 4, dur: 26, v: 0.8},
  {at: Q.menschenEnd + 10, dur: 22, v: 0.9},
  {at: Q.hype + 6, dur: 20, v: 0.8},
  {at: Q.alle, dur: 24, v: 0.7},
  {at: Q.leistungEnd + 22, dur: 36, v: 3.2},
  {at: Q.wandels, dur: 30, v: 2.0},
  {at: Q.nur + 30, dur: 40, v: -0.6},
];
const BASE = 0.12; // gentle drift

const speedAt = (f: number) => {
  let v = f < Q.clipEnd ? 0 : BASE;
  for (const p of PUSHES) v += p.v * Math.exp(-(((f - p.at) / (p.dur / 2)) ** 2));
  // calm the pauses: almost still
  if (f > Q.auchEnd && f < Q.fuehlen) v *= 0.3;
  if (f > Q.nunEnd && f < Q.selbstbewusst) v *= 0.3;
  return v;
};

const Z: number[] = [];
const V: number[] = [];
{
  let z = 0;
  for (let f = 0; f <= DURATION_FRAMES + 2; f++) {
    const v = speedAt(f);
    V.push(v);
    z += v * 0.02;
    Z.push(z);
  }
}
/** Camera depth position (world units). */
export const camZ = (f: number) => Z[Math.max(0, Math.min(Z.length - 1, Math.round(f)))];
/** Camera speed (≈0..3). */
export const camV = (f: number) => V[Math.max(0, Math.min(V.length - 1, Math.round(f)))];
