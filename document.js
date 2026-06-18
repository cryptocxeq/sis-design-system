/* Single-document renderer — the whole finalized system in one page. */
(function () {
  const DS = window.NVDS;
  const docEl = document.getElementById('doc');
  const root = document.getElementById('root');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MAT = { 'new': 'New', 'stable': 'Stable', 'reviewed': 'Reviewed', 'promoted-pattern': 'Promoted pattern', 'reconciled-candidate': 'Reconciled candidate', 'prototype-named': 'Prototype-named', 'rejected': 'Rejected', 'component-candidate': 'Component candidate', 'pattern-contract': 'Pattern contract', 'seeded-hypothesis': 'Seeded hypothesis', 'n/a': 'Not applicable' };
  const maturityChip = (m) => m ? '<span class="ds-maturity ' + m.replace('/', '') + '">' + (MAT[m] || m) + '</span>' : '';
  const swatch = (v, n) => '<div class="ds-swatch"><div class="chip" style="background:var(' + v + ')"></div><div class="name">' + n + '</div><div class="hex">' + v + '</div></div>';
  function usage(cap, inner) { return '<div class="ds-usage"><div class="ds-usage-cap">▤ ' + esc(cap) + '</div><div class="ds-frame">' + inner + '</div></div>'; }
  function composeRecipe(r) { const B = window.NOVASIS_BLOCKS || {}; return usage('Example — ' + r.join(' · '), r.map(n => (typeof B[n] === 'function') ? B[n]() : '').join('')); }
  function preview(type) {
    switch (type) {
      case 'color': return ['--bg', '--card', '--primary', '--accent', '--focus', '--ok', '--warn', '--danger', '--info'].map(v => swatch(v, v.replace('--', ''))).join('');
      case 'button': return '<button class="nv-btn primary">Primary</button><button class="nv-btn">Secondary</button><button class="nv-btn ghost">Ghost</button><button class="nv-btn danger">Danger</button><button class="nv-btn sm">Small</button>';
      case 'input': return '<div style="display:grid;gap:10px;max-width:320px;width:100%"><div class="nv-input"><span class="ph">Search students…</span></div><div class="nv-input focused">focused@example.edu</div><textarea class="nv-textarea" placeholder="Notes…"></textarea></div>';
      case 'badge': return '<span class="nv-badge ok"><span class="dot"></span>Enrolled</span><span class="nv-badge warn"><span class="dot"></span>Pending</span><span class="nv-badge danger"><span class="dot"></span>Review</span><span class="nv-badge info"><span class="dot"></span>Analysis</span><span class="nv-badge inactive"><span class="dot"></span>Withdrawn</span>';
      case 'chip': return '<span class="nv-chip">Grade 9</span><span class="nv-chip active">Active term ✕</span>';
      case 'avatar': return '<span class="nv-avatar">JS</span><span class="nv-avatar">李</span>';
      case 'toggle': return '<span class="nv-toggle on"><span class="knob"></span></span><span class="nv-toggle"><span class="knob"></span></span>';
      case 'checkbox': return '<span class="nv-check on"></span><span class="nv-check"></span>';
      case 'radius': return '<div class="ds-radius-demo" style="border-radius:var(--radius-control)"></div><div class="ds-radius-demo" style="border-radius:var(--radius-card)"></div><div class="ds-radius-demo" style="border-radius:var(--radius-dialog)"></div>';
      case 'shadow': return '<div class="ds-shadow-demo" style="box-shadow:var(--shadow-card)"></div><div class="ds-shadow-demo" style="box-shadow:var(--shadow-pop)"></div><div class="ds-shadow-demo" style="box-shadow:var(--shadow-dialog)"></div>';
      case 'type': return '<div class="ds-type-row"><div style="font:var(--title-weight) var(--title-size)/1.1 var(--font-display);letter-spacing:-.02em">Section heading</div><div style="font-size:18px;font-weight:500;margin-top:10px">Card title</div><div style="font-size:var(--font-size-base);margin-top:6px">Body copy sets the rhythm.</div><div class="nv-label" style="margin-top:10px">Uppercase label</div></div>';
      case 'space': return [1, 2, 3, 4, 5, 6, 7].map(n => '<div style="text-align:center"><div class="ds-space-box" style="width:var(--s' + n + ')"></div><div style="font-size:10px;color:var(--text-4);margin-top:4px">s' + n + '</div></div>').join('');
      case 'table': return '<table class="nv-table" style="width:100%"><thead><tr><th>Student</th><th>Grade</th><th>Status</th></tr></thead><tbody><tr class="selected"><td class="ident">Jordan Smith</td><td>9</td><td><span class="nv-badge ok"><span class="dot"></span>Enrolled</span></td></tr><tr><td class="ident">Mei Kwan</td><td>10</td><td><span class="nv-badge warn"><span class="dot"></span>Pending</span></td></tr></tbody></table>';
      case 'tabs': return '<div style="width:100%"><div class="nv-tabs"><button class="nv-tab active">Overview</button><button class="nv-tab">Records</button></div></div>';
      case 'crumbs': return '<div class="nv-crumbs"><a>Students</a><span class="sep">/</span><span class="current">Jordan Smith</span></div>';
      case 'pager': return '<div class="nv-pager"><span class="pg current">1</span><span class="pg">2</span><span class="pg">3</span></div>';
      case 'meter': return '<div style="width:240px"><div class="nv-meter"><span style="width:64%"></span></div></div>';
      case 'spinner': return '<span class="nv-spinner"></span>';
      case 'skeleton': return '<div style="display:grid;gap:8px;width:240px"><div class="nv-skeleton" style="height:14px;width:70%"></div><div class="nv-skeleton" style="height:14px"></div></div>';
      case 'banner': return '<div style="display:grid;gap:10px;width:100%"><div class="nv-banner info">ℹ︎ Read-only.</div><div class="nv-section-msg error">✕ Cannot be undone.</div></div>';
      case 'empty': return '<div class="nv-empty" style="width:100%"><div class="ic-wrap">∅</div><h4>No matches</h4><p>Clear a filter to continue.</p></div>';
      default: return (window.NOVASIS_BLOCKS && typeof window.NOVASIS_BLOCKS[type] === 'function') ? window.NOVASIS_BLOCKS[type]() : '';
    }
  }
  const exampleHtml = (it) => (it.preview && it.preview !== 'none') ? '<div class="ds-preview">' + preview(it.preview) + '</div>' : (it.recipe && it.recipe.length ? composeRecipe(it.recipe) : '');

  const catDesc = {
    foundations: 'Tokens, color, type, space, elevation, motion, iconography — the raw, binding decisions.',
    components: 'The reusable building blocks, each on the finalized tokens.',
    patterns: 'Recurring solutions to recurring problems — components + rules composed.',
    archetypes: 'Whole-screen recipes that compose patterns and components.',
    content: 'How the words in the UI are written — voice, microcopy, capitalization, inclusivity.',
  };

  let h = '<h1 class="cover" id="cover">' + esc(DS.meta.name) + '</h1><div class="cover-sub">' + esc(DS.meta.tagline) + '</div>';
  // doctrine
  h += '<div class="doc-cat" id="cat-doctrine">Doctrine</div><div class="doc-cat-desc">The visual doctrine the whole system is built on.</div>';
  h += '<div class="ds-grid">' + DS.doctrine.map(d => '<div class="ds-stat"><div style="font:600 13px var(--font-sans)">' + esc(d[0]) + '</div><div class="lab" style="margin-top:8px;line-height:1.5">' + esc(d[1]) + '</div></div>').join('') + '</div>';
  // categories + items
  DS.categories.forEach(cat => {
    h += '<div class="doc-cat" id="cat-' + cat.id + '">' + esc(cat.name) + '</div><div class="doc-cat-desc">' + esc(catDesc[cat.id] || '') + '</div>';
    DS.items.filter(i => i.cat === cat.id).forEach(it => {
      h += '<div class="doc-item" id="it-' + it.id + '">';
      h += '<h3>' + esc(it.name) + ' ' + maturityChip(it.maturity || it.status) + (it.impl ? '<span class="ds-impl">' + esc(it.impl) + '</span>' : '') + '<span class="grp">' + esc(it.group) + '</span></h3>';
      h += '<div class="ds-summary" style="margin:6px 0 4px">' + esc(it.summary) + '</div>';
      h += '<div class="ds-spec">' + esc(it.spec) + '</div>';
      if (it.decisionSpecs && it.decisionSpecs.length) h += '<div class="ds-speclist" style="margin-top:12px">' + it.decisionSpecs.map(d => '<div class="ds-specrow"><span class="ds-speck">' + esc(d.title) + '</span><span class="ds-specv">' + esc(d.value) + '</span></div>').join('') + '</div>';
      const ex = exampleHtml(it);
      if (ex) h += '<div style="margin-top:12px">' + ex + '</div>';
      h += '</div>';
    });
  });
  // forbidden
  h += '<div class="doc-cat" id="cat-forbidden">Forbidden patterns</div><div class="doc-cat-desc">Hard rules — off-limits in any SIS UI.</div>';
  h += DS.forbidden.map(f => '<div class="ds-forbidden">⊘ ' + esc(f) + '</div>').join('');
  docEl.innerHTML = h;

  // left sidebar nav (docs-style) + scroll-spy
  const docSide = document.getElementById('docSide');
  let side = '<a href="#cover">Overview</a><a href="#cat-doctrine">Doctrine</a>';
  DS.categories.forEach(cat => {
    side += '<div class="cat">' + esc(cat.name) + '</div>';
    DS.items.filter(i => i.cat === cat.id).forEach(i => side += '<a href="#it-' + i.id + '">' + esc(i.name) + '</a>');
  });
  side += '<div class="cat">Reference</div><a href="#cat-forbidden">Forbidden patterns</a>';
  docSide.innerHTML = side;
  const links = {}; docSide.querySelectorAll('a').forEach(a => links[a.getAttribute('href').slice(1)] = a);
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && links[e.target.id]) {
        Object.values(links).forEach(a => a.classList.remove('active'));
        const a = links[e.target.id]; a.classList.add('active');
        if (a.offsetTop < docSide.scrollTop || a.offsetTop > docSide.scrollTop + docSide.clientHeight - 40) docSide.scrollTop = a.offsetTop - 120;
      }
    });
  }, { rootMargin: '-64px 0px -78% 0px', threshold: 0 });
  document.querySelectorAll('#doc [id]').forEach(el => obs.observe(el));

  let theme = localStorage.getItem('nvds-theme') || 'light';
  const applyTheme = () => root.classList.toggle('nv-dark', theme === 'dark');
  applyTheme();
  document.getElementById('themeBtn').addEventListener('click', () => { theme = theme === 'light' ? 'dark' : 'light'; localStorage.setItem('nvds-theme', theme); applyTheme(); });
  document.getElementById('printBtn').addEventListener('click', () => {
    const wasDark = root.classList.contains('nv-dark');
    if (wasDark) root.classList.remove('nv-dark');
    const restore = () => { if (wasDark) root.classList.add('nv-dark'); window.removeEventListener('afterprint', restore); };
    window.addEventListener('afterprint', restore);
    window.print();
  });
})();
