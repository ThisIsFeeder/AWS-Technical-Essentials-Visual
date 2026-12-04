import { test, expect } from '@playwright/test';
import { hermetic, go } from './helpers.mjs';

for (const lang of ['en', 'km']) {
  test(`boots in ${lang} with no errors, four tabs, every module folder, navigable steps`, async ({ page }) => {
    await hermetic(page);
    await page.addInitScript(l => { try { localStorage.setItem('k8s-lang', l); } catch {} }, lang);
    const errors = [], failed = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('requestfailed', r => failed.push('failed: ' + r.url()));
    page.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()); });
    await page.goto('/#whatisaws-1');
    await page.waitForFunction(() => window.__dbg);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('#tabs button')).toHaveCount(4);
    await expect(page.locator('#tabs button').first()).toHaveAttribute('data-v', 'learn');
    await expect(page.locator('#tabs button').nth(1)).toHaveAttribute('data-v', 'cloud');
    await expect(page.locator('#tabs button').nth(2)).toHaveAttribute('data-v', 'mock');
    await expect(page.locator('#tabs button').nth(3)).toHaveAttribute('data-v', 'certs');
    // Expected values come from the page itself, never a literal. The sidebar shows ALL module folders
    // (empty ones too, 0/0), so the folder count must equal the number of module names; a module's
    // folder lists exactly the lessons that belong to it.
    const info = await page.evaluate(l => ({ names: window.TXT[l].mods.length, lessons: window.__dbg.L().map(x => ({ id: x.id, mod: x.mod })) }), lang);
    expect(info.names).toBe(7);                       // the seven course modules
    expect(info.lessons.map(x => x.id)).toContain('whatisaws');
    expect(info.lessons.length).toBeGreaterThan(0);
    await expect(page.locator('#side details')).toHaveCount(info.names);
    for (let m = 0; m < info.names; m++)
      await expect(page.locator(`#side details[data-m="${m}"] .les`)).toHaveCount(info.lessons.filter(x => x.mod === m).length);
    await expect(page.locator('#title')).not.toBeEmpty();
    const first = 'whatisaws';
    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(new RegExp(`#${first}-2$`));
    await go(page, `${first}-5`);
    await expect(page.locator('#title')).not.toBeEmpty();
    expect(errors).toEqual([]);
    expect(failed).toEqual([]);
  });
}
