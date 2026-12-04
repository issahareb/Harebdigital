/* Hareb Digital – Motion Ad v2 (9:16, 15,45 s, 140 BPM)
   Schnitt auf den Beat: Jede Phrase (8 Schläge) beginnt mit einem Bass-Einschlag,
   davor eine kurze Pause, in der alles in den Punkt zurückgesaugt wird. */

const IMG = {};
const BTN = { x: 238, y: 598, w: 844, h: 52 };
function toScreen(cam, x, y) { return [(x - cam.fx) * cam.s + CX, (y - cam.fy) * cam.s + CY]; }
const DURATION = 15.45;
const BEAT = 60 / 140;
const PH = [0, 8 * BEAT, 16 * BEAT, 24 * BEAT];       // 0, 3.43, 6.86, 10.29
const bt = (p, k) => PH[p] + k * BEAT;
const HITS = PH.slice();
const BEATS = [];
for (let p = 0; p < 3; p++) for (let k = 0; k < 7; k++) BEATS.push(bt(p, k));
for (let k = 0; k < 10; k++) BEATS.push(bt(3, k));
const K = { dark: '#121311', paper: '#f3f1eb', ink: '#1c1d1a', lime: '#d6f20c', limeP: '#a9cf00' };

/* morph window that lands on a beat */
const mt = (t, b, pre = .09, post = .21) => seg(t, b - pre, b + post);

/* ---------- geometry ---------- */
let G2 = {};
function textShape2(str, size, cx = CX, cy = CY, period = true) {
  const adv = FONT.getAdvanceWidth(str, size);
  const capH = FONT.tables.os2.sCapHeight / FONT.unitsPerEm * size;
  const pr = size * .085, gap = size * .045, total = adv + (period ? gap + 2 * pr : 0);
  const x0 = cx - total / 2, base = cy + capH / 2, rings = [];
  for (const gp of FONT.getPaths(str, x0, base, size)) rings.push(...glyphRings(gp.commands));
  return { rings, period: [x0 + adv + gap + pr, base - pr], pr, x0, base, adv };
}
const circ = (x, y, r) => shape([circle(x, y, r), 0]);
const BR_IC = [CX, CY, 520, 390, 30, 92, 50];
const BR_BG = [CX, CY, 1000, 669, 14, 60, 30];
const PHONE = [CX, CY, 560, 1140, 16, 84, 1];
const INS = { w: 820, h: 1467, nx: 410, ny: 1035, nw: 250 }; // "1.322.523 – Erreichte Konten"

