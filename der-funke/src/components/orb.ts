import {noise2D, noise3D} from '@remotion/noise';
import {clamp, hexToRgb, mix, rng} from '../lib/anim';
import {fibSphere, rotX, rotY} from '../lib/geometry';
import {C} from '../lib/theme';

export type OrbParams = {
  x: number; y: number; r: number; f: number;
  level: number; bands: number[];
  w: [number, number, number]; // style weights gemini / chatgpt / claude
  dim?: number; // 0..1 darkening
  distort?: number; // extra form deformation (morphs)
  alpha?: number;
};

const SPH = fibSphere(460);
const CODECH = '01{}<>/=;:()[]#$%&*+-ifordefreturnletconstAIKI';

const rgbaS = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${clamp(a)})`;
};

/** Wobbly outline radius at angle th. */
const rim = (p: OrbParams, th: number, seed: number) => {
  const n = noise3D(`rim${seed}`, Math.cos(th) * 1.2, Math.sin(th) * 1.2, p.f * 0.018);
  const n2 = noise3D(`rimb${seed}`, Math.cos(th * 3) * 0.8, Math.sin(th * 3) * 0.8, p.f * 0.03);
  return p.r * (1 + 0.035 * n + (0.06 * p.level + 0.18 * (p.distort ?? 0)) * n2);
};

const outline = (ctx: CanvasRenderingContext2D, p: OrbParams, seed: number, scale = 1) => {
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const th = (i / 120) * Math.PI * 2;
    const rr = rim(p, th, seed) * scale;
    const X = p.x + Math.cos(th) * rr, Y = p.y + Math.sin(th) * rr;
    i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
  }
  ctx.closePath();
};

const drawGemini = (ctx: CanvasRenderingContext2D, p: OrbParams, a: number) => {
  if (a <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = a * (p.alpha ?? 1);
  // halo
  const halo = ctx.createRadialGradient(p.x, p.y, p.r * 0.6, p.x, p.y, p.r * 2.1);
  halo.addColorStop(0, rgbaS(C.gemini, 0.28 + 0.25 * p.level));
  halo.addColorStop(1, rgbaS(C.gemini, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(p.x - p.r * 2.2, p.y - p.r * 2.2, p.r * 4.4, p.r * 4.4);
  // body clip
  outline(ctx, p, 1);
  ctx.save();
  ctx.clip();
  const base = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r * 1.05);
  base.addColorStop(0, '#2A2F7A');
  base.addColorStop(1, '#0B0C2A');
  ctx.fillStyle = base;
  ctx.fillRect(p.x - p.r * 1.3, p.y - p.r * 1.3, p.r * 2.6, p.r * 2.6);
  ctx.globalCompositeOperation = 'lighter';
  const cols = [C.gemini, C.geminiB, '#6FD3FF', '#B07CFF', C.geminiB, '#5A7BFF'];
  for (let i = 0; i < 6; i++) {
    const t = p.f * 0.012 + i * 1.7;
    const bx = p.x + p.r * 0.55 * noise2D(`gbx${i}`, t, i);
    const by = p.y + p.r * 0.55 * noise2D(`gby${i}`, i, t);
    const br = p.r * (0.45 + 0.25 * (p.bands[i] ?? 0) + 0.12 * p.level);
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    g.addColorStop(0, rgbaS(cols[i], 0.55));
    g.addColorStop(1, rgbaS(cols[i], 0));
    ctx.fillStyle = g;
    ctx.fillRect(bx - br, by - br, br * 2, br * 2);
  }
  // flowing bands
  ctx.lineWidth = 2;
  for (let k = 0; k < 7; k++) {
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      const X = p.x - p.r + u * p.r * 2;
      const Y = p.y + (k - 3) * p.r * 0.22 + p.r * 0.14 * noise2D(`gb${k}`, u * 2 + p.f * 0.02, k) * (1 + p.level);
      i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    }
    ctx.strokeStyle = rgbaS('#9FB4FF', 0.08 + 0.1 * p.level);
    ctx.stroke();
  }
  ctx.restore();
  // rim light
  outline(ctx, p, 1);
  ctx.strokeStyle = rgbaS('#B9C4FF', 0.55 + 0.35 * p.level);
  ctx.lineWidth = 2.5;
  ctx.shadowColor = C.gemini;
  ctx.shadowBlur = 30;
  ctx.stroke();
  ctx.restore();
};

const drawChatGPT = (ctx: CanvasRenderingContext2D, p: OrbParams, a: number) => {
  if (a <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = a * (p.alpha ?? 1);
  const halo = ctx.createRadialGradient(p.x, p.y, p.r * 0.2, p.x, p.y, p.r * 1.9);
  halo.addColorStop(0, rgbaS(C.chatgpt, 0.16 + 0.18 * p.level));
  halo.addColorStop(1, rgbaS(C.chatgpt, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(p.x - p.r * 2, p.y - p.r * 2, p.r * 4, p.r * 4);
  const ry = p.f * 0.008, rx = 0.35 + 0.1 * Math.sin(p.f * 0.01);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const R = rng(7);
  SPH.forEach((v, i) => {
    let q = rotX(rotY(v, ry), rx);
    const swell = 1 + 0.07 * p.level * Math.sin(i * 1.3 + p.f * 0.3) + (p.distort ?? 0) * 0.25 * noise2D('cd', i * 0.1, p.f * 0.05);
    q = q.map((c) => c * swell);
    const z = q[2];
    const depth = (z + 1) / 2;
    const X = p.x + q[0] * p.r, Y = p.y + q[1] * p.r;
    const swap = Math.floor((p.f + i * 3) / 9 + R() * 3);
    const ch = CODECH[(i * 7 + swap) % CODECH.length];
    ctx.font = `600 ${Math.round(12 + depth * 16)}px "JetBrains Mono", monospace`;
    const hot = (Math.sin(i * 0.7 + p.f * 0.15) + 1) / 2 > 0.93 ? 1 : 0;
    ctx.fillStyle = hot ? rgbaS('#FFFFFF', 0.95) : rgbaS(depth > 0.5 ? C.chatgptW : C.chatgpt, 0.12 + depth * 0.78);
    ctx.fillText(ch, X, Y);
  });
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.r * 1.02, 0, Math.PI * 2);
  ctx.strokeStyle = rgbaS(C.chatgptW, 0.18 + 0.2 * p.level);
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
};

const drawClaude = (ctx: CanvasRenderingContext2D, p: OrbParams, a: number) => {
  if (a <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = a * (p.alpha ?? 1);
  const halo = ctx.createRadialGradient(p.x, p.y, p.r * 0.5, p.x, p.y, p.r * 2.0);
  halo.addColorStop(0, rgbaS(C.claude, 0.26 + 0.22 * p.level));
  halo.addColorStop(1, rgbaS(C.claude, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(p.x - p.r * 2.1, p.y - p.r * 2.1, p.r * 4.2, p.r * 4.2);
  outline(ctx, p, 3);
  ctx.save();
  ctx.clip();
  const base = ctx.createRadialGradient(p.x - p.r * 0.25, p.y - p.r * 0.3, p.r * 0.05, p.x, p.y, p.r * 1.05);
  base.addColorStop(0, '#F0A27F');
  base.addColorStop(0.45, C.claude);
  base.addColorStop(1, '#3A1810');
  ctx.fillStyle = base;
  ctx.fillRect(p.x - p.r * 1.3, p.y - p.r * 1.3, p.r * 2.6, p.r * 2.6);
  // topographic rings flowing outward
  for (let k = 0; k < 10; k++) {
    const ph = ((k / 10 + p.f * 0.004) % 1);
    ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const th = (i / 90) * Math.PI * 2;
      const n = noise3D('ct', Math.cos(th) * 1.5, Math.sin(th) * 1.5, k * 0.7 + p.f * 0.01);
      const rr = p.r * ph * (1 + 0.12 * n + 0.08 * p.level * Math.sin(th * 5 + p.f * 0.2));
      const X = p.x + Math.cos(th) * rr, Y = p.y + Math.sin(th) * rr;
      i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(255,226,205,${0.22 * Math.sin(ph * Math.PI)})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
  outline(ctx, p, 3);
  ctx.strokeStyle = rgbaS('#FFC2A3', 0.5 + 0.35 * p.level);
  ctx.lineWidth = 2.5;
  ctx.shadowColor = C.claude;
  ctx.shadowBlur = 28;
  ctx.stroke();
  ctx.restore();
};

export const drawOrb = (ctx: CanvasRenderingContext2D, p: OrbParams) => {
  const [g, c, cl] = p.w;
  drawGemini(ctx, p, g);
  drawChatGPT(ctx, p, c);
  drawClaude(ctx, p, cl);
  if (p.dim) {
    ctx.save();
    ctx.globalAlpha = clamp(p.dim);
    ctx.fillStyle = C.bg;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
};

/** Ripple ring emitted during morphs (shared-element transition accent). */
export const drawRipple = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, t: number, color: string) => {
  if (t <= 0 || t >= 1) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r * mix(1, 2.2, t), 0, Math.PI * 2);
  ctx.strokeStyle = rgbaS(color, 0.6 * (1 - t));
  ctx.lineWidth = 3 * (1 - t) + 0.5;
  ctx.shadowColor = color;
  ctx.shadowBlur = 20;
  ctx.stroke();
  ctx.restore();
};
