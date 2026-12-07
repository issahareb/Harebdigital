import {continueRender, delayRender, staticFile} from 'remotion';
import fonts from '../data/fonts.json';

/** Fonts are served locally from public/fonts (no network at render time). Inter Tight + JetBrains Mono, upright only. */
export const FONT = 'Inter Tight';
export const MONO = 'JetBrains Mono';

if (typeof document !== 'undefined' && !(window as unknown as {__fontsLoading?: boolean}).__fontsLoading) {
  (window as unknown as {__fontsLoading?: boolean}).__fontsLoading = true;
  const handle = delayRender('Loading local fonts');
  Promise.all(
    (fonts as {family: string; weight: string; file: string; unicodeRange: string}[]).map((x) => {
      const ff = new FontFace(x.family, `url(${staticFile(`fonts/${x.file}`)}) format('woff2')`, {weight: x.weight, style: 'normal', unicodeRange: x.unicodeRange});
      document.fonts.add(ff);
      return ff.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
}

export const C = {
  bg: '#07080A',
  bg2: '#0E1116',
  spark: '#FF7A1A',
  sparkHot: '#FFD2A1',
  machine: '#3AA0FF',
  gemini: '#7C6BFF',
  geminiB: '#3B8BFF',
  chatgpt: '#8FF2E4',
  chatgptW: '#E8FBFF',
  claude: '#D97650',
  claudeD: '#9E4A2E',
  white: '#F4F1EC',
};

/** Layout (1080×1920). Safe zone: top 220, bottom 380, right 140. */
export const L = {
  cx: 540,
  cy: 820, // anchor of the spark / orb
  horizonY: 980,
  subY: 1344, // subtitle centre (70 %)
  heroY: 1370,
  labelY: 292,
  safeTop: 220,
  safeBottom: 1540,
  safeRight: 940,
};
