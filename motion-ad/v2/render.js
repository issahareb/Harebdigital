const { chromium } = require('playwright');
const { spawn } = require('child_process');
(async () => {
  const fps = 60, out = process.argv[2] || 'out.mp4';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8766/index.html?render'); await p.waitForFunction(() => window.ready, null, { timeout: 20000 });
  const total = await p.evaluate(() => DURATION) * fps;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-i', 'audio/music.m4a', '-map', '0:v', '-map', '1:a', '-c:a', 'copy', '-shortest', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const c = await p.$('canvas');
  for (let f = 0; f < total; f++) {
    await p.evaluate(([t, fps]) => renderBlur(t, fps), [f / fps, fps]);
    const buf = await c.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log('frame', f, '/', total);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log(errs.join('\n') || 'done'); await b.close();
})();
