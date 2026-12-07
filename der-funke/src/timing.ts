import raw from '../voice_timing.corrected.json';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type Word = {w: string; s: number; e: number; seg: number; idx: number};
export type Segment = {
  start: number;
  end: number;
  speaker: string;
  lang: string;
  text: string;
  subtitle_de?: string;
  words: Word[];
};

type RawSeg = Omit<Segment, 'words'> & {words: {w: string; s: number; e: number}[]};

let counter = 0;
export const SEGMENTS: Segment[] = (raw.segments as RawSeg[]).map((seg, si) => ({
  ...seg,
  words: seg.words.map((w) => ({...w, seg: si, idx: counter++})),
}));

export const WORDS: Word[] = SEGMENTS.flatMap((s) => s.words);

export const CLIP1_END_FRAME = 281; // first frame not belonging to clip 1 (frames 0–280)
export const VOICE_END: number = raw.voice_end;
export const VOICE_END_FRAME = Math.round(raw.voice_end * FPS);
// Video ends ~1.2 s after the last word (≤ 116.0 s per brief).
export const DURATION_FRAMES = 3480;

export const sec = (s: number) => Math.round(s * FPS);

const norm = (w: string) =>
  w.toLowerCase().replace(/[.,!?…"“”„:;]/g, '').replace(/^-/, '').trim();

/** Find the n-th (1-based) occurrence of a word. Matching ignores punctuation and case. */
export const findWord = (word: string, n = 1, after = 0): Word => {
  const target = norm(word);
  const hits = WORDS.filter((w) => norm(w.w) === target && w.s >= after);
  const hit = hits[n - 1];
  if (!hit) {
    throw new Error(`timing: word "${word}" #${n} (after ${after}s) not found`);
  }
  return hit;
};

/** Start frame of a word. */
export const wordFrame = (word: string, n = 1, after = 0) => sec(findWord(word, n, after).s);
/** End frame of a word. */
export const wordEndFrame = (word: string, n = 1, after = 0) => sec(findWord(word, n, after).e);

/** Segment by its first words, e.g. seg("Heute bricht"). */
export const segment = (startsWith: string): Segment => {
  const s = SEGMENTS.find((x) => x.text.startsWith(startsWith));
  if (!s) throw new Error(`timing: segment "${startsWith}" not found`);
  return s;
};

export const segStartFrame = (startsWith: string) => sec(segment(startsWith).start);
export const segEndFrame = (startsWith: string) => sec(segment(startsWith).end);

/** Speaker blocks (consecutive segments of the same speaker). */
export const speakerRange = (speaker: string) => {
  const segs = SEGMENTS.filter((s) => s.speaker === speaker);
  return {start: sec(segs[0].start), end: sec(segs[segs.length - 1].end)};
};
