import { test, expect } from '@playwright/test';
import { hermetic, go } from './helpers.mjs';

for (const lang of ['en', 'km']) {
  test.describe(`full course (${lang})`, () => {
    test('all 7 modules, 37 lessons (first + last steps), transitions, and label/UI checks', async ({ page }) => {
      test.setTimeout(480_000);   // walks the whole course: ~1.3 min alone, but can pass 180 s with 8 parallel workers
      await hermetic(page);
      await page.addInitScript(l => { try { localStorage.setItem('k8s-lang', l); } catch {} }, lang);
      const errors = [];
      const failed = [];
      page.on('pageerror', e => errors.push('pageerror: ' + e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
      page.on('requestfailed', r => failed.push('failed: ' + r.url()));
      page.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()); });

      await page.goto('/#whatisaws-1');
      await page.waitForFunction(() => window.__dbg);
      await page.evaluate(() => document.fonts.ready);

      // 7 module folders matching window.TXT[lang].mods
      const info = await page.evaluate(l => ({
        mods: window.TXT[l].mods,
        lessons: window.__dbg.L().map(x => ({ id: x.id, mod: x.mod, steps: x.steps.length })),
        quizzes: window.QUIZ_ORDER || [],
        enLbl: Object.keys(window.TXT.en.lbl || {}).sort(),
        kmLbl: Object.keys(window.TXT.km.lbl || {}).sort(),
      }), lang);

      expect(info.mods.length).toBe(7);
      expect(info.lessons.length).toBe(37);
      expect(info.quizzes).toEqual(['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'final']);
      expect(info.enLbl).toEqual(info.kmLbl);

      await expect(page.locator('#side details')).toHaveCount(7);
      for (let m = 0; m < 7; m++) {
        await expect(page.locator(`#side details[data-m="${m}"] summary`)).toContainText(info.mods[m]);
      }

      // Initial progress counter: 0 / 45
      await expect(page.locator('#side .progc .ph span')).toHaveText('0 / 45');

      // Standalone Final Assessment button in sidebar
      await expect(page.locator('#side .finq .kcb[data-q="final"]')).toHaveCount(1);

      // No leftover Portuguese strings
      const bodyText = await page.locator('body').textContent();
      expect(bodyText).not.toMatch(/\bRepetir\b|\brepetir\b/);

      // Visit every step of every lesson
      for (const les of info.lessons) {
        for (let stepNo = 1; stepNo <= les.steps; stepNo++) {
          await go(page, `${les.id}-${stepNo}`);
          await expect(page.locator('#title')).not.toBeEmpty();
          await expect(page.locator('#step h2')).not.toBeEmpty();
          const txt = await page.evaluate(() => [...document.querySelectorAll('#step, #cap, #mets, #sv')].map(e => e.textContent).join(' '));
          expect(txt, `${les.id}-${stepNo} has bad token`).not.toMatch(/undefined|NaN|\[object/);
        }
      }

      // Next at last step of whatisaws moves to globalinfra-1
      const firstSteps = info.lessons[0].steps;
      await go(page, `whatisaws-${firstSteps}`);
      await page.locator('#next').click();
      await expect(page).toHaveURL(/#globalinfra-1$/);

      // Last step of the last lesson: with the Final Assessment Quiz still open, Next leads to it;
      // once it is passed, Next is disabled and reads "Course complete"
      const lastLes = info.lessons[info.lessons.length - 1];
      await go(page, `${lastLes.id}-${lastLes.steps}`);
      await expect(page.locator('#next')).toBeEnabled();
      await expect(page.locator('#nextL')).not.toHaveText(await page.evaluate(() => TX().ui.end));
      await page.locator('#next').click();
      await expect(page).toHaveURL(/#quiz\/final$/);
      await page.evaluate(() => localStorage.setItem('k8s-done', JSON.stringify(['kc-final'])));
      await page.reload();
      await page.waitForFunction(() => window.__dbg);
      await go(page, `${lastLes.id}-${lastLes.steps}`);
      await expect(page.locator('#next')).toBeDisabled();

      expect(errors).toEqual([]);
      expect(failed).toEqual([]);
    });

    test('all 7 module knowledge checks and Final Assessment Quiz open cleanly', async ({ page }) => {
      test.setTimeout(480_000);   // walks the whole course: ~1.3 min alone, but can pass 180 s with 8 parallel workers
      await hermetic(page);
      await page.addInitScript(l => { try { localStorage.setItem('k8s-lang', l); } catch {} }, lang);
      const errors = [];
      page.on('pageerror', e => errors.push('pageerror: ' + e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

      await page.goto('/#whatisaws-1');
      await page.waitForFunction(() => window.__dbg);

      for (let m = 0; m < 7; m++) {
        const id = `m${m + 1}`;
        const det = page.locator(`#side details[data-m="${m}"]`);
        if (await det.getAttribute('open') === null) {
          await det.locator('summary').click();
        }
        await det.locator(`.kcb[data-q="${id}"]`).click();
        await expect(page).toHaveURL(new RegExp(`#quiz/${id}$`));
        await expect(page.locator('#qzv')).toBeVisible();
        await expect(page.locator('#qzp')).not.toBeEmpty();
        await expect(page.locator('#qzv .qzpips i')).toHaveCount(5);
        await expect(page.locator('#qzv .qzo button')).toHaveCount(4);
      }

      // Open Final Assessment via sidebar entry
      await page.locator('#side .finq .kcb[data-q="final"]').click();
      await expect(page).toHaveURL(/#quiz\/final$/);
      await expect(page.locator('#qzv .qzpips i')).toHaveCount(15);
      await expect(page.locator('#qzv .qzo button')).toHaveCount(4);

      // Open Final Assessment via collapsed rail button
      await page.goto('/#whatisaws-1');
      await page.waitForFunction(() => window.__dbg);
      await page.evaluate(() => { document.body.classList.add('sidecol'); });
      const railFinal = page.locator('#rail .rb[data-q="final"]');
      await expect(railFinal).toBeVisible();
      await railFinal.click();
      await expect(page).toHaveURL(/#quiz\/final$/);
      await expect(page.locator('#qzv .qzpips i')).toHaveCount(15);

      expect(errors).toEqual([]);
    });
  });
}
