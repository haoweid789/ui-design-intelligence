# ACCESSIBILITY.md — Vectorlab WCAG 2.2 AA/AAA Specification (v2.2.0)

## 1. Contrast Compliance Verification

Every foreground/background pairing meets or exceeds WCAG 2.2 AA (`4.5:1` normal text, `3.0:1` large display text & UI boundaries), with primary chrome reaching AAA (`>= 7:1`):

| Pair | Light Mode | Dark Mode | Standard |
| :--- | :--- | :--- | :--- |
| Primary Ink / Canvas | `#121216` on `#f5f5f7` (**17.1:1**) | `#f5f5f7` on `#111115` (**17.5:1**) | AAA |
| Primary Ink / Card | `#121216` on `#ffffff` (**18.8:1**) | `#f5f5f7` on `#1b1b22` (**15.8:1**) | AAA |
| Body Prose / Canvas | `#34343c` on `#f5f5f7` (**11.8:1**) | `#d4d4de` on `#111115` (**12.6:1**) | AAA |
| Muted Text / Canvas | `#555562` on `#f5f5f7` (**6.8:1**) | `#a1a1b0` on `#111115` (**7.4:1**) | AA+ / AAA |
| Glossy Primary Pill | `#ffffff` on `#121216` (**18.8:1**) | `#111115` on `#f5f5f7` (**17.5:1**) | AAA |
| Diamond Amber Badge | `#121216` on `#f59e0b` (**8.3:1**) | `#111115` on `#f59e0b` (**8.4:1**) | AAA |
| Inline Amber Text | `#854d0e` on `#f5f5f7` (**6.3:1**) | `#fbbf24` on `#111115` (**11.8:1**) | AA / AAA |
| Verified / Info / Error | `#047857` (5.5:1), `#1d4ed8` (6.7:1), `#b91c1c` (6.4:1) | `#34d399` (10.6:1), `#60a5fa` (7.5:1), `#f87171` (6.7:1) | AA / AAA |

**Hard Rule**: Never place `#ffffff` text on `#f59e0b` amber (`2.1:1`, FAILS). Always pair `#f59e0b` fills with `#121216` / `#111115` dark ink.

---

## 2. Keyboard Choreography & Nested Escape Map

| Shortcut / Key | Active Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (first focus) | Any page | Reveals `.vl-skip-link` (`Skip to content`) jumping to `#main-content` |
| `Cmd+K` / `Ctrl+K` | Global | Opens `CommandPalette` (`role="dialog" aria-modal="true"`) and focuses search input |
| `ArrowDown` / `ArrowUp` | Custom Select / Command Palette | Moves active highlight cleanly with `aria-activedescendant` tracking |
| `Home` / `End` | Custom Select | Jumps to first or last option |
| `Enter` / `Space` | Custom Select / Buttons / Tabs | Commits highlighted option or activates control |
| `Escape` (capture phase) | Open Custom Select | Calls `preventDefault()`, `stopPropagation()`, and `stopImmediatePropagation()`, closes only the dropdown, and returns focus to the trigger without closing parent modal or slide-over drawer |
| `Escape` | Open Command Palette / Release Drawer | Closes the active dialog and returns focus to the triggering element |

---

## 3. Focus Indicators & Touch Targets

- Every interactive control renders a high-contrast `2px solid var(--focus-ring)` outline (`#b45309` light / `#fbbf24` dark) with `2px` offset on `:focus-visible`.
- Primary glossy pill buttons target `40px`–`46px` height; compact toolbar icon controls maintain at least `32px×32px` hit areas with generous spacing (`>= 8px` gap) so narrow `390px` touch viewports never cause mis-taps.
- Range sliders in the Vector Inspector pair visible `<label htmlFor="...">` bindings with `aria-valuetext` (e.g., `"24 pixels"`).

---

## 4. Screen Readers, Reduced Motion & Forced Colors

- **Live Regions**: Status confirmations (clipboard copy, saved settings, inspector reset) announce via `aria-live="polite"`.
- **Charts & Artboards**: Every `<Sparkline>` renders an accompanying `<table className="sr-only">`; interactive Bezier SVGs carry descriptive `role="img"` + `aria-label` reflecting current radius, stroke, and preset parameters.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables all ambient loops and transitions immediately.
- **Forced Colors**: `@media (forced-colors: active)` maps `--border`, `--focus-ring`, `--accent`, and `--vl-highlight` to `CanvasText` and `Highlight` system colors so glossy shadows never erase button boundaries in Windows High Contrast mode.
