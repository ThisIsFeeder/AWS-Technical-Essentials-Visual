// The four header tabs (Learn, Creating Cloud Solutions, Mock exam, Certification path): order, navigation, Back,
// header fit at three widths, sidebar rules, per-course progress counts, every Creating Cloud Solutions lesson, quizzes s1-s4,
// and the certification page. EN and KM.
import { test, expect } from '@playwright/test';
import { hermetic, go } from './helpers.mjs';

async function boot(page, lang, hash = 'whatisaws-1', seed) {
  await hermetic(page);
  await page.addInitScript(([l, d]) => {
    try {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('aws-lang', l);
        if (d) localStorage.setItem('aws-done', JSON.stringify(d));
        sessionStorage.setItem('seeded', '1');
      }
    } catch {}
  }, [lang, seed || null]);
  const bad = [];
  page.on('pageerror', e => bad.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') bad.push('console: ' + m.text()); });
  page.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  await page.goto('/#' + hash);
  await page.waitForFunction(() => window.__dbg);
  await page.evaluate(() => document.fonts.ready);
  return bad;
}
const TAB_HASH = { learn: /#whatisaws-1$/, cloud: /#sdrequirements-1$/, mock: /#mock$/, certs: /#certs$/ };
const ORDER = ['learn', 'cloud', 'mock', 'certs'];

for (const lang of ['en', 'km']) {
  test.describe(lang, () => {
    test('four tabs in order; each opens; Back returns; sidebar only on Learn and Creating Cloud Solutions', async ({ page }) => {
      const bad = await boot(page, lang);
      const tabs = page.locator('#tabs button');
      await expect(tabs).toHaveCount(4);
      expect(await tabs.evaluateAll(b => b.map(x => x.dataset.v))).toEqual(ORDER);
      const names = await page.evaluate(() => ['tabLearn', 'tabCloud', 'tabMock', 'tabCert'].map(k => TX().ui[k]));
      for (let i = 0; i < 4; i++) await expect(tabs.nth(i)).toHaveAttribute('aria-label', names[i]);
      if (lang === 'en') expect(names.slice(0, 3)).toEqual(['Learn', 'Creating Cloud Solutions', 'Mock exam']);
      await expect(page.locator('body')).not.toHaveClass(/vpage/);
      await expect(page.locator('#side')).toBeVisible();

      const visited = ['learn'];
      for (const v of ['cloud', 'mock', 'certs', 'learn']) {
        await page.locator(`#tabs button[data-v="${v}"]`).click();
        if (v === 'learn') await expect(page).toHaveURL(/#whatisaws-1$/);
        else await expect(page).toHaveURL(TAB_HASH[v]);
        await expect(page.locator(`#tabs button[data-v="${v}"]`)).toHaveAttribute('aria-current', 'page');
        const page2 = v === 'mock' || v === 'certs';
        if (page2) {
          await expect(page.locator('body')).toHaveClass(/vpage/);
          await expect(page.locator('#side')).toBeHidden();
          await expect(page.locator(v === 'mock' ? '#exv' : '#ctv')).toBeVisible();
        } else {
          await expect(page.locator('body')).not.toHaveClass(/vpage/);
          await expect(page.locator('#side')).toBeVisible();
        }
        visited.push(v);
      }
      // Back walks the same trail in reverse (certs <- mock <- cloud <- learn)
      await page.goBack(); await expect(page).toHaveURL(TAB_HASH.certs);
      await page.goBack(); await expect(page).toHaveURL(TAB_HASH.mock);
      await page.goBack(); await expect(page).toHaveURL(TAB_HASH.cloud);
      await page.goBack(); await expect(page).toHaveURL(TAB_HASH.learn);
      expect(bad).toEqual([]);
    });

    for (const w of [1440, 1100, 390]) {
      test(`header fits at ${w}px on every tab (no overflow, no overlap)`, async ({ page }) => {
        await page.setViewportSize({ width: w, height: 800 });
        const bad = await boot(page, lang);
        for (const v of ORDER) {
          if (v !== 'learn') await page.locator(`#tabs button[data-v="${v}"]`).click();
          await expect(page.locator(`#tabs button[data-v="${v}"]`)).toHaveAttribute('aria-current', 'page');
          const r = await page.evaluate(() => {
            const bar = document.querySelector('header.bar'), br = bar.getBoundingClientRect();
            const kids = [...bar.children].map(e => ({ e, r: e.getBoundingClientRect() })).filter(k => k.r.width > 0 && k.r.height > 0 && getComputedStyle(k.e).visibility !== 'hidden');
            const overlaps = [];
            for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
              const a = kids[i].r, b = kids[j].r;
              if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) overlaps.push([kids[i].e.className || kids[i].e.id, kids[j].e.className || kids[j].e.id]);
            }
            const tabs = [...document.querySelectorAll('#tabs button')].map(b => b.getBoundingClientRect());
            return {
              docOver: document.documentElement.scrollWidth - document.documentElement.clientWidth,
              barOver: bar.scrollWidth - bar.clientWidth,
              outside: kids.filter(k => k.r.right > window.innerWidth + 1 || k.r.left < -1).map(k => k.e.className || k.e.id),
              tabsOut: tabs.filter(t => t.left < 0 || t.right > window.innerWidth).length,
              overlaps, barBottom: br.bottom,
            };
          });
          expect(r.docOver, `${v}: horizontal page scroll`).toBeLessThanOrEqual(0);
          expect(r.barOver, `${v}: header overflow`).toBeLessThanOrEqual(0);
          expect(r.outside, `${v}: header children outside viewport`).toEqual([]);
          expect(r.tabsOut, `${v}: tabs clipped`).toBe(0);
          expect(r.overlaps, `${v}: header overlap`).toEqual([]);
        }
        expect(bad).toEqual([]);
      });
    }

    test('every Creating Cloud Solutions lesson opens by hash: first and last step, no errors, no undefined', async ({ page }) => {
      test.setTimeout(480_000);
      const bad = await boot(page, lang, 'sdrequirements-1');
      const lessons = await page.evaluate(() => window.__dbg.L().map(l => ({ id: l.id, n: l.steps.length })));
      expect(lessons).toHaveLength(16);
      for (const l of lessons) {
        for (const s of [1, l.n]) {
          await go(page, `${l.id}-${s}`);
          await expect(page.locator('#step h2')).not.toBeEmpty();
          await expect(page.locator('#title')).not.toBeEmpty();
          const txt = await page.evaluate(() => [...document.querySelectorAll('#title, #step, #cap, #mets, #sv, #learn')].map(e => e.textContent).join(' '));
          expect(txt, `${l.id}-${s}`).not.toMatch(/undefined|NaN|\[object|null/);
          await expect(page.locator('#tabs button[data-v="cloud"]')).toHaveAttribute('aria-current', 'page');
        }
      }
      expect(bad).toEqual([]);
    });

    test('progress counts only the active course own items', async ({ page }) => {
      const seed = ['whatisaws', 'globalinfra', 'kc-m1', 'sdrequirements', 'sdwaf', 'kc-s1', 'kc-s2'];
      const bad = await boot(page, lang, 'whatisaws-1', seed);
      const info = await page.evaluate(() => ({
        ess: { l: window.LESSON_ORDER.length, q: window.QUIZ_ORDER },
        sol: { l: window.LESSON_ORDER_SOLUTIONS.length, q: window.QUIZ_ORDER_SOLUTIONS },
      }));
      expect(info.ess.l).toBe(37);
      expect(info.ess.q).toEqual(['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'final']);
      expect(info.sol.l).toBe(16);
      expect(info.sol.q).toEqual(['s1', 's2', 's3', 's4']);
      await expect(page.locator('#side .progc .ph span')).toHaveText('3 / 45');
      await expect(page.locator('#rail .ring b')).toHaveText('3/45');
      await page.locator('#tabs button[data-v="cloud"]').click();
      await expect(page.locator('#side .progc .ph span')).toHaveText('4 / 20');
      await expect(page.locator('#rail .ring b')).toHaveText('4/20');
      await page.locator('#tabs button[data-v="learn"]').click();
      await expect(page.locator('#side .progc .ph span')).toHaveText('3 / 45');
      expect(bad).toEqual([]);
    });

    test('quizzes s1..s4 open', async ({ page }) => {
      const bad = await boot(page, lang, 'sdrequirements-1');
      for (const id of ['s1', 's2', 's3', 's4']) {
        await go(page, `quiz/${id}`);
        await expect(page.locator('#qzv')).toBeVisible();
        await expect(page.locator('#qzp')).not.toBeEmpty();
        await expect(page.locator('#side details')).toHaveCount(4);
        await expect(page.locator('#tabs button[data-v="cloud"]')).toHaveAttribute('aria-current', 'page');
      }
      expect(bad).toEqual([]);
    });

    test('certification page lists every role in window.CERTPATH', async ({ page }) => {
      const bad = await boot(page, lang);
      await page.locator('#tabs button[data-v="certs"]').click();
      await expect(page.locator('#ctv')).toBeVisible();
      const roles = await page.evaluate(() => window.CERTPATH.roles.map(r => r.id));
      expect(roles.length).toBeGreaterThanOrEqual(16);
      for (const id of roles) await expect(page.locator(`#ctv article[data-role="${id}"]`)).toHaveCount(1);
      await expect(page.locator('#ctv article[data-role]')).toHaveCount(roles.length);
      expect(bad).toEqual([]);
    });
  });
}

// The logo and title in the header take the learner back to the Learn tab (from any page).
for (const lang of ['en', 'km']) {
  test(`${lang} › header logo returns to Learn from Mock exam and from the other course`, async ({ page }) => {
    const bad = await boot(page, lang, 'mock');
    await expect(page.locator('body')).toHaveClass(/vpage/);
    await page.locator('#logoLink').click();
    await expect(page).toHaveURL(/#whatisaws-1$/);
    await expect(page.locator('body')).not.toHaveClass(/vpage/);
    await go(page, 'sdrequirements-1');
    await page.locator('#logoLink').click();
    await expect(page).toHaveURL(/#whatisaws-1$/);
    expect(bad).toEqual([]);
  });
}
