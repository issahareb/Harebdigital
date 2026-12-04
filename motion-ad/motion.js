/* Hareb Digital – Motion Ad (9:16, 25 s)
   Every element is built from contours so that words, symbols and image
   frames morph continuously into each other. One lime dot runs through
   the whole film. Deterministic: renderAt(t) draws exactly one frame. */

const W = 1080, H = 1920, CX = 540, CY = 960, DURATION = 25;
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
const PH_SMALL = [CX, CY, 340, 640, 14, 62, 0];
const PH_BIG = [CX, CY, 560, 1140, 16, 84, 1];

/* ---------- assets ---------- */
const IMG = {};
const SPH = { x: 393, y: 298, r: 32, iw: 1200, ih: 670 }; // sphere inside social-1200.webp
const BTN = { x: 238, y: 598, w: 844, h: 52 };             // "Anfrage absenden" in taxibb.png (1320x808)

/* ---------- precomputed scene geometry ---------- */
let G = {};
function build() {
  const sI = wordSize('Idee', 820, 300), sA = wordSize('Anfrage', 880, 230), sT = wordSize('Termin', 860, 250);
  G.idee = textShape('Idee', sI);
  G.anfrage = textShape('Anfrage', sA);
  G.termin = textShape('Termin', sT);
  G.brIcon = browser(...BR_ICON);
  G.env = envelope(CX, CY);
  G.cal = calendar(CX, CY);
  G.play = playTile(CX, CY);
  G.phSmall = phone(...PH_SMALL);
  // browser big frame & button in world space
  const big = browser(...BR_BIG); G.brBig = big;
  const k = big.content.w / 1320; G.imgK = k;
  G.btnW = { x: big.content.x + BTN.x * k, y: big.content.y + BTN.y * k, w: BTN.w * k, h: BTN.h * k };
  G.camEnd = { fx: G.btnW.x + G.btnW.w / 2, fy: G.btnW.y + G.btnW.h / 2, s: 900 / G.btnW.w };
  const bs = toScreen(G.camEnd, G.btnW.x, G.btnW.y), be = toScreen(G.camEnd, G.btnW.x + G.btnW.w, G.btnW.y + G.btnW.h);
  G.btnS = { x: bs[0], y: bs[1], w: be[0] - bs[0], h: be[1] - bs[1] };
  G.btnShape = shape([rrect(G.btnS.x, G.btnS.y, G.btnS.w, G.btnS.h, G.btnS.h * .22), 0]);

  const dotSrc = shape([circle(CX, CY, 34), 0]);
  G.m = {
    dotIdee: prepMorph(dotSrc, G.idee, .35),
    ideeBr: prepMorph(G.idee, G.brIcon.S),
    btnAnf: prepMorph(G.btnShape, G.anfrage, .3),
    anfEnv: prepMorph(G.anfrage, G.env.S),
    envCal: prepMorph(G.env.S, G.cal.S, .2),
    limeCk: prepMorph(shape([circle(G.env.tip[0], G.env.tip[1], 16), 0]), G.cal.ck, 0),
    calTer: prepMorph(G.cal.S, G.termin),
    ckPer: prepMorph(G.cal.ck, shape([circle(G.termin.period[0], G.termin.period[1], G.termin.pr), 0]), 0),
    terPlay: prepMorph(G.termin, G.play.S),
    perTri: prepMorph(shape([circle(G.termin.period[0], G.termin.period[1], G.termin.pr), 0]), G.play.lime, 0),
    playPh: prepMorph(G.play.S, G.phSmall.S, .15),
    triCirc: prepMorph(G.play.lime, shape([circle(CX, CY, sphereR(G.phSmall.screen.h)), 0]), 0),
  };

  // travel path (world space)
  const P = [[540, 960], [540, 1140], [220, 1400], [220, 1580], [540, 1830], [860, 2080], [860, 2260], [540, 2500], [540, 2680]];
  G.path = samplePath(catmull(P, 24));
  G.nodes = [[220, 1490, 'Anfrage erkannt'], [860, 2170, 'Kunde zugeordnet']].map(([x, y, label]) => ({ x, y, label, u: nearestU(G.path, x, y) }));

  // logo (in logo units, from the brand mark, 2000 x 667)
  G.L = buildLogo();
}
function toScreen(cam, x, y) { return [(x - cam.fx) * cam.s + CX, (y - cam.fy) * cam.s + CY]; }
function sphereR(screenH) { return SPH.r * screenH / SPH.ih; }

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

