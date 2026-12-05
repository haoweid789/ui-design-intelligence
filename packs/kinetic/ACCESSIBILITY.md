# Kinetic — Motion Web Studio — Accessibility Specification (v2.2.0)

## 1. WCAG 2.2 AA Contrast Audit

All dark and light token pairings satisfy WCAG 2.2 AA (`>= 4.5:1` body text, `>= 3:1` display/UI controls):

| Pair (Foreground / Background) | Dark Ratio | Light Pair | Light Ratio | Status |
| :--- | :--- | :--- | :--- | :--- |
| Primary Ink / Canvas (`#f5f7fa` on `#08090c`) | `18.7:1` | `#0c0e14` on `#f7f8fa` | `18.1:1` | AAA |
| Primary Ink / Surface (`#f5f7fa` on `#12151e`) | `16.8:1` | `#0c0e14` on `#ffffff` | `19.2:1` | AAA |
| Muted Ink / Surface (`#94a0b8` on `#12151e`) | `6.6:1` | `#525b70` on `#ffffff` | `6.7:1` | AA+ |
| Electric Blue CTA (`#ffffff` on `#0066ff`) | `4.83:1` | `#ffffff` on `#0052cc` | `7.10:1` | AA / AAA |
| Cyan Highlight Badge (`#08090c` on `#38bdf8`) | `9.50:1` | `#ffffff` on `#0369a1` | `5.93:1` | AAA / AA |
| Live Publish Badge (`#34d399` on `#12151e`) | `9.6:1` | `#047857` on `#ffffff` | `5.48:1` | AAA / AA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Behavior |
| :--- | :--- |
| `Tab` / `Shift+Tab` | Navigates skip link, header tabs, breakpoint toggles, range sliders, keyframe diamonds, and diff drawers with `2px solid var(--focus-ring)` rings. |
| `Cmd+K` / `Ctrl+K` | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) from any screen. |
| `ArrowUp` / `ArrowDown` | Steps through `KineticSelect` environment dropdowns and Command Palette actions. |
| `ArrowLeft` / `ArrowRight` | Adjusts Border Radius, Card Padding, and Spring Stiffness sliders smoothly in Canvas. |
| `Home` / `End` | Jumps to first or last dropdown option or slider bound. |
| `Enter` / `Space` | Plays spring preview, toggles guides, opens publish diff drawer, or commits dropdown choice. |
| `Escape` | Capture-phase priority: closes open dropdown first (`stopImmediatePropagation()`), clears non-empty palette search second, closes open drawer/dialog third and restores focus. |

---

## 3. Reduced Motion, Live Regions & Forced Colors

- **Skip Link**: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to studio workspace</a>` targets `<main id="main-content">`.
- **Dual Reduced-Motion Safeguard**: Respects OS `@media (prefers-reduced-motion: reduce)` AND offers an explicit in-app `Reduced motion preview` toggle inside Settings so motion authors can test static fallbacks live.
- **Screen Reader Tables**: Every telemetry `<Sparkline />` renders an `sr-only` data table with Min, Avg, Max, and Latest values.
- **Forced Colors (`@media (forced-colors: active)`)**: Guarantees crisp `1px solid CanvasText` edges on studio panels and `2px solid Highlight` focus outlines.
