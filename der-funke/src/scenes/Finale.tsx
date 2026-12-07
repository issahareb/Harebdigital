import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise2D, noise3D} from '@remotion/noise';
import {CanvasLayer} from '../components/CanvasLayer';
import {clamp, easeIn, easeInOut, easeOut, expoInOut, mix, mixRgb, prog, rgba, rng, sp, win} from '../lib/anim';
import {BLADE_F280, BLADE_PIVOT, BUST_RIGHT, PROFILE_LEFT, Pt, polyPath, sampleInside, sampleOutline, smoothPath, spiralPts, transformPts} from '../lib/geometry';
import {C, FONT, L, MONO} from '../lib/theme';
import {voiceLevel} from '../lib/voice';
import {Q} from '../cues';

export const FIN_FROM = Q.principleEnd - 4;
const N = 720;
const GOLD = Math.PI * (3 - Math.sqrt(5));

// ---------- shape states (deterministic) ----------
const R = rng(99);
const ORB: Pt[] = Array.from({length: N}, (_, i) => {
  const r = 205 * Math.sqrt((i + 0.5) / N), th = i * GOLD;
  return [L.cx + Math.cos(th) * r, L.cy + Math.sin(th) * r];
});
// figure (bust facing right) and its reflection behind the mirror plane
const MIRROR_X = 520, PANE = {x0: MIRROR_X, x1: 905, y0: 470, y1: 1100};
const FIG_SC = 0.5, FIG_X = 150, FIG_Y = 715;
const figPoly = BUST_RIGHT.map(([x, y]) => [FIG_X + x * FIG_SC, FIG_Y + y * FIG_SC] as Pt);
const NF = 430;
const FIG_IN = sampleInside(figPoly, NF, rng(5));
const FIG_OUT = sampleOutline(figPoly, 150);
const FIGURE: Pt[] = Array.from({length: N}, (_, i) => {
  if (i < NF) return i < 150 ? FIG_OUT[i] : FIG_IN[i];
  const j = (i - NF) % NF;
  const p = j < 150 ? FIG_OUT[j] : FIG_IN[j];
  return [2 * MIRROR_X - p[0], p[1]];
});
const NECK_Y = FIG_Y + 600 * FIG_SC; // head above this line
const EYE: Pt = [FIG_X + (400 - 58 + 60) * FIG_SC, FIG_Y + 226 * FIG_SC];
const SPIRAL_C: Pt = [L.cx, L.cy];
const SPIRAL_LINE = spiralPts(SPIRAL_C[0], SPIRAL_C[1], 4.25, 360, 500);
const SPIRAL: Pt[] = sampleOutline(SPIRAL_LINE, N, false);
const SYMBOL_LINE = spiralPts(L.cx, 760, 3.2, 128, 300);
const SYMBOL: Pt[] = Array.from({length: N}, (_, i) => {
  if (i < 300) return sampleOutline(SYMBOL_LINE, 300, false)[i];
  const th = ((i - 300) / (N - 300)) * Math.PI * 2;
  const rr = 1 + 0.06 * (R() - 0.5);
  return [L.cx + Math.cos(th) * 330 * rr, 760 + Math.sin(th) * 110 * rr];
});
const AXIS_Y = 1010, AX0 = 170, AX1 = 900;
const DOTS = 26;
const AXIS: Pt[] = Array.from({length: N}, (_, i) => {
  const k = i % DOTS;
  return [mix(AX0 + 20, AX1 - 20, k / (DOTS - 1)), AXIS_Y];
});
const curveY = (u: number) => AXIS_Y - (Math.pow(2, u * 7.5) - 1) / (Math.pow(2, 7.5) - 1) * 640;
const CURVE_TIP: Pt = [AX1, curveY(1)];
const CURVE: Pt[] = Array.from({length: N}, (_, i) => {
  const u = (i % DOTS) / (DOTS - 1);
  return [mix(AX0 + 20, AX1 - 20, u), curveY(u)];
});
// final pose: blade as in clip-1 frame 0 (tip left, lying on the stone)
const BLADE_WIDE: Pt[] = BLADE_F280.map(([x, y]) => [BLADE_PIVOT[0] + (x - BLADE_PIVOT[0]) * 1.7, y]);
const BLADE_END = transformPts(BLADE_WIDE, {pivot: BLADE_PIVOT, scale: 1.12, rot: (-101.5 * Math.PI) / 180, tx: 590, ty: 960});
const BLADE_PTS: Pt[] = sampleOutline(BLADE_END, N);
const STONE: Pt[] = [[0, 1700], [0, 1330], [70, 1250], [170, 1180], [300, 1130], [430, 1100], [560, 1102], [660, 1130], [780, 1210], [880, 1300], [960, 1420], [995, 1560], [990, 1700]];

