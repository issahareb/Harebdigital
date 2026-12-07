import React from 'react';
import {useCurrentFrame} from 'remotion';
import {noise2D} from '@remotion/noise';
import {CanvasLayer} from '../components/CanvasLayer';
import {clamp, easeIn, easeInOut, easeOut, mix, mixRgb, prog, rgba, rng, sp} from '../lib/anim';
import {ICO, rotX, rotY} from '../lib/geometry';
import {C, L} from '../lib/theme';
import {voiceBands, voiceLevel} from '../lib/voice';
import {Q} from '../cues';

/** S2 + S3: light disc → wireframe sphere (subdivides) → contracts to a single spark → heartbeat → ECG → voice waveform. */
const START = Q.wir - 4;
const END = Q.gemStart + 26;

const col = (t: number, a: number) => {
  const [r, g, b] = mixRgb(C.spark, C.machine, t);
  return `rgba(${r | 0},${g | 0},${b | 0},${a})`;
};

export const Machine: React.FC = () => {
  const f = useCurrentFrame();
  if (f < START || f > END) return null;
  return (
    <CanvasLayer
      bloom={0.6}
      draw={(ctx) => {
        const cool = prog(f, Q.wir, Q.maschinen + 10, easeInOut);
        const emerge = prog(f, Q.wir - 4, Q.maschinen, easeOut); // disc → points
        const geo = sp(f, Q.maschinen, {damping: 14, stiffness: 160}); // snaps geometric
        const lvl1 = prog(f, Q.verbessern, Q.verbessern + 8, easeOut);
        const lvl2 = prog(f, Q.verbessern + 10, Q.verbessern + 18, easeOut);
        const contract = prog(f, Q.aber, Q.auchEnd, easeInOut);
        const darkness = prog(f, Q.aber, Q.auchEnd, easeIn);
        const beat1 = sp(f, Q.fuehlen, {damping: 9, stiffness: 260, mass: 0.5});
        const ecg = prog(f, Q.fuehlen + 2, Q.fuehlen + 14, easeOut);
        const toWave = prog(f, Q.gemStart - 24, Q.gemStart, easeInOut);
        const toOrb = prog(f, Q.gemStart - 2, Q.gemStart + 20, easeInOut);

        const cx = L.cx, cy = L.cy;
        const R = mix(205, 250, emerge) * (1 - 0.86 * contract) * (1 + 0.03 * Math.sin(f * 0.07));
        const ry = f * mix(0.012, 0.004, contract) + 0.3, rx = 0.45;

        // background tint
        ctx.fillStyle = `rgba(4,6,10,${0.4 * darkness})`;
        ctx.fillRect(0, 0, 1080, 1920);

        if (f < Q.auchEnd + 6) {
          // fading disc from S1
          const discA = 1 - emerge;
          if (discA > 0) {
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 205);
            g.addColorStop(0, `rgba(255,240,220,${discA})`);
            g.addColorStop(1, rgba(C.spark, discA * 0.9));
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(cx, cy, 205, 0, Math.PI * 2);
            ctx.fill();
          }
          const levels = [ICO[1], ICO[2], ICO[3]];
          const drawLevel = (L2: (typeof ICO)[number], alpha: number, lw: number) => {
            if (alpha <= 0.01) return;
            const P = L2.v.map((v, i) => {
              let q = rotX(rotY(v, ry), rx);
              // before "Maschinen": soft organic blob, then snaps to exact geometry
              const wob = (1 - geo) * 0.22 * noise2D('wob', i * 0.3, f * 0.03);
              q = q.map((c) => c * (1 + wob));
              // emerge from disc outline
              const ang = Math.atan2(q[1], q[0]);
              const ox = Math.cos(ang), oy = Math.sin(ang);
              return [cx + mix(ox, q[0], emerge) * R, cy + mix(oy, q[1], emerge) * R, q[2]];
            });
            ctx.lineWidth = lw;
            for (const [a, b] of L2.edges) {
              const z = (P[a][2] + P[b][2]) / 2;
              const d = (z + 1) / 2;
              ctx.strokeStyle = col(cool, alpha * (0.15 + 0.75 * d) * (1 - darkness * 0.5));
              ctx.beginPath();
              ctx.moveTo(P[a][0], P[a][1]);
              ctx.lineTo(P[b][0], P[b][1]);
              ctx.stroke();
            }
            // nodes
            for (const p of P) {
              const d = (p[2] + 1) / 2;
              ctx.fillStyle = col(cool, alpha * (0.3 + 0.7 * d));
              ctx.beginPath();
              ctx.arc(p[0], p[1], 1.2 + 2.6 * d * (L2 === ICO[1] ? 1 : 0.6), 0, Math.PI * 2);
              ctx.fill();
            }
            return P;
          };
          ctx.save();
          ctx.shadowColor = col(cool, 1);
          ctx.shadowBlur = 12;
          const P1 = drawLevel(levels[0], emerge * (1 - lvl1 * 0.6), 1.6);
          drawLevel(levels[1], lvl1 * (1 - lvl2 * 0.5), 1.1);
          drawLevel(levels[2], lvl2, 0.7);
          ctx.restore();
          // impulses on "denken"
          if (P1 && f >= Q.denken) {
            const r = rng(11);
            const E = levels[0].edges;
            for (let k = 0; k < 26; k++) {
              const e = E[Math.floor(r() * E.length)];
              const t0 = Q.denken + r() * 40;
              const t = (f - t0) / 9;
              if (t < 0 || t > 1) continue;
              const A = P1[e[0]], B = P1[e[1]];
              const x = mix(A[0], B[0], t), y = mix(A[1], B[1], t);
              ctx.save();
              ctx.shadowColor = '#bfe4ff';
              ctx.shadowBlur = 18;
              ctx.fillStyle = `rgba(230,245,255,${(1 - darkness) * 0.95})`;
              ctx.beginPath();
              ctx.arc(x, y, 3.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
          // subdivision flash
          const fl = 0.5 * (Math.exp(-(((f - Q.verbessern - 2) / 9) ** 2)) + Math.exp(-(((f - Q.verbessern - 12) / 9) ** 2)));
          if (fl > 0) {
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
            g.addColorStop(0, `rgba(180,220,255,${0.25 * fl})`);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 1080, 1920);
          }
        }

        // the spark (glowing point) — appears as the sphere contracts
        const sparkA = prog(f, Q.auch, Q.auchEnd, easeInOut) * (1 - toOrb);
        if (sparkA > 0) {
          const breathe = 1 + 0.12 * Math.sin(f * 0.18);
          const pulse = beat1 * (1 - prog(f, Q.fuehlen + 3, Q.fuehlen + 16)) + Math.max(0, 1 - Math.abs(f - (Q.fuehlen + 8)) / 4) * 0.7;
          const rr = (7 + 26 * pulse) * breathe;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr * 6);
          g.addColorStop(0, `rgba(255,236,210,${sparkA})`);
          g.addColorStop(0.18, rgba(C.spark, 0.85 * sparkA));
          g.addColorStop(1, rgba(C.spark, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, rr * 6, 0, Math.PI * 2);
          ctx.fill();
          // shockwave
          const sw = prog(f, Q.fuehlen, Q.fuehlen + 18, easeOut);
          if (sw > 0 && sw < 1) {
            ctx.strokeStyle = rgba(C.spark, 0.7 * (1 - sw));
            ctx.lineWidth = 6 * (1 - sw) + 1;
            ctx.beginPath();
            ctx.arc(cx, cy, 30 + 560 * sw, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // orbit rings + satellites around the thinking machine
        const orbA = prog(f, Q.maschinen, Q.maschinen + 16, easeOut) * (1 - prog(f, Q.aber - 4, Q.aber + 12, easeIn));
        if (orbA > 0.01) {
          for (let k = 0; k < 2; k++) {
            const tilt = k ? -0.35 : 0.42, rr = R * (1.45 + k * 0.28), sq = 0.26 + k * 0.08;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(tilt);
            ctx.strokeStyle = rgba(C.machine, 0.5 * orbA);
            ctx.lineWidth = 2;
            ctx.setLineDash([3, 9]);
            ctx.beginPath();
            ctx.ellipse(0, 0, rr, rr * sq, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            for (let m = 0; m < 3; m++) {
              const th = f * (0.018 + k * 0.007) + (m / 3) * Math.PI * 2 + k;
              const sx = Math.cos(th) * rr, sy = Math.sin(th) * rr * sq;
              const front = Math.sin(th) > 0 ? 1 : 0.45;
              const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 14);
              g.addColorStop(0, `rgba(220,240,255,${0.95 * orbA * front})`);
              g.addColorStop(1, rgba(C.machine, 0));
              ctx.fillStyle = g;
              ctx.fillRect(sx - 14, sy - 14, 28, 28);
            }
            ctx.restore();
          }
        }

        // ECG line → voice waveform
        if (ecg > 0) {
          // monitor grid behind the heartbeat (fades as the line becomes a voice)
          const gA = ecg * (1 - toWave) * 0.6;
          if (gA > 0.01) {
            ctx.save();
            ctx.lineWidth = 1;
            const fall = (d: number) => Math.max(0, 1 - d / 420) ** 1.5;
            for (let gx = 0; gx <= 1080; gx += 54) {
              const lg = ctx.createLinearGradient(0, cy - 420, 0, cy + 420);
              lg.addColorStop(0, rgba(C.spark, 0));
              lg.addColorStop(0.5, rgba(C.spark, 0.16 * gA * fall(Math.abs(gx - cx))));
              lg.addColorStop(1, rgba(C.spark, 0));
              ctx.strokeStyle = lg;
              ctx.beginPath(); ctx.moveTo(gx, cy - 420); ctx.lineTo(gx, cy + 420); ctx.stroke();
            }
            for (let gy = -378; gy <= 378; gy += 54) {
              const lg = ctx.createLinearGradient(0, 0, 1080, 0);
              lg.addColorStop(0, rgba(C.spark, 0));
              lg.addColorStop(0.5, rgba(C.spark, 0.16 * gA * fall(Math.abs(gy))));
              lg.addColorStop(1, rgba(C.spark, 0));
              ctx.strokeStyle = lg;
              ctx.beginPath(); ctx.moveTo(0, cy + gy); ctx.lineTo(1080, cy + gy); ctx.stroke();
            }
            ctx.restore();
          }
          const span = 1080 * ecg;
          const N = 240;
          const scroll = (f - Q.fuehlen) * 9;
          const wcol = mixRgb(C.spark, C.gemini, toWave);
          ctx.save();
          ctx.lineWidth = 4;
          ctx.strokeStyle = `rgba(${wcol[0] | 0},${wcol[1] | 0},${wcol[2] | 0},${1 - toOrb})`;
          ctx.shadowColor = `rgb(${wcol[0] | 0},${wcol[1] | 0},${wcol[2] | 0})`;
          ctx.shadowBlur = 22;
          ctx.beginPath();
          for (let i = 0; i <= N; i++) {
            const u = i / N;
            let x = cx - span / 2 + u * span;
            let y = cy;
            // ECG complex at centre (first beat), then repeating as the line scrolls
            const ph = (((x + scroll) % 540) + 540) % 540;
            const k = (ph - 270) / 18;
            const ecgY = -Math.exp(-k * k * 2) * 210 + Math.exp(-((k - 1.2) ** 2) * 6) * 70 - Math.exp(-((k + 3) ** 2) * 0.8) * 22;
            const amp = (1 - prog(f, Q.fuehlenEnd + 6, Q.fuehlenEnd + 30)) * (1 - toWave);
            y += ecgY * amp * (f < Q.fuehlen + 30 ? 1 : 0.55);
            // voice waveform (Gemini's first words drive it)
            const bands = voiceBands(f);
            const lvl = voiceLevel(f);
            const wv = Math.sin(u * 40 + f * 0.6) * (bands[Math.floor(u * 7.99)] ?? 0) * 90 * lvl + Math.sin(u * 11 - f * 0.3) * 30 * lvl;
            y += wv * toWave * Math.sin(Math.PI * u);
            // curl into circle (orb) — shared element hand-off
            const th = -Math.PI / 2 + u * Math.PI * 2;
            const ox = cx + Math.cos(th) * 230, oy = cy + Math.sin(th) * 230;
            x = mix(x, ox, toOrb);
            y = mix(y, oy, toOrb);
            i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        }
      }}
    />
  );
};
