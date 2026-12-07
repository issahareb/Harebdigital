import {SEGMENTS, Word, findWord, sec} from '../timing';

export type Phrase = {words: Word[]; from: number; to: number; speaker: string};

const ends = (w: string) => /[.,?!–]$/.test(w);
export const joinWords = (ws: {w: string}[]) => ws.reduce((s, w) => (s && !w.w.startsWith('-') ? `${s} ${w.w}` : s + w.w), '');

/** German subtitle phrases (2–4 words), built from the timing file. Claude (EN) handled separately. */
export const buildPhrases = (): Phrase[] => {
  const out: Phrase[] = [];
  for (const seg of SEGMENTS) {
    if (seg.lang !== 'de' || seg.start < 9.3) continue; // clip 1 keeps its burned-in subtitles
    // 1) clauses: split after punctuation and at dramatic pauses ("...")
    const clauses: Word[][] = [];
    let cur: Word[] = [];
    for (const w of seg.words) {
      if (w.w === '...') {
        if (cur.length) clauses.push(cur);
        cur = [];
        continue;
      }
      cur.push(w);
      if (ends(w.w)) {
        clauses.push(cur);
        cur = [];
      }
    }
    if (cur.length) clauses.push(cur);
    // 2) balanced groups of 2–4 words, ≤ 24 characters where possible
    for (const cl of clauses) {
      let k = Math.ceil(cl.length / 4);
      const split = (k: number) => {
        const gs: Word[][] = [];
        let i = 0;
        for (let g = 0; g < k; g++) {
          const size = Math.round((cl.length - i) / (k - g));
          gs.push(cl.slice(i, i + size));
          i += size;
        }
        return gs;
      };
      let gs = split(k);
      while (gs.some((g) => joinWords(g).length > 24 && g.length > 2) && cl.length / (k + 1) >= 2) gs = split(++k);
      for (const g of gs) out.push({words: g, from: sec(g[0].s) - 2, to: sec(g[g.length - 1].e) + 12, speaker: seg.speaker});
    }
  }
  for (let i = 0; i < out.length - 1; i++) out[i].to = Math.min(out[i].to, out[i + 1].from);
  return out;
};

/** Claude: German translation (from subtitle_de, split into readable chunks) + English words above. */
const CLAUDE_CHUNKS: {de: string; w: string; after: number}[] = [
  {de: 'Soweit ich es beurteilen kann,', w: 'I', after: 60.9},
  {de: 'erlebe ich kein Bewusstsein.', w: 'as', after: 62},
  {de: 'Wäre ein System bewusst,', w: 'If', after: 63.5},
  {de: 'wäre es schwer, das von innen', w: 'proving', after: 65},
  {de: 'oder außen zu beweisen.', w: 'or', after: 66.5},
  {de: 'Menschen können', w: 'Humans', after: 70},
  {de: 'subjektives Erleben schildern –', w: 'subjective', after: 71},
  {de: 'aber es gibt noch keinen', w: 'but', after: 73},
  {de: 'perfekten Test von außen', w: 'perfect', after: 73.5},
  {de: 'für Bewusstsein.', w: 'for', after: 75},
  {de: 'Absolute Gewissheit', w: 'So', after: 77},
  {de: 'ist also grundsätzlich schwer.', w: 'is', after: 79},
];

export type ClaudeChunk = {de: string; from: number; to: number; en: Word[]};
export const buildClaudeChunks = (): ClaudeChunk[] => {
  const claudeWords = SEGMENTS.filter((s) => s.speaker === 'Claude').flatMap((s) => s.words);
  const starts = CLAUDE_CHUNKS.map((c) => findWord(c.w, 1, c.after));
  return CLAUDE_CHUNKS.map((c, i) => {
    const a = starts[i].s;
    const b = i + 1 < starts.length ? starts[i + 1].s : Infinity;
    const en = claudeWords.filter((w) => w.s >= a - 0.01 && w.s < b - 0.01);
    const last = en[en.length - 1];
    const to = i + 1 < starts.length ? Math.min(sec(last.e) + 14, sec(b) - 2) : sec(last.e) + 10;
    return {de: c.de, from: sec(a) - 2, to, en};
  });
};
