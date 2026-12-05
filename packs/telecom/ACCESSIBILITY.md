# Telecom — Global Carrier · Accessibility Specification (v2.2.0)

`uikit-telecom` targets **WCAG 2.2 Level AA** across both Light and Dark modes, with AAA body contrast on primary surfaces, full keyboard operability, deterministic capture-phase `Escape` layering, and Windows High Contrast (`forced-colors`) support.

---

## 1. Verified Contrast Audit

| Pairing | Light Mode | Dark Mode | Requirement | Status |
| :--- | :---: | :---: | :---: | :---: |
| Canvas ↔ Primary Ink | `#ffffff` / `#121216` (`18.69:1`) | `#0d0d10` / `#f6f6f8` (`17.98:1`) | `>= 4.5:1` | PASS AAA |
| Surface Band ↔ Primary Ink | `#f4f4f6` / `#121216` (`17.01:1`) | `#18181d` / `#f6f6f8` (`16.39:1`) | `>= 4.5:1` | PASS AAA |
| Canvas ↔ Muted Metadata | `#ffffff` / `#52525c` (`7.72:1`) | `#0d0d10` / `#a8a8b5` (`8.25:1`) | `>= 4.5:1` | PASS AAA |
| Surface Band ↔ Muted Metadata | `#f4f4f6` / `#52525c` (`7.03:1`) | `#18181d` / `#a8a8b5` (`7.52:1`) | `>= 4.5:1` | PASS AAA |
| Primary CTA Fill ↔ CTA Ink | `#d9001b` / `#ffffff` (`5.29:1`) | `#f43f5e` / `#0d0d10` (`5.29:1`) | `>= 4.5:1` | PASS AA |
| Primary Hover Fill ↔ CTA Ink | `#b00016` / `#ffffff` (`7.35:1`) | `#fb7185` / `#0d0d10` (`7.21:1`) | `>= 4.5:1` | PASS AAA |
| Optimal SLA Ink ↔ Card | `#0f7b4c` / `#ffffff` (`5.31:1`) | `#34d399` / `#18181d` (`9.20:1`) | `>= 4.5:1` | PASS AA/AAA |
| Degraded SLA Ink ↔ Card | `#9a5b00` / `#ffffff` (`5.43:1`) | `#fbbf24` / `#18181d` (`10.60:1`) | `>= 4.5:1` | PASS AA/AAA |
| Maintenance Ink ↔ Card | `#0b5ed7` / `#ffffff` (`5.84:1`) | `#60a5fa` / `#18181d` (`6.96:1`) | `>= 4.5:1` | PASS AA+ |

---

## 2. Keyboard Navigation & Capture-Phase Escape Order

| Shortcut / Key | Context | Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through skip link, top nav, active controls, and footer with `2px solid var(--focus-ring)` (`2px` offset) |
| `Cmd+K` / `Ctrl+K` | Global | Opens `<CommandPalette />` and focuses search combobox; restores previous focus on close |
| `Escape` (Priority 1) | Open `TelecomSelect` | Capture-phase listener stops propagation (`stopPropagation()` + `stopImmediatePropagation()`), closes dropdown only, returns focus to trigger |
| `Escape` (Priority 2) | Open `CommandPalette` | First press clears active search query if non-empty; second press closes palette and restores focus |
| `Escape` (Priority 3) | Open Tower Incident Drawer | Closes inspection drawer and restores focus to triggering tower row |
| `Escape` (Priority 4) | Open Mobile Nav Drawer | Closes mobile menu and restores focus to menu button |
| `ArrowUp` / `ArrowDown` / `Home` / `End` | Select & Palette | Cycles options with wrap-around and keeps `aria-activedescendant` synchronized |
| `Enter` / `Space` | Buttons, Tabs, Switches | Activates control; toggles `aria-pressed` or `aria-checked` |

---

## 3. Touch Targets, Landmarks & Live Regions

- **Touch Targets**: Primary buttons (`min-height: 44px`), stepper controls (`40px–44px`), and table row buttons comfortably exceed WCAG 2.2 Target Size (Minimum `24x24px`).
- **Landmarks**: Every page renders `<a href="#main-content">` skip link, `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, and `<footer>`.
- **Live Announcements**: Plan monthly bill recalculations, settings save toasts, and network diagnostics use `aria-live="polite"` status regions so screen readers announce updates without stealing focus.
- **Forced Colors (`@media (forced-colors: active)`)**: Replaces hairline fills with explicit `1px solid CanvasText` borders and `2px solid Highlight` focus outlines so chapter bands and status badges remain legible in Windows High Contrast mode.
