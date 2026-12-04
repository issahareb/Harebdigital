const { chromium } = require('playwright');
(async () => {
  const times = process.argv.slice(2).map(Number);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto('http://localhost:8765/index.html?render'); await p.waitForFunction(() => window.ready, null, { timeout: 20000 });
  const c = await p.$('canvas');
  for (const t of times) { await p.evaluate(t => renderAt(t), t); await c.screenshot({ path: `${process.env.OUT||"snaps"}/f${t.toFixed(2)}.png` }); }
  console.log(errs.join('\n') || 'ok'); await b.close();
})();
