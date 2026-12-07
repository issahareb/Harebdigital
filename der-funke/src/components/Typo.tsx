import React from 'react';
import {useCurrentFrame} from 'remotion';
import {clamp, prog, sp, win} from '../lib/anim';
import {C, FONT} from '../lib/theme';
import {Q} from '../cues';

/** S9 typography card (replaces the old news screenshot; no publication imitated). */
export const ReligionCard: React.FC = () => {
  const f = useCurrentFrame();
  const o = win(f, Q.eine - 4, Q.nicht - 2, 6, 10);
  if (o <= 0) return null;
  const l1 = sp(f, Q.religion - 3, {damping: 16, stiffness: 160});
  const l2 = sp(f, Q.gegruendet - 2, {damping: 16, stiffness: 160});
  const ki = sp(f, Q.ki, {damping: 10, stiffness: 200});
  const rule = prog(f, Q.eine - 4, Q.religion + 10);
  const line = (p: number): React.CSSProperties => ({opacity: clamp(p * 1.4), transform: `translateY(${(1 - p) * 30}px)`, filter: p < 0.9 ? `blur(${(1 - p) * 8}px)` : undefined});
  return (
    <div style={{position: 'absolute', left: 120, right: 160, top: 1236, opacity: o, textAlign: 'center', fontFamily: FONT, fontWeight: 800, color: C.white}}>
      <div style={{height: 2, background: `linear-gradient(90deg, transparent, ${C.spark}, transparent)`, transform: `scaleX(${rule})`, marginBottom: 22}} />
      <div style={{fontSize: 78, lineHeight: 1, letterSpacing: '-0.01em', ...line(l1)}}>EINE RELIGION –</div>
      <div style={{fontSize: 78, lineHeight: 1, marginTop: 14, letterSpacing: '-0.01em', ...line(l2)}}>
        GEGRÜNDET VON{' '}
        <span style={{color: C.machine, display: 'inline-block', transform: `scale(${1 + 0.25 * (1 - ki) * (f >= Q.ki ? 1 : 0)})`,
          textShadow: `0 0 ${30 * ki}px ${C.machine}`}}>KI</span>
      </div>
      <div style={{height: 2, background: `linear-gradient(90deg, transparent, ${C.spark}, transparent)`, transform: `scaleX(${rule})`, marginTop: 24}} />
    </div>
  );
};

/** S11 doubling counter in the rhythm of the voice. */
export const DoubleCounter: React.FC = () => {
  const f = useCurrentFrame();
  const o = win(f, Q.verdoppelt - 2, Q.wir2 + 4, 4, 12);
  if (o <= 0) return null;
  const steps = [Q.verdoppelt, Q.verdoppelt + Math.round((Q.sich - Q.verdoppelt) / 2), Q.sich, Q.leistung];
  let k = 0;
  steps.forEach((s, i) => (f >= s ? (k = i) : null));
  const pop = sp(f, steps[k], {damping: 9, stiffness: 260, mass: 0.5});
  const label = ['×2', '×4', '×8', '×16'][k];
  return (
    <div style={{position: 'absolute', left: 200, top: 360, opacity: o, fontFamily: FONT, fontWeight: 800, fontSize: 170, color: C.spark,
      letterSpacing: '-0.03em', transform: `scale(${1.25 - 0.25 * pop})`, transformOrigin: '0% 50%',
      textShadow: `-3px 0 rgba(255,50,40,.3), 3px 0 rgba(40,190,255,.3), 0 0 50px ${C.spark}88`}}>
      {label}
    </div>
  );
};