function build2() {
  const sz = s => wordSize(s, 960, 400);
  G2.idee = textShape2('Idee', sz('Idee'));
  G2.anfrage = textShape2('Anfrage', sz('Anfrage'));
  G2.termin = textShape2('Termin', sz('Termin'));
  G2.mio = textShape2('1,3 Mio', sz('1,3 Mio'), CX, CY - 40);
  G2.br = browser(...BR_IC);
  const big = browser(...BR_BG); G2.big = big;
  const k = big.content.w / 1320; G2.k = k;
  G2.btn = { x: big.content.x + BTN.x * k, y: big.content.y + BTN.y * k, w: BTN.w * k, h: BTN.h * k };
  G2.cam = { fx: G2.btn.x + G2.btn.w / 2, fy: G2.btn.y + G2.btn.h / 2, s: 940 / G2.btn.w };
  const a = toScreen(G2.cam, G2.btn.x, G2.btn.y), b = toScreen(G2.cam, G2.btn.x + G2.btn.w, G2.btn.y + G2.btn.h);
  G2.btnS = { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] };
  G2.env = envelope(CX, CY, 420, 292);
  G2.cal = calendar(CX, CY, 380);
  G2.phone = phone(...PHONE);
  // insights number in the phone and after the zoom
  const sc = G2.phone.screen, ik = sc.h / INS.h;     // cover by height
  G2.ins = { k: ik, x: CX - INS.w * ik / 2, y: sc.y };
  const nW = INS.nw * ik;                             // number width on screen inside the phone
  G2.numScreen0 = [CX, G2.ins.y + INS.ny * ik];
  G2.zoom = 900 / nW;
  const nsz = 900 / FONT.getAdvanceWidth('1.322.523', 1);
  G2.num = textShape2('1.322.523', nsz, CX, CY, false);
  G2.mark = [CX + 900 / 2 + 46, CY + 4];             // lime marker right of the number (screen, after zoom)

  const D = (x, y, r) => circ(x, y, r);
  G2.m = {
    dotIdee: prepMorph(D(CX, CY, 70), G2.idee, .3),
    ideeBr: prepMorph(G2.idee, G2.br.S, .25),
    btnDot: prepMorph(shape([rrect(G2.btnS.x, G2.btnS.y, G2.btnS.w, G2.btnS.h, G2.btnS.h * .5), 0]), D(CX, CY, 34), 0),
    dotAnf: prepMorph(D(CX, CY, 34), G2.anfrage, .3),
    anfEnv: prepMorph(G2.anfrage, G2.env.S, .2),
    envCal: prepMorph(G2.env.S, G2.cal.S, .15),
    dotCk: prepMorph(D(G2.env.tip[0], G2.env.tip[1], 18), G2.cal.ck, 0),
    calTer: prepMorph(G2.cal.S, G2.termin, .25),
    ckPer: prepMorph(G2.cal.ck, D(...G2.termin.period, G2.termin.pr), 0),
    terDot: prepMorph(G2.termin, D(CX, CY, 34), .2),
    dotPhone: prepMorph(D(CX, CY, 34), G2.phone.S, 0),
    numMio: prepMorph(G2.num, G2.mio, .25),
    mioDot: prepMorph(G2.mio, D(CX, CY, 34), .2),
  };
  // travel path (world)
  const P = [[540, 960], [540, 1090], [230, 1330], [230, 1450], [540, 1680], [850, 1910], [850, 2030], [540, 2260], [540, 2380]];
  G2.path = samplePath(catmull(P, 24));
  G2.trav = [4.56, 5.56];
  const uAt = tt => eio(seg(tt, ...G2.trav));
  G2.nodes = [[bt(1, 3.6), 'Anfrage erkannt', 0], [bt(1, 4.6), 'Kunde zugeordnet', 1]].map(([tt, label, side]) => {
    const u = uAt(tt), p = pathAt(G2.path, u); return { u, x: p.x, y: p.y, label, side };
  });
  G2.L = buildLogo();
}

