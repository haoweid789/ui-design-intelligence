# ACCESSIBILITY.md — Newswire WCAG 2.2 AA Governance (v2.2.0)

Newswire is engineered to satisfy **WCAG 2.2 Level AA** across both Light (`#ffffff`) and Dark (`#101010`) themes, including high-contrast Windows Forced Colors and keyboard-only newsroom operation.

---

## 1. Audited Contrast Ratios

| Surface / Control | Light Theme Pair | Light Ratio | Dark Theme Pair | Dark Ratio | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Headline & Body | `#111111` on `#ffffff` | `18.88:1` | `#f2f2f2` on `#101010` | `17.11:1` | Pass AAA |
| Index Box Text | `#111111` on `#f6f6f6` | `17.44:1` | `#f2f2f2` on `#1a1a1a` | `15.49:1` | Pass AAA |
| Muted Eyebrows & Decks | `#525252` on `#f6f6f6` | `7.16:1` | `#a3a3a3` on `#1a1a1a` | `6.85:1` | Pass AA+ |
| UTC Timestamps | `#666666` on `#ffffff` | `5.74:1` | `#8a8a8a` on `#101010` | `5.44:1` | Pass AA+ |
| Live Crimson Badge / CTA | `#ffffff` on `#c81e1e` | `5.96:1` | `#101010` on `#ef4444` | `5.06:1` | Pass AA+ |
| Amber Badge Fill | `#111111` on `#d97706` | `5.93:1` | `#101010` on `#f59e0b` | `8.91:1` | Pass AA+ |
| Amber Text Link | `#9a4d04` on `#ffffff` | `5.85:1` | `#fbbf24` on `#101010` | `11.12:1` | Pass AA+ |
| Action Pill Button | `#ffffff` on `#111111` | `18.88:1` | `#101010` on `#f2f2f2` | `17.11:1` | Pass AAA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Context | Guaranteed Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Any page | Reveals the `"Skip to dispatches"` link anchored to `<main id="main-content">` |
| `Cmd+K` / `Ctrl+K` | Global | Opens the Newsroom Command Search dialog (`role="dialog" aria-modal="true"`) |
| `ArrowUp` / `ArrowDown` | Custom Select & Command Palette | Cycles options cleanly with visible active highlight (`aria-activedescendant`) |
| `Home` / `End` | Custom Select | Jumps immediately to first or last desk option |
| `Enter` / `Space` | Custom Select & Action Controls | Commits selection or activates toggle without scrolling page |
| `Escape` (Capture Phase) | Nested Overlays | Closes open dropdown BEFORE modal/drawer, and modal/drawer BEFORE parent host panel; restores focus to trigger |

---

## 3. Landmarks, Live Regions & Focus Discipline

- **Landmarks**: Every page includes `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, and `<footer>`, plus `<article>` wrappers for individual dispatches and `<aside>` for Most Read / right rails.
- **Focus Visibility**: `:focus-visible` renders a crisp `2px solid var(--focus-ring)` with `2px` offset—never suppress focus outlines with `outline: none` without a higher-contrast replacement.
- **Live Announcements**: Wire updates, saved story toggles, copy confirmations, and saved settings report status via `role="status" aria-live="polite"`. Critical feed errors use `role="alert"`.
- **Touch Targets**: All buttons, desk chips, and header controls meet or exceed `36px–44px` hit areas with clear spacing so mobile readers at `390px` never mis-tap adjacent filters.
- **Forced Colors (`@media (forced-colors: active)`)**: Overrides `--border` to `CanvasText` and `--primary`, `--accent`, `--focus-ring` to `Highlight` so rules and LIVE alerts stay unmistakable in Windows High Contrast Mode.