function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);

  if (t < 19.2) {
    // gentle continuous breathing so the frame is never static
    const amp = .014 * (1 - seg(t, 18.4, 19.2));
    const b = 1 + amp * Math.sin(t * .85 - .4) + amp * .6 * (t / 19);
    ctx.save(); ctx.translate(CX, CY); ctx.scale(b, b); ctx.translate(-CX, -CY);
    paper(t);
    ctx.restore();
  }
  if (t >= 18.5) logoScene(t);

  // labels
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const lf = '700 30px Manrope';
  roll('01 — WEBSITE', CX, 1730, 4.3, 9.3, t, lf, C.muted, 4);
  roll('02 — ABLÄUFE', CX, 1730, 9.75, 14.9, t, lf, C.muted, 4);
  roll('03 — MOTION', CX, 1730, 15.9, 17.9, t, lf, C.muted, 4);

  // film grain + vignette
  ctx.save(); ctx.globalAlpha = .045; ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(NOISE, 0, 0, W, H); ctx.restore();
  const vg = ctx.createRadialGradient(CX, CY, 500, CX, CY, 1250);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}

function paper(t) {
  const L = C.lime;
  /* A: the dot drops in */
  if (t < .8) {
    const u = seg(t, 0, .62), y = lerp(-80, CY, eIn(u) * .2 + eio(u) * .8);
    const land = seg(t, .58, .8), sq = Math.sin(land * Math.PI) * .28;
    const st = u < 1 ? 1 + .35 * Math.sin(u * Math.PI) : 1;
    dot(CX, y, 34, L, 1, (1 + sq) / st, (1 - sq) * st);
    return;
  }
  /* B: dot -> "Idee." */
  if (t < 2.5) {
    fillRings(morphRings(G.m.dotIdee, seg(t, .8, 1.85)), C.ink);
    const u = eio(seg(t, .8, 1.6));
    dot(...lp([CX, CY], G.idee.period, u), lerp(34, G.idee.pr, u), L);
    return;
  }
  /* C: "Idee." -> browser symbol */
  if (t < 4.1) {
    fillRings(morphRings(G.m.ideeBr, seg(t, 2.5, 3.5)), C.ink);
    const u = eio(seg(t, 2.65, 3.45));
    dot(...lp(G.idee.period, G.brIcon.dot0, u), lerp(G.idee.pr, G.brIcon.dr, u), L);
    return;
  }
  /* D/E: browser grows -> website image -> camera to the button -> frame collapses onto the button */
  if (t < 7.9) {
    const g = eio5(seg(t, 4.1, 5.3));
    const cam = { fx: CX, fy: CY, s: 1 }, cu = eio(seg(t, 5.3, 7.0));
    cam.fx = lerp(CX, G.camEnd.fx, cu); cam.fy = lerp(CY, G.camEnd.fy, cu); cam.s = lerp(1, G.camEnd.s, cu);
    const cl = eio(seg(t, 7.0, 7.8));
    const b = G.btnW;
    let p = BR_ICON.map((v, i) => lerp(v, BR_BIG[i], g));
    // collapse: frame rect -> button rect
    const big = G.brBig;
    const fr = { x: lerp(p[0] - p[2] / 2, b.x, cl), y: lerp(p[1] - p[3] / 2, b.y - 0, cl), w: lerp(p[2], b.w, cl), h: lerp(p[3], b.h, cl) };
    const s = lerp(p[4], 2.5, cl), bar = lerp(p[5], 2.5, cl), r = lerp(p[6], b.h * .22, cl);
    const br = browser(fr.x + fr.w / 2, fr.y + fr.h / 2, fr.w, fr.h, s, bar, r);

    ctx.save(); ctx.translate(CX, CY); ctx.scale(cam.s, cam.s); ctx.translate(-cam.fx, -cam.fy);
    // image inside the content area
    const ia = eio(seg(t, 4.45, 5.35));
    if (ia > 0) {
      const c = br.content;
      ctx.save(); ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, c.r); ctx.clip();
      let ix, iy, iw;
      if (cl > 0) { ix = big.content.x; iy = big.content.y; iw = big.content.w; }
      else { iw = c.w; ix = c.x; iy = c.y + (c.h - iw * 808 / 1320) * 0 ; }
      const zoomIn = 1 + .06 * (1 - ia);
      ctx.globalAlpha = ia;
      ctx.translate(ix + iw / 2, iy + iw * 808 / 1320 / 2); ctx.scale(zoomIn, zoomIn);
      ctx.drawImage(IMG.taxi, -iw / 2, -iw * 808 / 1320 / 2, iw, iw * 808 / 1320);
      ctx.restore();
      // ink fill takes over the button
      const fa = eio(seg(t, 7.35, 7.85));
      if (fa > 0) { ctx.save(); ctx.globalAlpha = fa; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, r); ctx.fill(); ctx.restore(); }
    }
    fillRings(br.S.rings, C.ink);
    // lime dot rides the first browser dot, then slides to the button's right end
    const dl = eio(seg(t, 7.0, 7.75));
    const target = [b.x + b.w - b.h * .5, b.y + b.h / 2];
    dot(...lp(br.dot0, target, dl), lerp(br.dr, b.h * .28, dl), L);
    ctx.restore();
    return;
  }
  /* F: button -> "Anfrage." */
  if (t < 9.6) {
    fillRings(morphRings(G.m.btnAnf, seg(t, 7.9, 8.95)), C.ink);
    const from = toScreen(G.camEnd, G.btnW.x + G.btnW.w - G.btnW.h * .5, G.btnW.y + G.btnW.h / 2);
    const u = eio(seg(t, 7.95, 8.8));
    dot(...lp(from, G.anfrage.period, u), lerp(G.btnW.h * .28 * G.camEnd.s, G.anfrage.pr, u), L);
    return;
  }
  /* G: "Anfrage." -> envelope */
  if (t < 10.5) {
    fillRings(morphRings(G.m.anfEnv, seg(t, 9.6, 10.5)), C.ink);
    const u = eio(seg(t, 9.75, 10.45));
    dot(...lp(G.anfrage.period, G.env.tip, u), lerp(G.anfrage.pr, 16, u), L);
    return;
  }
  /* H: the envelope travels along the automation line */
  if (t < 13.0) {
    const u = eio(seg(t, 10.5, 12.9));
    const pos = pathAt(G.path, u);
    const camY = pos.y - CY;
    const tail = eio(seg(t, 12.2, 13.0)) * u;
    ctx.save(); ctx.translate(0, -camY);
    // line
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = L; ctx.lineWidth = 10;
    strokePath(G.path, tail, u);
    // nodes and chips
    for (const [i, n] of G.nodes.entries()) {
      const hit = seg(u, n.u - .025, n.u + .01), vis = seg(u, n.u - .2, n.u - .1) * (1 - seg(tail, n.u - .02, n.u + .03));
      if (vis <= 0) continue;
      ctx.save(); ctx.globalAlpha = vis;
      ctx.fillStyle = C.paper; ctx.strokeStyle = L; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(n.x, n.y, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      dot(n.x, n.y, 14 * eBack(hit), L, vis);
      // pulse ring
      const pr = seg(u, n.u, n.u + .12);
      if (pr > 0 && pr < 1) { ctx.globalAlpha = vis * (1 - pr); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(n.x, n.y, 22 + pr * 70, 0, Math.PI * 2); ctx.stroke(); }
      // chip
      const cp = eBack(seg(u, n.u - .005, n.u + .09));
      if (cp > 0) {
        ctx.globalAlpha = vis * clamp(cp);
        ctx.font = '700 32px Manrope';
        const tw = ctx.measureText(n.label).width, cw = tw + 96, ch = 74;
        const cx0 = i === 0 ? n.x + 70 : n.x - 70 - cw;
        ctx.translate(cx0 + (i === 0 ? 0 : cw), n.y); ctx.scale(lerp(.6, 1, cp), lerp(.6, 1, cp)); ctx.translate(-(cx0 + (i === 0 ? 0 : cw)), -n.y);
        ctx.shadowColor = 'rgba(32,33,30,0.12)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
        ctx.fillStyle = C.card; ctx.beginPath(); ctx.roundRect(cx0, n.y - ch / 2, cw, ch, ch / 2); ctx.fill();
        ctx.shadowColor = 'transparent';
        dot(cx0 + 38, n.y, 10, L, ctx.globalAlpha);
        ctx.fillStyle = C.ink; ctx.textBaseline = 'middle'; ctx.fillText(n.label, cx0 + 62, n.y + 2);
      }
      ctx.restore();
    }
    // envelope
    const sc = 1 - .36 * Math.pow(Math.sin(Math.PI * u), .7);
    const ang = (pos.ang - Math.PI / 2) * .22 * Math.sin(Math.PI * u);
    ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(ang); ctx.scale(sc, sc); ctx.translate(-CX, -CY);
    fillRings(G.env.S.rings, C.ink);
    dot(G.env.tip[0], G.env.tip[1], 16, L);
    ctx.restore();
    ctx.restore();
    return;
  }
  /* I: envelope -> calendar, dot -> check */
  if (t < 14.3) {
    fillRings(morphRings(G.m.envCal, seg(t, 13.0, 13.85)), C.ink);
    fillRings(morphRings(G.m.limeCk, seg(t, 13.25, 14.05)), L);
    return;
  }
  /* J: calendar -> "Termin.", check -> period */
  if (t < 15.8) {
    fillRings(morphRings(G.m.calTer, seg(t, 14.3, 15.25)), C.ink);
    fillRings(morphRings(G.m.ckPer, seg(t, 14.4, 15.15)), L);
    return;
  }
  /* K: "Termin." -> play tile */
  if (t < 16.6) {
    fillRings(morphRings(G.m.terPlay, seg(t, 15.8, 16.6)), C.ink);
    fillRings(morphRings(G.m.perTri, seg(t, 15.85, 16.6)), L);
    return;
  }
  /* L: play tile -> phone, triangle -> circle */
  if (t < 17.3) {
    fillRings(morphRings(G.m.playPh, seg(t, 16.6, 17.3)), C.ink);
    fillRings(morphRings(G.m.triCirc, seg(t, 16.6, 17.25)), L);
    return;
  }
  /* M: phone grows, the clip appears, camera dives into the sphere */
  {
    const g = eio5(seg(t, 17.3, 18.05));
    const p = PH_SMALL.map((v, i) => lerp(v, PH_BIG[i], g));
    const ph = phone(...p);
    const z = eio(seg(t, 17.95, 19.2)), zs = lerp(1, 2.5, z) * lerp(1, 1.0, z);
    ctx.save(); ctx.translate(CX, CY); ctx.scale(zs, zs); ctx.translate(-CX, -CY);
    const sc = ph.screen, k = sc.h / SPH.ih * (1 + .04 * (1 - seg(t, 17.3, 18.4)));
    const ia = eio(seg(t, 17.35, 17.95));
    ctx.save(); ctx.beginPath(); ctx.roundRect(sc.x, sc.y, sc.w, sc.h, sc.r); ctx.clip();
    ctx.globalAlpha = ia;
    ctx.drawImage(IMG.social, CX - SPH.x * k, CY - SPH.y * k, SPH.iw * k, SPH.ih * k);
    ctx.restore();
    fillRings(ph.S.rings, C.ink);
    const R = sphereR(sc.h);
    const la = 1 - eio(seg(t, 17.6, 18.0)) + eio(seg(t, 18.45, 18.75));
    const shrink = eio(seg(t, 18.7, 19.2));
    const rr = lerp(R, 36 / zs, shrink);
    dot(CX, CY, rr, mix(C.lime, C.limeDark, seg(t, 18.4, 19.0)), clamp(la));
    ctx.restore();
    // darkness rises from the photo
    const da = eio(seg(t, 18.45, 19.05));
    if (da > 0) {
      ctx.save(); ctx.globalAlpha = da; ctx.fillStyle = C.dark; ctx.fillRect(0, 0, W, H); ctx.restore();
      dot(CX, CY, rr * zs, mix(C.lime, C.limeDark, seg(t, 18.4, 19.0)), clamp(la));
    }
  }
}

