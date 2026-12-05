# Aurora — Electric Mobility — Accessibility Specification (v2.2.0)

## 1. WCAG 2.2 AA Contrast Audit

All showroom dark and daylight pairings are verified to exceed WCAG 2.2 AA (`>= 4.5:1` body text, `>= 3:1` display/UI controls):

| Pair (Foreground / Background) | Dark Ratio | Light Pair | Light Ratio | Status |
| :--- | :--- | :--- | :--- | :--- |
| Primary Ink / Canvas (`#f7f8fb` on `#0a0b10`) | `18.9:1` | `#0e1015` on `#fafafa` | `18.6:1` | AAA |
| Primary Ink / Surface (`#f7f8fb` on `#141620`) | `16.9:1` | `#0e1015` on `#ffffff` | `19.1:1` | AAA |
| Muted Ink / Surface (`#96a0b5` on `#141620`) | `6.6:1` | `#555c6e` on `#ffffff` | `6.5:1` | AA+ |
| Amber CTA (`#0a0b10` on `#f59e0b`) | `9.80:1` | `#ffffff` on `#b45309` | `5.02:1` | AAA / AA |
| Cyan Highlight (`#0a0b10` on `#38bdf8`) | `9.40:1` | `#ffffff` on `#0369a1` | `5.93:1` | AAA / AA |
| Online Hub Badge (`#34d399` on `#141620`) | `9.7:1` | `#047857` on `#ffffff` | `5.48:1` | AAA / AA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Behavior |
| :--- | :--- |
| `Tab` / `Shift+Tab` | Moves through skip link, nav tabs, trim selectors, wheel/paint swatches, and drawers with sharp `2px solid var(--focus-ring)` outlines. |
| `Cmd+K` / `Ctrl+K` | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) from any screen. |
| `ArrowUp` / `ArrowDown` | Steps through `AuroraSelect` region options and Command Palette actions. |
| `Home` / `End` | Jumps to first or last option in open dropdown listboxes. |
| `Enter` / `Space` | Selects trims, opens hub drawers, or commits dropdown selection. |
| `Escape` | Capture-phase priority: closes open dropdown first (`stopImmediatePropagation()`), clears palette query second, closes open drawer/dialog third. |

---

## 3. Skip Links, Live Announcements & Forced Colors

- **Skip Link**: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to showroom</a>` targets `<main id="main-content">`.
- **Unit & Reservation Announcements**: Switching `km`/`mi` units or submitting a reservation announces confirmation via `role="status" aria-live="polite"`.
- **Forced Colors (`@media (forced-colors: active)`)**: Ensures sharp `1px solid CanvasText` edges on all `0px` buttons and specification cards.
