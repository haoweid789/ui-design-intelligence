# Showcase — Masonry Gallery — Accessibility Specification (v2.2.0)

## 1. WCAG 2.2 AA Contrast Audit

All text, controls, and focus indicators are verified against WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` large display/UI boundaries):

| Pair (Foreground / Background) | Light Ratio | Dark Pair | Dark Ratio | Status |
| :--- | :--- | :--- | :--- | :--- |
| Primary Ink / Canvas (`#0d0c22` on `#ffffff`) | `19.5:1` | `#f5f5f9` on `#0d0d12` | `17.8:1` | AAA |
| Secondary Ink / Surface (`#3d3a4e` on `#f8f7f4`) | `9.9:1` | `#c9c8d8` on `#171720` | `10.4:1` | AAA |
| Muted Ink / Canvas (`#5f5b70` on `#ffffff`) | `6.5:1` | `#9b99ad` on `#0d0d12` | `6.9:1` | AA+ |
| Primary Pill Ink (`#ffffff` on `#0d0c22`) | `19.5:1` | `#0d0d12` on `#f5f5f9` | `17.8:1` | AAA |
| Rose Accent Pill (`#ffffff` on `#d92b6b`) | `4.66:1` | `#0d0d12` on `#f472b6` | `7.89:1` | AA / AAA |
| Rose Hover Pill (`#ffffff` on `#be1f5a`) | `5.68:1` | `#0d0d12` on `#f9a8d4` | `11.1:1` | AA / AAA |
| Available Badge (`#047857` on `#ffffff`) | `5.48:1` | `#34d399` on `#171720` | `9.3:1` | AA / AAA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Behavior |
| :--- | :--- |
| `Tab` / `Shift+Tab` | Moves through skip link, nav items, search well, category pills, shot cards, and modal controls with visible `2px solid var(--focus-ring)` outlines. |
| `Cmd+K` / `Ctrl+K` | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) from anywhere in the application. |
| `ArrowUp` / `ArrowDown` | Navigates custom `ShowcaseSelect` options and `<CommandPalette />` result rows with wrap-around focus. |
| `Home` / `End` | Jumps to first or last option in open custom dropdown listboxes. |
| `Enter` / `Space` | Activates focused shot card inspector, toggles Like/Save buttons (`aria-pressed`), or commits dropdown selection. |
| `Escape` | Nested capture-phase priority: (1) closes open dropdown listbox first via `stopImmediatePropagation()`, (2) clears active palette search query, (3) closes active modal/drawer and restores focus to its trigger element. |

---

## 3. Landmarks, Skip Links, Focus & Forced Colors

- **Skip Link**: Every top-level shell renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to gallery content</a>` targeting `<main id="main-content">`.
- **Interactive Overlays on Touch & Keyboard**: Hover action overlays (`Heart`, `BookmarkSimple`) MUST remain reachable via `:focus-within` on keyboard navigation and directly accessible inside `<ShotInspectorModal />` on touch devices.
- **Live Announcements**: Copying a color swatch hex code or saving a shot announces status via `role="status" aria-live="polite"`.
- **Forced Colors (`@media (forced-colors: active)`)**: Restores explicit `1px solid CanvasText` borders on pill buttons and cards and `2px solid Highlight` focus rings.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Eliminates bounce/scale transitions while keeping active rose/black state changes instant and unmistakable.