function logoScene(t) {
  if (t < 19.2) return; // dark overlay already handled inside paper(); logo starts after
  ctx.fillStyle = C.dark; ctx.fillRect(0, 0, W, H);
  const Lg = G.L, LIME = C.limeDark;
  const Z0 = 2.0, Zf = .5;
  const c = eio(seg(t, 20.45, 22.25));
  const cs = Z0 * Math.pow(Zf / Z0, c) * (1 + .03 * seg(t, 22.2, 25));
  const fx = lerp(206, 1001, c), fy = lerp(306, 320, c), oy = lerp(CY, 880, c);
  const S = (x, y) => [(x - fx) * cs + CX, (y - fy) * cs + oy];
  ctx.save(); ctx.translate(CX, oy); ctx.scale(cs, cs); ctx.translate(-fx, -fy);

  // h blocks rise from the baseline
  const rise = (pts, p) => pts.map(q => [q[0], 467 + (q[1] - 467) * p]);
  const p1 = eBack(seg(t, 19.95, 20.65)), p2 = eBack(seg(t, 20.12, 20.85));
  const hr = []; if (p1 > 0) hr.push({ pts: rise(Lg.stem, p1), d: 0 }); if (p2 > 0) hr.push({ pts: rise(Lg.arch, p2), d: 0 });
  if (hr.length) fillRings(hr, C.paper);

  // lime line traced by the dot (with dark inlay edge)
  const tr = eio(seg(t, 19.7, 20.6));
  if (tr > 0) {
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    ctx.strokeStyle = C.dark; ctx.lineWidth = 27 * Math.max(p1, p2, 0); if (ctx.lineWidth > 0) strokePath(Lg.line, 0, tr);
    ctx.strokeStyle = LIME; ctx.lineWidth = 17; strokePath(Lg.line, 0, tr);
  }

  // wordmark letters rise as the dot passes
  const run = seg(t, 20.6, 22.0), ru = eio(run);
  const dx = lerp(251, Lg.period[0], ru);
  const wr = [];
  for (const g of Lg.glyphs) {
    const p = eBack(clamp((dx - g.x0 + 10) / (g.x1 - g.x0 + 140)));
    if (p <= 0) continue;
    for (const r of g.rings) wr.push({ d: r.d, pts: r.pts.map(q => [q[0], Lg.base + (q[1] - Lg.base) * p]) });
  }
  if (wr.length) fillRings(wr, C.paper);

  // the dot
  let d, r;
  if (t < 19.7) { // from the centre of the frame to the start of the line
    const u = eio(seg(t, 19.2, 19.7));
    const start = Lg.line.pts[0];
    const scr = lp([CX, CY], S(start[0], start[1]), u);
    d = [(scr[0] - CX) / cs + fx, (scr[1] - oy) / cs + fy]; r = 18;
  } else if (t < 20.6) { const q = pathAt(Lg.line, tr); d = [q.x, q.y]; r = 18; }
  else {
    const hop = seg(ru, .8, 1);
    d = [dx, lerp(lerp(467, 449, seg(ru, 0, .08)), Lg.period[1], eio(hop)) - 70 * Math.sin(Math.PI * hop)];
    r = lerp(18, Lg.pr, eio(seg(ru, .78, 1)));
    // speed trail
    const tl = Math.min(220, (dx - 251)) * Math.sin(Math.PI * clamp(run * 1.1));
    if (tl > 2) { const gr = ctx.createLinearGradient(dx - tl, 0, dx, 0); gr.addColorStop(0, 'rgba(214,242,12,0)'); gr.addColorStop(1, 'rgba(214,242,12,0.55)'); ctx.fillStyle = gr; ctx.fillRect(dx - tl, d[1] - r * .55, tl, r * 1.1); }
  }
  dot(d[0], d[1], r, LIME);
  ctx.restore();

  // sub line
  roll('Websites. Abläufe. Motion.', CX, 1150, 22.05, 99, t, '700 50px Manrope', C.paper, 0);
  roll('hareb.digital', CX, 1232, 22.4, 99, t, '600 40px Manrope', LIME, 1);
  // call to action: grows from a point into a pill
  const a = eOut(seg(t, 22.75, 23.25)), b = eio5(seg(t, 23.0, 23.7));
  if (a > 0) {
    const pw = lerp(0, 440, b), ph = 96, cy = 1560;
    const r0 = ph / 2 * eBack(a);
    ctx.fillStyle = LIME; ctx.beginPath(); ctx.roundRect(CX - pw / 2 - r0, cy - r0, pw + 2 * r0, 2 * r0, r0); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(CX - pw / 2, cy - ph / 2, pw, ph); ctx.clip();
    roll('Projekt anfragen', CX, cy + 13, 23.25, 99, t, '800 38px Manrope', C.dark, 0, 'center', .02, 40);
    ctx.restore();
  }
}

