import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {noise2D} from '@remotion/noise';
import {CanvasLayer} from '../components/CanvasLayer';
import {clamp, easeInOut, easeOut, expoInOut, mix, prog, rgba, rng, sp} from '../lib/anim';
import {BLADE_F280, BLADE_PIVOT, BLADE_RIDGES, Pt, polyPath, transformPts} from '../lib/geometry';
import {C, FONT, L} from '../lib/theme';
import {Q} from '../cues';

/** T1 + S1: frame-morph of the 4:5 window, blade → horizon line → rising light disc. */
const WIN_TOP = 335, WIN_BOTTOM = 1685; // measured in frame 280
const S_FULL = 1920 / (WIN_BOTTOM - WIN_TOP);
const PIV: Pt = [540, (WIN_TOP * S_FULL) / (S_FULL - 1)]; // scale origin that maps the 4:5 window onto the full frame

const T = {
  grow0: Q.clipEnd, grow1: Q.clipEnd + 20,
  dark0: Q.clipEnd + 10, dark1: Q.clipEnd + 40,
  rot0: Q.clipEnd + 26, rot1: Q.heute - 10,
  line0: Q.heute - 16, line1: Q.heute + 10,
  dome0: Q.heute + 10, dome1: Q.neues - 4,
  rise1: Q.zeitalter,
  end: Q.wir + 16,
};

const phase1 = (s: number) => transformPts(BLADE_F280, {pivot: PIV, scale: s, rot: 0, tx: PIV[0], ty: PIV[1]});
const centerAfter1 = transformPts([BLADE_PIVOT], {pivot: PIV, scale: S_FULL, rot: 0, tx: PIV[0], ty: PIV[1]})[0];
const bladeAt = (r: number): Pt[] => {
  const p1 = phase1(S_FULL);
  const c = centerAfter1;
  const target: Pt = [L.cx, L.horizonY];
  return transformPts(p1, {pivot: c, scale: mix(1, 0.92, r), rot: (Math.PI / 2) * r, tx: mix(c[0], target[0], r), ty: mix(c[1], target[1], r)});
};
const ridgesAt = (s: number, r: number) =>
  BLADE_RIDGES.map((rd) => {
    const a = transformPts(rd, {pivot: PIV, scale: s, rot: 0, tx: PIV[0], ty: PIV[1]});
    if (r <= 0) return a;
    const c = centerAfter1;
    return transformPts(a, {pivot: c, scale: mix(1, 0.92, r), rot: (Math.PI / 2) * r, tx: mix(c[0], L.cx, r), ty: mix(c[1], L.horizonY, r)});
  });

const LINE_RECT = polyPath([[60, L.horizonY - 2], [1020, L.horizonY - 2], [1020, L.horizonY + 2], [60, L.horizonY + 2]]);
const DOME_R = 190;
const DOME = polyPath(
  Array.from({length: 49}, (_, i) => {
    const th = Math.PI + (i / 48) * Math.PI;
    return [L.cx + Math.cos(th) * DOME_R, L.horizonY + Math.sin(th) * DOME_R] as Pt;
  }).concat([[L.cx + DOME_R, L.horizonY + 1], [L.cx - DOME_R, L.horizonY + 1]]),
);
// blade (lying on the horizon) flattens smoothly into a glowing line, the line then bulges into a dome — affine, no wobble
const BLADE_FLAT = bladeAt(1);
const BLADE_W = Math.max(...BLADE_FLAT.map((p) => p[0])) - Math.min(...BLADE_FLAT.map((p) => p[0]));
const LINE_KX = 960 / BLADE_W;
const flatten = (pts: Pt[], e: number): Pt[] =>
  pts.map(([x, y]) => [L.cx + (x - L.cx) * mix(1, LINE_KX, e), L.horizonY + (y - L.horizonY) * mix(1, 0.025, e)] as Pt);
