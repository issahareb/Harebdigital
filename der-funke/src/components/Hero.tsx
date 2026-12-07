import React from 'react';
import {useCurrentFrame} from 'remotion';
import {clamp, easeIn, easeOut, mix, mixRgb, prog, rgba, rng, sp} from '../lib/anim';
import {C, FONT, L} from '../lib/theme';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$§/<>{}';

export type HeroProps = {
  text: string; // '\n' for line breaks
  from: number; // frame letters start to enter
  land?: number; // frame the word should be fully in (defaults from+6)
  to: number; // frame fully gone
  y?: number;
  size?: number;
  color?: string;
  glowColor?: string;
  mode?: 'impact' | 'rise';
  morph?: {to: string; at: number; mode: 'decode' | 'grow'};
  tracking?: number;
};

/** Big kinetic word — calm and luminous, never jumpy.
 *  Letters tilt up out of depth (rotateX) and un-blur; the fill is a light gradient with a soft sweep;
 *  'impact' adds a swell of light and two echo outlines breathing outward (no shake, no flash). */
export const Hero: React.FC<HeroProps> = ({
  text, from, land, to, y = L.heroY, size = 150, color = C.white, glowColor = C.spark, mode = 'rise', morph, tracking = -0.02,
}) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f > to) return null;
  const landF = land ?? from + 6;
  const lines = text.split('\n');
  const targetLines = morph ? morph.to.split('\n') : lines;
  const total = Math.max(text.replace(/\n/g, '').length, 1);
  const stagger = Math.min(1.4, (landF - from) / total);
  const exitP = prog(f, to - 12, to, easeIn);
  const impact = mode === 'impact';
  // gentle settle: arrives slightly large and breathes down into place
  const settle = impact ? sp(f, landF - 4, {damping: 26, stiffness: 90, mass: 0.9}) : 1;
  const wordScale = (impact ? 1.1 - 0.1 * settle : 1) * (1 + exitP * 0.06);
  const drift = (f - from) * 0.25; // slow continuous upward float
  // light swell at landing
  const swell = impact || morph ? Math.exp(-(((f - landF) / 9) ** 2)) * 0.9 + clamp((f - landF) / 30) * 0.25 : clamp((f - from) / 12) * 0.35;
  const morphSwell = morph ? Math.exp(-(((f - morph.at - 3) / 8) ** 2)) * 0.8 : 0;
  // sweep: a soft highlight travelling across the letters after landing (and after a morph)
  const sweepAt = (i: number, n: number) => {
    const s1 = prog(f, landF - 2, landF + 22, easeOut) * (n + 4) - 2;
    const s2 = morph ? prog(f, morph.at + 4, morph.at + 26, easeOut) * (n + 4) - 2 : -9;
    const d = Math.min(Math.abs(i - s1), Math.abs(i - s2));
    return Math.exp(-d * d * 0.5);
  };
  const flatText = lines.join(' ');
  let idx = 0;
  const glowA = clamp(swell + morphSwell) * (1 - exitP);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y - drift, transform: `translateY(-50%)`, perspective: 900}}>
      {/* swell of light behind the word */}
      <div
        style={{
          position: 'absolute', left: '50%', top: '50%', width: size * 7, height: size * 3.2, transform: 'translate(-50%,-50%)',
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${rgba(glowColor, 0.42 * glowA)} 0%, ${rgba(glowColor, 0.12 * glowA)} 40%, rgba(0,0,0,0) 72%)`,
          filter: 'blur(10px)',
        }}
      />
      {/* echo outlines breathing outward on impact */}
      {impact &&
        [0, 1].map((k) => {
          const e = prog(f, landF - 2 + k * 5, landF + 26 + k * 5, easeOut);
          if (e <= 0 || e >= 1) return null;
          return (
            <div
              key={k}
              style={{
                position: 'absolute', left: 0, right: 0, top: '50%', transform: `translateY(-50%) scale(${1 + e * (0.16 + k * 0.1)})`,
                textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 0.95, letterSpacing: `${tracking}em`,
                color: 'transparent', WebkitTextStroke: `${2 - k * 0.6}px ${rgba(glowColor, 0.55 * (1 - e) * (1 - exitP))}`,
                whiteSpace: 'pre', filter: 'blur(0.6px)',
              }}
            >
              {lines.join('\n')}
            </div>
          );
        })}
      <div
        style={{
          position: 'relative', transform: `scale(${wordScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.02,
          transformStyle: 'preserve-3d',
        }}
        aria-label={flatText}
      >
        {Array.from({length: Math.max(lines.length, targetLines.length)}).map((_, li) => {
          const src = lines[li] ?? '';
          const dst = targetLines[li] ?? '';
          const n = Math.max(src.length, dst.length);
          return (
            <div key={li} style={{display: 'flex', whiteSpace: 'pre', transformStyle: 'preserve-3d'}}>
              {Array.from({length: n}).map((__, ci) => {
                const i = idx++;
                const start = from + i * stagger;
                const p = sp(f, start, {damping: 20, stiffness: 120, mass: 0.8});
                let ch = src[ci] ?? '';
                let w = ch ? 1 : 0;
                let op = clamp(p * 1.3);
                let morphBlur = 0;
                if (morph) {
                  const at = morph.at + ci * (morph.mode === 'decode' ? 1.4 : 0.8) + li * 2;
                  const dch = dst[ci] ?? '';
                  if (morph.mode === 'decode') {
                    if (f >= at) {
                      ch = dch;
                    } else if (f >= morph.at - 6) {
                      ch = src[ci] ? GLYPHS[Math.floor(rng(Math.floor(f / 3) * 31 + ci * 7)() * GLYPHS.length)] : '';
                      morphBlur = 3;
                    }
                    const gone = !dch && src[ci];
                    if (gone) {
                      const g = prog(f, at - 4, at + 8);
                      w = 1 - g;
                      op *= 1 - g;
                      morphBlur = g * 10;
                    }
                  } else if (!src[ci] && dch) {
                    // grow: shared prefix stays, new letters unfold in
                    const g = sp(f, at, {damping: 20, stiffness: 110});
                    ch = dch;
                    w = g;
                    op = g;
                    morphBlur = (1 - g) * 10;
                  }
                }
                const blur = (1 - p) * 16 + exitP * 12 + morphBlur;
                const rx = (1 - p) * 72; // tilt up out of depth
                const tz = (1 - p) * -260;
                const ty = (1 - p) * 60 - exitP * 30;
                const sw = sweepAt(i, total) * (1 - exitP);
                const base = mixRgb(color, glowColor, 0.12);
                const fill = base.map((v) => Math.round(mix(v, 255, sw * 0.85)));
                return (
                  <span
                    key={ci}
                    style={{
                      display: 'inline-block', opacity: op * (1 - exitP),
                      transform: `translate3d(0, ${ty}px, ${tz}px) rotateX(${rx}deg)`, transformOrigin: '50% 90%',
                      maxWidth: `${w * 1.2}em`, fontSize: size, overflow: 'visible',
                      filter: [
                        blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : '',
                        `drop-shadow(-2px 0 ${rgba('#FF3228', 0.22)})`,
                        `drop-shadow(2px 0 ${rgba('#28BEFF', 0.22)})`,
                        `drop-shadow(0 0 ${(size * (0.12 + sw * 0.1)).toFixed(1)}px ${rgba(glowColor, 0.38 + sw * 0.3)})`,
                        `drop-shadow(0 10px 28px rgba(0,0,0,.55))`,
                      ].join(' '),
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 0.95,
                        letterSpacing: `${tracking + exitP * 0.14}em`,
                        color: `rgb(${fill[0]},${fill[1]},${fill[2]})`,
                      }}
                    >
                      {ch === ' ' ? '\u00a0' : ch}
                    </span>
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
