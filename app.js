/* NovaSIS Design System — finalized, read-only site. No chooser. */
(function () {
  const DS = window.NVDS;
  const LS_THEME = 'nvds-theme';
  const root = document.getElementById('root');
  const navEl = document.getElementById('nav');
  const mainEl = document.getElementById('main');
  let theme = localStorage.getItem(LS_THEME) || 'light';
  let view = { type: 'overview', id: null };

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const itemLabel = (i) => i.name;
  const MAT = { 'new': 'New', 'stable': 'Stable', 'reviewed': 'Reviewed', 'promoted-pattern': 'Promoted pattern', 'reconciled-candidate': 'Reconciled candidate', 'prototype-named': 'Prototype-named', 'rejected': 'Rejected', 'component-candidate': 'Component candidate', 'pattern-contract': 'Pattern contract', 'seeded-hypothesis': 'Seeded hypothesis', 'n/a': 'Not applicable' };
  const maturityChip = (m) => m ? '<span class="ds-maturity ' + m.replace('/', '') + '">' + (MAT[m] || m) + '</span>' : '';

  // ---- origin prototype reference (served from repo root) ----------------
  const PROTO_ENTRY = {
    'student-registry': 'student-registry/novasis/entry.html', 'gradebook': 'gradebook/entry.html', 'scheduling': 'scheduling/entry.html',
    'financial': 'financial/entry.html', 'attendance': 'attendance/entry.html', 'reporting-analytics': 'reporting-analytics/entry.html',
    'admissions-intake': 'admissions-intake/entry.html', 'parent-portal': 'parent-portal/entry.html', 'graduation-transcripts': 'graduation-transcripts/entry.html',
    'enrollment-registration': 'enrollment-registration/entry.html', 'timeout-defaults': 'timeout-defaults/entry.html',
    'role-aware-operations-cockpit': 'role-aware-operations-cockpit/entry.html', 'design-system-shell': 'design-system-shell/entry.html',
  };
  const PROTO_OF = {
    'directory-data-table': 'student-registry', 'filter-toolbar': 'student-registry', 'filter-saved-view-toolbar': 'reporting-analytics',
    'saved-view-controls': 'reporting-analytics', 'identity-cell': 'student-registry', 'status-badge': 'student-registry',
    'empty-error-states': 'financial', 'reconciliation-view': 'student-registry', 'record-workspace': 'student-registry',
    'record-context-rail': 'student-registry', 'transaction-ledger-workspace': 'financial', 'three-way-match-panel': 'financial',
    'spreadsheet-matrix-workspace': 'gradebook', 'constraint-entry-grid': 'scheduling', 'conference-schedule-grid': 'scheduling',
    'configuration-editor': 'financial', 'query-builder-workspace': 'reporting-analytics', 'budget-validated-line-form': 'financial',
    'live-constraint-rail': 'scheduling', 'pipeline-summary-strip': 'admissions-intake', 'reporting-scope-bar': 'reporting-analytics',
    'scope-spine': 'role-aware-operations-cockpit', 'school-picker': 'role-aware-operations-cockpit', 'impersonation-banner': 'role-aware-operations-cockpit',
    'simulation-banner-content-treatment': 'scheduling', 'masked-value': 'student-registry', 'precondition-gated-action': 'admissions-intake',
    'scoped-publish-ceremony': 'scheduling', 'lock-distribution-workflow': 'graduation-transcripts', 'audited-outbound-export-ceremony': 'reporting-analytics',
    'async-export-queue': 'reporting-analytics', 'requirement-checklist-ledger': 'graduation-transcripts', 'derived-output-explainability': 'gradebook',
    'verified-ai-suggestion-surface': 'gradebook', 'grade-detail-bottom-inspector': 'gradebook', 'expressive-auth': 'role-aware-operations-cockpit',
    'permission-denied-request-access': 'role-aware-operations-cockpit', 'app-shell': 'role-aware-operations-cockpit', 'side-menu-navbar': 'student-registry',
    'role-aware-nav': 'role-aware-operations-cockpit', 'command-palette': 'reporting-analytics', 'staff-control-plane': 'reporting-analytics',
    'feed-composer': 'timeout-defaults', 'communication-health-console': 'timeout-defaults', 'guardian-mobile-action-flow': 'parent-portal',
    'entity-registry-workspace': 'student-registry', 'profile-360-workspace': 'student-registry', 'queue-triage-workspace': 'admissions-intake',
    'solver-planning-cockpit': 'scheduling', 'lifecycle-pipeline-dashboard': 'admissions-intake', 'analytics-drilldown-dashboard': 'reporting-analytics',
    'teacher-fast-action-workspace': 'gradebook',
  };
  // Live prototypes are only available when served from the repo root (local dev);
  // on a static deploy (e.g. GitHub Pages) they're omitted so nothing 404s.
  const PROTO_ENABLED = !/(github\.io|pages\.dev|netlify\.app)$/i.test(location.hostname);
  // Prototypes whose entry is a draggable "design board" / surface switcher — never shown as a product view.
  const BOARD_PROTOS = { 'graduation-transcripts': 1, 'role-aware-operations-cockpit': 1, 'design-system-shell': 1, 'parent-portal': 1 };
  const originUrl = (it) => { if (!PROTO_ENABLED) return null; const p = it.proto || PROTO_OF[it.slug]; if (!p || BOARD_PROTOS[p] || !PROTO_ENTRY[p]) return null; return { p, url: '/design-system/prototypes/' + PROTO_ENTRY[p] }; };

  // ---- example rendering ------------------------------------------------
  function usage(cap, inner) { return '<div class="ds-usage"><div class="ds-usage-cap">▤ ' + esc(cap) + '</div><div class="ds-frame">' + inner + '</div></div>'; }
  function composeRecipe(recipe) {
    const B = window.NOVASIS_BLOCKS || {};
    return usage('Example — ' + recipe.join(' · '), recipe.map(n => (typeof B[n] === 'function') ? B[n]() : '').join(''));
  }
  const swatch = (v, n) => '<div class="ds-swatch"><div class="chip" style="background:var(' + v + ')"></div><div class="name">' + n + '</div><div class="hex">' + v + '</div></div>';
  function preview(type) {
    switch (type) {
      case 'color': return ['--bg', '--card', '--primary', '--accent', '--focus', '--ok', '--warn', '--danger', '--info'].map(v => swatch(v, v.replace('--', ''))).join('');
      case 'button': return '<button class="nv-btn primary">Primary</button><button class="nv-btn">Secondary</button><button class="nv-btn ghost">Ghost</button><button class="nv-btn danger">Danger</button><button class="nv-btn sm">Small</button><button class="nv-btn" disabled>Disabled</button>';
      case 'input': return '<div style="display:grid;gap:10px;max-width:320px;width:100%"><div class="nv-input"><span class="ph">Search students…</span></div><div class="nv-input focused">focused@example.edu</div><textarea class="nv-textarea" placeholder="Notes…"></textarea></div>';
      case 'badge': return '<span class="nv-badge ok"><span class="dot"></span>Enrolled</span><span class="nv-badge warn"><span class="dot"></span>Pending</span><span class="nv-badge danger"><span class="dot"></span>Review</span><span class="nv-badge info"><span class="dot"></span>Analysis</span><span class="nv-badge inactive"><span class="dot"></span>Withdrawn</span><span class="nv-badge neutral">Draft</span>';
      case 'chip': return '<span class="nv-chip">Grade 9</span><span class="nv-chip active">Active term ✕</span><span class="nv-chip">Campus A ✕</span>';
      case 'avatar': return '<span class="nv-avatar">JS</span><span class="nv-avatar">MK</span><span class="nv-avatar">李</span>';
      case 'toggle': return '<span class="nv-toggle on"><span class="knob"></span></span><span class="nv-toggle"><span class="knob"></span></span><span style="font-size:12px;color:var(--text-3)">on / off</span>';
      case 'checkbox': return '<span class="nv-check on"></span><span class="nv-check"></span><span style="font-size:12px;color:var(--text-3)">checked / unchecked</span>';
      case 'radius': return '<div class="ds-radius-demo" style="border-radius:var(--radius-control)"></div><div class="ds-radius-demo" style="border-radius:var(--radius-card)"></div><div class="ds-radius-demo" style="border-radius:var(--radius-dialog)"></div><span style="font-size:12px;color:var(--text-3)">control · card · dialog</span>';
      case 'shadow': return '<div class="ds-shadow-demo" style="box-shadow:var(--shadow-card)"></div><div class="ds-shadow-demo" style="box-shadow:var(--shadow-pop)"></div><div class="ds-shadow-demo" style="box-shadow:var(--shadow-dialog)"></div><span style="font-size:12px;color:var(--text-3)">card · pop · dialog</span>';
      case 'type': return '<div class="ds-type-row"><div style="font:var(--title-weight) var(--title-size)/1.1 var(--font-display);letter-spacing:-.02em">Section heading</div><div style="font-size:18px;font-weight:500;margin-top:10px">Card title</div><div style="font-size:var(--font-size-base);margin-top:6px">Body copy at the base size sets the operational rhythm.</div><div class="nv-label" style="margin-top:10px">Uppercase label</div></div>';
      case 'space': return [1, 2, 3, 4, 5, 6, 7].map(n => '<div style="text-align:center"><div class="ds-space-box" style="width:var(--s' + n + ')"></div><div style="font-size:10px;color:var(--text-4);margin-top:4px">s' + n + '</div></div>').join('');
      case 'table': return '<table class="nv-table" style="width:100%"><thead><tr><th>Student</th><th>Grade</th><th>Status</th></tr></thead><tbody><tr class="selected"><td class="ident">Jordan Smith<div class="sub">#10241</div></td><td>9</td><td><span class="nv-badge ok"><span class="dot"></span>Enrolled</span></td></tr><tr><td class="ident">Mei Kwan<div class="sub">#10242</div></td><td>10</td><td><span class="nv-badge warn"><span class="dot"></span>Pending</span></td></tr></tbody></table>';
      case 'tabs': return '<div style="width:100%"><div class="nv-tabs"><button class="nv-tab active">Overview</button><button class="nv-tab">Enrollment</button><button class="nv-tab">Records</button></div></div>';
      case 'crumbs': return '<div class="nv-crumbs"><a>Students</a><span class="sep">/</span><a>Grade 9</a><span class="sep">/</span><span class="current">Jordan Smith</span></div>';
      case 'pager': return '<div class="nv-pager"><span class="pg disabled">‹</span><span class="pg current">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">›</span></div>';
      case 'meter': return '<div style="width:240px"><div class="nv-meter"><span style="width:64%"></span></div></div><span style="font-size:12px;color:var(--text-3)">64%</span>';
      case 'spinner': return '<span class="nv-spinner"></span><span style="font-size:12px;color:var(--text-3)">loading…</span>';
      case 'skeleton': return '<div style="display:grid;gap:8px;width:240px"><div class="nv-skeleton" style="height:14px;width:70%"></div><div class="nv-skeleton" style="height:14px"></div><div class="nv-skeleton" style="height:14px;width:50%"></div></div>';
      case 'banner': return '<div style="display:grid;gap:10px;width:100%"><div class="nv-banner info">ℹ︎ Read-only: you are viewing a prior term.</div><div class="nv-banner warn">▲ 3 records need review before publishing.</div><div class="nv-section-msg error">✕ This action cannot be undone.</div></div>';
      case 'empty': return '<div class="nv-empty" style="width:100%"><div class="ic-wrap">∅</div><h4>No students match these filters</h4><p>Try clearing a filter, or import a roster to get started.</p><button class="nv-btn primary sm">Import roster</button></div>';
      default: return (window.NOVASIS_BLOCKS && typeof window.NOVASIS_BLOCKS[type] === 'function') ? window.NOVASIS_BLOCKS[type]() : '';
    }
  }

  // ---- nav --------------------------------------------------------------
  function statusDot(s) { return '<span class="ds-dot ' + (s === 'new' ? 'conflict' : s === 'n/a' ? 'gap' : 'derived') + '"></span>'; }
  function navLink(t, id, inner, active) { return '<button class="ds-nav-link' + (active ? ' active' : '') + '" data-t="' + t + '"' + (id ? ' data-id="' + id + '"' : '') + '>' + inner + '</button>'; }
  function renderNav() {
    let html = navLink('overview', null, '◓ Overview', view.type === 'overview') +
      navLink('doctrine', null, '✦ Doctrine', view.type === 'doctrine') +
      navLink('forbidden', null, '⊘ Forbidden patterns', view.type === 'forbidden');
    DS.categories.forEach(cat => {
      const ci = DS.items.filter(i => i.cat === cat.id);
      html += '<div class="ds-nav-cat"><div class="ds-nav-group-label">' + cat.name + ' · ' + ci.length + '</div></div>';
      const groups = []; ci.forEach(i => { if (!groups.includes(i.group)) groups.push(i.group); });
      groups.forEach(g => {
        html += '<div class="ds-nav-group-label" style="padding-top:6px;color:var(--text-3)">' + esc(g) + '</div>';
        ci.filter(i => i.group === g).forEach(i => {
          html += '<div class="ds-nav-item">' + navLink('item', i.id, statusDot(i.status) + '<span class="label">' + esc(itemLabel(i)) + '</span>', view.type === 'item' && view.id === i.id) + '</div>';
        });
      });
    });
    navEl.innerHTML = html;
    navEl.querySelectorAll('.ds-nav-link').forEach(b => b.addEventListener('click', () => go(b.dataset.t, b.dataset.id || null)));
  }

  // ---- main -------------------------------------------------------------
  function renderMain() {
    if (view.type === 'item') return renderItem(DS.items.find(i => i.id === view.id));
    if (view.type === 'doctrine') return renderDoctrine();
    if (view.type === 'forbidden') return renderForbidden();
    return renderOverview();
  }

  function renderItem(it) {
    if (!it) { mainEl.innerHTML = ''; return; }
    const cat = DS.categories.find(c => c.id === it.cat);
    let h = '<div class="ds-crumb">' + cat.name + ' · ' + esc(it.group) + '</div>';
    h += '<h1 class="ds-h1">' + esc(it.name) + '</h1>';
    h += maturityChip(it.maturity || it.status) + (it.impl ? '<span class="ds-impl">' + esc(it.impl) + '</span>' : '');
    h += '<div class="ds-summary">' + esc(it.summary) + '</div>';
    h += '<div class="ds-spec">' + esc(it.spec) + '</div>';
    if (it.sources && it.sources.length) h += '<div class="ds-meta">' + it.sources.map(s => '<span class="ds-src">' + esc(s) + '</span>').join('') + '</div>';
    if (it.composes && it.composes.length) {
      h += '<div class="ds-sec-label">Composes</div><div class="ds-meta">' + it.composes.map(s => {
        const t = DS.items.find(x => x.slug === s || x.id === 'nv-' + s || x.id === 'arch-' + s);
        return '<span class="ds-src ds-composes"' + (t ? ' data-goitem="' + t.id + '"' : '') + '>' + esc(t ? t.name : s) + '</span>';
      }).join('') + '</div>';
    }
    if (it.seeAlso) {
      const t = DS.items.find(x => x.id === it.seeAlso);
      if (t) h += '<div class="ds-origin">Canonical entry: <span class="ds-link ds-composes" data-goitem="' + t.id + '">' + esc(t.name) + ' &rarr;</span></div>';
    }
    if (it.rejected) h += '<div class="ds-callout" style="border-left:3px solid var(--danger)"><b>Rejected.</b> The derivation ledger marks this pattern <b>rejected</b> — do not build it. See <span class="ds-link ds-composes" data-goto="forbidden">Forbidden patterns &rarr;</span></div>';
    if (it.governanceNote) h += '<div class="ds-callout" style="border-left:3px solid var(--warn)"><b>Governance note.</b> ' + esc(it.governanceNote) + '</div>';
    if (it.decisionSpecs && it.decisionSpecs.length) {
      h += '<div class="ds-sec-label">Specification (resolved)</div><div class="ds-speclist">' +
        it.decisionSpecs.map(d => '<div class="ds-specrow"><span class="ds-speck">' + esc(d.title) + '</span><span class="ds-specv">' + esc(d.value) + '</span></div>').join('') + '</div>';
    }
    if (it.preview && it.preview !== 'none') {
      h += '<div class="ds-sec-label">Example</div><div class="ds-preview">' + preview(it.preview) + '</div>';
    } else if (it.recipe && it.recipe.length) {
      h += '<div class="ds-sec-label">Example</div>' + composeRecipe(it.recipe);
    }
    const og = originUrl(it);
    if (og && it.cat === 'archetypes') {
      h += '<div class="ds-sec-label">Full screen — live prototype</div>';
      h += '<div class="ds-proto"><div class="ds-proto-bar"><span>▤ ' + esc(og.p) + ' — full screen (live)</span><a class="ds-link" href="' + og.url + '" target="_blank" rel="noopener">Open full ↗</a></div>' +
        '<iframe class="ds-proto-frame" src="' + og.url + '" loading="lazy" title="' + esc(og.p) + ' full screen"></iframe></div>';
    } else if (og) {
      h += '<div class="ds-origin">Origin prototype: <a class="ds-link" href="' + og.url + '" target="_blank" rel="noopener">' + esc(og.p) + ' ↗</a> <span class="ds-origin-note">(reference only — needs the prototype server)</span></div>';
    }
    mainEl.innerHTML = h;
    mainEl.querySelectorAll('[data-goitem]').forEach(e => e.addEventListener('click', () => go('item', e.dataset.goitem)));
    mainEl.querySelectorAll('[data-goto]').forEach(e => e.addEventListener('click', () => go(e.dataset.goto, null)));
  }

  function renderOverview() {
    const total = DS.items.length;
    const by = (s) => DS.items.filter(i => i.status === s).length;
    let h = '<h1 class="ds-h1">' + esc(DS.meta.name) + '</h1><div class="ds-summary">' + esc(DS.meta.tagline) + '</div>';
    h += '<div class="ds-callout">The finalized system, in four tiers: <b>Foundations → Components → Patterns → Archetypes</b>, plus <b>Content &amp; microcopy</b>. Every decision is resolved and baked into <code>tokens.css</code>; every item carries a live example built on those tokens. Read it all in one page in the <a class="ds-link" href="document.html">single document ↗</a>, or browse the <a class="ds-link" data-goto="doctrine">Doctrine</a> and <a class="ds-link" data-goto="forbidden">Forbidden patterns</a>.</div>';
    h += '<div class="ds-grid">' + stat(total, 'items') + stat(by('stable'), 'stable', 'ok') + stat(by('new'), 'newly designed', 'info') +
      stat(DS.categories.length, 'tiers') + '</div>';
    DS.categories.forEach(cat => {
      const ci = DS.items.filter(i => i.cat === cat.id);
      h += '<div class="ds-sec-label">' + cat.name + ' · ' + ci.length + '</div><div class="ds-meta">' +
        ci.map(i => '<span class="ds-src" style="cursor:pointer" data-goitem="' + i.id + '"><span class="ds-dot ' + (i.status === 'new' ? 'conflict' : i.status === 'n/a' ? 'gap' : 'derived') + '" style="display:inline-block;margin-right:5px;vertical-align:middle"></span>' + esc(i.name) + '</span>').join('') + '</div>';
    });
    mainEl.innerHTML = h;
    mainEl.querySelectorAll('[data-goitem]').forEach(e => e.addEventListener('click', () => go('item', e.dataset.goitem)));
    mainEl.querySelectorAll('[data-goto]').forEach(e => e.addEventListener('click', () => go(e.dataset.goto, null)));
  }
  function stat(n, l, tone) { return '<div class="ds-stat"><div class="num"' + (tone ? ' style="color:var(--' + tone + ')"' : '') + '>' + n + '</div><div class="lab">' + l + '</div></div>'; }

  function renderDoctrine() {
    let h = '<h1 class="ds-h1">Doctrine</h1><div class="ds-summary">The visual doctrine the whole system is built on (from <code>' + esc(DS.meta.designMd) + '</code>).</div>';
    h += '<div class="ds-grid">' + DS.doctrine.map(d => '<div class="ds-stat"><div style="font:600 13px var(--font-sans);color:var(--text)">' + esc(d[0]) + '</div><div class="lab" style="margin-top:8px;line-height:1.5">' + esc(d[1]) + '</div></div>').join('') + '</div>';
    mainEl.innerHTML = h;
  }
  function renderForbidden() {
    let h = '<h1 class="ds-h1">Forbidden patterns</h1><div class="ds-summary">Hard rules — off-limits in any NovaSIS UI.</div>';
    h += DS.forbidden.map(f => '<div class="ds-forbidden">⊘ ' + esc(f) + '</div>').join('');
    mainEl.innerHTML = h;
  }

  // ---- stepper ----------------------------------------------------------
  let ORDER = [];
  function buildOrder() { ORDER = []; DS.categories.forEach(cat => { const ci = DS.items.filter(i => i.cat === cat.id); const gs = []; ci.forEach(i => { if (!gs.includes(i.group)) gs.push(i.group); }); gs.forEach(g => ci.filter(i => i.group === g).forEach(i => ORDER.push(i.id))); }); }
  function step(dir) { if (!ORDER.length) buildOrder(); const idx = view.type === 'item' ? ORDER.indexOf(view.id) : -1; const ni = idx === -1 ? (dir > 0 ? 0 : ORDER.length - 1) : (idx + dir + ORDER.length) % ORDER.length; go('item', ORDER[ni]); }
  function updateStep() { const el = document.getElementById('stepPos'); if (!el) return; if (!ORDER.length) buildOrder(); if (view.type === 'item') { const idx = ORDER.indexOf(view.id); const it = DS.items.find(x => x.id === view.id); el.innerHTML = '<b>' + esc(it ? it.name : '') + '</b> <span class="num">' + (idx + 1) + ' / ' + ORDER.length + '</span>'; } else { el.innerHTML = '<span class="num">' + ORDER.length + ' items · ◀ ▶ to step</span>'; } }

  function go(type, id) { view = { type, id }; renderNav(); renderMain(); updateStep(); window.scrollTo(0, 0); mainEl.scrollTo(0, 0); }

  function applyTheme() { root.classList.toggle('nv-dark', theme === 'dark'); }
  document.getElementById('themeBtn').addEventListener('click', () => { theme = theme === 'light' ? 'dark' : 'light'; localStorage.setItem(LS_THEME, theme); applyTheme(); });
  document.getElementById('prevBtn').addEventListener('click', () => step(-1));
  document.getElementById('nextBtn').addEventListener('click', () => step(1));
  document.addEventListener('keydown', (e) => { if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

  buildOrder(); applyTheme(); renderNav(); renderMain(); updateStep();
})();
