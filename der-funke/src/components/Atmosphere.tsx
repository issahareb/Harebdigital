import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise3D} from '@remotion/noise';
import {clamp, hexToRgb, mix, rng} from '../lib/anim';
import {camV, camZ} from '../lib/camera';
import {Q} from '../cues';

/** Scene palettes (fog base, fog accent, dust) — interpolated smoothly over time, never switched. */
type Pal = {at: number; a: string; b: string; dust: string; k: number};
const PAL: Pal[] = [
  {at: Q.clipEnd, a: '#1a0d05', b: '#4a220a', dust: '#FFB070', k: 0.3},
  {at: Q.zeitalter, a: '#1e0e05', b: '#5a280c', dust: '#FFC890', k: 0.42},
  {at: Q.maschinen, a: '#06101e', b: '#123a66', dust: '#8CC8FF', k: 0.6},
  {at: Q.auchEnd, a: '#05070b', b: '#1a1410', dust: '#FF9A50', k: 0.25},
  {at: Q.gemStart + 10, a: '#0b0a26', b: '#2c2a8a', dust: '#AFA4FF', k: 0.7},
  {at: Q.gptStart + 10, a: '#031414', b: '#0d4a48', dust: '#A8FFF1', k: 0.6},
  {at: Q.claStart + 10, a: '#1a0a06', b: '#6a2c18', dust: '#FFB896', k: 0.65},
  {at: Q.principleEnd + 10, a: '#070a10', b: '#1c2838', dust: '#C8DCFF', k: 0.45},
  {at: Q.selbstbewusst + 10, a: '#060912', b: '#203458', dust: '#B8D4FF', k: 0.55},
  {at: Q.spiralism, a: '#160a04', b: '#5c2a0a', dust: '#FFAA60', k: 0.6},
  {at: Q.religion + 20, a: '#0c0a0a', b: '#3a2416', dust: '#FFC080', k: 0.55},
  {at: Q.hype, a: '#0a0b0e', b: '#2a2d36', dust: '#E8ECF4', k: 0.45},
  {at: Q.verdoppelt, a: '#140904', b: '#5a280a', dust: '#FFB070', k: 0.6},
  {at: Q.wandels, a: '#0a0c18', b: '#3a1c0a', dust: '#FFD0A0', k: 0.9},
  {at: Q.vollbracht, a: '#120804', b: '#4a2008', dust: '#FF9A50', k: 0.6},
  {at: Q.sagenEnd, a: '#050505', b: '#1a0c04', dust: '#FF8A40', k: 0.3},
];
const palAt = (f: number) => {
  let i = 0;
  while (i < PAL.length - 2 && f > PAL[i + 1].at) i++;
  const A = PAL[i], B = PAL[i + 1];
  const t0 = clamp((f - A.at) / Math.max(1, B.at - A.at));
  const t = t0 * t0 * (3 - 2 * t0);
  const m = (x: string, y: string) => hexToRgb(x).map((v, j) => mix(v, hexToRgb(y)[j], t));
  return {a: m(A.a, B.a), b: m(A.b, B.b), dust: m(A.dust, B.dust), k: mix(A.k, B.k, t)};
};

const FW = 135, FH = 240;
const DUST = (() => {
  const r = rng(404);
  return Array.from({length: 150}, () => ({x: r() * 2 - 1, y: r() * 2 - 1, z: r() * 4, s: 0.4 + r() * 1.2, tw: r() * 6.28}));
})();