/* ---------- wumms: punch, shake, shockwave, flash, rgb split ---------- */
function lastBefore(list, t) { let r = -1; for (const b of list) if (b <= t) r = b; return r; }
function punch(t) {
  const h = lastBefore(HITS, t), b = lastBefore(BEATS, t);
  let s = 0;
  if (h >= 0) s += .085 * Math.exp(-(t - h) * 9);
  if (b >= 0) s += .028 * Math.exp(-(t - b) * 14);
  return s * (t > 14.7 ? 1 - seg(t, 14.7, 15.2) : 1);
}
function shake(t) {
  const h = lastBefore(HITS, t); if (h < 0) return [0, 0, 0];
  const d = Math.exp(-(t - h) * 11);
  return [18 * d * Math.sin(t * 97), 15 * d * Math.cos(t * 83), .014 * d * Math.sin(t * 61)];
}
const tmpA = document.createElement('canvas'); tmpA.width = W; tmpA.height = H; const ta = tmpA.getContext('2d');
const tmpB = document.createElement('canvas'); tmpB.width = W; tmpB.height = H; const tb = tmpB.getContext('2d');
function rgbSplit(px) {
  if (px < .5) return;
  ta.globalCompositeOperation = 'source-over'; ta.drawImage(cv, 0, 0); ta.globalCompositeOperation = 'multiply'; ta.fillStyle = '#ff0000'; ta.fillRect(0, 0, W, H);
  tb.globalCompositeOperation = 'source-over'; tb.drawImage(cv, 0, 0); tb.globalCompositeOperation = 'multiply'; tb.fillStyle = '#00ffff'; tb.fillRect(0, 0, W, H);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(tmpA, -px, 0); ctx.drawImage(tmpB, px, 0);
  ctx.globalCompositeOperation = 'source-over';
}
function shock(t, x, y, h, col) {
  const u = seg(t, h, h + .55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 1 - u; ctx.lineWidth = 26 * (1 - u) + 1;
  ctx.beginPath(); ctx.arc(x, y, 40 + eOut(u) * 980, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}

/* ---------- frame ---------- */
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // background with flood transitions from the dot
  const p = t < PH[1] ? 0 : t < PH[2] ? 1 : t < PH[3] ? 2 : 3;
  const bgNow = p === 1 ? K.paper : K.dark, bgPrev = p === 2 ? K.paper : K.dark;
  ctx.fillStyle = (p === 1 || p === 2) ? bgPrev : K.dark; ctx.fillRect(0, 0, W, H);
  if (p === 1 || p === 2) {
    const r = eOut(seg(t, PH[p] - .02, PH[p] + .3)) * 1200;
    ctx.fillStyle = bgNow; ctx.beginPath(); ctx.arc(CX, CY, r, 0, Math.PI * 2); ctx.fill();
  }
  // camera: punch + shake
  const s = 1 + punch(t), [sx, sy, rot] = shake(t);
  ctx.save(); ctx.translate(CX + sx, CY + sy); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-CX, -CY);
  if (p === 0) phrase1(t); else if (p === 1) phrase2(t); else if (p === 2) phrase3(t); else phrase4(t);
  ctx.restore();
  // shockwaves on the hits
  for (let i = 0; i < 4; i++) shock(t, CX, CY, HITS[i], i === 1 ? K.limeP : K.lime);
  // flash
  const h = lastBefore(HITS, t);
  if (h >= 0) { const f = Math.exp(-(t - h) * 22) * .22; if (f > .01) { ctx.fillStyle = `rgba(214,242,12,${f})`; ctx.fillRect(0, 0, W, H); } }
  // rgb split on the hits
  if (h >= 0) rgbSplit(14 * Math.exp(-(t - h) * 12));
  // grain
  ctx.save(); ctx.globalAlpha = .05; ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(NOISE, 0, 0, W, H); ctx.restore();
  const vg = ctx.createRadialGradient(CX, CY, 520, CX, CY, 1250);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}

/* PHRASE 1 – Idee → Browser → echte Websites → Button → Punkt */
function phrase1(t) {
  const FG = K.paper, L = K.lime;
  if (t < bt(0, 2) - .09) {
    const pop = eBack(seg(t, 0, .1));
    fillRings(morphRings(G2.m.dotIdee, seg(t, .03, .36)), FG);
    const u = eio5(seg(t, .03, .3));
    dot(...lp([CX, CY], G2.idee.period, u), lerp(70 * pop, G2.idee.pr, u), L);
    return;
  }
  if (t < bt(0, 3) - .09) {
    fillRings(morphRings(G2.m.ideeBr, mt(t, bt(0, 2))), FG);
    const u = eio5(mt(t, bt(0, 2), .05, .2));
    dot(...lp(G2.idee.period, G2.br.dot0, u), lerp(G2.idee.pr, G2.br.dr, u), L);
    return;
  }
  if (t < 3.05) {
    const g = eio5(mt(t, bt(0, 3)));
    const cu = eio5(seg(t, bt(0, 5) - .1, bt(0, 6) + .05));
    const cam = { fx: lerp(CX, G2.cam.fx, cu), fy: lerp(CY, G2.cam.fy, cu), s: lerp(1, G2.cam.s, cu) };
    const cl = eio5(seg(t, 2.8, 3.02));
    const pr = BR_IC.map((v, i) => lerp(v, BR_BG[i], g));
    const b = G2.btn;
    const fr = { x: lerp(pr[0] - pr[2] / 2, b.x, cl), y: lerp(pr[1] - pr[3] / 2, b.y, cl), w: lerp(pr[2], b.w, cl), h: lerp(pr[3], b.h, cl) };
    const br = browser(fr.x + fr.w / 2, fr.y + fr.h / 2, fr.w, fr.h, lerp(pr[4], 2, cl), lerp(pr[5], 2, cl), lerp(pr[6], b.h * .5, cl));
    ctx.save(); ctx.translate(CX, CY); ctx.scale(cam.s, cam.s); ctx.translate(-cam.fx, -cam.fy);
    const c = br.content, ia = eio(seg(t, 1.2, 1.42));
    if (ia > 0) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, c.r); ctx.clip(); ctx.globalAlpha = ia;
      const base = cl > 0 ? G2.big.content : c;
      const ch = base.w * 808 / 1320;                                  // one "page" height
      const slide = eio5(seg(t, bt(0, 4) - .12, bt(0, 4) + .2));         // TENSA scrolls away, taxi comes up
      const y0 = base.y - slide * ch;
      // TENSA (cover)
      const tw = Math.max(base.w, ch * 884 / 438), th = tw * 438 / 884;
      ctx.drawImage(IMG.tensa, base.x + (base.w - tw) / 2, y0 + (ch - th) / 2, tw, th);
      ctx.drawImage(IMG.taxi, base.x, y0 + ch, base.w, ch);
      ctx.restore();
      const fa = eio(seg(t, 2.86, 3.02));
      if (fa > 0) { ctx.save(); ctx.globalAlpha = fa; ctx.fillStyle = FG; ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, c.h / 2); ctx.fill(); ctx.restore(); }
    }
    fillRings(br.S.rings, FG);
    const dl = eio5(seg(t, 2.8, 3.02));
    dot(...lp(br.dot0, [b.x + b.w - b.h * .5, b.y + b.h / 2], dl), lerp(br.dr, b.h * .3, dl), L);
    ctx.restore();
    return;
  }
  // gap: the button is sucked into the dot, then the dot breathes in
  const u = eio5(seg(t, 3.05, 3.3));
  fillRings(morphRings(G2.m.btnDot, u), mix(K.paper, K.lime, u));
  const from = toScreen(G2.cam, G2.btn.x + G2.btn.w - G2.btn.h * .5, G2.btn.y + G2.btn.h / 2);
  const inh = 1 - .3 * eIn(seg(t, 3.22, 3.42));
  dot(...lp(from, [CX, CY], u), lerp(G2.btn.h * .3 * G2.cam.s, 34, u) * inh, L);
}

