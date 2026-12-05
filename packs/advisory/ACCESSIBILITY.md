# Advisory — Consulting Hub — Accessibility Specification (WCAG 2.2 AA)

## 1. Contrast Compliance Audit

All foreground/background pairs across Light (default) and Dark Charcoal modes meet or exceed **WCAG 2.2 AA** (`4.5:1` body text, `3:1` large text & non-text UI):

| Mode | Foreground | Background | Measured Ratio | Requirement | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Light | `#111315` (`--foreground`) | `#ffffff` (`--background`) | `18.62:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#111315` (`--foreground`) | `#f5f5f3` (`--surface`) | `17.06:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#4b5563` (`--muted-foreground`) | `#ffffff` (`--background`) | `7.56:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#4b5563` (`--muted-foreground`) | `#f5f5f3` (`--surface`) | `6.92:1` | `>= 4.5:1` | PASS (AA+) |
| Light | `#ffffff` (`--primary-foreground`) | `#0d7a73` (`--primary`) | `5.19:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#0d7a73` (`--accent`) | `#f5f5f3` (`--surface`) | `4.75:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#ffffff` (hero display) | `var(--av-scrim)` (`rgba(17,19,21,0.90)`) | `> 14.0:1` | `>= 3.0:1` | PASS (AAA) |
| Dark | `#f3f4f6` (`--foreground`) | `#0e1012` (`--background`) | `17.32:1` | `>= 4.5:1` | PASS (AAA) |
| Dark | `#9ca3af` (`--muted-foreground`) | `#0e1012` (`--background`) | `7.51:1` | `>= 4.5:1` | PASS (AAA) |
| Dark | `#0e1012` (`--primary-foreground`) | `#2dd4bf` (`--primary`) | `10.24:1` | `>= 4.5:1` | PASS (AAA) |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves focus strictly in DOM reading order; first focusable control is the Skip Link (`#main-content`). |
| `Cmd+K` / `Ctrl+K` | Global | Opens the Executive Command Palette (`role="dialog" aria-modal="true"`) and moves focus into the search input. |
| `ArrowUp` / `ArrowDown` | Command Palette & Custom Select | Cycles highlighted option with wrap-around; updates `aria-activedescendant`. |
| `Home` / `End` | Custom Select (`AdvisorySelect`) | Jumps directly to the first or last practice option. |
| `Enter` / `Space` | Custom Select / Tabs / Buttons | Activates selected option or control and returns focus cleanly. |
| `Escape` (Capture Phase) | Custom Select open inside Drawer/Modal | Closes ONLY the dropdown first (`stopPropagation` + `stopImmediatePropagation`) and returns focus to trigger button without closing parent panels. |
| `Escape` (Nested) | Command Palette | First press clears active search query if non-empty; second press closes palette and restores prior focus. |
| `Escape` | Research Abstract Drawer / Mobile Menu | Closes drawer and restores keyboard focus to the element that triggered it. |

---

## 3. Skip Link, Focus Rings & Touch Targets

- **Skip Link**: Render `<a href="#main-content" className="av-skip-link">Skip to content</a>` as the first interactive element inside every shell, targeting `<main id="main-content">`.
- **Focus Indicator**: `:focus-visible` renders a sharp `2px solid var(--focus-ring)` outline with `2px` offset (`#0d7a73` light / `#2dd4bf` dark). Never strip outlines without an equivalent visible replacement.
- **Target Size**: Maintain `>= 36px` height on desktop controls and `>= 40px` touch target height on mobile containers (`<= 520px`).

---

## 4. Reduced Motion & Forced Colors

- `@media (prefers-reduced-motion: reduce)` collapses transitions and keyframes to `0.01ms`, pauses `.av-beacon`, and reveals `.av-reveal` immediately.
- `@media (forced-colors: active)` applies explicit `1px solid CanvasText` structural frames to cards and buttons and `2px solid Highlight` to `:focus-visible` states.
