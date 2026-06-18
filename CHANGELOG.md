# Changelog — SIS Design System

All notable changes to the finalized design system. Format follows
[Keep a Changelog](https://keepachangelog.com/); the system uses semantic
versioning (see `governance/versioning-and-deprecation.md`).

## [1.1.0] — 2026-06-19

### Added
- Governance docs: `voice-and-content`, `motion`, `accessibility` (+ contrast
  audit), `operating-procedure`, `implementation-bridge`, `archetypes-reconciliation`.
- 10 new pattern stubs (Multi-Step Wizard, Notification Inbox, Global Search,
  Settings & Preferences, Data Import, Activity Timeline, Bulk Edit, Onboarding
  Flow, Save & Draft, Contextual Help).
- Tokens: `--motion-page`, breakpoint scale (`--bp-*`), lifecycle status-role
  tokens, `--s11`, `--shadow-hero`.
- Forbidden patterns: emoji / decorative pictographs; draggable design boards.

### Changed
- **a11y:** light-mode `--ok` / `--warn` / `--info` darkened to clear WCAG AA on
  their tints (mirrored into DESIGN.md and the chooser).
- Overlap merged: Dropdown menu → Menu; Popup → Inline dialog.
- Archetypes reconciled against governance and **promoted** seeded-hypothesis → reviewed.

### Fixed
- Emoji scrubbed from all examples (lock now an inline SVG).
- Side-drawer record-browsing removed from the Student Registry, Parent Portal,
  and Enrollment prototypes (routed to full-page workspaces); dead Drawer /
  PeekDrawer code deleted.

## [1.0.0] — 2026-06-18

### Added
- Finalized design system: foundations, components, patterns, archetypes,
  content. All decisions baked in; browsable site + single document; public
  GitHub Pages deploy.
- DESIGN.md ↔ tokens reconciled (base size, status-role tokens, breakpoints,
  hero shadow, token source-of-record declared).
