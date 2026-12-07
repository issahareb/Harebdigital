import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise2D, noise3D} from '@remotion/noise';
import {CanvasLayer} from '../components/CanvasLayer';
import {drawOrb, drawRipple} from '../components/orb';
import {clamp, easeIn, easeInOut, easeOut, expoInOut, mix, prog, rgba, rng, sp, win} from '../lib/anim';
import {PROFILE_LEFT, smoothPath} from '../lib/geometry';
import {C, FONT, L, MONO} from '../lib/theme';
import {voiceBands, voiceLevel} from '../lib/voice';
import {Q} from '../cues';
import {findWord, sec} from '../timing';

export const AI_FROM = Q.gemStart - 2;
export const AI_TO = Q.principleEnd + 22;

/** Gemini → ChatGPT → Claude morph weights. */
const weights = (f: number): [number, number, number] => {
  const a = prog(f, Q.gemEnd - 2, Q.gptStart + 4, easeInOut);
  const b = prog(f, Q.gptEnd - 10, Q.claStart + 6, easeInOut);
  return [(1 - a) * (1 - b), a * (1 - b), b];
};

/** Zoom into Gemini's orb ("interne Zustände") and back out ("kann ich dir nicht sagen"). */
const geminiInside = (f: number) =>
  prog(f, Q.esGibt + 4, Q.interne - 2, expoInOut) * (1 - prog(f, Q.kann1 - 4, Q.gemEnd + 2, expoInOut));

/** Orb parameters over the whole AI section. */
const orbState = (f: number) => {
  const w = weights(f);
  const lvl = voiceLevel(f);
  // base
  let x = L.cx, y = L.cy, r = 230;
  // Gemini beats
  r *= 1 + 0.07 * sp(f, Q.weiss, {damping: 14, stiffness: 120}) * (1 - prog(f, Q.weiss + 20, Q.weiss + 50));
  const ins = geminiInside(f);
  r = mix(r, 2600, Math.pow(ins, 1.6));
  // ChatGPT: a bit higher and smaller to make room for the chat bubble
  const gp = prog(f, Q.gptStart - 10, Q.gptStart + 14, easeInOut) * (1 - prog(f, Q.gptEnd - 10, Q.claStart + 10, easeInOut));
  y = mix(y, 760, gp);
  r = mix(r, 205, gp);
  const dim = prog(f, Q.sicherheit, Q.sicherheit + 14, easeOut) * (1 - prog(f, Q.gptEnd - 4, Q.claStart + 6));
  // Claude: dive in/out, mirror composition, then three orbs
  const dive = prog(f, Q.inside - 8, Q.inside + 6, expoInOut) * (1 - prog(f, Q.outside, Q.outside + 16, expoInOut));
  r *= 1 + 3.4 * dive;
  const mirror = prog(f, Q.humans - 10, Q.humans + 10, easeInOut);
  x = mix(x, 760, mirror);
  r = mix(r, 185, mirror);
  const morphing = Math.max(0, 1 - Math.abs(f - (Q.gptStart - 4)) / 14) + Math.max(0, 1 - Math.abs(f - (Q.claStart - 4)) / 14);
  return {x, y, r, w, lvl, dim, distort: morphing * 0.9, ins, dive};
};

