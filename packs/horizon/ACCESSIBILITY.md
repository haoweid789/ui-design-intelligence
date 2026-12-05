# ACCESSIBILITY.md — Horizon WCAG 2.2 AA Verification & Keyboard Contract (v2.2.0)

## 1. Verified Contrast Matrix

All primary foreground/background combinations pass WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` large display/UI boundaries), with core body text exceeding AAA (`>= 7.0:1`):

| Pair | Light Mode | Ratio | Dark Mode | Ratio | Status |
| :--- | :--- | :-: | :--- | :-: | :-: |
| Body Ink on Canvas | `#14171c` on `#ffffff` | `18.0:1` | `#f2f5f9` on `#0b0d10` | `17.8:1` | AAA |
| Body Ink on Plinth | `#14171c` on `#f5f6f8` | `16.6:1` | `#f2f5f9` on `#151920` | `15.8:1` | AAA |
| Muted Ink on Canvas | `#4c5563` on `#ffffff` | `7.6:1` | `#a0aec0` on `#0b0d10` | `8.7:1` | AAA |
| Muted Ink on Plinth | `#4c5563` on `#f5f6f8` | `7.0:1` | `#a0aec0` on `#151920` | `7.7:1` | AAA |
| Faint Unit Caption | `#5f6978` on `#ffffff` | `5.5:1` | `#a0aec0` on `#151920` | `7.7:1` | AA / AAA |
| Primary Pill CTA | `#ffffff` on `#0066cc` | `5.57:1` | `#0b0d10` on `#38bdf8` | `10.1:1` | AA / AAA |
| Tier Eyebrow | `#a84304` on `#ffffff` | `6.31:1` | `#fb923c` on `#0b0d10` | `8.5:1` | AA / AAA |
| Destructive Alert | `#c41e3a` on `#ffffff` | `5.91:1` | `#f87171` on `#0b0d10` | `7.5:1` | AA / AAA |

---

## 2. Keyboard Navigation & Nested Escape Map

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Sequential focus through skip link, nav items, custom selects, rig tabs, and footer links with `2px solid var(--focus-ring)` (`2px` offset) |
| `Cmd+K` / `Ctrl+K` | Global | Opens or toggles `CommandPalette` (`role="dialog" aria-modal="true"`) and moves focus into the search input |
| `ArrowUp` / `ArrowDown` | Custom Select & Palette | Moves active option highlight cyclically with `aria-activedescendant` tracking |
| `Home` / `End` | Custom Select | Jumps to first / last option |
| `Enter` / `Space` | Custom Select & Controls | Commits active option and returns focus to trigger button |
| `Escape` (Capture Phase) | Custom Select | Closes open listbox and calls `stopPropagation()` + `stopImmediatePropagation()` so parent palette or slide-over drawer stays open |
| `Escape` (Bubble Phase) | Drawer / Palette | Closes active Firmware detail drawer or Command Palette and restores trigger focus |

---

## 3. Skip Link & Landmarks

Every Horizon page mounts:
- `<a href="#main-content" className="hz-skip-link">Skip to main content</a>` as the first focusable DOM node.
- Semantic `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, and `<footer>` landmarks.
- `aria-live="polite"` status regions for Settings save confirmations, clipboard copy responses, and firmware filter result counts.

---

## 4. Motion & Forced-Colors Compliance

- `@media (prefers-reduced-motion: reduce)` suppresses all transitions/animations and guarantees `opacity: 1; transform: none;` on `.hz-reveal`.
- `@media (forced-colors: active)` applies explicit `1px solid ButtonText` boundaries on studio tiles and pills and `2px solid Highlight` focus outlines so high-contrast Windows users retain full control visibility.
