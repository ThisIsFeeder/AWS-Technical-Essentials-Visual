// Multi-course navigation: Learn (AWS Technical Essentials) vs Creating Cloud Solutions (#cloud),
// per-course sidebar, progress ring/counts, deep links, Back/forward, reload, boundary clamping,
// Mock exam isolation, and keyboard navigation in EN and KM.
import { test, expect } from '@playwright/test';
import { hermetic, go } from './helpers.mjs';

async function boot(page, lang, hash = 'whatisaws-1') {
  await hermetic(page);
  await page.addInitScript(l => {
    try {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('aws-lang', l);
        sessionStorage.setItem('seeded', '1');
      }
    } catch {}
  }, lang);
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

for (const lang of ['en', 'km']) {
  test.describe(lang, () => {
    test('switching tabs changes sidebar folders, progress counts, and active tab state', async ({ page }) => {
      const bad = await boot(page, lang, 'whatisaws-1');
      const tabs = page.locator('#tabs button');
      await expect(tabs).toHaveCount(4);
      await expect(tabs.nth(0)).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#side details')).toHaveCount(7);
      const essTot = await page.evaluate(() => window.__dbg.L().length + (window.QUIZ_ORDER || []).length);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`0 / ${essTot}`);
      await expect(page.locator('#rail .ring b')).toHaveText(`0/${essTot}`);

      await tabs.nth(1).click();
      await expect(page).toHaveURL(/#sdrequirements-1$/);
      await expect(tabs.nth(1)).toHaveAttribute('aria-current', 'page');
      await expect(tabs.nth(0)).toHaveAttribute('aria-current', 'false');
      await expect(page.locator('#side details')).toHaveCount(4);
      const solTot = await page.evaluate(() => window.__dbg.L().length + (window.QUIZ_ORDER_SOLUTIONS || []).length);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`0 / ${solTot}`);
      await expect(page.locator('#rail .ring b')).toHaveText(`0/${solTot}`);
      expect(await page.evaluate(() => window.__dbg.course())).toBe('solutions');

      // Back returns cleanly to Essentials in one step without trapping at #cloud
      await page.goBack();
      await expect(page).toHaveURL(/#whatisaws-1$/);
      await expect(tabs.nth(0)).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#side details')).toHaveCount(7);

      await page.goForward();
      await expect(page).toHaveURL(/#sdrequirements-1$/);
      await expect(tabs.nth(1)).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#side details')).toHaveCount(4);
      expect(bad).toEqual([]);
    });

    test('seeded aws-done keeps Essentials counts correct and leaves the solutions count unaffected', async ({ page }) => {
      await page.addInitScript(() => {
        try {
          if (!sessionStorage.getItem('seededDone')) {
            localStorage.setItem('aws-done', JSON.stringify(['whatisaws', 'kc-m1']));
            sessionStorage.setItem('seededDone', '1');
          }
        } catch {}
      });
      const bad = await boot(page, lang, 'whatisaws-1');
      const essTot = await page.evaluate(() => window.__dbg.L().length + (window.QUIZ_ORDER || []).length);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`2 / ${essTot}`);
      await expect(page.locator('#rail .ring b')).toHaveText(`2/${essTot}`);

      await page.locator('#tabs button[data-v="cloud"]').click();
      const solTot = await page.evaluate(() => window.__dbg.L().length + (window.QUIZ_ORDER_SOLUTIONS || []).length);
      await expect(page.locator('#side .progc .ph span')).toHaveText(`0 / ${solTot}`);
      await expect(page.locator('#rail .ring b')).toHaveText(`0/${solTot}`);

      await page.locator('#tabs button[data-v="learn"]').click();
      await expect(page.locator('#side .progc .ph span')).toHaveText(`2 / ${essTot}`);
      expect(bad).toEqual([]);
    });

    test('at 390px all four tabs are visible and the page does not scroll horizontally', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 800 });
      const bad = await boot(page, lang, 'whatisaws-1');
      const tabs = page.locator('#tabs button');
      await expect(tabs).toHaveCount(4);
      for (let i = 0; i < 4; i++) await expect(tabs.nth(i)).toBeVisible();
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over).toBeLessThanOrEqual(0);
      const clipped = await page.evaluate(() => [...document.querySelectorAll('#tabs button')].map(b => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= window.innerWidth; }));
      expect(clipped).toEqual([true, true, true, true]);
      expect(bad).toEqual([]);
    });

    test('deep links, reload persistence, and quiz routing work for both courses', async ({ page }) => {
      const bad = await boot(page, lang, 'sdrequirements-1');
      await expect(page.locator('#tabs button[data-v="cloud"]')).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#side details')).toHaveCount(4);
      await expect(page.locator('#title')).not.toBeEmpty();

      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      await expect(page).toHaveURL(/#sdrequirements-1$/);
      await expect(page.locator('#tabs button[data-v="cloud"]')).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#side details')).toHaveCount(4);

      await go(page, 'quiz/s1');
      await expect(page.locator('#qzv')).toBeVisible();
      await expect(page.locator('#qzp')).not.toBeEmpty();
      await expect(page.locator('#side details')).toHaveCount(4);

      await go(page, 'quiz/m1');
      await expect(page.locator('#qzv')).toBeVisible();
      await expect(page.locator('#side details')).toHaveCount(7);

      await page.evaluate(() => { location.hash = 'cloud'; });
      await expect(page).toHaveURL(/#sdrequirements-1$/);
      await expect(page.locator('#side details')).toHaveCount(4);
      expect(bad).toEqual([]);
    });

    test('Next/Prev never wrap between courses; Mock exam stays Essentials-only; keyboard nav works', async ({ page }) => {
      const bad = await boot(page, lang, 'sdrequirements-1');
      await expect(page.locator('#prev')).toBeDisabled();
      await page.keyboard.press('ArrowLeft');
      await expect(page).toHaveURL(/#sdrequirements-1$/);
      await page.keyboard.press('ArrowRight');
      await expect(page).toHaveURL(/#sdrequirements-2$/);

      const solLast = await page.evaluate(() => {
        const l = window.__dbg.L();
        const last = l[l.length - 1];
        return `${last.id}-${last.steps.length}`;
      });
      await go(page, solLast);
      // Final knowledge check (s4) still open: Next leads to it instead of saying "Course complete"
      await expect(page.locator('#next')).toBeEnabled();
      await page.keyboard.press('ArrowRight');
      await expect(page).toHaveURL(/#quiz\/s4$/);
      // Once the final checks are done the end of the course is a dead end and says so
      await page.evaluate(() => { DONE.add('kc-s4'); DONE.add('kc-final'); });
      await go(page, solLast.replace(/-\d+$/, '-1'));
      await go(page, solLast);
      await expect(page.locator('#next')).toBeDisabled();
      await expect(page.locator('#nextL')).toHaveText(await page.evaluate(() => TX().ui.end));
      await page.keyboard.press('ArrowRight');
      await expect(page).toHaveURL(new RegExp(`#${solLast}$`));

      // Opening Mock exam from Creating Cloud Solutions restores Essentials context
      await page.locator('#tabs button[data-v="mock"]').click();
      await expect(page).toHaveURL(/#mock$/);
      await expect(page.locator('#exv .exmods li')).toHaveCount(7);
      await expect(page.locator('#side details')).toHaveCount(7);

      // Essentials end-of-course also stays clamped (dynamic last lesson & step)
      await page.locator('#tabs button[data-v="learn"]').click();
      const essLast = await page.evaluate(() => {
        const l = window.__dbg.L();
        const last = l[l.length - 1];
        return `${last.id}-${last.steps.length}`;
      });
      await go(page, essLast.replace(/-\d+$/, '-1'));
      await go(page, essLast);
      await expect(page.locator('#next')).toBeDisabled();
      await page.keyboard.press('ArrowRight');
      await expect(page).toHaveURL(new RegExp(`#${essLast}$`));

      // Search is scoped to active course; LAST_LES remembers step across tab clicks; collapsed rail handles empty modules safely
      await page.locator('#tabs button[data-v="cloud"]').click();
      await go(page, 'sdrequirements-2');
      await page.locator('#q').fill('whatisaws');
      await expect(page.locator('#sres p')).toBeVisible();
      await page.locator('#q').fill('');

      await page.locator('#tabs button[data-v="learn"]').click();
      await expect(page).toHaveURL(new RegExp(`#${essLast}$`));
      await page.locator('#tabs button[data-v="cloud"]').click();
      await expect(page).toHaveURL(/#sdrequirements-2$/);

      await page.evaluate(() => { document.body.classList.add('sidecol'); });
      await expect(page.locator('#rail .rb[data-m="1"] .ok')).toHaveCount(0);
      await page.locator('#rail .rb[data-m="1"]').click();
      await expect(page.locator('#fly')).toBeVisible();
      expect(bad).toEqual([]);
    });
  });
}
