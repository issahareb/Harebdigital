import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {clamp, prog, sp} from '../lib/anim';
import {buildClaudeChunks, buildPhrases, joinWords} from '../lib/phrases';
import {C, FONT, L} from '../lib/theme';
import {sec} from '../timing';

const ACCENT: Record<string, string> = {Erzähler: C.spark, Gemini: '#A89CFF', ChatGPT: C.chatgpt, Claude: '#F2A07E'};
const SHADOW = '0 3px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.5)';

/** Phrase subtitles. `hide`: word indices whose phrase is replaced by a hero word / typography. */
export type HideWin = {idx: number; from: number; to: number};
export const Subtitles: React.FC<{hide: HideWin[]; until: number}> = ({hide, until}) => {
  const f = useCurrentFrame();
  const phrases = useMemo(buildPhrases, []);
  const chunks = useMemo(buildClaudeChunks, []);
  if (f >= until) return null;
  const hidden = (idx: number) => hide.some((h) => h.idx === idx && f >= h.from && f <= h.to);
  const ph = phrases.find((p) => f >= p.from && f < p.to && !p.words.some((w) => hidden(w.idx)));
  const ch = chunks.find((c) => f >= c.from && f < c.to);

  if (ch) {
    const p = sp(f, ch.from, {damping: 22, stiffness: 220});
    const out = prog(f, ch.to - 4, ch.to);
    return (
      <div style={{position: 'absolute', left: 140, right: 140, top: 1188, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
        opacity: clamp(p * 1.5) * (1 - out), transform: `translateY(${(1 - p) * 16}px)`, filter: p < 0.9 ? `blur(${(1 - p) * 6}px)` : undefined}}>
        <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 40, color: 'rgba(244,241,236,.62)', textShadow: SHADOW, textAlign: 'center', letterSpacing: '0.01em'}}>
          {ch.en.map((w, i) => {
            const nx = ch.en[i + 1];
            const active = f >= sec(w.s) - 1 && (nx ? f < sec(nx.s) - 1 : f < sec(w.e) + 6);
            return (
              <span key={i} style={{color: active ? ACCENT.Claude : undefined, opacity: active ? 1 : undefined}}>
                {w.w}{i < ch.en.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 80, lineHeight: 1.04, color: C.white, textShadow: SHADOW, textAlign: 'center', textWrap: 'balance', letterSpacing: '-0.01em'} as React.CSSProperties}>
          {ch.de}
        </div>
      </div>
    );
  }
  if (!ph) return null;
  const p = sp(f, ph.from, {damping: 22, stiffness: 240});
  const out = prog(f, ph.to - 4, ph.to);
  const accent = ACCENT[ph.speaker] ?? C.spark;
  return (
    <div style={{position: 'absolute', left: 150, right: 150, top: L.subY, transform: `translateY(-50%) translateY(${(1 - p) * 18}px) scale(${0.97 + 0.03 * p})`,
      opacity: clamp(p * 1.6) * (1 - out), filter: p < 0.9 ? `blur(${(1 - p) * 6}px)` : undefined, textAlign: 'center',
      fontFamily: FONT, fontWeight: 800, fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.01em', color: C.white, textShadow: SHADOW, textWrap: 'balance'} as React.CSSProperties}>
      {ph.words.map((w, i) => {
        const nx = ph.words[i + 1];
        const active = f >= sec(w.s) - 1 && (nx ? f < sec(nx.s) - 1 : true);
        const txt = i === 0 ? w.w : w.w.startsWith('-') ? w.w : ` ${w.w}`;
        return (
          <span key={i} style={{color: active ? accent : undefined, transition: 'none'}}>
            {txt}
          </span>
        );
      })}
    </div>
  );
};
export {joinWords};
