import React from 'react';
import {useCurrentFrame} from 'remotion';
import {clamp, prog, rng, sp, easeIn} from '../lib/anim';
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

/** Big kinetic word. Letters spring in with motion blur; optional per-letter morph into a second word. */
export const Hero: React.FC<HeroProps> = ({
  text, from, land, to, y = L.heroY, size = 150, color = C.white, glowColor = C.spark, mode = 'rise', morph, tracking = -0.02,
}) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f > to) return null;
  const landF = land ?? from + 6;
  const lines = text.split('\n');
  const targetLines = morph ? morph.to.split('\n') : lines;
  const total = Math.max(text.replace(/\n/g, '').length, 1);
  const stagger = Math.min(1.2, (landF - from) / total);
  const exitP = prog(f, to - 9, to, easeIn);
  const impact = mode === 'impact' ? sp(f, landF - 2, {damping: 11, stiffness: 180, mass: 0.6}) : 1;
  const wordScale = mode === 'impact' ? 1.28 - 0.28 * impact : 1;
  const shake = mode === 'impact' && f >= landF - 2 && f < landF + 6 ? (rng(f)() - 0.5) * 10 * (1 - (f - landF + 2) / 8) : 0;
  let idx = 0;
  return (
    <div
      style={{
        position: 'absolute', left: 0, right: 0, top: y, transform: `translate(${shake}px, -50%) scale(${wordScale})`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.02,
      }}
    >
      {Array.from({length: Math.max(lines.length, targetLines.length)}).map((_, li) => {
        const src = lines[li] ?? '';
        const dst = targetLines[li] ?? '';
        const n = Math.max(src.length, dst.length);
        return (
          <div key={li} style={{display: 'flex', whiteSpace: 'pre'}}>
            {Array.from({length: n}).map((__, ci) => {
              const i = idx++;
              const start = from + i * stagger;
              const p = sp(f, start, {damping: 16, stiffness: 170, mass: 0.7});
              const vel = clamp((1 - p) * 1.4);
              let ch = src[ci] ?? '';
              let w = ch ? 1 : 0;
              let op = clamp(p * 1.4);
              if (morph) {
                const at = morph.at + ci * (morph.mode === 'decode' ? 1.2 : 0.6) + li * 2;
                const dch = dst[ci] ?? '';
                if (morph.mode === 'decode') {
                  if (f >= at) {
                    ch = dch;
                  } else if (f >= morph.at - 6) {
                    ch = src[ci] ? GLYPHS[Math.floor(rng(Math.floor(f / 2) * 31 + ci * 7)() * GLYPHS.length)] : '';
                  }
                  const gone = !dch && src[ci];
                  if (gone) {
                    const g = prog(f, at - 2, at + 4);
                    w = 1 - g;
                    op *= 1 - g;
                  }
                } else {
                  // grow: shared prefix stays, new letters slide in
                  if (!src[ci] && dch) {
                    const g = sp(f, at, {damping: 14, stiffness: 160});
                    ch = dch;
                    w = g;
                    op = g;
                  }
                }
              }
              const blur = vel * 14 + exitP * 10;
              const ty = (1 - p) * (mode === 'impact' ? -40 : 70) - exitP * 40;
              return (
                <span
                  key={ci}
                  style={{
                    display: 'inline-block', fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 0.95,
                    letterSpacing: `${tracking + exitP * 0.12}em`, color, opacity: op * (1 - exitP),
                    transform: `translateY(${ty}px)`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
                    maxWidth: `${w * 1.2}em`, overflow: 'visible',
                    textShadow: `-3px 0 rgba(255,50,40,.28), 3px 0 rgba(40,190,255,.28), 0 0 ${size * 0.35}px ${glowColor}55, 0 8px 40px rgba(0,0,0,.55)`,
                  }}
                >
                  {ch === ' ' ? ' ' : ch}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
