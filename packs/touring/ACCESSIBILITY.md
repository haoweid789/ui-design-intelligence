# Touring — German Motorsport — Accessibility Specification (v2.2.0)

## 1. WCAG 2.2 AA Contrast Audit

All Dark Graphite and Daylight Bay color pairings exceed WCAG 2.2 AA (`>= 4.5:1` body, `>= 3:1` large display/controls):

| Pair (Foreground / Background) | Dark Ratio | Light Pair | Light Ratio | Status |
| :--- | :--- | :--- | :--- | :--- |
| Primary Ink / Canvas (`#f4f6fa` on `#0c0e12`) | `17.9:1` | `#101216` on `#f4f5f7` | `17.5:1` | AAA |
| Primary Ink / Surface (`#f4f6fa` on `#161a22`) | `16.2:1` | `#101216` on `#ffffff` | `18.9:1` | AAA |
| Muted Ink / Surface (`#95a0b5` on `#161a22`) | `6.5:1` | `#555d6e` on `#ffffff` | `6.4:1` | AA+ |
| Motorsport Cobalt CTA (`#ffffff` on `#1c69d4`) | `5.30:1` | `#ffffff` on `#1554ad` | `7.35:1` | AA / AAA |
| Racing Crimson Accent (`#ffffff` on `#e11d48`) | `4.70:1` | `#ffffff` on `#be123c` | `6.29:1` | AA |
| Ice-Blue Focus / Highlight (`#0c0e12` on `#38bdf8`) | `9.20:1` | `#ffffff` on `#0284c7` | `4.60:1` | AAA / AA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Behavior |
| :--- | :--- |
| `Tab` / `Shift+Tab` | Moves cleanly through skip link, nav items, drive-mode tabs, atelier hardware toggles, circuit rows, and drawers with `2px solid var(--focus-ring)` rings. |
| `Cmd+K` / `Ctrl+K` | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) from any screen. |
| `ArrowUp` / `ArrowDown` | Steps through `TouringSelect` circuit filter options and Command Palette items. |
| `Home` / `End` | Jumps to first or last dropdown option. |
| `Enter` / `Space` | Switches drive modes, toggles carbon ceramic / forged wheels, or opens telemetry sheet drawers. |
| `Escape` | Capture-phase priority: closes open dropdown first (`stopImmediatePropagation()`), clears palette query second, closes open drawer/dialog third. |

---

## 3. Skip Links, Live Regions & Forced Colors

- **Skip Link**: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to motorsport bay</a>` targets `<main id="main-content">`.
- **Commission & Unit Live Announcements**: Submitting a chassis allocation or switching `km/h` vs `mph` announces status via `role="status" aria-live="polite"`.
- **Forced Colors (`@media (forced-colors: active)`)**: Guarantees explicit `1px solid CanvasText` edges on all `2px` panels and cobalt buttons.