/* motion blur: average sub-frames across a 180° shutter */
const acc = document.createElement('canvas'); acc.width = W; acc.height = H; const ac = acc.getContext('2d');
function renderBlur(t, fps = 60, n = 5) {
  ac.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) {
    renderAt(Math.min(DURATION, t + (i / n - .5) * .5 / fps));
    ac.globalAlpha = 1 / (i + 1); ac.drawImage(cv, 0, 0);
  }
  ac.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(acc, 0, 0);
}

/* ---------- boot ---------- */
async function boot() {
  const fonts = [['600', 'assets/manrope-latin-600-normal.woff'], ['700', 'assets/manrope-latin-700-normal.woff'], ['800', 'assets/manrope-latin-800-normal.woff']];
  for (const [w, u] of fonts) { const f = new FontFace('Manrope', `url(${u})`, { weight: w }); await f.load(); document.fonts.add(f); }
  const buf = await (await fetch('assets/manrope-latin-800-normal.woff')).arrayBuffer();
  FONT = opentype.parse(buf);
  const load = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  IMG.taxi = await load('assets/taxibb.png');
  IMG.social = await load('assets/social-1200.webp');
  makeNoise();
  build();
  window.renderAt = renderAt; window.renderBlur = renderBlur; window.DURATION = DURATION; window.ready = true;
  if (location.search.includes('render')) { document.body.classList.add('render'); renderAt(0); return; }
  const pp = document.getElementById('pp'), sc = document.getElementById('sc'), tt = document.getElementById('tt');
  let playing = true, t0 = performance.now(), tc = 0;
  pp.onclick = () => { playing = !playing; pp.textContent = playing ? 'Pause' : 'Play'; t0 = performance.now() - tc * 1000; };
  sc.oninput = () => { tc = +sc.value; t0 = performance.now() - tc * 1000; renderAt(tc); tt.textContent = tc.toFixed(2); };
  const loop = now => { if (playing) { tc = ((now - t0) / 1000) % DURATION; sc.value = tc; tt.textContent = tc.toFixed(2); renderAt(tc); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
boot();
