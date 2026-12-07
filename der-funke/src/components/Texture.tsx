import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rng} from '../lib/anim';

/** Film grain (~2.5 %), vignette — only on new frames (≥ 281). */
export const Texture: React.FC<{from: number; to: number; vignette?: number}> = ({from, to, vignette = 0.6}) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  const on = f >= from && f < to;
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c || !on) return;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(c.width, c.height);
    const r = rng(f * 7919 + 13);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      // sum of uniforms ≈ gaussian
      const g = (r() + r() + r() - 1.5) * 2; // ~[-3,3]
      const v = 128 + g * 26;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
  if (!on) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <canvas
        ref={ref}
        width={540}
        height={960}
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: 0.11}}
      />
      <AbsoluteFill
        style={{background: `radial-gradient(ellipse 85% 70% at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,${vignette}) 100%)`}}
      />
    </AbsoluteFill>
  );
};
