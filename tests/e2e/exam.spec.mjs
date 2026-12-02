// Course mock exam (#mock): tab navigation, start screen, answering, flags, map, finish confirmation, result,
// review, retry, best score, reload, time-up (Playwright clock), keyboard, pass boundary. EN and KM.
import { test, expect } from '@playwright/test';
import { hermetic } from './helpers.mjs';

async function boot(page, lang, hash = 'mock') {
  await hermetic(page);
  await page.clock.install();                              // the clock is ours: fastForward() moves the deadline
  await page.addInitScript(l => { try { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('k8s-lang', l); sessionStorage.setItem('seeded', '1'); } } catch {} }, lang);
  const bad = [];
  page.on('pageerror', e => bad.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') bad.push('console: ' + m.text()); });
  page.on('requestfailed', r => bad.push('failed: ' + r.url()));
  page.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  await page.goto('/#' + hash);
  await page.waitForFunction(() => window.__dbg);
  await page.evaluate(() => document.fonts.ready);
  return bad;
}
const exam = page => page.evaluate(() => window.COURSEEXAM);
const ui = (page, key, vars = {}) => page.evaluate(([k, v]) => {
  let s = window.TXT[window.K8S_LANG].ui[k]; for (const x in v) s = s.replace(`{${x}}`, v[x]); return s;
}, [key, vars]);
const start = async page => { await page.locator('#exStart').click(); await expect(page.locator('#exv .exo button')).toHaveCount(4); };
const curQ = page => page.evaluate(() => +document.querySelector('#exv').dataset.q);
const mapN = (page, cls) => page.locator(`#exv .exmap button.${cls}`);

/** Answers every question in order: the first `right` correctly, the rest wrongly; leaves the runner on the last one. */
async function run(page, right) {
  const Q = await exam(page);
  for (let pos = 0; pos < 40; pos++) {
    await expect(page.locator('#exv')).toHaveAttribute('data-i', String(pos));
    const q = Q.q[await curQ(page)], o = pos < right ? q.ok : (q.ok + 1) % 4;
    await page.locator(`#exv .exo button[data-o="${o}"]`).click();
    if (pos < 39) await page.locator('#exNext').click();
  }
}
const finishNow = async page => { await page.locator('#exFinish').click(); await page.locator('#exYes').click(); await expect(page.locator('#exv .exres')).toBeVisible(); };

