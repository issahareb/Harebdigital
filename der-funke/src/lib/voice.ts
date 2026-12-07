import env from '../data/voice_env.json';

const LV: number[] = (env as {level: number[]}).level;
const BD: number[][] = (env as {bands: number[][]}).bands;

/** Smoothed voice level 0..1 at a frame (3-frame weighted average). */
export const voiceLevel = (f: number) => {
  const i = Math.max(0, Math.min(LV.length - 1, Math.round(f)));
  const a = LV[Math.max(0, i - 1)], b = LV[i], c = LV[Math.min(LV.length - 1, i + 1)];
  return (a + 2 * b + c) / 4;
};
/** Fast envelope (attack immediate, release ~6 frames) for punchy reactions. */
export const voicePunch = (f: number) => {
  let v = 0;
  for (let k = 0; k < 8; k++) v = Math.max(v, (LV[Math.max(0, Math.round(f) - k)] ?? 0) * Math.pow(0.78, k));
  return v;
};
export const voiceBands = (f: number): number[] => BD[Math.max(0, Math.min(BD.length - 1, Math.round(f)))] ?? new Array(8).fill(0);