const morph = (A: Pt[], B: Pt[], t: number, i: number, stagger = 0.35, arc = 60): Pt => {
  const d = ((i * 0.6180339) % 1) * stagger;
  const ti = clamp((t - d) / (1 - stagger));
  const e = ti < 0.5 ? 4 * ti * ti * ti : 1 - Math.pow(-2 * ti + 2, 3) / 2;
  const a = A[i % A.length], b = B[i % B.length];
  const k = Math.sin(Math.PI * e) * arc * (((i * 7) % 11) / 11 - 0.5) * 2;
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  return [mix(a[0], b[0], e) - (dy / len) * k, mix(a[1], b[1], e) + (dx / len) * k];
};

const fmtX = ['×2', '×4', '×8', '×16'];
/** Where the tool's tip meets the stone in clip-1 frame 0 — the spark waits there, so the loop closes on the first strike. */
const IMPACT: Pt = [212, 1032];
const sparkPos = (t: number): Pt => {
  const c: Pt = [400, 760]; // gentle arc
  const u = 1 - t;
  return [u * u * L.cx + 2 * u * t * c[0] + t * t * IMPACT[0], u * u * L.cy + 2 * u * t * c[1] + t * t * IMPACT[1]];
};

export const Finale: React.FC = () => {
  const f = useCurrentFrame();
  if (f < FIN_FROM || f >= Q.sagenEnd + 24) return null;
  // phases
  const tFig = prog(f, Q.principleEnd - 2, Q.ist + 26);
  const tSpiral = prog(f, Q.einige - 6, Q.spiralism - 6);
  const tSymbol = prog(f, Q.spiralEnd - 10, Q.religion + 6);
  const tCollapse = prog(f, Q.menschenEnd + 2, Q.ai + 14, easeIn);
  const tAxis = prog(f, Q.antworten + 16, Q.fragenEnd + 8);
  const inflate = prog(f, Q.ai + 6, Q.hype, easeIn);
  const bubR = mix(80, 250, inflate);
  const dissolve = prog(f, Q.hype - 2, Q.hype + 26, easeOut);
  const zoomK = prog(f, Q.leistungEnd - 8, Q.leistungEnd + 18, easeIn);
  const zs = 1 + 5 * zoomK; // keep strokes/dots at screen size while the camera flies into the tip
  const tTravel = prog(f, Q.vollbracht - 4, Q.vollbracht + 8, easeInOut);
  const spark = sparkPos(tTravel);
    const tTunnel = prog(f, Q.leistungEnd + 2, Q.wir2 + 18, expoInOut);
  const tSpark = prog(f, Q.nur - 4, Q.vollbracht - 6, easeInOut);
  const tBlade = prog(f, Q.vollbracht - 2, Q.vollbracht + 16, easeOut);
  const sb = sp(f, Q.selbstbewusst, {damping: 12, stiffness: 120});
  const lvl = voiceLevel(f);

  // camera drift (calm moments) + slow push in the pause
  const push = 1 + 0.06 * prog(f, Q.ist, Q.selbstbewusst, easeInOut) * (1 - prog(f, Q.selbstbewusstEnd, Q.einige + 20)) + 0.05 * prog(f, Q.kann - 30, Q.sagenEnd);
  const driftX = 8 * noise2D('dx', f * 0.008, 0), driftY = 8 * noise2D('dy', 0, f * 0.008);

  return (
    <AbsoluteFill style={{transform: `translate(${driftX}px,${driftY}px) scale(${push})`, transformOrigin: '50% 45%'}}>
      <CanvasLayer
        bloom={0.55}
        draw={(ctx) => {
          // camera flies into the tip of the curve before the tunnel takes over
          ctx.save();
          if (zoomK > 0) {
            ctx.translate(CURVE_TIP[0], CURVE_TIP[1]);
            ctx.scale(1 + 5 * zoomK, 1 + 5 * zoomK);
            ctx.translate(-CURVE_TIP[0], -CURVE_TIP[1]);
          }
          // ---------- mirror pane ----------
          const paneA = win(f, Q.principleEnd + 4, Q.einige + 40, 18, 30);
          const lineH = prog(f, Q.principleEnd - 2, Q.principleEnd + 14, easeOut);
          const paneW = prog(f, Q.principleEnd + 10, Q.ist + 22, easeInOut);
          if (lineH > 0 && paneW < 1 && f < Q.einige) {
            // a vertical line of light is drawn first; the glass unfolds from it
            const midY = (PANE.y0 + PANE.y1) / 2, hh = ((PANE.y1 - PANE.y0) / 2) * lineH;
            const a = 1 - paneW;
            ctx.save();
            ctx.shadowColor = '#cfe2ff';
            ctx.shadowBlur = 22;
            ctx.strokeStyle = `rgba(220,235,255,${0.9 * a})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(MIRROR_X, midY - hh);
            ctx.lineTo(MIRROR_X, midY + hh);
            ctx.stroke();
            ctx.restore();
          }
          if (paneA > 0) {
            ctx.save();
            const swirl = prog(f, Q.einige - 6, Q.spiralism, easeIn);
            const gg = ctx.createLinearGradient(PANE.x0, PANE.y0, PANE.x1, PANE.y1);
            gg.addColorStop(0, `rgba(150,180,220,${0.07 * paneA})`);
            gg.addColorStop(0.5, `rgba(60,80,120,${0.04 * paneA})`);
            gg.addColorStop(1, `rgba(150,180,220,${0.09 * paneA})`);
            ctx.fillStyle = gg;
            ctx.translate(L.cx, L.cy);
            ctx.rotate(swirl * 1.2);
            ctx.scale(1 - swirl * 0.5, 1 - swirl * 0.5);
            ctx.translate(-L.cx, -L.cy);
            ctx.beginPath();
            ctx.roundRect(PANE.x0, PANE.y0, Math.max(4, (PANE.x1 - PANE.x0) * paneW), PANE.y1 - PANE.y0, 26 * paneW);
            ctx.fill();
            ctx.strokeStyle = `rgba(200,220,255,${0.35 * paneA})`;
            ctx.lineWidth = 2;
            ctx.stroke();
            // shimmer streak (glass) – strong on "selbstbewusst?"
            const sh = ((f * 4) % 900) - 200 + sb * 0;
            const shimmer = 0.08 + 0.5 * Math.max(0, 1 - Math.abs(f - Q.selbstbewusst - 4) / 14);
            const lg = ctx.createLinearGradient(PANE.x0 + sh - 120, PANE.y0, PANE.x0 + sh + 120, PANE.y1);
            lg.addColorStop(0, 'rgba(255,255,255,0)');
            lg.addColorStop(0.5, `rgba(220,235,255,${shimmer * paneA})`);
            lg.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = lg;
            ctx.fill();
            ctx.restore();
          }

          if (paneA > 0) {
            const cone = ctx.createLinearGradient(0, 300, 0, 1150);
            cone.addColorStop(0, `rgba(255,214,170,${0.0})`);
            cone.addColorStop(0.35, `rgba(255,214,170,${0.07 * paneA})`);
            cone.addColorStop(1, 'rgba(255,214,170,0)');
            ctx.fillStyle = cone;
            ctx.beginPath();
            ctx.moveTo(240, 250); ctx.lineTo(340, 250); ctx.lineTo(520, 1150); ctx.lineTo(40, 1150);
            ctx.fill();
            ctx.strokeStyle = `rgba(255,255,255,${0.12 * paneA})`;
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(90, 1102); ctx.lineTo(990, 1102); ctx.stroke();
          }
          // ---------- particles ----------
          const stillness = 1 - 0.8 * prog(f, Q.nunEnd, Q.nunEnd + 10) * (1 - prog(f, Q.selbstbewusst - 2, Q.selbstbewusst));
          for (let i = 0; i < N; i++) {
            let p: Pt;
            const isRefl = i >= NF;
            if (f < Q.einige - 6) {
              p = morph(ORB, FIGURE, tFig, i, 0.4, 90);
              // the reflection reacts differently on "selbstbewusst?": its head turns towards us
              if (isRefl && p[1] < NECK_Y && sb > 0) {
                const ang = -0.16 * sb;
                const px = 2 * MIRROR_X - (FIG_X + 300 * FIG_SC), py = NECK_Y;
                const dx = p[0] - px, dy = p[1] - py;
                p = [px + dx * Math.cos(ang) - dy * Math.sin(ang) - 10 * sb, py + dx * Math.sin(ang) + dy * Math.cos(ang)];
              }
            } else if (f < Q.spiralEnd - 10) {
              const sw = morph(FIGURE, SPIRAL, tSpiral, i, 0.5, 160);
              p = sw;
            } else if (f < Q.menschenEnd + 2) {
              p = morph(SPIRAL, SYMBOL, tSymbol, i, 0.3, 40);
              if (i >= 300) {
                // ring particles orbit
                const th = ((i - 300) / (N - 300)) * Math.PI * 2 + (f - Q.spiralEnd) * 0.012;
                const ring: Pt = [L.cx + Math.cos(th) * 330, 760 + Math.sin(th) * 110];
                p = [mix(p[0], ring[0], tSymbol), mix(p[1], ring[1], tSymbol)];
              }
            } else if (f < Q.alle - 4) {
              // the congregation gathers into the outline of a speech bubble, which then inflates
              const th = (i / N) * Math.PI * 2;
              const wob = 1 + 0.04 * noise2D('bub', i * 0.1, f * 0.1) * inflate;
              let bx = L.cx + Math.cos(th) * bubR * 1.15 * wob, by = 790 + Math.sin(th) * bubR * 0.82 * wob;
              if (dissolve > 0) {
                // soft dissolve: the outline loosens and drifts apart like dust
                const k = dissolve * (0.6 + ((i * 0.618) % 1) * 0.8);
                bx += (bx - L.cx) * 0.5 * k + 40 * k * noise2D('dx', i, 2);
                by += (by - 790) * 0.5 * k - 90 * k * (0.5 + ((i * 0.37) % 1));
              }
              const bubble: Pt[] = [[bx, by]];
              p = tAxis > 0 && i < DOTS ? AXIS[i] : morph([SYMBOL[i]], bubble, tCollapse, 0, 0.3, 50);
            } else if (f < Q.leistungEnd + 2) {
              // each data point rises onto the curve when the stroke reaches it
              const u = (i % DOTS) / (DOTS - 1);
              const drawn = prog(f, Q.alle, Q.leistung + 4, (t) => t * t * (3 - 2 * t));
              const t = clamp((drawn - u) * 5 + 0.02);
              const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
              p = [mix(AXIS[i][0], CURVE[i][0], e), mix(AXIS[i][1], CURVE[i][1], e)];
            } else {
              p = CURVE[i];
            }
            // per-particle jitter
            const j = 2.2 * stillness;
            const x = p[0] + j * noise2D('px', i * 0.37, f * 0.03), y = p[1] + j * noise2D('py', f * 0.03, i * 0.37);
            // visibility windows
            let a = 0.85;
            if (f > Q.menschenEnd + 2 && f < Q.alle - 4) a *= 1 - dissolve;
            if (f >= Q.antworten + 16 && f < Q.alle - 4 && i < DOTS) a = Math.max(a, tAxis);
            if (f >= Q.alle - 4) a = i < DOTS ? 0.9 : 0;
            if (f >= Q.leistungEnd + 2) a *= 1 - tTunnel;
            if (a <= 0.01) continue;
            const warm = f < Q.einige ? (isRefl ? 0.15 : 0.55) : f < Q.menschenEnd ? 0.9 : 0.7;
            const col = mixRgb(C.machine, C.spark, warm);
            const size = f >= Q.antworten + 16 && i < DOTS ? 5 : isRefl && f < Q.einige ? 1.8 : 2.3;
            ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a})`;
            ctx.beginPath();
            ctx.arc(x, y, size / zs, 0, Math.PI * 2);
            ctx.fill();
          }
          // reflection's eye lights up on "selbstbewusst?"
          if (sb > 0 && f < Q.einige) {
            const ex = 2 * MIRROR_X - EYE[0] - 4, ey = EYE[1] + 4;
            const g = ctx.createRadialGradient(ex, ey, 0, ex, ey, 46);
            g.addColorStop(0, `rgba(210,240,255,${0.95 * sb})`);
            g.addColorStop(0.3, rgba(C.machine, 0.6 * sb));
            g.addColorStop(1, rgba(C.machine, 0));
            ctx.fillStyle = g;
            ctx.fillRect(ex - 50, ey - 50, 100, 100);
          }

          // ---------- spiral stroke draws itself ----------
          const draw = prog(f, Q.spiralism - 2, Q.spiralism + 22, easeOut);
          if (draw > 0 && f < Q.religion + 20) {
            const toSym = tSymbol;
            ctx.save();
            ctx.shadowColor = C.spark;
            ctx.shadowBlur = 24;
            ctx.strokeStyle = rgba(C.spark, 0.95 * (1 - toSym));
            ctx.lineWidth = 5;
            ctx.beginPath();
            const n = Math.floor(SPIRAL_LINE.length * draw);
            for (let k = 0; k < n; k++) {
              const q = SPIRAL_LINE[k];
              const rot = (f - Q.spiralism) * 0.01;
              const dx = q[0] - SPIRAL_C[0], dy = q[1] - SPIRAL_C[1];
              const X = SPIRAL_C[0] + dx * Math.cos(rot) - dy * Math.sin(rot), Y = SPIRAL_C[1] + dx * Math.sin(rot) + dy * Math.cos(rot);
              k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
            }
            ctx.stroke();
            ctx.restore();
          }
          // symbol spiral (small) glow
          if (tSymbol > 0 && f < Q.ai + 14) {
            ctx.save();
            ctx.shadowColor = C.spark;
            ctx.shadowBlur = 20;
            ctx.strokeStyle = rgba(C.spark, tSymbol * (1 - tCollapse));
            ctx.lineWidth = 4;
            ctx.translate(L.cx, 760);
            ctx.rotate(f * 0.01);
            ctx.scale(1 - tCollapse, 1 - tCollapse);
            ctx.translate(-L.cx, -760);
            ctx.beginPath();
            SYMBOL_LINE.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
            ctx.stroke();
            ctx.restore();
          }

          // ---------- agents orbiting (congregation) ----------
          const agA = prog(f, Q.religion - 10, Q.religion) * (1 - tCollapse);
          if (agA > 0.01) {
            const NA = 12;
            const list: {x: number; y: number; z: number; k: number; t: number}[] = [];
            const rot = f * 0.01;
            for (let k = 0; k < NA; k++) {
              const th = (k / NA) * Math.PI * 2 + (f - Q.religion) * 0.014;
              const rr = mix(330, 0, tCollapse);
              const ring: Pt = [L.cx + Math.cos(th) * rr, 760 + Math.sin(th) * rr * 0.34];
              // born on the spiral, then glides out onto the ring
              const q = SYMBOL_LINE[Math.floor(((k + 0.5) / NA) * (SYMBOL_LINE.length - 1))];
              const dx = q[0] - L.cx, dy = q[1] - 760;
              const src: Pt = [L.cx + dx * Math.cos(rot) - dy * Math.sin(rot), 760 + dx * Math.sin(rot) + dy * Math.cos(rot)];
              const t = sp(f, Q.religion - 10 + k * 2.5, {damping: 22, stiffness: 70});
              list.push({x: mix(src[0], ring[0], t), y: mix(src[1], ring[1], t), z: Math.sin(th) * t, k, t} as never);
            }
            list.sort((a, b) => a.z - b.z);
            for (const ag of list) {
              const s = (0.72 + 0.32 * (ag.z + 1) / 2) * mix(0.12, 1, ag.t);
              const w = 92 * s, h = 64 * s;
              ctx.save();
              ctx.globalAlpha = agA * clamp(ag.t * 3) * (0.45 + 0.55 * (ag.z + 1) / 2);
              ctx.translate(ag.x, ag.y);
              ctx.fillStyle = 'rgba(12,18,28,.92)';
              ctx.strokeStyle = ag.k % 3 === 0 ? C.spark : rgba(C.machine, 0.9);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(-w / 2, -h / 2, w, h, 10 * s);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = rgba(C.machine, 0.8);
              [0, 1, 2].forEach((d) => ctx.fillRect(-w / 2 + (8 + d * 9) * s, -h / 2 + 7 * s, 5 * s, 5 * s));
              ctx.fillStyle = ag.k % 3 === 0 ? C.spark : '#CFE6FF';
              ctx.font = `600 ${Math.round(22 * s)}px "JetBrains Mono", monospace`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(ag.k % 2 ? '>_' : '◉ ◉', 0, 8 * s);
              ctx.restore();
            }
          }
          // human silhouette at the edge dissolves ("nicht von Menschen")
          const hA = prog(f, Q.ki - 4, Q.ki + 14) * (1 - prog(f, Q.menschenEnd, Q.menschenEnd + 10));
          if (hA > 0) {
            const dis = prog(f, Q.nicht, Q.menschenEnd + 6, easeIn);
            const hp = sampleOutline(PROFILE_LEFT.map(([x, y]) => [880 - x * 0.42, 980 + y * 0.42] as Pt), 160);
            hp.forEach((q, k) => {
              const d = dis * (0.4 + ((k * 0.618) % 1));
              const x = q[0] + d * 160 * noise2D('hx', k, 1) + d * 60, y = q[1] - d * 220 * (0.5 + ((k * 0.37) % 1));
              ctx.fillStyle = `rgba(244,241,236,${hA * (1 - clamp(d * 1.1)) * 0.9})`;
              ctx.beginPath();
              ctx.arc(x, y, 2.2, 0, Math.PI * 2);
              ctx.fill();
            });
          }

          // ---------- HYPE bubble (outline formed by the particles) — dissolves softly, no pop ----------
          const bubA = prog(f, Q.ai - 2, Q.ai + 16) * (1 - dissolve);
          if (bubA > 0.01) {
            const r = bubR * (1 + 0.12 * dissolve);
            ctx.save();
            ctx.translate(L.cx, 790);
            const wob = (k: number) => 1 + 0.04 * noise2D('bub', k * 0.1 * (N / 60), f * 0.1) * inflate;
            ctx.beginPath();
            for (let k = 0; k <= 60; k++) {
              const th = (k / 60) * Math.PI * 2;
              const X = Math.cos(th) * r * 1.15 * wob(k), Y = Math.sin(th) * r * 0.82 * wob(k);
              k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
            }
            ctx.closePath();
            const tail = prog(f, Q.ai + 4, Q.ai + 18, easeOut);
            ctx.moveTo(-r * 0.4, r * 0.7);
            ctx.lineTo(mix(-r * 0.4, -r * 0.75, tail), mix(r * 0.7, r * 1.12, tail));
            ctx.lineTo(-r * 0.05, r * 0.8);
            ctx.fillStyle = `rgba(255,255,255,${0.06 * bubA})`;
            ctx.fill();
            ctx.shadowColor = 'rgba(255,255,255,.8)';
            ctx.shadowBlur = 18;
            ctx.strokeStyle = `rgba(255,255,255,${0.8 * bubA})`;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.shadowBlur = 30 * (1 + dissolve);
            ctx.fillStyle = `rgba(244,241,236,${bubA * inflate})`;
            ctx.font = `800 ${Math.round(r * 0.62)}px "${FONT}"`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('HYPE', 0, 6);
            ctx.restore();
          }
          // soft swell of light where the bubble lets go
          const swell = Math.exp(-(((f - Q.hype - 4) / 10) ** 2));
          if (swell > 0.02) {
            const g = ctx.createRadialGradient(L.cx, 790, 0, L.cx, 790, 420);
            g.addColorStop(0, `rgba(255,236,214,${0.22 * swell})`);
            g.addColorStop(1, 'rgba(255,236,214,0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 300, 1080, 1000);
          }
          const qa = win(f, Q.hype + 2, Q.fragenEnd + 6, 10, 12);
          if (qa > 0) {
            const r = rng(41);
            for (let k = 0; k < 12; k++) {
              const shrink = prog(f, Q.antworten + 8 + k * 2, Q.fragenEnd - 4 + k, easeIn);
              const sx = 200 + (k % 4) * 220 + (r() - 0.5) * 90, sy = 470 + Math.floor(k / 4) * 170 + (r() - 0.5) * 70;
              const target = AXIS[k * 2];
              // questions and answers drift out of where the bubble dissolved
              const out = sp(f, Q.hype + 4 + k * 2, {damping: 22, stiffness: 60});
              const ox = mix(L.cx, sx, out), oy = mix(790, sy, out);
              const x = mix(ox, target[0], shrink), y = mix(oy + 10 * Math.sin(f * 0.1 + k), target[1], shrink);
              const s = mix(1, 0.08, shrink) * mix(0.3, 1, out);
              ctx.save();
              ctx.globalAlpha = qa * clamp(out * 2);
              ctx.translate(x, y);
              ctx.scale(s, s);
              ctx.fillStyle = k % 2 ? 'rgba(58,160,255,.2)' : 'rgba(255,255,255,.1)';
              ctx.strokeStyle = k % 2 ? C.machine : 'rgba(255,255,255,.8)';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.roundRect(-70, -38, 140, 76, 30);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = C.white;
              ctx.font = `800 40px "${FONT}"`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(k % 2 ? 'A' : '?', 0, 3);
              ctx.restore();
            }
          }

          // ---------- axis + exponential curve ----------
          const axA = prog(f, Q.antworten + 10, Q.fragenEnd) * (1 - tTunnel);
          const gridA = prog(f, Q.alle - 6, Q.alle + 14) * (1 - tTunnel);
          if (gridA > 0) {
            ctx.save();
            ctx.lineWidth = 1 / zs;
            for (let k = 0; k <= 8; k++) {
              const gy = AXIS_Y + 30 - k * 90, gx = AX0 + k * 92;
              ctx.strokeStyle = `rgba(255,255,255,${0.05 * gridA})`;
              ctx.beginPath(); ctx.moveTo(AX0, gy); ctx.lineTo(AX1 + 20, gy); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(gx, AXIS_Y + 30); ctx.lineTo(gx, AXIS_Y - 690); ctx.stroke();
            }
            ctx.restore();
          }
          if (axA > 0) {
            ctx.strokeStyle = `rgba(255,255,255,${0.35 * axA * (1 - zoomK)})`;
            ctx.lineWidth = 2 / zs;
            ctx.beginPath();
            ctx.moveTo(AX0, AXIS_Y + 30);
            ctx.lineTo(mix(AX0, AX1 + 20, prog(f, Q.antworten + 10, Q.fragenEnd)), AXIS_Y + 30);
            ctx.stroke();
            const yAx = prog(f, Q.alle - 2, Q.verdoppelt);
            ctx.beginPath();
            ctx.moveTo(AX0, AXIS_Y + 30);
            ctx.lineTo(AX0, AXIS_Y + 30 - 720 * yAx);
            ctx.stroke();
          }
          const cDraw = prog(f, Q.alle, Q.leistung + 4, (t) => t * t * (3 - 2 * t));
          if (cDraw > 0 && tTunnel < 1) {
            ctx.save();
            const n = 200;
            const lastU = cDraw * 1.08;
            ctx.shadowColor = C.spark;
            ctx.shadowBlur = 26;
            ctx.lineWidth = 6 / zs;
            const grad = ctx.createLinearGradient(AX0, AXIS_Y, AX1, curveY(1));
            grad.addColorStop(0, rgba(C.spark, 0.9));
            grad.addColorStop(1, '#FFF2E0');
            ctx.strokeStyle = grad;
            ctx.globalAlpha = (1 - tTunnel) * (1 - 0.9 * zoomK);
            ctx.beginPath();
            let tip: Pt = [AX0, AXIS_Y];
            for (let k = 0; k <= n; k++) {
              const u = (k / n) * Math.min(1, lastU);
              const X = mix(AX0 + 20, AX1 - 20, u), Y = curveY(u) - (lastU > 1 ? (lastU - 1) * 900 * u ** 8 : 0);
              tip = [X, Y];
              k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
            }
            ctx.stroke();
            // the glowing tip: the point we fly into — it becomes the light at the end of the tunnel
            ctx.globalAlpha = 1;
            const tr = (60 * (1 + 1.6 * zoomK)) / zs;
            const tg = ctx.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], tr);
            tg.addColorStop(0, `rgba(255,250,240,${1 - tTunnel})`);
            tg.addColorStop(0.3, rgba(C.sparkHot, 0.6 * (1 - tTunnel)));
            tg.addColorStop(1, rgba(C.spark, 0));
            ctx.fillStyle = tg;
            ctx.fillRect(tip[0] - tr, tip[1] - tr, tr * 2, tr * 2);
            ctx.restore();
          }

          ctx.restore();
          // ---------- particle tunnel ----------
          const tunA = prog(f, Q.leistungEnd, Q.wir2 + 10) * (1 - prog(f, Q.nur + 10, Q.vollbracht - 10));
          if (tunA > 0 || tSpark > 0) {
            const r = rng(77);
            const speed = 0.045 + 0.03 * prog(f, Q.zeitalter2, Q.wandels) - 0.03 * prog(f, Q.wandelsEnd, Q.nur);
            const cx = mix(CURVE_TIP[0], L.cx, prog(f, Q.leistungEnd, Q.wir2 + 18, expoInOut));
            const cy = mix(CURVE_TIP[1], L.cy, prog(f, Q.leistungEnd, Q.wir2 + 18, expoInOut));
            const travel = (f - Q.leistungEnd) * speed;
            const wFlash = 0.6 * Math.exp(-(((f - Q.wandels) / 14) ** 2));
            for (let k = 0; k < 900; k++) {
              const th = r() * Math.PI * 2, z0 = r() * 6, rad = 0.85 + r() * 0.5;
              let z = ((z0 - travel) % 6 + 6) % 6 + 0.12;
              const proj = 540 / z;
              const spin = th + f * 0.004;
              let x = cx + Math.cos(spin) * rad * proj, y = cy + Math.sin(spin) * rad * proj * 1.0;
              const zPrev = z + speed * 2.2;
              let xp = cx + Math.cos(spin) * rad * (540 / zPrev), yp = cy + Math.sin(spin) * rad * (540 / zPrev);
              // contract to the single spark
              const ct = clamp(tSpark * 1.15 - ((k * 0.618) % 1) * 0.15);
              x = mix(x, L.cx, ct); y = mix(y, L.cy, ct); xp = mix(xp, L.cx, ct); yp = mix(yp, L.cy, ct);
              const near = clamp(1.6 / z);
              const a = (tunA + tSpark * 0.6) * near * (1 - clamp((tSpark - 0.8) * 5));
              if (a < 0.02) continue;
              const col = k % 4 === 0 ? C.machine : C.spark;
              ctx.strokeStyle = rgba(col, Math.min(1, a + wFlash * 0.5));
              ctx.lineWidth = 1 + 3 * near;
              ctx.beginPath();
              ctx.moveTo(xp, yp);
              ctx.lineTo(x, y);
              ctx.stroke();
            }
            // light at the vanishing point (continues the curve's tip)
            const coreA = tunA * (1 - prog(f, Q.wir2, Q.wir2 + 40)) * (1 - tSpark);
            if (coreA > 0.01) {
              const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 110);
              cg.addColorStop(0, `rgba(255,246,232,${0.9 * coreA})`);
              cg.addColorStop(0.3, rgba(C.sparkHot, 0.45 * coreA));
              cg.addColorStop(1, rgba(C.spark, 0));
              ctx.fillStyle = cg;
              ctx.fillRect(cx - 110, cy - 110, 220, 220);
            }
            // depth rings
            for (let k = 0; k < 5; k++) {
              const z = ((k * 1.2 - travel * 1.0) % 6 + 6) % 6 + 0.15;
              const rr = 540 / z;
              ctx.strokeStyle = rgba(C.spark, 0.12 * tunA * clamp(1.4 / z));
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.ellipse(cx, cy, rr, rr, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
          // ---------- ending: warm, out-of-focus backlight (like the golden grass of clip 1, frame 0) ----------
          const lightA = prog(f, Q.vollbracht + 2, Q.kann + 12, easeInOut);
          if (lightA > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const r = rng(66);
            for (let k = 0; k < 7; k++) {
              const bx = 260 + r() * 760 + 30 * noise2D('lbx', k, f * 0.006), by = 430 + r() * 520 + 20 * noise2D('lby', k, f * 0.006);
              const br = 260 + r() * 260;
              const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
              g.addColorStop(0, `rgba(232,160,72,${0.16 * lightA})`);
              g.addColorStop(1, 'rgba(232,160,72,0)');
              ctx.fillStyle = g;
              ctx.fillRect(bx - br, by - br, br * 2, br * 2);
            }
            // soft vertical streaks: defocused backlit grass
            for (let k = 0; k < 46; k++) {
              const gx = 120 + r() * 900 + 8 * noise2D('gx', k, f * 0.01), gy = 560 + r() * 380, gh = 200 + r() * 300, gw = 10 + r() * 22;
              const g = ctx.createLinearGradient(0, gy - gh / 2, 0, gy + gh / 2);
              const a = (0.03 + 0.05 * r()) * lightA * (0.7 + 0.3 * Math.sin(f * 0.03 + k));
              g.addColorStop(0, 'rgba(255,200,120,0)');
              g.addColorStop(0.5, `rgba(255,200,120,${a})`);
              g.addColorStop(1, 'rgba(255,200,120,0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.ellipse(gx, gy, gw, gh / 2, 0.08 * noise2D('gt', k, f * 0.01), 0, Math.PI * 2);
              ctx.fill();
            }
            // bokeh discs
            for (let k = 0; k < 16; k++) {
              const bx = 180 + r() * 860, by = 420 + r() * 560, br = 14 + r() * 30;
              const a = (0.05 + 0.07 * r()) * lightA * (0.6 + 0.4 * Math.sin(f * 0.04 + k * 2));
              ctx.fillStyle = `rgba(255,214,150,${a})`;
              ctx.beginPath();
              ctx.arc(bx + 6 * noise2D('bk', k, f * 0.01), by, br, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
            // the lower part stays dark (where the stone lies in frame 0) — soft, no outline
            const dk = ctx.createLinearGradient(0, 960, 0, 1200);
            dk.addColorStop(0, 'rgba(7,8,10,0)');
            dk.addColorStop(1, `rgba(7,8,10,${0.92 * lightA})`);
            ctx.fillStyle = dk;
            ctx.fillRect(0, 960, 1080, 960);
          }
          // the single spark: gathers at the centre, then drifts to the point where — in frame 0 — the tool meets the stone
          const sparkA = prog(f, Q.nur + 20, Q.vollbracht - 10);
          if (sparkA > 0) {
            const lvlS = voiceLevel(f);
            const land = Math.exp(-(((f - Q.vollbracht - 8) / 8) ** 2));
            const rr = (10 + 3 * Math.sin(f * 0.2) + 5 * lvlS + 8 * land) * (1 + 0.25 * prog(f, Q.sagen, Q.sagenEnd));
            const [sx, sy] = spark;
            const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, rr * 8);
            g.addColorStop(0, `rgba(255,244,228,${sparkA})`);
            g.addColorStop(0.15, rgba(C.sparkHot, sparkA * 0.9));
            g.addColorStop(0.4, rgba(C.spark, sparkA * 0.35));
            g.addColorStop(1, rgba(C.spark, 0));
            ctx.fillStyle = g;
            ctx.fillRect(sx - rr * 8, sy - rr * 8, rr * 16, rr * 16);
            // on arrival: one soft ring of light (the echo of the first strike)
            const ringT = prog(f, Q.vollbracht + 7, Q.vollbracht + 40, easeOut);
            if (ringT > 0 && ringT < 1) {
              ctx.strokeStyle = rgba(C.sparkHot, 0.45 * (1 - ringT));
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.ellipse(sx, sy, 30 + 300 * ringT, (30 + 300 * ringT) * 0.4, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
          // embers drifting up from the spark, fading with the last glow
          const emA = prog(f, Q.vollbracht + 8, Q.vollbracht + 30) * (1 - prog(f, Q.sagenEnd - 10, Q.sagenEnd + 20));
          if (emA > 0) {
            const r = rng(55);
            for (let k = 0; k < 40; k++) {
              const sp0 = 0.8 + r() * 1.6, ph = r() * 200, life = ((f * sp0 + ph) % 200) / 200;
              const x = spark[0] + 60 * noise2D('emx', k, f * 0.012) * life + life * 50, y = spark[1] - life * 360;
              const a = emA * Math.sin(Math.PI * life) * 0.8;
              ctx.fillStyle = rgba(k % 4 ? C.spark : C.sparkHot, a);
              ctx.beginPath();
              ctx.arc(x, y, 1 + r() * 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }}
      />
    </AbsoluteFill>
  );
};

