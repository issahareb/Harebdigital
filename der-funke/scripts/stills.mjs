// Usage: node scripts/stills.mjs <outDir> <scale> <frame> [frame...]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [outDir, scaleArg, ...frames] = process.argv.slice(2);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Main', chromiumOptions: {gl: 'swangle'}});
for (const fr of frames.map(Number)) {
  const t0 = Date.now();
  await renderStill({serveUrl, composition, frame: fr, output: path.join(outDir, `f${String(fr).padStart(4, '0')}.png`), scale: Number(scaleArg),
    chromiumOptions: {gl: 'swangle'}, timeoutInMilliseconds: 120000});
  console.log('frame', fr, Date.now() - t0, 'ms');
}
