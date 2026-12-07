/** Shapes shared between scenes (coordinates in 1080×1920 unless noted). */

export type Pt = [number, number];

/** Tool silhouette traced from clip-1 frame 280 (blade above the hand measured, handle estimated behind the hand). */
export const BLADE_F280: Pt[] = [
  [518, 418], [527, 440], [533, 460], [542, 500], [548, 520], [552, 540], [555, 580], [554, 620], [553, 660],
  [552, 700], [551, 760], [551, 790], [548, 830], [546, 900], [545, 960], [543, 1020], [540, 1070], [528, 1098],
  [505, 1106], [478, 1100], [460, 1080], [456, 1020], [457, 950], [458, 880], [459, 820], [459, 790], [460, 740],
  [461, 680], [462, 620], [462, 580], [464, 540], [471, 520], [478, 500], [486, 480], [495, 460], [504, 440], [512, 425],
];
export const BLADE_PIVOT: Pt = [507, 760];

/** Facets (inner ridge lines) of the knapped blade, for a sculpted glow. */
export const BLADE_RIDGES: Pt[][] = [
  [[518, 418], [505, 520], [500, 640], [497, 790]],
  [[518, 418], [530, 500], [534, 600], [528, 700]],
];

export const transformPts = (pts: Pt[], o: {pivot: Pt; scale: number; rot: number; tx: number; ty: number}): Pt[] => {
  const c = Math.cos(o.rot), s = Math.sin(o.rot);
  return pts.map(([x, y]) => {
    const dx = (x - o.pivot[0]) * o.scale, dy = (y - o.pivot[1]) * o.scale;
    return [dx * c - dy * s + o.tx, dx * s + dy * c + o.ty];
  });
};

export const polyPath = (pts: Pt[], close = true) =>
  pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('') + (close ? 'Z' : '');

/** Catmull-Rom → cubic Bézier path through points. */
export const smoothPath = (pts: Pt[], close = false, tension = 0.5) => {
  const n = pts.length;
  const get = (i: number) => (close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  const last = close ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) * tension) / 3, p1[1] + ((p2[1] - p0[1]) * tension) / 3];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) * tension) / 3, p2[1] - ((p3[1] - p1[1]) * tension) / 3];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + (close ? 'Z' : '');
};

export const circlePath = (cx: number, cy: number, r: number, n = 64) =>
  polyPath(Array.from({length: n}, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2 - Math.PI / 2), cy + r * Math.sin((i / n) * Math.PI * 2 - Math.PI / 2)] as Pt));

/** Human head profile facing LEFT, in a 400×600 box (origin top-left). Hand-drawn, generic. */
export const PROFILE_LEFT: Pt[] = [
  [300, 600], [292, 520], [300, 460], [326, 400], [342, 320], [338, 240], [312, 160], [262, 92], [190, 56], [120, 70],
  [82, 112], [66, 160], [62, 196], [52, 218], [58, 236], [44, 280], [26, 318], [20, 334], [34, 346], [52, 352],
  [46, 368], [56, 382], [48, 396], [60, 412], [60, 438], [74, 462], [116, 478], [160, 490], [182, 540], [190, 600],
];

/** Bust (head + shoulders) facing RIGHT, 520×760 box, for the mirror scene. */
export const BUST_RIGHT: Pt[] = (() => {
  const head = PROFILE_LEFT.map(([x, y]) => [400 - x + 60, y] as Pt); // mirror → faces right, shift
  const neckFront = head[head.length - 1]; // (270,600)
  const neckBack = head[0]; // (160,600)
  return [
    [neckBack[0] - 30, 660], [40, 700], [0, 760], [520, 760], [470, 690], [neckFront[0] + 40, 650],
    ...head.slice().reverse(), [neckBack[0] - 10, 630],
  ] as Pt[];
})();

/** Icosphere: returns unit vertices and unique edges for subdivision level 0..3. */
export const icosphere = (level: number) => {
  const t = (1 + Math.sqrt(5)) / 2;
  let v: number[][] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  });
  let f = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  for (let l = 0; l < level; l++) {
    const cache = new Map<string, number>();
    const mid = (a: number, b: number) => {
      const k = a < b ? `${a}_${b}` : `${b}_${a}`;
      const hit = cache.get(k);
      if (hit !== undefined) return hit;
      const m = [(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2];
      const len = Math.hypot(m[0], m[1], m[2]);
      v.push([m[0] / len, m[1] / len, m[2] / len]);
      cache.set(k, v.length - 1);
      return v.length - 1;
    };
    const nf: number[][] = [];
    for (const [a, b, c] of f) {
      const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    f = nf;
  }
  const es = new Set<string>();
  const edges: [number, number][] = [];
  for (const [a, b, c] of f) {
    for (const [p, q] of [[a, b], [b, c], [c, a]]) {
      const k = p < q ? `${p}_${q}` : `${q}_${p}`;
      if (!es.has(k)) {
        es.add(k);
        edges.push([p, q]);
      }
    }
  }
  return {v, edges};
};
export const ICO = [0, 1, 2, 3].map(icosphere);

export const rotY = (p: number[], a: number) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
export const rotX = (p: number[], a: number) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];

/** Fibonacci sphere points. */
export const fibSphere = (n: number) =>
  Array.from({length: n}, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(th) * r, y, Math.sin(th) * r];
  });

/** Archimedean spiral points around (cx,cy). */
export const spiralPts = (cx: number, cy: number, turns: number, rMax: number, n = 400): Pt[] =>
  Array.from({length: n}, (_, i) => {
    const t = i / (n - 1);
    const th = t * turns * Math.PI * 2;
    const r = 6 + t * rMax;
    return [cx + r * Math.cos(th), cy + r * Math.sin(th)];
  });

/** Sample n points inside a closed polygon (deterministic). */
export const sampleInside = (poly: Pt[], n: number, rand: () => number): Pt[] => {
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const inside = (x: number, y: number) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const out: Pt[] = [];
  let guard = 0;
  while (out.length < n && guard++ < n * 50) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0);
    if (inside(x, y)) out.push([x, y]);
  }
  return out;
};

/** Sample n points along a polyline (closed or open), evenly by arc length. */
export const sampleOutline = (poly: Pt[], n: number, close = true): Pt[] => {
  const pts = close ? [...poly, poly[0]] : poly;
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(d);
    total += d;
  }
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    let target = (k / n) * total, i = 0;
    while (i < seg.length - 1 && target > seg[i]) {
      target -= seg[i];
      i++;
    }
    const t = seg[i] ? target / seg[i] : 0;
    out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]);
  }
  return out;
};