const domePath = (e: number) =>
  polyPath(
    Array.from({length: 61}, (_, i) => {
      const th = Math.PI + (i / 60) * Math.PI;
      return [L.cx + Math.cos(th) * mix(480, DOME_R, e), L.horizonY + Math.sin(th) * Math.max(2, DOME_R * e)] as Pt;
    }).concat([[L.cx + mix(480, DOME_R, e), L.horizonY + 2], [L.cx - mix(480, DOME_R, e), L.horizonY + 2]]),
  );

const YEAR_NOW = 2026;
const fmt = (n: number) => (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const Opening: React.FC = () => {
  const f = useCurrentFrame();
  if (f < Q.clipEnd || f > T.end) return null;

  const g = prog(f, T.grow0, T.grow1, expoInOut);
  const s = mix(1, S_FULL, g);
  const radius = 46 * Math.sin(Math.PI * g);
  const dark = prog(f, T.dark0, T.dark1, easeInOut);
  const rot = prog(f, T.rot0, T.rot1, (t) => 0.5 - 0.5 * Math.cos(Math.PI * t));
  const lineP = prog(f, T.line0, T.line1, easeInOut);
  const domeP = prog(f, T.dome0, T.dome1, easeInOut);
  const riseP = prog(f, T.dome1, T.rise1, Easing2);
  const heute = sp(f, Q.heute, {damping: 30, stiffness: 90});
  const edgeReveal = prog(f, Q.clipEnd + 1, Q.clipEnd + 18, easeOut);
  const zeit = sp(f, Q.zeitalter - 1, {damping: 12, stiffness: 140});

  // photo layers only while visible
  const photo = dark < 1;
  const bladePts = rot > 0 ? bladeAt(rot) : phase1(s);
  let shapeD = polyPath(lineP > 0 ? flatten(bladePts, lineP) : bladePts);
  if (domeP > 0) shapeD = domePath(domeP);
  const showShape = riseP < 1;
  const glowW = mix(3, 5, lineP) + 4 * heute;
  const lineOpacity = 1 - prog(f, T.dome1 + 4, T.rise1 + 10);

  // disc
  const discY = mix(L.horizonY, L.cy, riseP);
  const discR = mix(DOME_R, 205, riseP) * (1 + 0.04 * Math.sin(f * 0.08));
  const discOn = domeP >= 1 || riseP > 0;
  const fadeOutAll = prog(f, Q.wir, T.end);

  // year counter
  const cp = prog(f, Q.clipEnd + 2, Q.zeitalter, (t) => (t < 0.5 ? 0.5 * Math.pow(2 * t, 3) : 1 - 0.5 * Math.pow(2 - 2 * t, 3)));
  const year = YEAR_NOW - (Math.pow(3_002_027, 1 - cp) - 1);
  const counterOn = clamp(prog(f, Q.clipEnd + 2, Q.clipEnd + 10)) * (1 - prog(f, Q.zeitalterEnd, Q.zeitalterEnd + 14));

  return (
    <AbsoluteFill>
      {photo && (
        <>
          <AbsoluteFill style={{filter: `brightness(${1 - Math.min(1, g * 1.6)})`}}>
            <Img src={staticFile('media/freeze280.png')} style={{width: 1080, height: 1920}} />
          </AbsoluteFill>
          <AbsoluteFill style={{transformOrigin: `${PIV[0]}px ${PIV[1]}px`, transform: `scale(${s})`}}>
            <Img
              src={staticFile('media/freeze280.png')}
              style={{width: 1080, height: 1920, clipPath: `inset(${WIN_TOP}px 0px ${1920 - WIN_BOTTOM}px 0px round ${radius}px)`,
                filter: `brightness(${1 - dark}) saturate(${1 - dark * 0.6}) sepia(${dark * 0.35})`}}
            />
          </AbsoluteFill>
        </>
      )}
      {/* warm atmosphere */}
      <AbsoluteFill style={{opacity: dark * (1 - fadeOutAll),
        background: `radial-gradient(ellipse 90% ${mix(10, 32, heute)}% at 50% ${(L.horizonY / 1920) * 100}%, ${rgba(C.spark, 0.18 + 0.2 * heute + 0.25 * zeit)} 0%, rgba(0,0,0,0) 70%)`}} />
      <CanvasLayer
        bloom={0.5}
        draw={(ctx) => {
          // embers rising
          const n = 70;
          const r = rng(3);
          const a = dark * (1 - fadeOutAll);
          if (a <= 0) return;
          for (let i = 0; i < n; i++) {
            const x0 = r() * 1080, sp0 = 0.6 + r() * 1.8, ph = r() * 2000;
            const y = (L.horizonY + 200 - ((f * sp0 + ph) % 1300));
            const x = x0 + 30 * noise2D('em', i, f * 0.01);
            const life = clamp(1 - Math.abs(y - L.horizonY + 300) / 700);
            ctx.fillStyle = rgba(i % 5 ? C.spark : C.sparkHot, 0.65 * life * a);
            ctx.beginPath();
            ctx.arc(x, y, 1 + r() * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          if (!discOn) return;
          // soft bloom — never clipped (a clipped glow leaves a visible edge)
          const bloomK = (0.55 + 0.45 * riseP) * (1 - fadeOutAll);
          const bloom = ctx.createRadialGradient(L.cx, discY, discR * 0.2, L.cx, discY, discR * (2.6 + 1.2 * zeit));
          bloom.addColorStop(0, rgba(C.sparkHot, 0.55 * bloomK));
          bloom.addColorStop(0.35, rgba(C.spark, 0.3 * bloomK));
          bloom.addColorStop(1, rgba(C.spark, 0));
          ctx.fillStyle = bloom;
          ctx.fillRect(0, 0, 1080, 1920);
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, 1080, L.horizonY + mix(0, 400, prog(f, Q.zeitalter, Q.zeitalter + 20)));
          ctx.clip();
          const core = ctx.createRadialGradient(L.cx, discY - discR * 0.2, 0, L.cx, discY, discR);
          core.addColorStop(0, `rgba(255,248,235,${1 - fadeOutAll * 0.6})`);
          core.addColorStop(0.55, rgba('#FFB061', 1 - fadeOutAll * 0.6));
          core.addColorStop(1, rgba(C.spark, 0.95 - fadeOutAll * 0.6));
          ctx.fillStyle = core;
          ctx.shadowColor = C.spark;
          ctx.shadowBlur = 80;
          ctx.beginPath();
          ctx.arc(L.cx, discY, discR, 0, Math.PI * 2);
          ctx.fill();
          // corona: slow rotating rays
          ctx.shadowBlur = 0;
          ctx.globalCompositeOperation = 'lighter';
          const rays = 28, rotR = f * 0.0025;
          for (let k = 0; k < rays; k++) {
            const th = rotR + (k / rays) * Math.PI * 2;
            const len = discR * (1.5 + 0.9 * (0.5 + 0.5 * noise2D('ray', k, f * 0.02)));
            const g = ctx.createLinearGradient(L.cx + Math.cos(th) * discR * 0.9, discY + Math.sin(th) * discR * 0.9, L.cx + Math.cos(th) * len, discY + Math.sin(th) * len);
            g.addColorStop(0, rgba(C.sparkHot, 0.16 * (1 - fadeOutAll) * (0.5 + zeit * 0.5)));
            g.addColorStop(1, rgba(C.spark, 0));
            ctx.strokeStyle = g;
            ctx.lineWidth = 6 + (k % 3) * 4;
            ctx.beginPath();
            ctx.moveTo(L.cx + Math.cos(th) * discR * 0.9, discY + Math.sin(th) * discR * 0.9);
            ctx.lineTo(L.cx + Math.cos(th) * len, discY + Math.sin(th) * len);
            ctx.stroke();
          }
          ctx.restore();
          // anamorphic flare: a thin horizontal streak through the sun
          const fl = (1 - fadeOutAll) * (0.35 + 0.65 * zeit) * (0.9 + 0.1 * Math.sin(f * 0.21));
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const hf = ctx.createLinearGradient(0, 0, 1080, 0);
          hf.addColorStop(0, 'rgba(255,140,60,0)');
          hf.addColorStop(0.5, `rgba(255,214,170,${0.55 * fl})`);
          hf.addColorStop(1, 'rgba(255,140,60,0)');
          ctx.fillStyle = hf;
          ctx.fillRect(-100, discY - 3, 1280, 6);
          ctx.globalAlpha = 0.35;
          ctx.fillRect(-100, discY - 14, 1280, 28);
          // horizon reflection: a soft vertical smear of the sun below the line
          if (discY < L.horizonY) {
            ctx.globalAlpha = 1;
            const rh = (L.horizonY - discY + discR) * 1.1;
            const rg = ctx.createLinearGradient(0, L.horizonY, 0, L.horizonY + rh);
            rg.addColorStop(0, rgba(C.sparkHot, 0.3 * (1 - fadeOutAll)));
            rg.addColorStop(1, rgba(C.spark, 0));
            ctx.fillStyle = rg;
            for (let k = 0; k < 60; k++) {
              const u = k / 60;
              const w = discR * 1.25 * (1 - u * 0.8) * (0.75 + 0.25 * noise2D('rf', k * 0.7, f * 0.05));
              const dx = 10 * noise2D('rx', k * 0.5, f * 0.04);
              ctx.globalAlpha = 0.35 + 0.35 * noise2D('ra', k, f * 0.08);
              ctx.fillRect(L.cx - w / 2 + dx, L.horizonY + 4 + u * rh, w, rh / 70);
            }
          }
          ctx.restore();
        }}
      />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="glowO" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={10 + 8 * heute} result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="bladeFill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1a1410" />
            <stop offset="0.5" stopColor="#2b1d12" />
            <stop offset="1" stopColor="#120d0a" />
          </linearGradient>
        </defs>
        {showShape && (
          <g opacity={lineOpacity}>
            <path d={shapeD} fill={lineP > 0.6 || domeP > 0 ? rgba(C.sparkHot, 0.9) : 'url(#bladeFill)'} fillOpacity={lineP > 0.6 || domeP > 0 ? 1 : dark}
              stroke={C.spark} strokeWidth={glowW} strokeLinejoin="round" filter="url(#glowO)"
              pathLength={1} strokeDasharray={edgeReveal < 1 ? `${edgeReveal} 1` : undefined} />
            {lineP < 0.4 && ridgesAt(s, rot).map((rd, i) => (
              <path key={i} d={polyPath(rd, false)} fill="none" stroke={C.sparkHot} strokeOpacity={0.35 * dark * (1 - lineP * 2.5)} strokeWidth={1.5} />
            ))}
          </g>
        )}
      </svg>
      {counterOn > 0 && (
        <div style={{position: 'absolute', top: 250, left: 120, textAlign: 'left', opacity: counterOn, fontFamily: FONT, fontWeight: 700,
          fontSize: 58, transformOrigin: '0% 0%', letterSpacing: '0.02em', color: C.white, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 24px ${rgba(C.spark, 0.5)}`,
          transform: `scale(${1 + 0.15 * (zeit > 0 ? (1 - zeit) * 0 + Math.max(0, 1 - Math.abs(f - Q.zeitalter) / 8) * 0.6 : 0)})`}}>
          {fmt(year)}
          <div style={{fontSize: 22, fontWeight: 700, letterSpacing: '0.5em', color: rgba(C.spark, 0.85), marginTop: 6}}>
            {cp < 0.999 ? 'JAHR' : 'HEUTE'}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

function Easing2(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
