/* AWS Technical Essentials — js/certpath.js
   Certification path page (#certs): intro, "which certification should I start with?" cards, a role finder (group chips +
   role cards) where each role's path is drawn as a left-to-right row of certification pills joined by arrows, a legend,
   the "what changed since the poster" notes, source links and a disclaimer. Our own drawing: no AWS badges or logos.
   Classic script. Loaded before ui.js; it only uses $, esc, U_, LANG and K8S_load (ui.js, boot.js) when a function runs,
   never while loading. The pure helpers (window.CertPathCore) have no DOM dependency, so tests/unit/certpath-view.test.mjs
   loads this file in plain Node.
   Data: data/certpath.js → window.CERTPATH (see that file), loaded on demand the first time the tab is opened. */
(function () {
  const GKEY = 'aws-cp-group';

  const core = {
    /** Text of an {en, km} object in `lang` (English when the other language is missing). */
    tx(o, lang) { return o ? ((lang === 'km' && o.km) || o.en || '') : ''; },
    /** Roles of one group, in data order; 'all' or an unknown id returns every role. */
    filterRoles(D, group) {
      return D.groups.some(g => g.id === group) ? D.roles.filter(r => r.group === group) : D.roles.slice();
    },
    /** The role's path as a list in DOM order: pills, with ONE divider right before the first "later" entry.
        tags: 'optional' (kind optional or opt:true), 'recommended' (kind recommended or rec:true). */
    pathModel(D, role, lang) {
      const certs = new Map(D.certs.map(c => [c.id, c])), out = [];
      let div = false;
      (role.path || []).forEach(p => {
        const later = p.kind === 'later';
        if (later && !div) { out.push({ type: 'divider' }); div = true; }
        const c = certs.get(p.cert) || { id: p.cert, en: String(p.cert), level: null }, tags = [];   // unknown id: show it as plain text
        if (p.kind === 'optional' || p.opt) tags.push('optional');
        if (p.kind === 'recommended' || p.rec) tags.push('recommended');
        out.push({
          type: 'pill', cert: p.cert, name: c.en, level: c.level || '', later, tags, dashed: tags.length > 0,
          certTag: c.tag || null, note: c.note ? (lang === 'km' && c.noteKm ? c.noteKm : c.note) : '',
        });
      });
      return out;
    },
    /** '2026-12' → 'December 2026' / 'ធ្នូ 2026' (Arabic digits in both languages). */
    formatAsOf(s, lang) {
      const [y, m] = s.split('-').map(Number);
      const en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const km = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
      return `${(lang === 'km' ? km : en)[m - 1]} ${y}`;
    },
  };
  window.CertPathCore = core;
  if (typeof document === 'undefined' || typeof $ === 'undefined') return;   // Node (unit tests): helpers only

  const V = () => document.getElementById('ctv'), DATA = () => window.CERTPATH;
  const EXT = 'target="_blank" rel="noopener noreferrer"';
  let group = 'all', bound = false;
  try { group = sessionStorage.getItem(GKEY) || 'all'; } catch (e) {}

  const link = (href, text) => `<a href="${esc(href)}" ${EXT}>${esc(text)}<span class="cpsr"> ${esc(U_('cpNewTab'))}</span><span aria-hidden="true"> ↗</span></a>`;
  const tagLabel = k => { const t = { optional: 'cpOptional', recommended: 'cpRecommended', retiring: 'cpRetiring', renamed: 'cpRenamed' }[k]; return t ? U_(t) : String(k); };

  function pill(x, i, n, D) {
    const lv = D.levels.find(l => l.id === x.level), lvName = core.tx(lv, LANG);   // unknown level: no label, neutral colour
    const tags = x.tags.map(t => `<span class="cptag t-${t}">${esc(tagLabel(t))}</span>`).join('')
      + (x.certTag ? `<span class="cptag t-${x.certTag}">${esc(tagLabel(x.certTag))}</span>` : '');
    const arrow = i > 0 && !x.afterDiv ? '<span class="cparr" aria-hidden="true">→</span>' : '';
    return `<li class="cpitem">${arrow}<div class="cppill lv-${esc(x.level)}${x.dashed ? ' dashed' : ''}${x.later ? ' later' : ''}" data-cert="${esc(x.cert)}"${x.note ? ` tabindex="0" title="${esc(x.note)}"` : ''}>`
      + `${lvName ? `<span class="cplv">${esc(lvName)}</span>` : ''}<b class="cpname" lang="en">${esc(x.name)}</b>`
      + (tags ? `<span class="cptags">${tags}</span>` : '')
      + `<span class="cpsr">. ${esc(U_('cpStepOf').replace('{i}', i + 1).replace('{n}', n))}${x.note ? '. ' + esc(x.note) : ''}</span></div></li>`;
  }

  function roleCard(r, D) {
    const m = core.pathModel(D, r, LANG), n = m.filter(x => x.type === 'pill').length, t = core.tx(r, LANG);
    let k = 0;
    const items = m.map((x, j) => {
      if (x.type === 'divider') return `<li class="cpdiv" data-divider><span>${esc(U_('cpDeeper'))}</span></li>`;
      return pill({ ...x, afterDiv: j > 0 && m[j - 1].type === 'divider' }, k++, n, D);
    }).join('');
    return `<li class="cprolei"><article class="cprole" data-role="${esc(r.id)}" aria-labelledby="cpr-${esc(r.id)}">`
      + `<h3 id="cpr-${esc(r.id)}">${esc(t.title)}</h3><p>${esc(t.text)}</p>`
      + `<ol class="cppath" aria-label="${esc(U_('cpPathLbl').replace('{r}', t.title))}">${items}</ol></article></li>`;
  }

  function roles() {
    const D = DATA(), list = core.filterRoles(D, group);
    $('#cpRoles').innerHTML = list.map(r => roleCard(r, D)).join('');
    $('#cpCount').textContent = U_('cpCount').replace('{n}', list.length);
    V().querySelectorAll('#cpChips button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === (D.groups.some(g => g.id === group) ? group : 'all'))));
  }

  function draw() {
    const D = DATA();
    V().setAttribute('aria-label', U_('cpTitle'));
    const chips = [{ id: 'all', t: U_('cpAll') }, ...D.groups.map(g => ({ id: g.id, t: core.tx(g, LANG) }))]
      .map(c => `<button type="button" class="cpchip" data-g="${esc(c.id)}" aria-pressed="false">${esc(c.t)}</button>`).join('');
    const start = D.start.map(s => { const t = core.tx(s, LANG); return `<li><article class="cpstart"><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></article></li>`; }).join('');
    const legend = D.levels.map(l => `<li><span class="cplvsw lv-${esc(l.id)}" aria-hidden="true"></span>${esc(core.tx(l, LANG))}</li>`).join('');
    const notes = D.notes.map(n => `<li>${esc(core.tx(n, LANG))} ${link(n.source, U_('cpSource'))}</li>`).join('');
    V().innerHTML = `<header class="exh cph"><h1 id="cph" tabindex="-1">${esc(U_('cpTitle'))}</h1>`
      + `<p class="cpintro">${esc(U_('cpIntro'))}</p><p class="cpasof">${esc(U_('cpAsOf').replace('{d}', core.formatAsOf(D.asOf, LANG)))}</p></header>`
      + `<section aria-labelledby="cpStartH"><h2 id="cpStartH">${esc(U_('cpStartH'))}</h2><ul class="cpstarts">${start}</ul></section>`
      + `<section aria-labelledby="cpFindH"><h2 id="cpFindH">${esc(U_('cpFindH'))}</h2>`
      + `<div class="cpchips" id="cpChips" role="group" aria-label="${esc(U_('cpFilterLbl'))}">${chips}</div>`
      + `<p class="cpcount" id="cpCount" role="status" aria-live="polite"></p><ul class="cproles" id="cpRoles"></ul></section>`
      + `<section aria-labelledby="cpLegH"><h2 id="cpLegH">${esc(U_('cpLegendH'))}</h2><ul class="cplegend">${legend}`
      + `<li><span class="cplvsw solid" aria-hidden="true"></span>${esc(U_('cpLegendSolid'))}</li>`
      + `<li><span class="cplvsw dashed" aria-hidden="true"></span>${esc(U_('cpLegendDashed'))}</li>`
      + `<li><span class="cpdivsw" aria-hidden="true"></span>${esc(U_('cpLegendDeeper'))}</li>`
      + `<li><span class="cptag t-retiring" aria-hidden="true">${esc(U_('cpRetiring'))}</span>${esc(U_('cpLegendTag'))}</li></ul></section>`
      + `<section aria-labelledby="cpChgH"><h2 id="cpChgH">${esc(U_('cpChangedH'))}</h2><ul class="cpnotes">${notes}</ul></section>`
      + `<section aria-labelledby="cpSrcH"><h2 id="cpSrcH">${esc(U_('cpLinksH'))}</h2><ul class="cplinks"><li>${link(D.poster, U_('cpPoster'))}</li><li>${link(D.official, U_('cpOfficial'))}</li></ul></section>`
      + `<p class="cpdisc">${esc(U_('cpDisc'))}</p>`;
    roles();
  }

  function bind() {
    if (bound) return; bound = true;
    V().addEventListener('click', e => {
      const b = e.target.closest('#cpChips button');
      if (!b) return;
      group = b.dataset.g;
      try { sessionStorage.setItem(GKEY, group); } catch (err) {}
      roles();
    });
  }

  const CERTS = {
    active: false,
    /** Opens the page; drawn again in the new language after a language switch. */
    open(fresh = !CERTS.active) {
      bind(); CERTS.active = true;
      if (!DATA()) {
        V().innerHTML = `<p class="exmsg" role="status">${esc(U_('cpLoading'))}</p>`;
        K8S_load(['data/certpath.js'], () => {
          if (!CERTS.active) return;
          if (DATA()) CERTS.open(fresh); else V().innerHTML = `<p class="exmsg" role="alert">${esc(U_('cpMissing'))}</p>`;
        });
        return;
      }
      draw();
      if (fresh) $('#cph').focus({ preventScroll: true });
    },
    close() { CERTS.active = false; },
  };
  window.CERTS = CERTS;
})();
