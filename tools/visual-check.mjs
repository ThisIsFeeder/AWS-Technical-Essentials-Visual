// Visual check for lessons: opens every step of a lesson in English and Khmer, records console/page errors and
// any "undefined"/"NaN" text, checks connector geometry via window.__audit(), and saves one PNG per step.
//
// Usage (from the project root):
//   /usr/local/opt/node@22/bin/node tools/visual-check.mjs auto <lessonId[,id2,...]> <outDir> [langs=en,km] [theme=light]
//   or pass an already-running baseUrl instead of "auto", e.g. http://127.0.0.1:8090
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const [baseArg, idsArg, out, langsArg = 'en,km', theme = 'light'] = process.argv.slice(2);
if (!baseArg || !idsArg || !out) {
  console.error('usage: node tools/visual-check.mjs <baseUrl|auto> <lessonId[,id2,...]> <outDir> [langs] [theme]');
  process.exit(2);
}
const ids = idsArg.split(',').map(s => s.trim()).filter(Boolean);
mkdirSync(out, { recursive: true });

let srv = null;
let base = baseArg;
if (baseArg === 'auto') {
  const ROOT = resolve(import.meta.dirname, '..');
  const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown; charset=utf-8'
  };
  srv = createServer(async (req, res) => {
    try {
      const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let file = normalize(join(ROOT, p));
      if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('not found');
    }
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${srv.address().port}`;
}

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome', headless: true });
let bad = 0;
try {
  for (const lang of langsArg.split(',')) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme });
    const page = await ctx.newPage();
    await page.addInitScript(l => { try { localStorage.setItem('aws-lang', l); } catch {} }, lang);
    for (const id of ids) {
      const errors = [];
      const audits = [];
      const onPageErr = e => errors.push('pageerror: ' + e.message);
      const onCon = m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) errors.push('console: ' + m.text()); };
      page.on('pageerror', onPageErr);
      page.on('console', onCon);
      await page.goto(`${base}/#${id}-1`);
      await page.waitForFunction(() => window.__dbg, null, { timeout: 15000 });
      const steps = await page.evaluate(i => { const l = window.__dbg.L().find(x => x.id === i); return l ? l.steps.length : 0; }, id);
      if (!steps) {
        console.log(`${id} (${lang}): lesson not found`);
        bad++;
      } else {
        for (let n = 1; n <= steps; n++) {
          await page.evaluate(h => { location.hash = h; }, `${id}-${n}`);
          await page.waitForTimeout(650);
          const res = await page.evaluate(() => ({
            text: [...document.querySelectorAll('#step, #cap, #mets, #sv')].map(e => e.textContent).join(' '),
            audit: window.__audit ? window.__audit() : []
          }));
          if (/undefined|NaN|\[object/.test(res.text)) errors.push(`step ${n}: "undefined/NaN/[object" in rendered text`);
          if (res.audit.length) audits.push(`step ${n}: ${res.audit.join('; ')}`);
          await page.screenshot({ path: `${out}/${id}-${lang}-${theme}-${String(n).padStart(2, '0')}.png` });
        }
        console.log(`${id} (${lang} ${theme}): ${steps} steps, ${errors.length} problem(s), ${audits.length} audit note(s)`);
        errors.forEach(e => console.log('  - ' + e));
        audits.forEach(a => console.log('  * audit ' + a));
        bad += errors.length;
      }
      page.off('pageerror', onPageErr);
      page.off('console', onCon);
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  if (srv) srv.close();
}
console.log(`screenshots in ${out}`);
process.exit(bad ? 1 : 0);
