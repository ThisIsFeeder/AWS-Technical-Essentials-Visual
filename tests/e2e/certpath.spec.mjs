// Certification path (#certs): tabs and Back, every role and its path in data order, divider, group filter, tags,
// legend/notes/links/disclaimer, external links, no images, KM, keyboard, no errors, no horizontal scroll. EN and KM.
import { test, expect } from '@playwright/test';
import { hermetic } from './helpers.mjs';

async function boot(page, lang, hash = 'certs') {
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
const data = page => page.evaluate(() => JSON.parse(JSON.stringify(window.CERTPATH)));
const ui = (page, key) => page.evaluate(k => window.TXT[window.K8S_LANG].ui[k], key);
const cards = page => page.locator('#cpRoles article.cprole');

for (const lang of ['en', 'km']) {
  test.describe(lang, () => {
    test('tabs: Learn, Creating Cloud Solutions, Mock exam, Certification path; Back returns', async ({ page }) => {
      const bad = await boot(page, lang, 'whatisaws-1');
      const tabs = page.locator('#tabs button');
      await expect(tabs).toHaveCount(4);
      await expect(tabs.nth(3)).toHaveAttribute('data-v', 'certs');
      await expect(tabs.nth(3)).toHaveAttribute('aria-label', await ui(page, 'tabCert'));
      await tabs.nth(2).click(); await expect(page).toHaveURL(/#mock$/);
      await tabs.nth(3).click(); await expect(page).toHaveURL(/#certs$/);
      await expect(page.locator('#ctv')).toBeVisible(); await expect(page.locator('#exv')).toBeHidden();
      await expect(tabs.nth(3)).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('h1#cph')).toHaveText(await ui(page, 'cpTitle'));
      await page.goBack(); await expect(page).toHaveURL(/#mock$/); await expect(page.locator('#exv')).toBeVisible(); await expect(page.locator('#ctv')).toBeHidden();
      await page.goBack(); await expect(page).toHaveURL(/#whatisaws-1$/); await expect(page.locator('#ctv')).toBeHidden();
      await page.goForward(); await page.goForward(); await expect(page.locator('#ctv')).toBeVisible();
      await tabs.nth(0).click(); await expect(page.locator('#ctv')).toBeHidden();
      expect(bad).toEqual([]);
    });

    test('every role shows its path pills in data order, divider before the first later entry', async ({ page }) => {
      const bad = await boot(page, lang); const D = await data(page);
      await expect(cards(page)).toHaveCount(D.roles.length);
      expect(D.roles.length).toBeGreaterThanOrEqual(16);
      const certName = Object.fromEntries(D.certs.map(c => [c.id, c.en]));
      for (const r of D.roles) {
        const card = page.locator(`article[data-role="${r.id}"]`);
        await expect(card.locator('h3')).toHaveText(r[lang].title);
        await expect(card.locator('ol.cppath')).toHaveAttribute('aria-label', /.+/);
        expect(await card.locator('.cppill .cpname').allTextContents()).toEqual(r.path.map(p => certName[p.cert]));
        const fl = r.path.findIndex(p => p.kind === 'later');
        const order = await card.locator('ol.cppath > li').evaluateAll(l => l.map(x => x.hasAttribute('data-divider') ? 'D' : 'P'));
        if (fl < 0) expect(order).not.toContain('D'); else { expect(order.filter(x => x === 'D')).toHaveLength(1); expect(order.indexOf('D')).toBe(fl); }
        // arrows: one before every pill except the first and the first one after the divider
        expect(await card.locator('.cparr').count()).toBe(r.path.length - 1 - (fl >= 0 ? 1 : 0));
      }
      expect(bad).toEqual([]);
    });

    test('group filter shows exactly the roles of the group and All restores them', async ({ page }) => {
      await boot(page, lang); const D = await data(page);
      const chips = page.locator('#cpChips button');
      await expect(chips).toHaveCount(D.groups.length + 1);
      await expect(chips.first()).toHaveAttribute('aria-pressed', 'true');
      for (const g of D.groups) {
        await page.locator(`#cpChips button[data-g="${g.id}"]`).click();
        const want = D.roles.filter(r => r.group === g.id).map(r => r.id);
        expect(await cards(page).evaluateAll(a => a.map(x => x.dataset.role))).toEqual(want);
        await expect(page.locator(`#cpChips button[data-g="${g.id}"]`)).toHaveAttribute('aria-pressed', 'true');
        await expect(chips.first()).toHaveAttribute('aria-pressed', 'false');
      }
      await chips.first().click();
      await expect(cards(page)).toHaveCount(D.roles.length);
    });

    test('tags: retiring note, rec/opt, kind tags, level names', async ({ page }) => {
      await boot(page, lang); const D = await data(page);
      const net = D.certs.find(c => c.id === 'net');
      const pill = page.locator('article[data-role="network-engineer"] .cppill[data-cert="net"]');
      await expect(pill.locator('.cptag.t-retiring')).toHaveText(await ui(page, 'cpRetiring'));
      await expect(pill).toHaveAttribute('title', lang === 'km' ? net.noteKm : net.note);
      await expect(pill).toHaveAttribute('tabindex', '0');
      await expect(pill.locator('.cpsr')).toContainText(lang === 'km' ? net.noteKm : net.note);
      await expect(pill.locator('.cplv')).toContainText(D.levels.find(l => l.id === 'specialty')[lang]);
      const mle = page.locator('article[data-role="cloud-data-engineer"] .cppill[data-cert="mle"]');
      await expect(mle).toHaveClass(/dashed/); await expect(mle.locator('.cptag.t-recommended')).toHaveText(await ui(page, 'cpRecommended'));
      const dv = page.locator('article[data-role="cloud-devops-engineer"] .cppill[data-cert="cloudops"]');
      await expect(dv.locator('.cptag.t-optional')).toHaveText(await ui(page, 'cpOptional')); await expect(dv.locator('.cptag.t-renamed')).toHaveCount(1);
      const solid = page.locator('article[data-role="solutions-architect"] .cppill[data-cert="saa"]');
      await expect(solid).not.toHaveClass(/dashed/); await expect(solid.locator('.cptag')).toHaveCount(0);
      await expect(page.locator('article[data-role="solutions-architect"] .cpdiv')).toHaveText(await ui(page, 'cpDeeper'));
      // per-entry kinds across the whole data set
      for (const r of D.roles) for (const p of r.path) {
        const q = page.locator(`article[data-role="${r.id}"] .cppill[data-cert="${p.cert}"]`);
        const opt = p.kind === 'optional' || p.opt, rec = p.kind === 'recommended' || p.rec;
        await expect(q.locator('.cptag.t-optional')).toHaveCount(opt ? 1 : 0);
        await expect(q.locator('.cptag.t-recommended')).toHaveCount(rec ? 1 : 0);
        const ct = D.certs.find(c => c.id === p.cert).tag;
        await expect(q.locator('.cptag.t-retiring')).toHaveCount(ct === 'retiring' ? 1 : 0);
        await expect(q.locator('.cptag.t-renamed')).toHaveCount(ct === 'renamed' ? 1 : 0);
      }
    });

    test('static parts: start cards, as-of, legend, notes, sources, disclaimer, safe links, no images', async ({ page }) => {
      const bad = await boot(page, lang); const D = await data(page);
      await expect(page.locator('.cpstart')).toHaveCount(3);
      for (const s of D.start) await expect(page.locator('#ctv')).toContainText(s[lang].title);
      await expect(page.locator('.cpasof')).toContainText('2026');
      await expect(page.locator('.cplegend li')).toHaveCount(D.levels.length + 4);
      await expect(page.locator('.cpnotes li')).toHaveCount(D.notes.length);
      await expect(page.locator('#ctv')).toContainText(await ui(page, 'cpChangedH'));
      await expect(page.locator('.cpdisc')).toHaveText(await ui(page, 'cpDisc'));
      await expect(page.locator(`.cplinks a[href="${D.poster}"]`)).toHaveCount(1);
      await expect(page.locator(`.cplinks a[href="${D.official}"]`)).toHaveCount(1);
      const links = await page.locator('#ctv a').evaluateAll(a => a.map(x => [x.target, x.rel]));
      expect(links.length).toBe(D.notes.length + 2);
      links.forEach(([t, rel]) => { expect(t).toBe('_blank'); expect(rel).toContain('noopener'); expect(rel).toContain('noreferrer'); });
      await expect(page.locator('#ctv img, #ctv svg image')).toHaveCount(0);
      if (lang === 'km') {
        await expect(page.locator('.cpintro')).toHaveText(/[ក-៿]/);
        await expect(page.locator('#ctv')).not.toContainText(/[០-៩]/);
        const names = await page.locator('.cppill .cpname').evaluateAll(a => a.map(x => [x.textContent, x.lang]));
        const valid = new Set(D.certs.map(c => c.en));
        expect(names.length).toBe(D.roles.reduce((n, r) => n + r.path.length, 0));
        names.forEach(([t, l]) => { expect(valid.has(t), t).toBe(true); expect(t).not.toMatch(/[ក-៿]/); expect(l).toBe('en'); });
      }
      expect(bad).toEqual([]);
    });

    test('keyboard: chips are reachable and toggle with Enter and Space', async ({ page }) => {
      await boot(page, lang); const D = await data(page);
      const second = page.locator('#cpChips button').nth(1);
      await second.focus();
      await page.keyboard.press('Enter');
      await expect(second).toHaveAttribute('aria-pressed', 'true');
      await expect(cards(page)).toHaveCount(D.roles.filter(r => r.group === D.groups[0].id).length);
      await page.locator('#cpChips button').first().focus();
      await page.keyboard.press('Space');
      await expect(cards(page)).toHaveCount(D.roles.length);
      // Tab reaches the chips and then the external links
      await page.locator('#cph').focus();
      const seen = new Set();
      for (let i = 0; i < 400 && seen.size < 2; i++) {
        await page.keyboard.press('Tab');
        const k = await page.evaluate(() => { const e = document.activeElement; return e.closest('#cpChips') ? 'chip' : e.matches('#ctv a') ? 'link' : ''; });
        if (k) seen.add(k);
      }
      expect([...seen].sort()).toEqual(['chip', 'link']);
    });

    test('language switch re-draws the page; no horizontal scroll at 390 px', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const bad = await boot(page, lang);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.evaluate(() => document.querySelector('#ctv').scrollWidth <= document.querySelector('#ctv').clientWidth + 1)).toBe(true);
      const other = lang === 'en' ? 'km' : 'en';
      await page.locator('#langB').click(); await page.locator(`#langM button[data-l="${other}"]`).click();
      await page.waitForFunction(l => window.TXT[l] && window.TXT[l].ui && window.TXT[l].ui.cpTitle, other);   // the language file loads on demand
      await expect(page.locator('h1#cph')).toHaveText(await page.evaluate(([l]) => window.TXT[l].ui.cpTitle, [other]));
      await expect(cards(page)).toHaveCount((await data(page)).roles.length);
      expect(bad).toEqual([]);
    });
  });
}

test('header holds four tabs at 1440, 1100 and 390 px without clipping', async ({ page }) => {
  for (const lang of ['en', 'km']) {
    await boot(page, lang);
    for (const w of [1440, 1100, 390]) {
      await page.setViewportSize({ width: w, height: 900 });
      const m = await page.evaluate(() => {
        const r = e => e.getBoundingClientRect();
        const tabs = [...document.querySelectorAll('#tabs button')];
        return { sw: document.documentElement.scrollWidth, iw: innerWidth, tabs: tabs.map(t => { const b = r(t); return { l: b.left, r: b.right, w: b.width, clipped: t.scrollWidth > t.clientWidth + 1 }; }) };
      });
      expect(m.sw, `scroll at ${lang} ${w}`).toBeLessThanOrEqual(m.iw);
      expect(m.tabs.length).toBe(4);
      m.tabs.forEach(t => { expect(t.l).toBeGreaterThanOrEqual(0); expect(t.r).toBeLessThanOrEqual(m.iw); expect(t.clipped, `clip at ${lang} ${w}`).toBe(false); });
    }
  }
});
