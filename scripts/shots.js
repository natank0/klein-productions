/* צילומי מסך לבדיקה ויזואלית (לא חלק מהאתר): node scripts/shots.js http://127.0.0.1:8080/ out-dir */
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const base = process.argv[2], out = process.argv[3] || 'shots';
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const [name, w, h] of [['phone', 390, 844], ['tablet', 820, 1180], ['desktop', 1440, 900]]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
    const p = await c.newPage();
    await p.goto(base, { waitUntil: 'networkidle' });
    await p.screenshot({ path: `${out}/${name}-top.jpg`, type: 'jpeg', quality: 70 });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(2500);
    await p.screenshot({ path: `${out}/${name}-full.jpg`, type: 'jpeg', quality: 60, fullPage: true });
    await c.close();
  }
  await browser.close();
})();
