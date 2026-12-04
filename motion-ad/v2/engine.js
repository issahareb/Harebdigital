/* Hareb Digital – Motion Ad (9:16, 25 s)
   Every element is built from contours so that words, symbols and image
   frames morph continuously into each other. One lime dot runs through
   the whole film. Deterministic: renderAt(t) draws exactly one frame. */

const W = 1080, H = 1920, CX = 540, CY = 960;
const C = {
  paper: '#f3f1eb', ink: '#20211e', muted: '#62645c', card: '#fbfaf5',
  lime: '#a9cf00', limeDark: '#d6f20c', dark: '#151613',
};
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const off = document.createElement('canvas'); off.width = W; off.height = H;
const oc = off.getContext('2d');

/* ---------- math ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eio5 = x => x < .5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2;
const eOut = x => 1 - Math.pow(1 - x, 3);
const eIn = x => x * x * x;
const eBack = x => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, t) => { // hex colors
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`;
};
const lp = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];

/* ---------- rings ---------- */
const N = 220;
function area(r) { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
function centroid(r) { let x = 0, y = 0; for (const p of r) { x += p[0]; y += p[1]; } return [x / r.length, y / r.length]; }
function orient(r) { return area(r) < 0 ? r.slice().reverse() : r; }
function resample(pts, n = N) {
  const m = pts.length, d = [0];
  for (let i = 1; i <= m; i++) { const a = pts[i - 1], b = pts[i % m]; d.push(d[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const L = d[m];
  if (L < 1e-6) return Array.from({ length: n }, () => [pts[0][0], pts[0][1]]);
  const out = []; let j = 0;
  for (let k = 0; k < n; k++) {
    const s = k / n * L; while (d[j + 1] < s) j++;
    const a = pts[j], b = pts[(j + 1) % m], sl = d[j + 1] - d[j], u = sl > 0 ? (s - d[j]) / sl : 0;
    out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
  }
  return out;
}
function pip(p, r) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function rrect(x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2)); const pts = [], s = 14;
  const cs = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
  for (const [cx, cy, a0] of cs) for (let k = 0; k <= s; k++) { const a = a0 + k / s * Math.PI / 2; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return pts;
}
function circle(cx, cy, r, n = 64) { return Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }); }
function thickLine(pts, w) {
  const L = [], R = [], hw = w / 2;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty); tx /= tl; ty /= tl;
    let nx = -ty, ny = tx, m = hw;
    if (i > 0 && i < pts.length - 1) { const sx = pts[i][0] - a[0], sy = pts[i][1] - a[1], sl = Math.hypot(sx, sy); const dn = (-sy / sl) * nx + (sx / sl) * ny; m = hw / Math.max(.3, dn); }
    L.push([p[0] + nx * m, p[1] + ny * m]); R.push([p[0] - nx * m, p[1] - ny * m]);
  }
  return L.concat(R.reverse());
}
function poly(pts) { return pts; }
const shape = (...rings) => ({ rings: rings.map(([pts, d]) => ({ pts, d })) });

/* ---------- text -> rings (opentype) ---------- */
let FONT;
function pathRings(cmds) {
  const rings = []; let cur = null, px = 0, py = 0;
  const close = () => { if (cur && cur.length > 2) rings.push(cur); cur = null; };
  for (const c of cmds) {
    if (c.type === 'M') { close(); cur = [[c.x, c.y]]; px = c.x; py = c.y; }
    else if (c.type === 'L') { cur.push([c.x, c.y]); px = c.x; py = c.y; }
    else if (c.type === 'Q') { for (let k = 1; k <= 8; k++) { const t = k / 8, u = 1 - t; cur.push([u * u * px + 2 * u * t * c.x1 + t * t * c.x, u * u * py + 2 * u * t * c.y1 + t * t * c.y]); } px = c.x; py = c.y; }
    else if (c.type === 'C') { for (let k = 1; k <= 10; k++) { const t = k / 10, u = 1 - t; cur.push([u ** 3 * px + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t ** 3 * c.x, u ** 3 * py + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t ** 3 * c.y]); } px = c.x; py = c.y; }
    else if (c.type === 'Z') close();
  }
  close();
  return rings.map(r => { const a = r[0], b = r[r.length - 1]; return Math.hypot(a[0] - b[0], a[1] - b[1]) < .01 ? r.slice(0, -1) : r; });
}
function glyphRings(cmds) {
  const rings = pathRings(cmds);
  return rings.map((r, i) => { let c = 0; for (let j = 0; j < rings.length; j++) if (j !== i && pip(r[0], rings[j])) c++; return { pts: r, d: c }; });
}
function wordSize(str, maxW, maxS) { const a = FONT.getAdvanceWidth(str, 1); return Math.min(maxS, maxW / (a + .045 + .17)); }
function textShape(str, size, cx = CX, cy = CY) {
  const adv = FONT.getAdvanceWidth(str, size);
  const capH = FONT.tables.os2.sCapHeight / FONT.unitsPerEm * size;
  const pr = size * .085, gap = size * .045, total = adv + gap + 2 * pr;
  const x0 = cx - total / 2, base = cy + capH / 2;
  const rings = [];
  for (const gp of FONT.getPaths(str, x0, base, size)) rings.push(...glyphRings(gp.commands));
  return { rings, period: [x0 + adv + gap + pr, base - pr], pr };
}

