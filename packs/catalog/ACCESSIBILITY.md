# ACCESSIBILITY.md — Catalog Component Workshop WCAG 2.2 AA Contract (v2.2.0)

Catalog is built for design-system engineers who audit accessibility every day. Every marketing page, workshop stage, device simulator, command palette, and documentation view using `uikit-catalog` MUST enforce all six WCAG 2.2 AA invariants below.

---

## 1. Universal Skip Link & Landmark Semantics

- Every route—including standalone landing pages without `<WorkshopShell />`—MUST place a keyboard-focusable skip link as the first interactive element in the DOM:
  `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[8px] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>`
- Wrap primary stage/page content in `<main id="main-content">`, wrap story navigation in `<nav aria-label="Component story explorer">`, and mark active navigation items with `aria-current="page"`.

---

## 2. Verified WCAG 2.2 AA Contrast Audit (Both Modes)

| Mode | Foreground / Control | Background | Measured Ratio | Level |
| :--- | :--- | :--- | :---: | :---: |
| **Dark** | `--foreground` (`#f4f6fc`) | `--background` (`#0f1422`) | `17.00:1` | AAA |
| **Dark** | `--muted-foreground` (`#9aa7c7`) | `--surface` (`#171e30`) | `6.90:1` | AA+ |
| **Dark** | `--ct-ink-faint` (`#7d8bad`) | `--surface` (`#171e30`) | `4.88:1` | AA |
| **Dark** | `--primary-foreground` (`#ffffff`) | `--primary` (`#db2777`) | `4.60:1` | AA |
| **Dark** | `--ct-coral` (`#f43f8e`) | `--surface` (`#171e30`) | `4.70:1` | AA |
| **Dark** | `--ct-cyan` (`#38bdf8`) | `--surface` (`#171e30`) | `7.75:1` | AAA |
| **Dark** | `--destructive-foreground` (`#ffffff`) | `--destructive` (`#e11d48`) | `4.70:1` | AA |
| **Light** | `--foreground` (`#111827`) | `--background` (`#ffffff`) | `17.74:1` | AAA |
| **Light** | `--muted-foreground` (`#4b5563`) | `--ct-sidebar-bg` (`#f5f7fb`) | `7.05:1` | AAA |
| **Light** | `--ct-ink-faint` (`#647082`) | `--background` (`#ffffff`) | `5.02:1` | AA |
| **Light** | `--primary-foreground` (`#ffffff`) | `--primary` (`#be185d`) | `6.04:1` | AA+ |
| **Light** | `--ct-cyan` (`#0369a1`) | `--ct-sidebar-bg` (`#f5f7fb`) | `5.53:1` | AA |
| **Light** | `--destructive-foreground` (`#ffffff`) | `--destructive` (`#be123c`) | `6.29:1` | AA+ |

*Critical Guardrail*: Never render `#ffffff` text over bright `#f43f8e` (`3.53:1` fails AA for small text). Filled primary buttons MUST bind to `var(--primary)` (`#db2777` Dark / `#be185d` Light) + `var(--primary-foreground)` (`#ffffff`).

---

## 3. Complete Keyboard Interaction Map

| Key / Chord | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves predictably from Skip Link -> Topbar -> Story Tree -> Viewport Toolbar -> Stage -> Inspector |
| `⌘ K` / `Ctrl+K` | Global | Opens or toggles `<CommandPalette />` and focuses its `role="combobox"` search input |
| `ArrowDown` / `ArrowUp` | Command Palette | Cycles filtered results modulo list length without moving focus out of the search input |
| `Enter` / `Space` | Command Palette & Controls | Executes active story/command, flips `role="switch"` prop knobs, or selects `role="tab"` inspector panels |
| `Escape` (Stage 1) | Search / Filter Inputs | Clears active search text or category filter first (`event.stopPropagation()`) |
| `Escape` (Stage 2) | Modals & Mobile Drawer | Closes dialog/drawer cleanly and restores focus to the exact button that opened it |

---

## 4. Focus Rings & Forced Colors (`forced-colors: active`)

- `:focus-visible` renders a crisp `2px solid var(--focus-ring)` (`#38bdf8` Dark / `#0369a1` Light) outline with `2px` offset. Never suppress outlines with `outline-none` unless a higher-visibility replacement ring is provided.
- `@media (forced-colors: active)` in `tokens.css` maps `--border`, `--input`, `--focus-ring`, `--accent`, and `--primary` directly to system `CanvasText` and `Highlight` keywords so Windows High Contrast users preserve every boundary and focus state.

---

## 5. Motion Safety & Screen-Reader Data Parity

- `@media (prefers-reduced-motion: reduce)` disables all six `.ct-*` keyframe animations, removes `.ct-kbd` depression transitions, and sets `.ct-reveal` to immediate full opacity with zero translation.
- `templates/ScrollReveal.tsx` checks `matchMedia("(prefers-reduced-motion: reduce)")` synchronously and keeps content visible under `@media (scripting: none)`.
- `templates/Sparkline.tsx` exposes `role="img"`, a descriptive `aria-label`, and a companion `<table className="sr-only">` reporting minimum, maximum, latest, and sample counts.
