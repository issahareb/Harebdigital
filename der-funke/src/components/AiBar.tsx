import React from 'react';
import {useCurrentFrame} from 'remotion';
import {clamp, mix, prog, rng, sp, win} from '../lib/anim';
import {C, FONT, L} from '../lib/theme';

const NAMES = ['GEMINI', 'CHATGPT', 'CLAUDE'];
const COLS = [C.gemini, C.chatgpt, C.claude];
const GLY = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** "Drei KIs, eine Frage": label + three-dot bar. switches: frames where the active AI advances. */
export const AiBar: React.FC<{from: number; to: number; switches: [number, number]}> = ({from, to, switches}) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const o = win(f, from, to, 14, 14);
  const pos = sp(f, switches[0] - 6, {damping: 18, stiffness: 120}) + sp(f, switches[1] - 6, {damping: 18, stiffness: 120});
  const active = f < switches[0] ? 0 : f < switches[1] ? 1 : 2;
  const sw = active === 0 ? from : switches[active - 1];
  const name = NAMES[active];
  const dec = (s: string) =>
    s.split('').map((ch, i) => (f >= sw + 2 + i * 1.5 || f < sw - 6 ? ch : GLY[Math.floor(rng(Math.floor(f / 2) * 17 + i)() * GLY.length)])).join('');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: L.labelY, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, letterSpacing: '0.42em', paddingLeft: '0.42em', color: C.white,
        textShadow: `0 0 18px ${COLS[active]}88`}}>{active === 0 && f < from + 4 ? name : dec(name)}</div>
      <div style={{position: 'relative', width: 200, height: 14}}>
        <div style={{position: 'absolute', left: 14, right: 14, top: 6, height: 2, background: 'rgba(255,255,255,.14)'}} />
        {[0, 1, 2].map((i) => {
          const d = clamp(1 - Math.abs(pos - i));
          return (
            <div key={i} style={{position: 'absolute', left: 7 + i * 86 - 7, top: 0, width: 14, height: 14, borderRadius: 7,
              background: d > 0.5 ? COLS[i] : 'rgba(255,255,255,.28)', transform: `scale(${mix(0.6, 1.25, d)})`,
              boxShadow: d > 0.3 ? `0 0 ${18 * d}px ${COLS[i]}` : 'none'}} />
          );
        })}
        <div style={{position: 'absolute', left: pos * 86 + 7 - 3, top: 4, width: 6, height: 6, borderRadius: 3, background: '#fff', opacity: 0.9 * prog(f, from, from + 10)}} />
      </div>
    </div>
  );
};