/* ---------- morph engine ---------- */
function bbox(S) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const r of S.rings) for (const p of r.pts) { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); } return { cx: (a + c) / 2, cy: (b + d) / 2, s: Math.max(c - a, d - b, 1) }; }
function rms(r, c) { let s = 0; for (const p of r) s += (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; return Math.sqrt(s / r.length); }
function align(ra, rb) {
  const n = ra.length, ca = centroid(ra), cb = centroid(rb), sa = rms(ra, ca) || 1, sb = rms(rb, cb) || 1;
  let best = 0, bv = Infinity;
  for (let k = 0; k < n; k += 2) {
    let s = 0;
    for (let i = 0; i < n; i += 4) { const p = ra[i], q = rb[(i + k) % n]; const dx = (p[0] - ca[0]) / sa - (q[0] - cb[0]) / sb, dy = (p[1] - ca[1]) / sa - (q[1] - cb[1]) / sb; s += dx * dx + dy * dy; }
    if (s < bv) { bv = s; best = k; }
  }
  return rb.map((_, i) => rb[(i + best) % n]);
}
const degen = c => Array.from({ length: N }, () => [c[0], c[1]]);
function prepMorph(A, B, stagger = .28) {
  const pairs = [], bbA = bbox(A), bbB = bbox(B);
  const depths = new Set([...A.rings, ...B.rings].map(r => r.d));
  for (const d of depths) {
    const a = A.rings.filter(r => r.d === d).map(r => resample(orient(r.pts)));
    const b = B.rings.filter(r => r.d === d).map(r => resample(orient(r.pts)));
    const ca = a.map(centroid), cb = b.map(centroid);
    const pair = (ra, rb) => pairs.push({ a: ra, b: align(ra, rb), d });
    if (!a.length) { b.forEach((rb, j) => pair(degen(cb[j]), rb)); continue; }
    if (!b.length) { a.forEach((ra, i) => pairs.push({ a: ra, b: degen(ca[i]), d })); continue; }
    const na = ca.map(c => [(c[0] - bbA.cx) / bbA.s, (c[1] - bbA.cy) / bbA.s]);
    const nb = cb.map(c => [(c[0] - bbB.cx) / bbB.s, (c[1] - bbB.cy) / bbB.s]);
    const near = (p, list) => { let bi = 0, bv = Infinity; list.forEach((q, i) => { const v = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (v < bv) { bv = v; bi = i; } }); return bi; };
    const used = new Set();
    a.forEach((ra, i) => { const j = near(na[i], nb); used.add(j); pair(ra, b[j]); });
    b.forEach((rb, j) => { if (!used.has(j)) pair(a[near(nb[j], na)], rb); });
  }
  const xs = pairs.map(p => (centroid(p.a)[0] + centroid(p.b)[0]) / 2);
  const mn = Math.min(...xs), mx = Math.max(...xs);
  pairs.forEach((p, i) => p.dl = mx - mn > 1 ? (xs[i] - mn) / (mx - mn) : 0);
  return { pairs, stagger };
}
function morphRings(M, t, ease = eio5) {
  return M.pairs.map(p => {
    const u = ease(clamp((t - p.dl * M.stagger) / (1 - M.stagger)));
    return { d: p.d, pts: p.a.map((q, i) => [q[0] + (p.b[i][0] - q[0]) * u, q[1] + (p.b[i][1] - q[1]) * u]) };
  });
}
/* draw rings with nested depth: even depth fills, odd depth cuts out */
function fillRings(rings, color, alpha = 1) {
  if (alpha <= 0) return;
  const m = ctx.getTransform();
  oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); oc.setTransform(m);
  const maxD = Math.max(0, ...rings.map(r => r.d));
  for (let d = 0; d <= maxD; d++) {
    oc.beginPath();
    for (const r of rings) if (r.d === d) { oc.moveTo(r.pts[0][0], r.pts[0][1]); for (let i = 1; i < r.pts.length; i++) oc.lineTo(r.pts[i][0], r.pts[i][1]); oc.closePath(); }
    oc.globalCompositeOperation = d % 2 ? 'destination-out' : 'source-over';
    oc.fillStyle = color; oc.fill('nonzero');
  }
  oc.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha; ctx.drawImage(off, 0, 0); ctx.restore();
}
function dot(x, y, r, color, alpha = 1, sx = 1, sy = 1) {
  if (alpha <= 0 || r <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, r * sx, r * sy, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

/* ---------- icons ---------- */
function browser(cx, cy, w, h, s, bar, r) {
  const x = cx - w / 2, y = cy - h / 2, dr = bar * .16;
  const content = { x: x + s, y: y + bar, w: w - 2 * s, h: h - bar - s, r: Math.max(2, r - s) };
  const S = shape([rrect(x, y, w, h, r), 0], [rrect(content.x, content.y, content.w, content.h, content.r), 1]);
  const dots = [0, 1, 2].map(i => [x + s + bar * .5 + i * bar * .46, y + bar / 2 + s * .15]);
  dots.forEach(p => S.rings.push({ pts: circle(p[0], p[1], dr, 40), d: 1 }));
  return { S, content, dot0: dots[0], dr };
}
const BR_ICON = [CX, CY, 440, 330, 28, 78, 44];
const BR_BIG = [CX, CY, 1000, 669, 14, 60, 30];
function envelope(cx, cy, w = 360, h = 250) {
  const x = cx - w / 2, y = cy - h / 2, b = 24;
  const tip = [cx, y + h * .6];
  const S = shape([rrect(x, y, w, h, 34), 0], [rrect(x + b, y + b, w - 2 * b, h - 2 * b, 14), 1],
    [thickLine([[x + b + 4, y + b + 2], tip, [x + w - b - 4, y + b + 2]], 24), 2]);
  return { S, tip };
}
function calendar(cx, cy, s = 330) {
  const w = s, h = s * .88, x = cx - w / 2, y = cy - h / 2 + s * .04, hb = s * .25, b = 24, tw = s * .085;
  const S = shape([rrect(x, y, w, h, 40), 0], [rrect(x + b, y + hb, w - 2 * b, h - hb - b, 14), 1],
    [rrect(cx - s * .22 - tw / 2, y - s * .09, tw, s * .21, tw / 2), 0], [rrect(cx + s * .22 - tw / 2, y - s * .09, tw, s * .21, tw / 2), 0]);
  const ck = { rings: [{ pts: thickLine([[cx - s * .17, cy + s * .1], [cx - s * .045, cy + s * .22], [cx + s * .19, cy - s * .03]], s * .075), d: 0 }] };
  return { S, ck };
}
function playTile(cx, cy) {
  const w = 340, h = 250, tri = [[cx - 42, cy - 62], [cx + 66, cy + 2], [cx - 42, cy + 66]].map(p => [p[0] + 6, p[1] - 2]);
  const c = centroid(tri);
  const S = shape([rrect(cx - w / 2, cy - h / 2, w, h, 66), 0], [tri, 1]);
  const lime = { rings: [{ pts: tri.map(p => lp(c, p, .66)), d: 0 }] };
  return { S, lime };
}
function phone(cx, cy, w, h, s, r, isl = 1) {
  const x = cx - w / 2, y = cy - h / 2;
  const screen = { x: x + s, y: y + s, w: w - 2 * s, h: h - 2 * s, r: Math.max(4, r - s) };
  const iw = w * .27 * isl, ih = Math.max(10, w * .055);
  const S = shape([rrect(x, y, w, h, r), 0], [rrect(screen.x, screen.y, screen.w, screen.h, screen.r), 1], [rrect(cx - iw / 2, screen.y + ih * .8, iw, ih, ih / 2), 2]);
  return { S, screen };
}



/* path helpers */
function catmull(P, steps) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(P[P.length - 1]);
  return out;
}
function samplePath(pts) { const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, d, L: d[d.length - 1] }; }
function pathAt(P, u) {
  const s = clamp(u) * P.L; let j = 0; while (j < P.d.length - 2 && P.d[j + 1] < s) j++;
  const a = P.pts[j], b = P.pts[j + 1], k = (s - P.d[j]) / ((P.d[j + 1] - P.d[j]) || 1);
  return { x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k), ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
function nearestU(P, x, y) { let bi = 0, bv = Infinity; P.pts.forEach((p, i) => { const v = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (v < bv) { bv = v; bi = i; } }); return P.d[bi] / P.L; }
function strokePath(P, u0, u1) {
  if (u1 <= u0) return;
  const s0 = u0 * P.L, s1 = u1 * P.L; ctx.beginPath(); let started = false;
  for (let i = 0; i < P.pts.length; i++) {
    if (P.d[i] < s0) continue; if (P.d[i] > s1) break;
    const p = P.pts[i];
    if (!started) { const q = pathAt(P, u0); ctx.moveTo(q.x, q.y); started = true; }
    ctx.lineTo(p[0], p[1]);
  }
  const e = pathAt(P, u1); if (!started) { const q = pathAt(P, u0); ctx.moveTo(q.x, q.y); } ctx.lineTo(e.x, e.y); ctx.stroke();
}

/* ---------- logo ---------- */
function buildLogo() {
  const stem = rrect(52, 145, 108, 322, 0);
  const arch = []; // top-left square, big rounded top-right
  arch.push([175, 222]); const R = 125;
  for (let k = 0; k <= 20; k++) { const a = -Math.PI / 2 + k / 20 * Math.PI / 2; arch.push([360 - R + R * Math.cos(a), 222 + R + R * Math.sin(a)]); }
  arch.push([360, 467], [175, 467]);
  const line = samplePath([...(() => { const o = []; for (let k = 0; k <= 16; k++) { const a = Math.PI - k / 16 * Math.PI / 2; o.push([152 + 100 * Math.cos(a), 228 + 100 * Math.sin(a)]); } return o; })(),
    ...(() => { const o = []; for (let k = 0; k <= 12; k++) { const a = -Math.PI / 2 + k / 12 * Math.PI / 2; o.push([196 + 55 * Math.cos(a), 383 + 55 * Math.sin(a)]); } return o; })(),
    [251, 467]]);
  const size = 1455 / FONT.getAdvanceWidth('hareb digital', 1);
  const glyphs = FONT.getPaths('hareb digital', 415, 450, size).map(gp => {
    const rings = glyphRings(gp.commands); if (!rings.length) return null;
    let a = 1e9, b = -1e9; rings.forEach(r => r.pts.forEach(p => { a = Math.min(a, p[0]); b = Math.max(b, p[0]); }));
    return { rings, x0: a, x1: b };
  }).filter(Boolean);
  return { stem, arch, line, glyphs, base: 450, period: [1918, 425], pr: 31 };
}

/* ---------- per-char rolling label ---------- */
function roll(text, x, y, tIn, tOut, t, font, color, spacing = 0, align = 'center', stag = .022, dist = 46) {
  if (t < tIn - .01 || t > tOut + .6 + text.length * stag) return;
  ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
  const ws = [...text].map(ch => ctx.measureText(ch).width + spacing);
  const tw = ws.reduce((a, b) => a + b, 0) - spacing;
  let cx = align === 'center' ? x - tw / 2 : x;
  const lh = parseFloat(font.match(/(\d+)px/)[1]) * 1.25;
  ctx.beginPath(); ctx.rect(cx - 20, y - lh, tw + 40, lh * 1.35); ctx.clip();
  [...text].forEach((ch, i) => {
    const a = eOut(seg(t, tIn + i * stag, tIn + i * stag + .45)), b = eIn(seg(t, tOut + i * stag, tOut + i * stag + .35));
    ctx.globalAlpha = a * (1 - b);
    ctx.fillText(ch, cx, y + (1 - a) * dist - b * dist);
    cx += ws[i];
  });
  ctx.restore();
}

/* ---------- frame ---------- */
let NOISE;
function makeNoise() {
  NOISE = document.createElement('canvas'); NOISE.width = 540; NOISE.height = 960;
  const g = NOISE.getContext('2d'), d = g.createImageData(540, 960);
  let s = 1234567; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < d.data.length; i += 4) { const v = rnd() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0);
}