for (const lang of ['en', 'km']) {
  test.describe(lang, () => {
    test('tabs: Learn, Creating Cloud Solutions, Mock exam and Certification path, Back returns', async ({ page }) => {
      const bad = await boot(page, lang, 'whatisaws-1');
      const tabs = page.locator('#tabs button');
      await expect(tabs).toHaveCount(4);
      await expect(tabs.nth(0)).toHaveAttribute('data-v', 'learn');
      await expect(tabs.nth(1)).toHaveAttribute('data-v', 'cloud');
      await expect(tabs.nth(2)).toHaveAttribute('data-v', 'mock');
      await expect(tabs.nth(3)).toHaveAttribute('data-v', 'certs');
      await expect(tabs.nth(0)).toHaveAttribute('aria-current', 'page');
      await expect(tabs.nth(2)).toContainText(await ui(page, 'tabMock'));
      expect(await tabs.evaluateAll(b => b.map(x => x.querySelector('svg').innerHTML)).then(a => new Set(a).size)).toBe(4);   // each tab has its own icon
      await tabs.nth(2).click();
      await expect(page).toHaveURL(/#mock$/);
      await expect(page.locator('#exv .exstart')).toBeVisible();
      await expect(tabs.nth(2)).toHaveAttribute('aria-current', 'page'); await expect(tabs.nth(0)).toHaveAttribute('aria-current', 'false');
      await expect(page.locator('#title')).toBeHidden();
      await tabs.nth(0).click();
      await expect(page).toHaveURL(/#whatisaws-1$/);
      await expect(page.locator('#exv')).toBeHidden(); await expect(page.locator('#title')).toBeVisible();
      await page.goBack();
      await expect(page).toHaveURL(/#mock$/); await expect(page.locator('#exv .exstart')).toBeVisible();
      await page.goBack();
      await expect(page.locator('#title')).toBeVisible();
      expect(bad).toEqual([]);
    });

    test('start screen: format, per-module counts, not-an-AWS-exam notice', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await exam(page), v = page.locator('#exv');
      await expect(v.locator('h1')).toHaveText(await ui(page, 'exTitle'));
      await expect(v.locator('.exfmt')).toContainText(await ui(page, 'exFmt', { n: 40, m: 60, p: 70 }));
      const rows = v.locator('.exmods li');
      await expect(rows).toHaveCount(7);
      for (const { m, n } of Q.modules) await expect(rows.nth(m)).toContainText(await ui(page, 'exQn', { n }));
      await expect(v.locator('.exnotice')).toContainText(await ui(page, 'exNotice'));
      await expect(v.locator('#exStart')).toBeVisible(); await expect(v.locator('#exContinue')).toHaveCount(0);
      expect(bad).toEqual([]);
    });

    test('answer, flag, jump with the map, finish dialog, result, review, retry, best score', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await exam(page);
      await start(page);
      await expect(page.locator('#exv .exprog')).toContainText(await ui(page, 'exQ', { i: 1, n: 40 }));
      await expect(page.locator('#ext')).toContainText(/(60:00|59:5\d)/);
      await expect(page.locator('#exv .exmap button')).toHaveCount(40);
      // answer question 1, flag it, move on
      const q0 = Q.q[await curQ(page)];
      await page.locator(`#exv .exo button[data-o="${q0.ok}"]`).click();
      await expect(page.locator(`#exv .exo button[data-o="${q0.ok}"]`)).toHaveAttribute('aria-checked', 'true');
      await expect(mapN(page, 'an')).toHaveCount(1);
      await page.locator('#exFlag').click();
      await expect(page.locator('#exFlag')).toHaveAttribute('aria-pressed', 'true');
      await expect(mapN(page, 'fl')).toHaveCount(1);
      await expect(page.locator('#exPrev')).toBeDisabled();
      await page.locator('#exNext').click();
      await expect(page.locator('#exv')).toHaveAttribute('data-i', '1');
      // jump to question 10 with the map and answer wrongly
      await page.locator('#exv .exmap button[data-g="9"]').click();
      await expect(page.locator('#exv')).toHaveAttribute('data-i', '9');
      await expect(page.locator('#exv .exmap button[data-g="9"]')).toHaveAttribute('aria-current', 'true');
      const q9 = Q.q[await curQ(page)];
      await page.locator(`#exv .exo button[data-o="${(q9.ok + 1) % 4}"]`).click();
      await expect(mapN(page, 'an')).toHaveCount(2);
      // finish dialog: unanswered count, then keep working, then finish
      await page.locator('#exFinish').click();
      const dlg = page.locator('#exConf');
      await expect(dlg).toBeVisible();
      await expect(dlg).toContainText(await ui(page, 'exConfirm', { u: 38, f: 1 }));
      await page.locator('#exKeep').click();
      await expect(dlg).toHaveCount(0);
      await page.locator('#exFinish').click(); await page.locator('#exYes').click();
      // result
      const res = page.locator('#exv .exres');
      await expect(res).toBeVisible();
      await expect(res.locator('.exscore b')).toHaveText('3%');          // 1 of 40 right = 2.5% -> 3%
      await expect(res.locator('.exscore')).toContainText(await ui(page, 'exScore', { c: 1, n: 40 }));
      await expect(res.locator('.exverdict.bad')).toContainText(await ui(page, 'exFail', { p: 3, t: 70 }));
      await expect(res.locator('.exused')).toContainText(/\d+:\d\d/);
      await expect(res.locator('.exbars li')).toHaveCount(7);
      await expect(res.locator('.exbest')).toContainText(await ui(page, 'exBest', { s: 3 }));
      const rev = res.locator('.exrev li');
      await expect(rev).toHaveCount(40);
      await expect(rev.first().locator('a[href^="https://"]')).toHaveCount(1);
      const some = Q.q[0][lang].e;
      await expect(res.locator('.exrev')).toContainText(some);
      await expect(res.locator('.exrev li.ok')).toHaveCount(1); await expect(res.locator('.exrev li.bad')).toHaveCount(39);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('aws-exam-best')).course)).toBe(3);
      // retry: a fresh attempt, nothing answered, still 40 questions
      await page.locator('#exRetry').click();
      await expect(page.locator('#exv .exo button')).toHaveCount(4);
      await expect(page.locator('#exv')).toHaveAttribute('data-i', '0');
      await expect(mapN(page, 'an')).toHaveCount(0);
      expect(bad).toEqual([]);
    });

    for (const [right, passes] of [[27, false], [28, true]]) {
      test(`${right}/40 ${passes ? 'PASSES' : 'FAILS'} at the 70% pass mark`, async ({ page }) => {
        await boot(page, lang);
        await start(page);
        await run(page, right);
        await finishNow(page);
        const p = Math.round(right / 40 * 100);
        await expect(page.locator('#exv .exscore')).toContainText(await ui(page, 'exScore', { c: right, n: 40 }));
        await expect(page.locator(`#exv .exverdict.${passes ? 'ok' : 'bad'}`)).toBeVisible();
        await expect(page.locator(`#exv .exverdict.${passes ? 'bad' : 'ok'}`)).toHaveCount(0);
        await expect(page.locator('#exv .exverdict')).toContainText(await ui(page, passes ? 'exPass' : 'exFail', { p, t: 70 }));
        await expect(page.locator('#exv .exrev li.ok')).toHaveCount(right);
      });
    }

    test('a reload mid-attempt keeps answers, flags and the remaining time', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await exam(page);
      await start(page);
      for (let k = 0; k < 3; k++) {
        const q = Q.q[await curQ(page)];
        await page.locator(`#exv .exo button[data-o="${q.ok}"]`).click();
        if (k === 1) await page.locator('#exFlag').click();
        await page.locator('#exNext').click();
      }
      await page.clock.fastForward(5 * 60000 + 3000);                   // 5 min 3 s pass: 54:57 remain
      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      await expect(page.locator('#exv .exstart')).toBeVisible();
      await expect(page.locator('#exContinue')).toBeVisible();
      await expect(page.locator('#exv .exopen')).toContainText(/54:5\d/);
      await page.locator('#exContinue').click();
      await expect(page.locator('#exv')).toHaveAttribute('data-i', '3');
      await expect(mapN(page, 'an')).toHaveCount(3); await expect(mapN(page, 'fl')).toHaveCount(1);
      const t = await page.locator('#ext').innerText();
      expect(t).toMatch(/54:5\d/);
      expect(bad).toEqual([]);
    });

    test('the finished attempt also survives a reload (result and best score)', async ({ page }) => {
      await boot(page, lang);
      await start(page); await run(page, 30); await finishNow(page);
      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      await expect(page.locator('#exv .exscore b')).toHaveText('75%');
      await expect(page.locator('#exv .exverdict.ok')).toBeVisible();
      await page.locator('#exBack').click();
      await expect(page.locator('#exv .exstart')).toBeVisible();
      await expect(page.locator('#exv .exbest')).toContainText(await ui(page, 'exBest', { s: 75 }));
    });

    test('per-module bars show the exact correct/total for a known pattern', async ({ page }) => {
      await boot(page, lang);
      await start(page); await run(page, 28); await finishNow(page);
      const want = await page.evaluate(() => {
        const Q = window.COURSEEXAM, a = JSON.parse(localStorage.getItem('aws-exam-attempt'));
        return Q.modules.map(x => Q.q.filter((q, i) => q.m === x.m && a.ans[i] === q.ok).length);
      });
      expect(want.reduce((x, y) => x + y, 0)).toBe(28);
      const totals = [8, 9, 4, 5, 5, 7, 2], bars = page.locator('#exv .exbars li');
      await expect(bars).toHaveCount(7);
      for (let m = 0; m < 7; m++) await expect(bars.nth(m).locator('b')).toHaveText(`${want[m]}/${totals[m]}`);
    });

    test('the best score never goes down after a worse attempt', async ({ page }) => {
      await boot(page, lang);
      await start(page); await run(page, 28); await finishNow(page);
      await expect(page.locator('#exv .exbest')).toContainText(await ui(page, 'exBest', { s: 70 }));
      await page.locator('#exRetry').click();
      await expect(page.locator('#exv .exo button')).toHaveCount(4);
      await run(page, 5); await finishNow(page);
      await expect(page.locator('#exv .exscore b')).toHaveText('13%');
      await expect(page.locator('#exv .exbest')).toContainText(await ui(page, 'exBest', { s: 70 }));
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('aws-exam-best')).course)).toBe(70);
    });

    test('a deadline that passed while the page was closed finishes the attempt on open', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await exam(page);
      await start(page);
      const q = Q.q[await curQ(page)];
      await page.locator(`#exv .exo button[data-o="${q.ok}"]`).click();
      await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('aws-exam-attempt')); a.t0 = Date.now() - 7200000; a.end = a.t0 + 3600000; localStorage.setItem('aws-exam-attempt', JSON.stringify(a)); });
      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      const res = page.locator('#exv .exres');
      await expect(res).toBeVisible();
      await expect(res.locator('.extimeup')).toContainText(await ui(page, 'exTimeUp'));
      await expect(res.locator('.exscore')).toContainText(await ui(page, 'exScore', { c: 1, n: 40 }));
      expect(bad).toEqual([]);
    });

    for (const [name, corrupt] of [
      ['invalid JSON', () => localStorage.setItem('aws-exam-attempt', '{not json')],
      ['out-of-range answer', () => { const a = JSON.parse(localStorage.getItem('aws-exam-attempt')); a.ans[0] = 9; localStorage.setItem('aws-exam-attempt', JSON.stringify(a)); }],
      ['order that is not a permutation', () => { const a = JSON.parse(localStorage.getItem('aws-exam-attempt')); a.order[1] = a.order[0]; localStorage.setItem('aws-exam-attempt', JSON.stringify(a)); }],
      ['wrong length', () => { const a = JSON.parse(localStorage.getItem('aws-exam-attempt')); a.order.pop(); localStorage.setItem('aws-exam-attempt', JSON.stringify(a)); }],
    ]) test(`corrupted stored attempt (${name}) starts fresh without errors`, async ({ page }) => {
      const bad = await boot(page, lang);
      await start(page);
      await page.evaluate(corrupt);
      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      await expect(page.locator('#exv .exstart')).toBeVisible();
      await expect(page.locator('#exContinue')).toHaveCount(0);
      await page.locator('#exStart').click();
      await expect(page.locator('#exv .exo button')).toHaveCount(4);
      expect(bad).toEqual([]);
    });

    test('time-up finishes the exam by itself', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await exam(page);
      await start(page);
      for (let k = 0; k < 5; k++) {
        const q = Q.q[await curQ(page)];
        await page.locator(`#exv .exo button[data-o="${q.ok}"]`).click();
        await page.locator('#exNext').click();
      }
      await page.clock.fastForward(60 * 60000 + 2000);
      const res = page.locator('#exv .exres');
      await expect(res).toBeVisible();
      await expect(res.locator('.extimeup')).toContainText(await ui(page, 'exTimeUp'));
      await expect(res.locator('.exused')).toContainText('60:00');
      await expect(res.locator('.exscore')).toContainText(await ui(page, 'exScore', { c: 5, n: 40 }));
      await expect(res.locator('.exrev li')).toHaveCount(40);
      expect(bad).toEqual([]);
    });

    test('keyboard: 1-4 pick, arrows move, F flags', async ({ page }) => {
      await boot(page, lang);
      await start(page);
      const Q = await exam(page), qi = await curQ(page);
      await page.keyboard.press('2');
      const second = page.locator('#exv .exo button').nth(1);
      await expect(second).toHaveAttribute('aria-checked', 'true');
      const chosen = +(await second.getAttribute('data-o'));
      expect(await page.evaluate(i => JSON.parse(localStorage.getItem('aws-exam-attempt')).ans[i], qi)).toBe(chosen);
      await page.keyboard.press('4');                                  // changing the answer is allowed
      await expect(page.locator('#exv .exo button').nth(3)).toHaveAttribute('aria-checked', 'true');
      await expect(second).toHaveAttribute('aria-checked', 'false');
      await page.keyboard.press('f');
      await expect(page.locator('#exFlag')).toHaveAttribute('aria-pressed', 'true');
      await page.keyboard.press('ArrowRight');
      await expect(page.locator('#exv')).toHaveAttribute('data-i', '1');
      await page.keyboard.press('ArrowLeft');
      await expect(page.locator('#exv')).toHaveAttribute('data-i', '0');
      expect(Q.q.length).toBe(40);
    });
  });
}
