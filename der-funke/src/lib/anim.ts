import {Easing, interpolate, spring} from 'remotion';
import {FPS} from '../timing';

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Eased 0→1 progress between two frames (never linear). */
export const prog = (f: number, a: number, b: number, ease: (t: number) => number = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

export const easeOut = Easing.out(Easing.cubic);
export const easeIn = Easing.in(Easing.cubic);
export const easeInOut = Easing.inOut(Easing.cubic);
export const expoInOut = Easing.inOut(Easing.exp);
export const backOut = Easing.out(Easing.back(1.6));

/** Spring starting at frame `start`. */
export const sp = (f: number, start: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {damping: 200}, dur?: number) =>
  f < start ? 0 : spring({frame: f - start, fps: FPS, config: cfg, durationInFrames: dur});

/** Window: fades in at a, holds, fades out at b. */
export const win = (f: number, a: number, b: number, fadeIn = 8, fadeOut = 8) =>
  Math.min(prog(f, a, a + fadeIn), 1 - prog(f, b - fadeOut, b));

export const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};
export const mixColor = (a: string, b: string, t: number) => {
  const A = hexToRgb(a), B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(mix(v, B[i], clamp(t))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};
export const rgba = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
};
/** mixColor returning [r,g,b] */
export const mixRgb = (a: string, b: string, t: number): [number, number, number] => {
  const A = hexToRgb(a), B = hexToRgb(b);
  return [0, 1, 2].map((i) => mix(A[i], B[i], clamp(t))) as [number, number, number];
};

/** Deterministic PRNG (mulberry32). */
export const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
