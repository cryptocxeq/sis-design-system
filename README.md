# SIS Design System

The SIS design system — a **living, versioned** system (currently **v1.1.0**;
see `CHANGELOG.md`). Read-only here: decisions are resolved and baked in, but
they are not frozen — they evolve under the deprecation policy
(`governance/versioning-and-deprecation.md`). No chooser, no external-taxonomy
framing. This is the system of record.

## Run

Served from the **repo root** (so the origin-prototype links resolve):

```powershell
python -m http.server 8620      # from C:\Users\Z\sis\novasis-ai-workflow
```

- Browsable site → http://localhost:8620/novasis-design-system/index.html
- Single document → http://localhost:8620/novasis-design-system/document.html

(`tokens.css` works on `file://`; the live origin-prototype links need the server.)

## What's here

| File | Role |
|---|---|
| `tokens.css` | Finalized tokens + component primitives. **System of record** — values are not meant to be re-chosen. |
| `index.html` + `app.js` + `styles.css` | Browsable read-only site (nav, stepper, doctrine, forbidden). |
| `document.html` + `document.js` | The whole system on one printable page (Print → PDF). |
| `data/taxonomy.js` | The 140 items (carried over from the exploration tool). |
| `data/examples.js` | Live example blocks, rebuilt on the finalized tokens. |
| `data/finalize.js` | The transform: bakes decisions, strips the external-taxonomy framing, fills the gaps, re-statuses items. |
| `data/decisions.json` | The resolved decisions this build was finalized against. |

## How it was built

- **Decisions applied** from `data/decisions.json` — including your three
  overrides: selected rows = **flat tint**, active nav item = **fill only**,
  select = **custom popover trigger**. Each former-conflict item shows its
  resolved values as a read-only "Specification".
- **External-taxonomy references removed** everywhere (names, groups, prose).
  Generic component names (Button, Color, Table) are kept — those are universal
  UI terms, not brand references; the CSS class is shown as a small `.nv-*` chip.
- **Gaps designed** — the 17 items the prototypes never produced (date/time
  picker, calendar, range, spinner, inline edit, progress tracker, image,
  table tree, comment, date label, spotlight, radio, breakpoints, logo,
  illustration motif, …) are now real components specified on SIS tokens,
  marked **New**.
- **Examples are coherent isolated rebuilds** on the finalized tokens — not the
  full prototypes — so nothing contradicts the system or shows a forbidden
  pattern. The source prototype is linked as **origin reference** only.

## Five tiers

Foundations → Components → Patterns → Archetypes → Content & microcopy, plus the
Doctrine and Forbidden-patterns references. Maturity: **Stable** (established),
**New** (newly designed here), **Seeded hypothesis** (archetypes — promote with
evidence).

## Regenerate the document / tokens

The site and document are generated in-browser from the data files — edit
`data/*.js` and reload. `tokens.css` is hand-maintained; change a value there and
both surfaces pick it up.