export const Atmosphere: React.FC<{from: number; to: number}> = ({from, to}) => {
  const f = useCurrentFrame();
  const fogRef = useRef<HTMLCanvasElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const on = f >= from && f < to;
  useLayoutEffect(() => {
    if (!on) return;
    const pal = palAt(f);
    const z = camZ(f), v = camV(f);
    // fog: drifting fbm, advected by camera depth
    const fc = fogRef.current!;
    const fx = fc.getContext('2d')!;
    const img = fx.createImageData(FW, FH);
    const d = img.data;
    for (let y = 0; y < FH; y++)
      for (let x = 0; x < FW; x++) {
        const u = x / FW - 0.5, w = y / FH - 0.45;
        const r = Math.hypot(u * 1.6, w);
        // radial advection: moving forward pushes the fog outward
        const su = u / (1 + z * 0.05), sw = w / (1 + z * 0.05);
        const n = 0.6 * noise3D('fog1', su * 2.2, sw * 2.2, z * 0.35 + f * 0.002) + 0.4 * noise3D('fog2', su * 5, sw * 5, z * 0.6 + f * 0.004);
        const m = clamp((n * 0.5 + 0.5) * (1.15 - r * 0.9));
        const t = clamp(m * 1.3);
        const i = (y * FW + x) * 4;
        d[i] = mix(pal.a[0], pal.b[0], t);
        d[i + 1] = mix(pal.a[1], pal.b[1], t);
        d[i + 2] = mix(pal.a[2], pal.b[2], t);
        d[i + 3] = 255 * clamp(m * pal.k * 1.5);
      }
    fx.putImageData(img, 0, 0);
    // dust / bokeh in depth, streaming outward when the camera moves
    const dc = dustRef.current!;
    const dx = dc.getContext('2d')!;
    dx.clearRect(0, 0, 1080, 1920);
    dx.globalCompositeOperation = 'lighter';
    const [cr, cg, cb] = pal.dust;
    for (const p of DUST) {
      const pz = ((p.z - z * 1.0) % 4 + 4) % 4 + 0.15;
      const zPrev = pz + v * 0.02 * 3;
      const sx = 540 + (p.x * 620) / pz, sy = 820 + (p.y * 1100) / pz;
      const px = 540 + (p.x * 620) / zPrev, py = 820 + (p.y * 1100) / zPrev;
      if (sx < -100 || sx > 1180 || sy < -100 || sy > 2020) continue;
      const near = clamp(1.2 / pz);
      const fade = clamp((4 - pz) / 1.2) * clamp(pz / 0.4);
      const tw = 0.7 + 0.3 * Math.sin(f * 0.05 + p.tw);
      const a = 0.42 * fade * tw * (0.35 + 0.65 * near) * (0.5 + pal.k * 0.6);
      const rad = p.s * (1.5 + 14 * near * near);
      const streak = Math.hypot(sx - px, sy - py);
      if (streak > 2) {
        dx.strokeStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${a * 0.8})`;
        dx.lineWidth = Math.max(1, rad * 0.5);
        dx.lineCap = 'round';
        dx.beginPath();
        dx.moveTo(px, py);
        dx.lineTo(sx, sy);
        dx.stroke();
      }
      const g = dx.createRadialGradient(sx, sy, 0, sx, sy, rad);
      const soft = near > 0.6 ? 0.25 : 0.6; // near = defocused bokeh disc
      g.addColorStop(0, `rgba(${cr | 0},${cg | 0},${cb | 0},${a})`);
      g.addColorStop(soft, `rgba(${cr | 0},${cg | 0},${cb | 0},${a * (near > 0.6 ? 0.7 : 0.3)})`);
      g.addColorStop(1, `rgba(${cr | 0},${cg | 0},${cb | 0},0)`);
      dx.fillStyle = g;
      dx.fillRect(sx - rad, sy - rad, rad * 2, rad * 2);
    }
  });
  if (!on) return null;
  const fadeIn = clamp((f - from) / 18);
  const fadeOut = clamp((to - f) / 20);
  return (
    <AbsoluteFill style={{opacity: fadeIn * fadeOut}}>
      <canvas ref={fogRef} width={FW} height={FH} style={{position: 'absolute', inset: -40, width: 1160, height: 2000, filter: 'blur(14px)'}} />
      <canvas ref={dustRef} width={1080} height={1920} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
    </AbsoluteFill>
  );
};