const ThreeOrbs = (ctx: CanvasRenderingContext2D, f: number) => {
  const back = prog(f, Q.so - 2, Q.so + 22, easeInOut); // Claude orb: mirror position → its slot
  const merge = prog(f, Q.principle - 6, Q.principle + 8, expoInOut);
  const lvl = voiceLevel(f);
  const slots = [250, 540, 830];
  const ws: [number, number, number][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const cx = mix(760, slots[2], back), cr = mix(185, 118, back);
  // the two siblings bud off Claude's orb and glide to their places (traceable, no pop-in)
  const split = [sp(f, Q.so + 2, {damping: 22, stiffness: 70}), sp(f, Q.so + 8, {damping: 22, stiffness: 70})];
  for (let i = 0; i < 2; i++) {
    const t = split[i];
    if (t <= 0.001 || merge >= 1) continue;
    const x = mix(cx, slots[i], t);
    // light thread back to the parent while budding
    const th = Math.sin(Math.PI * clamp(t * 1.1)) * (1 - merge);
    if (th > 0.02) {
      const g = ctx.createLinearGradient(cx, L.cy, x, L.cy);
      g.addColorStop(0, rgba(C.claude, 0.0));
      g.addColorStop(0.5, rgba(i ? C.chatgpt : C.gemini, 0.5 * th));
      g.addColorStop(1, rgba(i ? C.chatgpt : C.gemini, 0.0));
      ctx.strokeStyle = g;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, L.cy);
      ctx.lineTo(x, L.cy);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 3; i++) {
    const isC = i === 2;
    const t = isC ? 1 : split[i];
    const x0 = isC ? cx : mix(cx, slots[i], t);
    const r0 = isC ? cr : mix(40, 118, t);
    const bob = 6 * Math.sin(f * 0.06 + i * 2) * (1 - merge);
    const col: [number, number, number] = isC ? ws[2] : [ws[i][0] * t, ws[i][1] * t, 1 - t]; // colour separates as it travels
    drawOrb(ctx, {x: mix(x0, L.cx, merge), y: L.cy + bob, r: Math.max(1, mix(r0, 205, merge)), f: f + i * 40, level: lvl * (isC ? 1 : 0.35),
      bands: voiceBands(f), w: col, alpha: isC ? 1 : clamp(t * 2) * (1 - 0.45 * merge), distort: merge * (1 - prog(f, Q.principle + 8, Q.principleEnd + 10)) * 0.8});
  }
  drawRipple(ctx, L.cx, L.cy, 205, prog(f, Q.principle, Q.principle + 22), C.spark);
};

export const OrbLayer: React.FC = () => {
  const f = useCurrentFrame();
  if (f < AI_FROM || f > AI_TO) return null;
  return (
    <CanvasLayer
      bloom={0.6 * (1 - geminiInside(f))}
      draw={(ctx) => {
        const s = orbState(f);
        const appear = sp(f, Q.gemStart - 2, {damping: 16, stiffness: 110});
        const end = prog(f, Q.principleEnd + 2, AI_TO);
        if (f >= Q.so) {
          ThreeOrbs(ctx, f);
          return;
        }
        const orbAlpha = (1 - prog(f, Q.interne - 26, Q.interne - 8)) + prog(f, Q.kann1 - 2, Q.kann1 + 14);
        // orbit shell: a tilted ring of motes circling the voice (hidden while we are inside an orb)
        const shellA = clamp(orbAlpha) * (1 - end) * (1 - s.ins) * (1 - s.dive) * appear;
        if (shellA > 0.01) {
          const wcol = [[159, 176, 255], [168, 255, 241], [255, 184, 150]];
          const col = [0, 1, 2].map((c) => wcol[0][c] * s.w[0] + wcol[1][c] * s.w[1] + wcol[2][c] * s.w[2]);
          const back: [number, number, number][] = [];
          for (let k = 0; k < 90; k++) {
            const th = (k / 90) * Math.PI * 2 + f * 0.006;
            const rr = s.r * (1.32 + 0.05 * Math.sin(k * 1.7)) * (1 + 0.08 * s.lvl);
            const x = s.x + Math.cos(th) * rr, y = s.y + Math.sin(th) * rr * 0.22 - Math.cos(th) * rr * 0.12;
            const front = Math.sin(th) > 0;
            const a = shellA * (front ? 0.75 : 0.25) * (0.5 + 0.5 * Math.sin(k * 3.1 + f * 0.05));
            back.push([x, y, a]);
          }
          for (const [x, y, a] of back) {
            ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        drawOrb(ctx, {x: s.x, y: s.y, r: s.r * mix(0.98, 1, appear), f, level: s.lvl, bands: voiceBands(f), w: s.w, dim: Math.max(s.dim, 0.55 * s.dive, 0.35 * s.ins), distort: s.distort,
          alpha: clamp(orbAlpha) * (1 - end) * (1 - 0.35 * s.dive)});
        drawRipple(ctx, s.x, s.y, s.r, prog(f, Q.gptStart - 10, Q.gptStart + 12), C.chatgpt);
        drawRipple(ctx, s.x, s.y, s.r, prog(f, Q.claStart - 10, Q.claStart + 12), C.claude);
        // Gemini: "niemand weiß es wirklich" — many small lights appear and go out
        if (f > Q.niemand - 4 && f < Q.wirklichEnd + 30) {
          const r = rng(21);
          for (let i = 0; i < 64; i++) {
            const t0 = Q.niemand - 2 + r() * (Q.wirklichEnd - Q.niemand + 6);
            const life = (f - t0) / 22;
            const ang = r() * Math.PI * 2, dist = 300 + r() * 330;
            const px = s.x + Math.cos(ang) * dist * 0.85, py = s.y + Math.sin(ang) * dist;
            if (life < 0 || life > 1) continue;
            const a = Math.sin(Math.PI * life);
            const g = ctx.createRadialGradient(px, py, 0, px, py, 16);
            g.addColorStop(0, `rgba(220,225,255,${a})`);
            g.addColorStop(1, rgba(C.gemini, 0));
            ctx.fillStyle = g;
            ctx.fillRect(px - 16, py - 16, 32, 32);
          }
        }
      }}
    />
  );
};

/** Gemini: inside the orb — a calm 3D constellation of nodes ("internal states") the camera glides through.
 *  Signals travel along connections; on "Bewusstsein" a wave of activation spreads from the centre;
 *  on "Erleben" everything drifts out of focus. */
const NET = (() => {
  const r = rng(808);
  const n = 230;
  const nodes = Array.from({length: n}, (_, i) => {
    // fibonacci shells with jitter → even but organic volume
    const shell = 0.35 + 0.65 * Math.cbrt(r());
    const y = 1 - (i / (n - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.399963;
    const j = () => (r() - 0.5) * 0.18;
    return [Math.cos(th) * rad * shell + j(), y * shell * 1.25 + j(), Math.sin(th) * rad * shell + j()] as [number, number, number];
  });
  const edges: [number, number, number][] = [];
  nodes.forEach((p, i) => {
    const d = nodes.map((q, k) => [k, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2] as [number, number]).sort((a, b) => a[1] - b[1]);
    for (let m = 1; m <= 3; m++) if (d[m][0] > i) edges.push([i, d[m][0], r()]);
  });
  return {nodes, edges};
})();

export const GeminiInside: React.FC = () => {
  const f = useCurrentFrame();
  const ins = geminiInside(f);
  if (ins <= 0.02) return null;
  const blur = 12 * prog(f, Q.erleben1, Q.erleben1 + 30, easeInOut);
  const fade = prog(f, Q.interne - 30, Q.interne - 8);
  return (
    <AbsoluteFill style={{opacity: fade * (1 - prog(f, Q.kann1 + 2, Q.kann1 + 16))}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 60% at 50% 44%, ${rgba('#25296E', 0.95)} 0%, ${rgba('#0B0C2A', 0.97)} 55%, #04050F 100%)`}} />
      <div style={{position: 'absolute', inset: 0, filter: blur > 0.2 ? `blur(${blur}px)` : undefined}}>
        <CanvasLayer
          draw={(ctx) => {
            const lvl = voiceLevel(f);
            const yaw = (f - Q.esGibt) * 0.0042, pitch = 0.18 + 0.08 * Math.sin(f * 0.006);
            // the camera glides inwards while we are inside, then pulls back
            const dist = mix(4.2, 1.9, Math.pow(ins, 0.8)) - 0.35 * prog(f, Q.philosophisch, Q.erleben1 + 20, easeInOut);
            const cy = 820, foc = 760;
            const wave = prog(f, Q.bewusstsein1 - 2, Q.bewusstsein1 + 40, easeOut);
            const proj = Array.from({length: NET.nodes.length}, (_, i) => {
              const [x0, y0, z0] = NET.nodes[i];
              const x1 = x0 * Math.cos(yaw) - z0 * Math.sin(yaw), z1 = x0 * Math.sin(yaw) + z0 * Math.cos(yaw);
              const y2 = y0 * Math.cos(pitch) - z1 * Math.sin(pitch), z2 = y0 * Math.sin(pitch) + z1 * Math.cos(pitch);
              const z = z2 + dist;
              const s = foc / Math.max(0.2, z);
              const rr = Math.hypot(x0, y0, z0);
              const ring = wave > 0 && wave < 1 ? Math.exp(-(((rr - wave * 1.5) / 0.14) ** 2)) : 0;
              const act = clamp(0.25 + 0.55 * (noise3D('gn', x0 * 1.4, y0 * 1.4, z0 * 1.4 + f * 0.012) * 0.5 + 0.5) * (0.5 + 0.8 * lvl) + ring * 1.2);
              return {x: L.cx + x1 * s, y: cy + y2 * s, z, s, act, ring};
            });
            ctx.globalCompositeOperation = 'lighter';
            // connections + travelling signals
            for (const [a, b, ph] of NET.edges) {
              const A = proj[a], B = proj[b];
              if (A.z < 0.25 || B.z < 0.25) continue;
              const depth = clamp(1.6 / ((A.z + B.z) / 2));
              const al = 0.05 + 0.14 * depth * (A.act + B.act) * 0.5 + 0.3 * Math.max(A.ring, B.ring);
              ctx.strokeStyle = rgba('#8E9BFF', al);
              ctx.lineWidth = 0.6 + 1.4 * depth;
              ctx.beginPath();
              ctx.moveTo(A.x, A.y);
              ctx.lineTo(B.x, B.y);
              ctx.stroke();
              const t = (f * 0.012 + ph * 7) % 1;
              if (ph < 0.35) {
                const px = mix(A.x, B.x, t), py = mix(A.y, B.y, t);
                const g = ctx.createRadialGradient(px, py, 0, px, py, 7 + 10 * depth);
                g.addColorStop(0, `rgba(235,238,255,${0.7 * depth * Math.sin(Math.PI * t)})`);
                g.addColorStop(1, rgba(C.gemini, 0));
                ctx.fillStyle = g;
                ctx.fillRect(px - 20, py - 20, 40, 40);
              }
            }
            // nodes: near ones become soft bokeh discs
            const order = proj.map((p, i) => i).sort((i, k) => proj[k].z - proj[i].z);
            for (const i of order) {
              const p = proj[i];
              if (p.z < 0.25) continue;
              const near = clamp(1.4 / p.z);
              const rad = (2 + 9 * near * near) * (1 + 0.5 * p.act);
              const defocus = clamp((near - 0.75) * 2.5);
              const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad * (1 + defocus * 2.2));
              const core = p.act > 0.75 ? '#F0F2FF' : p.act > 0.5 ? '#AFB8FF' : C.gemini;
              g.addColorStop(0, rgba(core, (0.35 + 0.65 * p.act) * (1 - defocus * 0.55)));
              g.addColorStop(defocus > 0 ? 0.7 : 0.35, rgba(core, (0.15 + 0.3 * p.act) * (defocus > 0 ? 0.6 : 1)));
              g.addColorStop(1, rgba(C.geminiB, 0));
              ctx.fillStyle = g;
              const R = rad * (1 + defocus * 2.2);
              ctx.fillRect(p.x - R, p.y - R, R * 2, R * 2);
            }
            ctx.globalCompositeOperation = 'source-over';
          }}
        />
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 62% at 50% 44%, rgba(0,0,0,0) 45%, rgba(4,5,15,.85) 100%)'}} />
    </AbsoluteFill>
  );
};

const CODE = [
  'def antworte(eingabe):',
  '    zustand = modell.kodiere(eingabe)',
  '    gefuehl = zustand.naechstes_token()',
  '    if gefuehl.passt("nachdenklich"):',
  '        return simuliere(gefuehl)',
  '    return generiere(zustand, t=0.7)',
  '',
  'class Bewusstsein:',
  '    def __init__(self, gewichte):',
  '        self.gewichte = gewichte  # 10^12',
  '    def erlebe(self, reiz):',
  '        return self.gewichte @ reiz',
  '',
  'for schritt in range(∞):',
  '    verlust = vorhersage - realitaet',
  '    gewichte -= lernrate * gradient',
  '    if test(von_aussen) is None:',
  '        continue  # kein Beweis',
  '',
];

/** ChatGPT: dim code in the background, typing chat bubble, scanner, flip. */
export const ChatGPTLayer: React.FC<{part: 'back' | 'front'}> = ({part}) => {
  const f = useCurrentFrame();
  if (f < Q.gptStart - 20 || f > Q.gptEnd + 16) return null;
  const on = win(f, Q.gptStart - 10, Q.gptEnd + 14, 16, 18);
  const typeStart = Q.programmiert;
  const chars = Math.max(0, (f - typeStart) * 3.2);
  let budget = chars;
  const scroll = Math.max(0, f - typeStart) * 1.1;
  // bubble
  const bubbleIn = sp(f, Q.ichFuehle - 10, {damping: 24, stiffness: 90});
  const bubbleOut = prog(f, Q.code + 10, Q.code + 26, easeIn);
  const flip = prog(f, Q.echtes - 4, Q.erleben2 + 6, expoInOut);
  const sentence = 'Ich fühle mich heute nachdenklich.';
  const ws = ['ich', 'fühle', 'mich', 'heute', 'nachdenklich.'].map((w) => findWord(w, 1, 47));
  let typed = 0;
  const parts = sentence.split(' ');
  parts.forEach((p, i) => {
    const a = sec(ws[i].s), b = sec(ws[i].e);
    const t = clamp((f - a) / Math.max(1, b - a));
    typed += Math.round(p.length * t) + (t >= 1 && i < parts.length - 1 ? 1 : 0);
  });
  const shown = sentence.slice(0, typed);
  // scanner
  const scan = win(f, Q.objektiven - 6, Q.aussenEnd + 8, 8, 10);
  const scanY = L.cy - 60 + Math.sin((f - Q.objektiven) * 0.16) * 270;
  const blink = Math.floor(f / 8) % 2;
  return (
    <AbsoluteFill style={{opacity: on}}>
      {/* code background */}
      {part === 'back' && <div style={{position: 'absolute', left: 70, top: 240 - (scroll % 600), width: 900, fontFamily: MONO, fontSize: 25, lineHeight: '42px',
        color: rgba(C.chatgpt, 0.17), whiteSpace: 'pre'}}>
        {[...CODE, ...CODE, ...CODE, ...CODE].map((line, i) => {
          const take = Math.max(0, Math.min(line.length, budget));
          budget -= line.length + 4;
          return <div key={i}>{line.slice(0, take) || ' '}</div>;
        })}
      </div>}
      {/* scanner */}
      {part === 'front' && scan > 0 && (
        <>
          <div style={{position: 'absolute', left: L.cx - 330, width: 660, top: scanY, height: 3, opacity: scan,
            background: `linear-gradient(90deg, transparent, ${C.chatgpt}, transparent)`, boxShadow: `0 0 24px ${C.chatgpt}`}} />
          <div style={{position: 'absolute', left: L.cx - 330, width: 660, top: scanY - 90, height: 90, opacity: scan * 0.35,
            background: `linear-gradient(0deg, ${rgba(C.chatgpt, 0.35)}, transparent)`}} />
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
            <div key={i} style={{position: 'absolute', left: L.cx + sx * 300 - (sx > 0 ? 44 : 0), top: 760 + sy * 300 - (sy > 0 ? 44 : 0), width: 44, height: 44,
              opacity: scan, borderColor: C.chatgptW, borderStyle: 'solid', borderWidth: 0,
              borderTopWidth: sy < 0 ? 3 : 0, borderBottomWidth: sy > 0 ? 3 : 0, borderLeftWidth: sx < 0 ? 3 : 0, borderRightWidth: sx > 0 ? 3 : 0}} />
          ))}
          <div style={{position: 'absolute', left: L.cx - 300, top: 404, opacity: scan, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.chatgptW, letterSpacing: '0.2em'}}>
            TEST <span style={{color: rgba(C.chatgpt, 0.8)}}>▸ ERGEBNIS: {blink ? '—' : ' '}</span>
          </div>
        </>
      )}
      {/* chat bubble with 3D flip */}
      {part === 'front' && bubbleIn > 0.01 && bubbleIn < 0.98 && (
        // light stem: the bubble is drawn out of the orb's lower edge
        <div style={{position: 'absolute', left: L.cx - 2, top: 965, width: 4, height: 125 * bubbleIn, opacity: Math.sin(Math.PI * bubbleIn),
          background: `linear-gradient(180deg, ${rgba(C.chatgpt, 0.9)}, ${rgba(C.chatgpt, 0)})`, boxShadow: `0 0 18px ${C.chatgpt}`}} />
      )}
      {part === 'front' && bubbleIn > 0.01 && bubbleOut < 1 && (
        <div style={{position: 'absolute', left: 120, right: 140, top: 1090, height: 190, perspective: 1400, opacity: clamp(bubbleIn * 1.6) * (1 - bubbleOut)}}>
          <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transformOrigin: '52% 0%',
            filter: bubbleIn < 0.9 ? `blur(${(1 - bubbleIn) * 8}px)` : undefined,
            transform: `translateY(${(1 - bubbleIn) * -125}px) scale(${mix(0.06, 1, bubbleIn)}, ${mix(0.02, 1, Math.pow(bubbleIn, 0.7))}) rotateY(${flip * 180}deg) translateY(${bubbleOut * -40}px)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 44, borderBottomLeftRadius: 10,
              background: 'rgba(232,251,255,.09)', border: `2px solid ${rgba(C.chatgpt, 0.35)}`, boxShadow: `0 0 60px ${rgba(C.chatgpt, 0.15)}`,
              display: 'flex', alignItems: 'center', padding: '0 46px', fontFamily: FONT, fontWeight: 700, fontSize: 52, color: C.white, lineHeight: 1.1}}>
              <span>{shown}<span style={{opacity: blink && typed < sentence.length ? 1 : 0, color: C.chatgpt}}>▍</span></span>
            </div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 44, borderBottomRightRadius: 10,
              background: 'rgba(10,20,24,.92)', border: `2px solid ${rgba(C.chatgpt, 0.5)}`, padding: '26px 42px', fontFamily: MONO, fontSize: 30, lineHeight: '44px', color: C.chatgpt, whiteSpace: 'pre'}}>
              {'return simuliere(\n    gefuehl="nachdenklich")'}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Claude: human profile drawn in one line (mirror composition) + gauge that never settles. */
export const ClaudeLayer: React.FC = () => {
  const f = useCurrentFrame();
  if (f < Q.humans - 12 || f > Q.so + 20) return null;
  const draw = prog(f, Q.humans - 4, Q.experienceEnd - 4, easeInOut);
  const out = prog(f, Q.so - 10, Q.so + 10, easeIn);
  const sc = 0.85;
  const pts = PROFILE_LEFT.map(([x, y]) => [480 - x * sc, 540 + y * sc] as [number, number]); // mirrored: faces right, towards the orb
  const d = smoothPath(pts);
  const g = win(f, Q.perfect - 10, Q.yetEnd + 12, 10, 14);
  const needle = 58 * noise2D('needle', f * 0.06, 0) + 18 * Math.sin(f * 0.37) + 8 * noise2D('n2', f * 0.4, 3);
  const breathe = 1 + 0.01 * Math.sin(f * 0.1);
  const gArc = prog(f, Q.perfect - 10, Q.perfect + 8, easeOut);
  const gNeedle = prog(f, Q.perfect + 2, Q.perfect + 16, easeInOut);
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="pglow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g transform={`translate(${330 * (1 - breathe)},${800 * (1 - breathe)}) scale(${breathe})`}>
          <path d={d} fill="none" stroke={C.white} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" filter="url(#pglow)"
            pathLength={1} strokeDasharray={`${draw} 1`} opacity={0.9} />
        </g>
        {/* symmetry axis between human and AI */}
        <line x1={530} x2={530} y1={600} y2={1020} stroke="rgba(255,255,255,.18)" strokeWidth={2} strokeDasharray="6 10" opacity={draw} />
        {g > 0 && (
          <g opacity={g} transform="translate(540,1140)">
            <path d="M-130,0 A130,130 0 0 1 130,0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={3} pathLength={1} strokeDasharray={`${gArc} 1`} />
            {Array.from({length: 13}).map((_, i) => {
              const a = Math.PI + (i / 12) * Math.PI;
              const ti = clamp((gArc - i / 12) * 6);
              return <line key={i} x1={Math.cos(a) * 118} y1={Math.sin(a) * 118} x2={Math.cos(a) * (i % 3 ? 128 : 136)} y2={Math.sin(a) * (i % 3 ? 128 : 136)}
                stroke="rgba(255,255,255,.45)" strokeWidth={2} opacity={ti} />;
            })}
            <line x1={0} y1={0} x2={0} y2={-112 * gNeedle} stroke={C.claude} strokeWidth={5} strokeLinecap="round" transform={`rotate(${mix(-90, needle, gNeedle)})`}
              style={{filter: `drop-shadow(0 0 8px ${C.claude})`}} />
            <circle r={9} fill={C.white} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
