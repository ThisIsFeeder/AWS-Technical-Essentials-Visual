import { test, expect } from '@playwright/test';
import { hermetic } from './helpers.mjs';

async function boot(page, lang, hash = 'quiz/m1') {
  await hermetic(page);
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
const quiz = page => page.evaluate(() => window.COURSEQUIZ.m1);
const opts = page => page.locator('#qzv .qzo button');
async function answer(page, right) {
  const Q = await quiz(page);
  const i = await page.evaluate(() => +document.querySelector('#qzv').dataset.i);
  const ok = Q.q[i].ok;
  const o = right ? ok : [0, 1, 2, 3].find(x => x !== ok);
  await page.locator(`#qzv .qzo button[data-o="${o}"]`).click();
}
async function finish(page, pattern) {         // pattern: array of booleans, one per question
  for (let k = 0; k < pattern.length; k++) {
    await expect(page.locator('#qzv')).toHaveAttribute('data-i', String(k));
    await answer(page, pattern[k]);
    await expect(page.locator('#qzfb')).not.toBeEmpty();
    await page.locator('#qzNext').click();
  }
  await expect(page.locator('#qzv .qzres')).toBeVisible();
}

for (const lang of ['en', 'km']) {
  test.describe(lang, () => {
    test('a wrong answer shows feedback, explanation and the reference link', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await quiz(page);
      await expect(page.locator('#qzp')).not.toBeEmpty();
      await expect(opts(page)).toHaveCount(4);
      await expect(page.locator('#qzfb')).toBeEmpty();
      await answer(page, false);
      const fb = page.locator('#qzfb');
      await expect(fb.locator('.qzv.bad')).toBeVisible();
      await expect(fb).toContainText(Q.q[0][lang].e);
      await expect(fb.locator('a[href^="https://"]')).toHaveCount(1);
      await expect(fb).toHaveAttribute('aria-live', 'polite');
      await expect(page.locator('#qzv .qzo button.ok')).toHaveCount(1);
      await expect(page.locator('#qzv .qzo button.ok span')).toHaveText(Q.q[0][lang].o[Q.q[0].ok]);
      await expect(page.locator('#qzv .qzo button.bad')).toHaveCount(1);
      // locked after answering: a second click does not change the result
      await page.locator('#qzv .qzo button.ok').click({ force: true });
      await expect(page.locator('#qzv .qzo button.bad')).toHaveCount(1);
      expect(bad).toEqual([]);
    });

    test('all right = 100%, marks the entry done, progress changes, persists after reload', async ({ page }) => {
      const bad = await boot(page, lang);
      const tot = await page.evaluate(() => window.__dbg.L().length + window.QUIZ_ORDER.length);
      const entry = page.locator('#side .kcb[data-q="m1"]');
      await expect(entry).toBeVisible();
      await expect(entry).not.toHaveClass(/done/);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`0 / ${tot}`);
      await finish(page, [true, true, true, true, true]);
      await expect(page.locator('#qzv .qzscore')).toContainText('100');
      await expect(page.locator('#qzv .qzres .qzv.ok')).toBeVisible();
      await expect(page.locator('#qzv .qzrev li')).toHaveCount(5);
      await expect(entry).toHaveClass(/done/);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`1 / ${tot}`);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('k8s-done')))).toContain('kc-m1');
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('k8s-quiz-best')).m1)).toBe(100);
      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      await expect(page.locator('#side .kcb[data-q="m1"]')).toHaveClass(/done/);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`1 / ${tot}`);
      expect(bad).toEqual([]);
    });

    test('a failing score does not mark it done; retry starts again; 4 of 5 counts', async ({ page }) => {
      const bad = await boot(page, lang);
      await finish(page, [true, true, true, false, false]);   // 60%
      await expect(page.locator('#qzv .qzscore')).toContainText('60');
      await expect(page.locator('#qzv .qzres .qzv.bad')).toBeVisible();
      await expect(page.locator('#side .kcb[data-q="m1"]')).not.toHaveClass(/done/);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('k8s-done') || '[]'))).not.toContain('kc-m1');
      await page.locator('#qzRetry').click();
      await expect(page.locator('#qzv .qzo')).toBeVisible();
      await expect(page.locator('#qzv')).toHaveAttribute('data-i', '0');
      await finish(page, [true, true, true, true, false]);    // 80% = done
      await expect(page.locator('#qzv .qzscore')).toContainText('80');
      await expect(page.locator('#side .kcb[data-q="m1"]')).toHaveClass(/done/);
      // a later worse attempt keeps the best score and the done mark
      await page.locator('#qzRetry').click();
      await finish(page, [false, false, false, false, false]);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('k8s-quiz-best')).m1)).toBe(80);
      await expect(page.locator('#side .kcb[data-q="m1"]')).toHaveClass(/done/);
      expect(bad).toEqual([]);
    });

    test('keys 1-4 answer, and the right option is graded right whatever the shuffle', async ({ page }) => {
      const bad = await boot(page, lang);
      const Q = await quiz(page);
      for (let k = 0; k < 4; k++) {
        await expect(page.locator('#qzv')).toHaveAttribute('data-i', String(k));
        const n = k + 1;
        const shown = await page.locator('#qzv .qzo button').evaluateAll(bs => bs.map(b => +b.dataset.o));
        await page.keyboard.press(String(n));
        const right = shown[k] === Q.q[k].ok;
        await expect(page.locator('#qzfb .qzv' + (right ? '.ok' : '.bad'))).toBeVisible();
        await page.keyboard.press('3');                       // locked: ignored
        await expect(page.locator('#qzv .qzo button.bad')).toHaveCount(right ? 0 : 1);
        await page.locator('#qzNext').click();
      }
      expect(bad).toEqual([]);
    });

    test('sidebar entry opens #quiz/m1 inside its module folder, Back returns to the lesson', async ({ page }) => {
      const bad = await boot(page, lang, 'whatisaws-1');
      const folder = page.locator('#side details[data-m="0"]');
      const expectedOther = await page.evaluate(() => (window.QUIZ_ORDER || []).filter(id => /^m[2-7]$/.test(id)).length);
      await expect(folder.locator('.kcb[data-q="m1"]')).toHaveCount(1);
      await expect(page.locator('#side details:not([data-m="0"]) .kcb')).toHaveCount(expectedOther);
      await folder.locator('.kcb[data-q="m1"]').click();
      await expect(page).toHaveURL(/#quiz\/m1$/);
      await expect(page.locator('#qzv')).toBeVisible();
      await expect(page.locator('.stage')).toBeHidden();
      await expect(page.locator('#side .kcb[data-q="m1"]')).toHaveAttribute('aria-current', 'page');
      await page.goBack();
      await expect(page).toHaveURL(/#whatisaws-1$/);
      await expect(page.locator('#qzv')).toBeHidden();
      await expect(page.locator('.stage')).toBeVisible();
      await expect(page.locator('#title')).not.toBeEmpty();
      await page.goForward();
      await expect(page.locator('#qzv .qzo')).toBeVisible();
      expect(bad).toEqual([]);
    });
  });
}

test('rail flyout lists the knowledge check too', async ({ page }) => {
  const bad = await boot(page, 'en', 'whatisaws-1');
  await page.evaluate(() => { document.body.classList.add('sidecol'); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('#rail .rb[data-m="0"]').click();
  const k = page.locator('#fly .kcb[data-q="m1"]');
  await expect(k).toBeVisible();
  await k.click();
  await expect(page).toHaveURL(/#quiz\/m1$/);
  await expect(page.locator('#qzv .qzo')).toBeVisible();
  expect(bad).toEqual([]);
});

test('an unknown check id falls back to the first lesson', async ({ page }) => {
  const bad = await boot(page, 'en', 'quiz/m9');
  await expect(page.locator('#qzv')).toBeHidden();
  await expect(page.locator('#title')).not.toBeEmpty();
  expect(bad).toEqual([]);
});