/* PHRASE 2 – Anfrage → Brief → Ablauf → Kalender → Termin */
function phrase2(t) {
  const FG = K.ink, L = K.limeP;
  if (t < bt(1, 2) - .09) {
    fillRings(morphRings(G2.m.dotAnf, seg(t, PH[1], PH[1] + .3)), FG);
    const u = eio5(seg(t, PH[1], PH[1] + .26));
    dot(...lp([CX, CY], G2.anfrage.period, u), lerp(34 * .7, G2.anfrage.pr, u), L);
    return;
  }
  if (t < G2.trav[0]) {
    fillRings(morphRings(G2.m.anfEnv, mt(t, bt(1, 2))), FG);
    const u = eio5(mt(t, bt(1, 2), .05, .2));
    dot(...lp(G2.anfrage.period, G2.env.tip, u), lerp(G2.anfrage.pr, 18, u), L);
    return;
  }
  if (t < G2.trav[1]) {
    const u = eio(seg(t, ...G2.trav)), pos = pathAt(G2.path, u), camY = pos.y - CY;
    ctx.save(); ctx.translate(0, -camY);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = L; ctx.lineWidth = 14;
    strokePath(G2.path, Math.max(0, u - .55), u);
    for (const n of G2.nodes) {
      const hit = seg(u, n.u - .02, n.u + .005), vis = seg(u, n.u - .25, n.u - .12);
      if (vis <= 0) continue;
      ctx.save(); ctx.globalAlpha = vis;
      ctx.fillStyle = K.paper; ctx.strokeStyle = L; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(n.x, n.y, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      dot(n.x, n.y, 16 * eBack(hit), L, vis);
      const pu = seg(u, n.u, n.u + .14);
      if (pu > 0 && pu < 1) { ctx.globalAlpha = vis * (1 - pu); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(n.x, n.y, 26 + pu * 110, 0, Math.PI * 2); ctx.stroke(); }
      const cp = eBack(seg(u, n.u - .01, n.u + .08));
      if (cp > 0) {
        ctx.globalAlpha = vis * clamp(cp); ctx.font = '800 38px Manrope';
        const tw = ctx.measureText(n.label).width, cw = tw + 104, ch = 86;
        const x0 = n.side === 0 ? n.x + 70 : n.x - 70 - cw, ax = n.side === 0 ? x0 : x0 + cw;
        ctx.translate(ax, n.y); ctx.scale(lerp(.5, 1, cp), lerp(.5, 1, cp)); ctx.translate(-ax, -n.y);
        ctx.fillStyle = K.ink; ctx.beginPath(); ctx.roundRect(x0, n.y - ch / 2, cw, ch, ch / 2); ctx.fill();
        dot(x0 + 42, n.y, 11, K.lime, ctx.globalAlpha);
        ctx.fillStyle = K.paper; ctx.textBaseline = 'middle'; ctx.fillText(n.label, x0 + 68, n.y + 2);
      }
      ctx.restore();
    }
    const sc = 1 - .42 * Math.pow(Math.sin(Math.PI * u), .6), ang = (pos.ang - Math.PI / 2) * .3 * Math.sin(Math.PI * u);
    ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(ang); ctx.scale(sc, sc); ctx.translate(-CX, -CY);
    fillRings(G2.env.S.rings, FG); dot(...G2.env.tip, 18, L);
    ctx.restore(); ctx.restore();
    return;
  }
  if (t < bt(1, 6) - .09) {
    fillRings(morphRings(G2.m.envCal, mt(t, bt(1, 5))), FG);
    fillRings(morphRings(G2.m.dotCk, mt(t, bt(1, 5), 0, .3)), L);
    return;
  }
  if (t < 6.28) {
    fillRings(morphRings(G2.m.calTer, mt(t, bt(1, 6))), FG);
    fillRings(morphRings(G2.m.ckPer, mt(t, bt(1, 6))), L);
    return;
  }
  const u = eio5(seg(t, 6.28, 6.58));
  fillRings(morphRings(G2.m.terDot, u), FG, 1 - seg(t, 6.5, 6.6));
  const inh = 1 - .3 * eIn(seg(t, 6.62, 6.85));
  dot(...lp(G2.termin.period, [CX, CY], u), lerp(G2.termin.pr, 34, u) * inh, mix(K.limeP, K.lime, seg(t, 6.5, 6.85)));
}

/* PHRASE 3 – Punkt → Smartphone → echte Insights → 1,3 Mio. */
function phrase3(t) {
  const FG = K.paper, L = K.lime;
  const zEnd = bt(2, 3) - .08;
  if (t < zEnd + .05) {
    const z = eio5(seg(t, bt(2, 1) + .05, zEnd));
    const scr = eio(seg(t, PH[2] + .3, zEnd));                       // scroll the insights up
    const ins = G2.ins, sc = G2.phone.screen;
    const n0 = G2.numScreen0;                                         // number centre before scrolling
    const scrollY = (n0[1] - CY) * scr;                               // bring the number to the centre
    const Z = lerp(1, G2.zoom, z);
    ctx.save(); ctx.translate(CX, CY); ctx.scale(Z, Z); ctx.translate(-CX, -CY);
    const mp = mt(t, PH[2], .03, .27);
    if (mp < 1) fillRings(morphRings(G2.m.dotPhone, mp), FG);
    else {
      const ia = eio(seg(t, PH[2] + .12, PH[2] + .32)), xf = 1 - eio(seg(t, zEnd - .12, zEnd + .02));
      ctx.save(); ctx.beginPath(); ctx.roundRect(sc.x, sc.y, sc.w, sc.h, sc.r); ctx.clip();
      ctx.fillStyle = '#000'; ctx.fillRect(sc.x, sc.y, sc.w, sc.h);
      ctx.globalAlpha = ia * xf; ctx.filter = 'invert(1) hue-rotate(180deg)';
      ctx.drawImage(IMG.ins, ins.x, ins.y - scrollY, INS.w * ins.k, INS.h * ins.k);
      ctx.filter = 'none'; ctx.restore();
      fillRings(G2.phone.S.rings, FG);
    }
    // lime marker rides next to the number
    const mk = [CX + (INS.nw * ins.k) / 2 + 46 / G2.zoom, n0[1] - scrollY + 4 / G2.zoom];
    const du = eio5(seg(t, PH[2] + .1, PH[2] + .4));
    dot(...lp([CX, CY], mk, du), lerp(34 * .7, 36 / G2.zoom, du), L);
    ctx.restore();
    // vector number fades in on top of the zoomed screenshot
    const va = eio(seg(t, zEnd - .12, zEnd + .02));
    if (va > 0) fillRings(G2.num.rings, FG, va);
    return;
  }
  if (t < 9.7) {
    fillRings(morphRings(G2.m.numMio, mt(t, bt(2, 3) + .12, .05, .25)), FG);
    const u = eio5(mt(t, bt(2, 3) + .12, .05, .25));
    dot(...lp(G2.mark, G2.mio.period, u), lerp(36, G2.mio.pr, u), L);
    roll('ERREICHTE KONTEN MIT EINEM BEITRAG', CX, CY + 250, bt(2, 4), 9.55, t, '800 34px Manrope', L, 3, 'center', .012, 40);
    return;
  }
  const u = eio5(seg(t, 9.72, 10.02));
  fillRings(morphRings(G2.m.mioDot, u), FG, 1 - seg(t, 9.95, 10.05));
  const inh = 1 - .3 * eIn(seg(t, 10.05, 10.28));
  dot(...lp(G2.mio.period, [CX, CY], u), lerp(G2.mio.pr, 34, u) * inh, L);
}

/* PHRASE 4 – Logo, Claim, CTA */
function phrase4(t) {
  const Lg = G2.L, LIME = K.lime, h0 = PH[3];
  const Z0 = 2.6, Zf = .5;
  const c = eio5(seg(t, h0 + .3, h0 + 1.3)), lc = eio5(seg(t, h0, h0 + .35));
  const cs = Z0 * Math.pow(Zf / Z0, c) * (1 + .03 * seg(t, h0 + 1.3, DURATION));
  const fx = lerp(lerp(52, 206, lc), 1001, c), fy = lerp(lerp(225, 306, lc), 320, c), oy = lerp(CY, 860, c);
  ctx.save(); ctx.translate(CX, oy); ctx.scale(cs, cs); ctx.translate(-fx, -fy);
  const rise = (pts, p) => pts.map(q => [q[0], 467 + (q[1] - 467) * p]);
  const p1 = eBack(seg(t, h0 + .08, h0 + .38)), p2 = eBack(seg(t, h0 + .16, h0 + .46));
  const hr = []; if (p1 > 0) hr.push({ pts: rise(Lg.stem, p1), d: 0 }); if (p2 > 0) hr.push({ pts: rise(Lg.arch, p2), d: 0 });
  if (hr.length) fillRings(hr, K.paper);
  const tr = eio5(seg(t, h0, h0 + .34));
  if (tr > 0) {
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    const w = Math.max(p1, p2, 0); if (w > 0) { ctx.strokeStyle = K.dark; ctx.lineWidth = 27 * Math.min(1, w); strokePath(Lg.line, 0, tr); }
    ctx.strokeStyle = LIME; ctx.lineWidth = 17; strokePath(Lg.line, 0, tr);
  }
  const run = seg(t, h0 + .36, h0 + 1.1), ru = eio(run), dx = lerp(251, Lg.period[0], ru);
  const wr = [];
  for (const g of Lg.glyphs) {
    const p = eBack(clamp((dx - g.x0 + 10) / (g.x1 - g.x0 + 110)));
    if (p > 0) for (const r of g.rings) wr.push({ d: r.d, pts: r.pts.map(q => [q[0], Lg.base + (q[1] - Lg.base) * p]) });
  }
  if (wr.length) fillRings(wr, K.paper);
  let d, r;
  if (t < h0 + .36) { const q = pathAt(Lg.line, tr); d = [q.x, q.y]; r = lerp(34 / Z0, 18, seg(t, h0, h0 + .1)); }
  else {
    const hop = seg(ru, .8, 1);
    d = [dx, lerp(lerp(467, 449, seg(ru, 0, .08)), Lg.period[1], eio(hop)) - 80 * Math.sin(Math.PI * hop)];
    r = lerp(18, Lg.pr, eio(seg(ru, .78, 1)));
    const tl = Math.min(260, dx - 251) * Math.sin(Math.PI * clamp(run * 1.1));
    if (tl > 2) { const gr = ctx.createLinearGradient(dx - tl, 0, dx, 0); gr.addColorStop(0, 'rgba(214,242,12,0)'); gr.addColorStop(1, 'rgba(214,242,12,0.6)'); ctx.fillStyle = gr; ctx.fillRect(dx - tl, d[1] - r * .55, tl, r * 1.1); }
  }
  dot(d[0], d[1], r, LIME);
  ctx.restore();

  // claim: one word per beat
  const words = ['Websites.', 'Abläufe.', 'Motion.'], f = '800 58px Manrope';
  ctx.save(); ctx.font = f; const ws = words.map(w => ctx.measureText(w).width), gap = 26;
  let x = CX - (ws.reduce((a, b) => a + b, 0) + gap * 2) / 2; ctx.restore();
  words.forEach((w, i) => { roll(w, x, 1090, bt(3, 3 + i) - .04, 99, t, f, i === 2 ? LIME : K.paper, 0, 'left', .018, 60); x += ws[i] + gap; });
  // CTA pill grows from a point on the beat
  const a = eBack(seg(t, bt(3, 6) - .05, bt(3, 6) + .2)), b = eio5(seg(t, bt(3, 6) + .05, bt(3, 6) + .35));
  if (a > 0) {
    const pw = lerp(0, 500, b), ph = 112, cy = 1480, r0 = ph / 2 * a;
    ctx.fillStyle = LIME; ctx.beginPath(); ctx.roundRect(CX - pw / 2 - r0, cy - r0, pw + 2 * r0, 2 * r0, r0); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(CX - pw / 2 - r0, cy - ph / 2, pw + 2 * r0, ph); ctx.clip();
    roll('Projekt anfragen', CX, cy + 15, bt(3, 6) + .2, 99, t, '800 44px Manrope', K.dark, 0, 'center', .016, 46);
    ctx.restore();
  }
  roll('hareb.digital', CX, 1620, bt(3, 7), 99, t, '700 40px Manrope', K.paper, 2, 'center', .02, 40);
}

/* motion blur */
const acc = document.createElement('canvas'); acc.width = W; acc.height = H; const ac = acc.getContext('2d');
function renderBlur(t, fps = 60, n = 5) {
  for (let i = 0; i < n; i++) { renderAt(clamp(t + (i / n - .5) * .6 / fps, 0, DURATION)); ac.globalAlpha = 1 / (i + 1); ac.drawImage(cv, 0, 0); }
  ac.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(acc, 0, 0);
}

async function boot() {
  for (const [w, u] of [['600', 'assets/manrope-latin-600-normal.woff'], ['700', 'assets/manrope-latin-700-normal.woff'], ['800', 'assets/manrope-latin-800-normal.woff']]) {
    const f = new FontFace('Manrope', `url(${u})`, { weight: w }); await f.load(); document.fonts.add(f);
  }
  FONT = opentype.parse(await (await fetch('assets/manrope-latin-800-normal.woff')).arrayBuffer());
  const load = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  IMG.taxi = await load('assets/taxibb.png'); IMG.tensa = await load('assets/tensa.webp'); IMG.ins = await load('assets/insights.webp');
  makeNoise(); build2();
  window.renderAt = renderAt; window.renderBlur = renderBlur; window.DURATION = DURATION; window.ready = true;
  if (location.search.includes('render')) { document.body.classList.add('render'); renderAt(0); return; }
  const au = new Audio('audio/music.m4a');
  const pp = document.getElementById('pp'), sc = document.getElementById('sc'), tt = document.getElementById('tt');
  sc.max = DURATION;
  let playing = false;
  pp.textContent = 'Play';
  pp.onclick = () => { playing = !playing; pp.textContent = playing ? 'Pause' : 'Play'; playing ? au.play() : au.pause(); };
  sc.oninput = () => { au.currentTime = +sc.value; renderAt(+sc.value); };
  const loop = () => { const tc = au.currentTime; if (playing) { sc.value = tc; tt.textContent = tc.toFixed(2); renderAt(tc); if (au.ended) { playing = false; pp.textContent = 'Play'; } } requestAnimationFrame(loop); };
  renderAt(0); requestAnimationFrame(loop);
}
boot();
