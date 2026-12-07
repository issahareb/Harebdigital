import React, {useLayoutEffect, useRef} from 'react';
import {useCurrentFrame} from 'remotion';

/** Full-frame 2D canvas redrawn synchronously every frame. */
export const CanvasLayer: React.FC<{
  draw: (ctx: CanvasRenderingContext2D, f: number) => void;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  bloom?: number; // 0..1 strength of a two-pass bloom (soft over-glow of bright parts)
}> = ({draw, width = 1080, height = 1920, style, bloom = 0}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const f = useCurrentFrame();
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.setTransform(c.width / 1080, 0, 0, c.height / 1920, 0, 0);
    draw(ctx, f);
    if (bloom > 0) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      const k = c.width / 1080;
      ctx.filter = `blur(${14 * k}px)`;
      ctx.globalAlpha = 0.5 * bloom;
      ctx.drawImage(c, 0, 0);
      ctx.filter = `blur(${46 * k}px)`;
      ctx.globalAlpha = 0.45 * bloom;
      ctx.drawImage(c, 0, 0);
      ctx.restore();
    }
  });
  return <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', ...style}} />;
};

/** Glow helper: draw with shadow blur. */
export const glow = (ctx: CanvasRenderingContext2D, color: string, blur: number, fn: () => void) => {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
  fn();
  ctx.restore();
};
