# Retro96 — Accessibility Specification (v2.2.0)

**Retro96 — 1996 Web Catalog** pairs authentic 1996 high-contrast catalog styling with strict **WCAG 2.2 AA** (and AAA across all body and pastel ribbon pairings) accessibility engineering.

---

## 1. Contrast Compliance Verification

| Foreground | Background | Ratio | Requirement | Status |
| :--- | :--- | :--- | :--- | :--- |
| `#000000` (`--r9-ink`) | `#ffffff` (`--r9-canvas`) | **21.0:1** | `>= 4.5:1` | Pass AAA |
| `#000000` (`--r9-ink`) | `#c8d3a8` (`--r9-ribbon-sage`) | **13.5:1** | `>= 4.5:1` | Pass AAA |
| `#000000` (`--r9-ink`) | `#e09696` (`--r9-ribbon-salmon`) | **9.3:1** | `>= 4.5:1` | Pass AAA |
| `#000000` (`--r9-ink`) | `#a9c4d6` (`--r9-ribbon-sky`) | **11.5:1** | `>= 4.5:1` | Pass AAA |
| `#000000` (`--r9-ink`) | `#ebb084` (`--r9-ribbon-peach`) | **11.5:1** | `>= 4.5:1` | Pass AAA |
| `#000000` (`--r9-sticker-ink`) | `#fcc20f` (`--r9-sticker-yellow`) | **12.6:1** | `>= 4.5:1` | Pass AAA |
| `#ffffff` (`--r9-on-crimson`) | `#d61f2c` (`--r9-crimson`) | **5.4:1** | `>= 4.5:1` | Pass AA |
| `#0000cc` (`--r9-link`) | `#ffffff` (`--r9-canvas`) | **9.4:1** | `>= 4.5:1` | Pass AAA |
| `#f4f4f0` (Dark Ink) | `#141414` (Dark CRT Canvas) | **16.9:1** | `>= 4.5:1` | Pass AAA |
| `#141414` (Dark On-Primary) | `#f87171` (Dark CRT Crimson) | **7.6:1** | `>= 4.5:1` | Pass AAA |
| `#8fb3ff` (Dark Link) | `#141414` (Dark CRT Canvas) | **9.2:1** | `>= 4.5:1` | Pass AAA |

---

## 2. Landmarks, Skip Link & Document Structure

1. **Skip Link**: Render `<a href="#r9-main-content" className="r9-skip-link">Skip to main catalog</a>` as the first focusable DOM node on every page so keyboard users bypass the masthead and tab bar in one `Tab` press.
2. **Semantic Landmarks**: Use exactly one `<header>`, one `<nav aria-label="Primary catalog">`, one `<main id="r9-main-content">`, and one `<footer>` per page.
3. **Heading Hierarchy**: Maintain strict `<h1>` → `<h2>` → `<h3>` order without skipping levels; use CSS classes for uppercase ribbon sizing rather than misusing heading tags.

---

## 3. Keyboard Navigation & Nested Escape Contract

| Key | Scope | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through interactive controls with a visible `2px solid var(--focus-ring)` outline (`2px` offset). |
| `Cmd+K` / `Ctrl+K` | Global | Opens the Quick Catalog Finder (`<CommandPalette role="dialog" aria-modal="true">`). |
| `ArrowUp` / `ArrowDown` | Custom Select & Palette | Cycles active option and updates `aria-activedescendant`. |
| `Home` / `End` | Custom Select | Jumps to first or last catalog line option. |
| `Enter` / `Space` | Custom Select & Buttons | Commits highlighted selection and returns focus cleanly to trigger button. |
| `Escape` (Layer 1) | Open Custom Select | **Capture-phase listener** closes only the open dropdown and calls `stopPropagation()` + `stopImmediatePropagation()` so enclosing modals/drawers remain open. |
| `Escape` (Layer 2) | Open Modal / Palette | Closes the topmost `[aria-modal="true"]` overlay and restores focus to its opener button. |

---

## 4. Touch Targets, Reduced Motion & Forced Colors

- **Touch Targets**: All interactive buttons, select triggers, navigation tabs, and mobile icon-label shortcuts enforce a minimum `36px–44px` hit height (widening classic 1996 24px icon targets to modern WCAG 2.2 Target Size AA standards).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately eliminates all animation keyframes and transition transforms while keeping hover/selected border shifts crisp.
- **Forced Colors Mode**: `@media (forced-colors: active)` replaces decorative offset shadows with explicit `2px solid CanvasText` structural boundaries, maps classic links to `LinkText`, and enforces `2px solid Highlight` focus outlines.
- **Live Announcements**: Filter count updates, saved settings, and order-sheet additions announce cleanly via polite `role="status" aria-live="polite"` regions.
