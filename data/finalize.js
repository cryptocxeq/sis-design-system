/* ============================================================================
   Finalize layer — turns the exploration taxonomy into the FINALIZED system:
   - bakes in the resolved decisions (your decisions.json) as read-only spec
   - removes all references to the external reference taxonomy
   - fills the former "gaps" with real components designed on NovaSIS tokens
   - re-statuses items (stable / new / hypothesis) and drops the chooser concepts
   Produces window.NVDS, consumed by app.js and document.js.
   ========================================================================= */
(function () {
  const SRC = window.NOVASIS_DS;

  // Your resolved choices (from decisions.json). Value = chosen option id.
  const CHOSEN = {
    'token-architecture': 'nv-class', 'status-light': 'muted-graphite', 'type-base': 's14',
    'type-title': '30-500', 'type-label-tracking': 't16', 'radius-control': 'r10', 'radius-card': 'r14',
    'radius-dialog': 'r18', 'control-height': 'h36', 'control-accent': 'accent', 'input-focus': 'blue',
    'focus-ring': 'split', 'danger-style': 'tinted', 'badge-style': 'mixedcase', 'tab-indicator': 'accent-strong',
    'table-selected': 'flat', 'avatar-size': 'a28', 'icon-size': 'i16', 'icon-stroke': 's175', 'z-scale': 'canonical',
    'skeleton-timing': 'ease', 'shell-sidebar': 'w240', 'shell-rail': 'r56', 'shell-topbar': 't52',
    'nav-context': 'spine', 'nav-active': 'fill', 'field-label': 'uppercase', 'select-style': 'trigger',
    'message-model': 'three',
  };
  const chosenOption = (key) => {
    const d = SRC.decisions[key]; if (!d) return null;
    return d.options.find(o => o.id === CHOSEN[key]) || d.options.find(o => o.recommended) || d.options[0];
  };

  // Strip every reference to the external taxonomy from prose.
  function scrub(s) {
    if (!s) return s;
    return s
      .replace(/NovaSIS/g, 'SIS')
      .replace(/\s*\(NovaSIS extension\)/g, '')
      .replace(/maps to Atlassian "Page layouts",?\s*/gi, 'is a page-level layout, ')
      .replace(/They map to Atlassian "Page layouts",\s*/gi, '')
      .replace(/Mirrors Atlassian['’]s own taxonomy and\s*/gi, 'Consolidates the ')
      .replace(/Mirrors Atlassian\.?/gi, '')
      .replace(/NovaSIS merges Atlassian ([A-Za-z]+) \+ ([A-Za-z]+)/g, 'NovaSIS merges $1 + $2')
      .replace(/the Atlassian Design System/gi, 'this design system')
      .replace(/Atlassian Design System/gi, 'the design system')
      .replace(/Atlassian["“][^"”]*["”]/g, 'the standard')
      .replace(/\bAtlassian\b/g, '')
      .replace(/ {2,}/g, ' ')
      .trim();
  }

  // Real designs for the items the prototypes never produced. Built on NovaSIS
  // tokens + existing components. preview points at a block in examples.js.
  const GAP = {
    'c-datepicker': { maturity: 'new', preview: 'datepicker',
      summary: 'Calendar popover anchored to a text field for picking a date (and time).',
      spec: 'Trigger = a Text field (--input surface) with a calendar icon. The popover uses the Dialog surface (--dialog, 1px --border-strong, --radius-dialog, --shadow-pop). Day cells are 30px; the selected day fills with --accent / --primary-text, today carries an --accent-surface ring, out-of-month days drop to --text-4. Keyboard: arrows move by day, PageUp/Down by month, Enter selects, Esc closes; the active cell shows the input focus ring. Range mode tints in-range days with --accent-surface. Time, when needed, is a paired hour/minute Select below the grid.' },
    'c-calendar': { maturity: 'new', preview: 'datepicker',
      summary: 'Standalone month grid for date display and selection (the picker without the input).',
      spec: 'Same grid as the Date picker but inline rather than in a popover — for scheduling and availability surfaces. Supports single, multi, and range selection, event dots under days (semantic status colors), and a month/year header with prev/next. Never used as a layout decoration; it is an input.' },
    'c-range': { maturity: 'new', preview: 'rangedemo',
      summary: 'Slider for choosing a value (or range) along a continuum.',
      spec: 'Track 4px on --secondary, filled portion --accent, thumb 16px --elevated with 1px --border-strong and the focus ring on keyboard focus. Arrow keys step; Home/End jump to min/max. A live value bubble appears above the thumb on interaction. Dual-thumb range tints the span with --accent. Use for thresholds and weights, never for precise numeric entry (pair with a Text field for that).' },
    'c-spinner': { maturity: 'new', preview: 'spinner',
      summary: 'Indeterminate loading indicator sized to its context.',
      spec: 'A 2px ring on --border-strong with an --accent top arc rotating at 0.7s linear; sized to --icon-size by default, scalable. Respects prefers-reduced-motion (the animation stops). Use for short waits inside a control or panel; for content that has structure, prefer the Skeleton.' },
    'c-inlineedit': { maturity: 'new', preview: 'inlineEdit',
      summary: 'Click-to-edit a value in place, with explicit save/cancel.',
      spec: 'Read state shows the value with a quiet Edit affordance on hover/focus. Activating swaps in a Text field (or Select) at the same position, with Save (primary) and Cancel (ghost) and Esc-to-cancel / Enter-to-save. Validation and saving states reuse the Form rules; a failed save keeps the editor open with an inline message. Never silently discards edits.' },
    'c-progresstracker': { maturity: 'new', preview: 'tracker',
      summary: 'Linear, numbered multi-step progress indicator.',
      spec: 'Horizontal steps: completed = --accent fill with check, current = --accent-surface ring + bold label, upcoming = --secondary. Connectors are 2px --border-strong. Each step is a labelled landmark; the current step is announced to assistive tech. For requirement bundles where order is not linear, use the Requirement Checklist Ledger pattern instead.' },
    'c-tabletree': { maturity: 'new', preview: 'treedemo',
      summary: 'Hierarchical table — rows that expand into child rows.',
      spec: 'Built on the Table: a disclosure caret in the first column indents children by --s4 per level and rotates on expand. Selection, density, and the four data states are inherited from the Table. Expansion state is keyboard-operable (Right/Left to open/close, Up/Down to move). Use for nested structures (district → school → grade); for flat lists use the Directory Data Table.' },
    'c-comment': { maturity: 'new', preview: 'commentdemo',
      summary: 'A single authored note: identity + timestamp + body, optionally threaded.',
      spec: 'Avatar + name + relative timestamp header over a body on a Card surface. Edited/resolved states use a Badge. Replies indent by --s5 with a connector line. Mentions render as accent links. Composing reuses the Text area and Form rules. Pairs with the Feed Composer pattern for audience-scoped messages.' },
    'c-image': { maturity: 'new', preview: 'imagebox',
      summary: 'Aspect-ratio image wrapper with consistent framing and fallback.',
      spec: 'A box that locks an aspect ratio (16:9, 4:3, 1:1) so layout never shifts as images load, with object-fit: cover, --radius-card corners, and a 1px --border. Loading shows a Skeleton; failure shows a framed-icon fallback on --secondary. Supports a caption slot (Caption type) below. Decorative images are marked empty-alt; meaningful ones require alt text.' },
    'c-datelabel': { maturity: 'new', preview: 'datelabel',
      summary: 'Standardized date/time display with absolute + relative forms.',
      spec: 'Renders an ISO date in mono (--font-mono) with an optional relative form ("2 days ago") in --text-3, and the full timestamp on hover via Tooltip. One component governs all date formatting so the product never mixes styles. Overdue/upcoming variants borrow the warn/info status colors.' },
    'c-spotlight': { maturity: 'new', preview: 'spotlight',
      summary: 'Onboarding coachmark that points at a feature.',
      spec: 'A small Card (--accent border) anchored to a target with a dimmed Blanket behind it, a title, one line of copy, a step counter, and a primary "Got it". Dismissible and never blocks the underlying task permanently. Used sparingly for genuinely new capabilities, not as a tour of everything.' },
    'c-radio': { maturity: 'new', preview: 'radiodemo',
      summary: 'Single-choice control — inline dots or selectable option cards.',
      spec: 'Inline: 15px circle, 2px --border-strong, selected shows a 7px --control-on dot and accent border. Card form: the whole option is a selectable Card that fills --accent-surface and borders --accent when chosen — for higher-stakes choices that benefit from a description. Grouped radios share one label and are arrow-key navigable.' },
    'f-responsive': { maturity: 'new', preview: 'breakpoints',
      summary: 'A shared breakpoint token scale (newly standardized).',
      spec: 'Five named breakpoints replace the prototypes’ ad-hoc literals: --bp-mobile 576, --bp-tablet 768, --bp-small 992, --bp-desktop 1280, --bp-large 1280+. Grids collapse before hierarchy does; actions stack before text compresses; optical accents simplify first. Content max-width stays --content-max (1320px).' },
    'f-logo': { maturity: 'new', preview: 'logo',
      summary: 'Wordmark and app mark with clear-space rules (newly defined).',
      spec: 'The "NovaSIS" wordmark is set in Inter Tight 600 with −0.02em tracking. Minimum clear space equals the cap height on all sides; minimum size 16px. On dark it uses --text; on light --text. A compact app mark (the ◓ glyph in --accent) is used where the full wordmark does not fit (favicon, collapsed rail). No gradient, glow, or warm-metallic treatment.' },
    'f-illustration': { maturity: 'new', preview: 'illustrationDemo',
      summary: 'A restrained framed-icon motif in place of spot illustrations.',
      spec: 'NovaSIS does not use decorative spot illustration. Empty, error, and onboarding moments use a single framed-icon motif: a Lucide-style icon in a --secondary tile with a 1px --border and --radius-card. This keeps operational surfaces calm and on-brand. If richer imagery is ever needed, it stays monochromatic and graphite-aligned.' },
    'f-icon': { preview: 'icongallery',
      summary: 'One consolidated, de-duplicated Lucide-style icon registry (60 icons).',
      spec: 'SIS uses a single icon set — `icons/registry.js` (`SIS_ICONS` + `SISIcon(name)`). 24x24 viewBox, fill none, stroke currentColor, round caps, `stroke-width: var(--icon-stroke)`, size `var(--icon-size)`. Icons are decorative (aria-hidden) — the control carries the label; status is never icon/colour only. Add to the registry, never hand-roll per feature. Full rules: governance/iconography.md.' },
    'p-inlineedit': { maturity: 'new', preview: 'inlineEdit',
      summary: 'The inline-edit interaction pattern (read ↔ edit in place).',
      spec: 'See the Inline edit component. As a pattern: prefer inline edit for low-risk single fields where context matters; escalate to a full Record Workspace edit for consequential or multi-field changes. Always explicit save/cancel; never autosave destructive changes.' },
    'p-premium': { maturity: 'n/a', preview: 'naNote',
      summary: 'Not applicable — NovaSIS is an internal system with no upsell surfaces.',
      spec: 'Retained only to show the area was considered. Internal student-information software has no premium/upgrade states; this is intentionally empty rather than a gap to fill.' },
    // deepen the two weak existing entries the user flagged
    'c-table': { preview: 'tableFull',
      summary: 'Dense, scannable data table — the backbone of operational surfaces.',
      spec: 'Sticky uppercase header on --shell with sort carets (click to sort, aria-sort announced); rows at 13px with --border separators and hover --secondary. Selected rows use a flat --selection tint (finalized: no left bar). Density is token-driven (--row-h: compact 44 / default 56 / comfortable 64). Identity-bearing columns lead; numeric columns right-align. The four data states — loading (skeleton rows that preserve structure), clean-empty, filtered-empty, error (in-table, with retry) — are first-class, never a blank box. Directories must ship search, filter, and pagination at district scale.' },
    'c-dynamictable': { preview: 'tableFull' },
    // overlap resolution — defer duplicates to the canonical entry
    'c-dropdown': { seeAlso: 'c-menu', summary: 'Anchored action list — the same component as Menu.',
      spec: 'Identical to Menu: a popover list of actions/options anchored to a trigger. Dialog surface, --border-strong, --shadow-pop; items at --radius-control with hover --secondary; separator and a danger item variant. "Dropdown menu" and "Menu" are one component — see Menu.' },
    'c-popup': { seeAlso: 'c-inlinedialog', summary: 'Anchored overlay container — the same surface as Inline dialog (Popover).',
      spec: 'The generic anchored-overlay primitive. "Popup", "Inline dialog", and "Popover" are one surface in SIS; Tooltip is its label-only variant. Use Inline dialog as the canonical entry — see Inline dialog.' },
    // archetype reconciliation — governance divergence notes (origin prototype vs finalized rules)
    'arch-entity-registry-workspace': { governanceNote: 'Origin prototype browses records via a side detail drawer (forbidden). The isolated rebuild uses a full-page Record Workspace; the drawer / tweaks chrome is dropped.' },
    'arch-profile-360-workspace': { governanceNote: 'In the prototype this is reached via the forbidden registry drawer — route to the full page instead.' },
    'arch-spreadsheet-matrix-workspace': { governanceNote: 'Explain-this-cell uses a forbidden "drawer" preset in the prototype; use the bottom inspector / inline / popover instead.' },
    'arch-teacher-fast-action-workspace': { governanceNote: 'No dedicated fast-action screen exists yet — build it, do not reuse the full gradebook grid.' },
    'arch-analytics-drilldown-dashboard': { governanceNote: 'Structural gap: the prototype has no per-row drilldown route (the grid is the leaf). Add a summary-to-cause detail path.' },
    'arch-guardian-mobile-action-flow': { governanceNote: 'The prototype wraps the flow in a staff / phone surface switcher (a board) — show the guardian mobile flow only, not the switcher.' },
  };

  // Stubs for the patterns identified as missing (newly added; to be fully specified).
  const NEW_PATTERNS = [
    ['multi-step-wizard', 'Multi-Step Wizard', 'Forms & flows', ['tracker', 'formBlock'], 'A guided multi-step flow (admissions intake, enrollment): a Progress Tracker plus one focused step per screen, with Back/Next, per-step validation, and a review-before-submit step. Draft is preserved between steps.'],
    ['notification-inbox', 'Notification Inbox', 'Messaging & comms', ['inbox'], 'A user-facing list of notifications (distinct from the ops-facing Communication Health Console): read/unread, grouped by recency, each with a status badge and a deep link to the source. Critical items never rely on a toast alone.'],
    ['global-search', 'Global Search Results', 'Navigation & shell', ['commandPalette'], 'A full results surface beyond the Command Palette accelerator: typed/grouped results (students, staff, records), permission-filtered, with empty and no-permission states shown rather than silently omitted.'],
    ['settings-preferences', 'Settings & Preferences', 'Forms & flows', ['formBlock'], 'A user-level preferences surface (distinct from the admin Configuration Editor): grouped settings, immediate or explicit-save semantics stated, read-only and permission states.'],
    ['data-import', 'Data Import & Mapping', 'Data tables', ['toolbar', 'table'], 'Upload a file, map columns to fields, preview validated rows with per-row errors, then commit as a governed job. Never imports silently — the preview + error pass is mandatory.'],
    ['activity-timeline', 'Activity Timeline', 'Record workspaces', ['timeline'], 'A standalone chronological history of changes on a record (who / what / when), distinct from the in-page audit summary. Read-only; entries link to the change.'],
    ['bulk-edit', 'Bulk Edit Surface', 'Data tables', ['bulkBar', 'table'], 'A reusable multi-select + bulk-action contract (lifted out of the directory table): selection bar with count, the available actions, a preview of the blast radius, and a confirmation for consequential changes.'],
    ['onboarding-flow', 'Onboarding Flow', 'Messaging & banners', 'spotlight', 'Sequences Spotlight coachmarks for genuinely new capabilities, dismissible, never blocking the task. Used sparingly — not a tour of everything.'],
    ['save-draft', 'Save & Draft', 'Ceremonies', 'banner', 'Lightweight draft/autosave semantics for low-risk edits (distinct from the commit Ceremonies): a clear saved/saving/unsaved indicator, never autosaving destructive changes.'],
    ['help-contextual', 'Contextual Help', 'Navigation & shell', 'popoverdemo', 'In-context assistance anchored to a control (a Popover with a short explanation and a link to docs), rather than a separate help section. Optional, never required to complete a task.'],
  ].map(([slug, name, grp, ex, spec]) => {
    const o = { id: 'np-' + slug, slug: slug, cat: 'patterns', group: 'SIS patterns — ' + grp, name: name,
      status: 'new', maturity: 'new', summary: spec.split('.')[0] + '.', spec: spec + '\n\n(Stub — newly identified pattern; full cross-prototype contract to follow.)',
      sources: ['(new)'] };
    if (Array.isArray(ex)) o.recipe = ex; else o.preview = ex;
    return o;
  });

  const STATUS = { gap: 'new', conflict: 'stable', derived: 'stable' };

  function displayName(it) {
    const n = it.novasis;
    if ((it.cat === 'patterns' || it.cat === 'archetypes') && n && n !== '—') return n;
    const a = it.atlassian;
    if (!a || /NovaSIS/i.test(a) || /Page layouts \(NovaSIS/.test(a)) return n;
    return a; // generic component/foundation name (Button, Color, …) — not a brand reference
  }
  function finalizeItem(it) {
    const g = GAP[it.id] || {};
    const out = Object.assign({}, it, g);
    out.name = scrub(displayName(it));
    out.impl = (it.cat === 'components' && /^\./.test(it.novasis || '')) ? it.novasis : null;
    out.group = scrub(it.group === 'Atlassian patterns' ? 'Common patterns' : it.group);
    out.tier = (SRC.categories.find(c => c.id === it.cat) || {}).name || it.cat;
    out.maturity = g.maturity || it.maturity || null;
    // Promotion pipeline: patterns/archetypes derive their rung from the derivation
    // ledger (window.SIS_LEDGER, generated by scripts/ai/sync-ledger-maturity.js).
    if (window.SIS_LEDGER && it.slug) {
      const led = it.cat === 'patterns' ? (window.SIS_LEDGER.patterns || {})[it.slug]
        : it.cat === 'archetypes' ? (window.SIS_LEDGER.archetypes || {})[it.slug] : null;
      if (led) {
        out.maturity = led.status;
        out.ledgerStatus = led.status;
        out.productionValidated = led.productionValidated;
        if (led.status === 'rejected') out.rejected = true;
      }
    }
    out.status = g.maturity ? g.maturity : (STATUS[it.status] || 'stable');
    out.summary = scrub(g.summary || it.summary);
    out.spec = scrub(g.spec || it.spec);
    // finalized decision statements (read-only) for former-conflict items
    if (it.decisions && it.decisions.length) {
      out.decisionSpecs = it.decisions.map(k => {
        const d = SRC.decisions[k], o = chosenOption(k);
        return { title: d.title, value: o ? o.label : '', note: scrub(o && o.note ? o.note : '') };
      });
    }
    delete out.decisions; // no chooser in the finalized system
    return out;
  }

  window.NVDS = {
    meta: {
      name: 'SIS Design System',
      tagline: 'The SIS design system — Quiet Graphite. A living, versioned system (v1.1.0) derived from 14 prototypes; decisions are resolved but evolve under the deprecation policy.',
      designMd: SRC.meta.designMd,
      generated: SRC.meta.generated,
    },
    categories: SRC.categories.map(c => c.id === 'content' ? { id: 'content', name: 'Content & microcopy' } : c),
    items: SRC.items.map(finalizeItem).concat(NEW_PATTERNS),
    forbidden: SRC.forbidden.map(scrub),
    doctrine: SRC.doctrine.map(d => [scrub(d[0]), scrub(d[1])]),
    decisions: SRC.decisions,
    chosen: CHOSEN,
    chosenOption,
  };
})();
