# ACCESSIBILITY.md — Clarity WCAG 2.2 AA Compliance & Keyboard Protocol (v2.2.0)

**Compliance Target:** WCAG 2.2 Level AA across both Light (`#fcfcfa`) and Dark (`#14181a`) themes, with AAA legibility on primary reading ink, full keyboard-only operation, screen-reader citation landmarks, reduced-motion compliance, and Windows High Contrast (`forced-colors`) support.

---

## 1. Verified Contrast Audit Matrix

| Surface Pair | Light Ratio (Tier) | Dark Ratio (Tier) | Requirement |
| :--- | :--- | :--- | :--- |
| Primary Ink on Page Canvas (`--foreground` / `--background`) | `12.92:1` (AAA) | `15.96:1` (AAA) | `>= 4.5:1` AA |
| Primary Ink on Tonal Surface (`--foreground` / `--surface`) | `11.92:1` (AAA) | `14.21:1` (AAA) | `>= 4.5:1` AA |
| Secondary Reading Ink on Canvas (`--cl-ink-secondary` / `--background`) | `9.00:1` (AAA) | `12.14:1` (AAA) | `>= 4.5:1` AA |
| Muted Provenance on Canvas (`--muted-foreground` / `--background`) | `5.78:1` (AA) | `7.03:1` (AAA) | `>= 4.5:1` AA |
| Muted Provenance on Surface (`--muted-foreground` / `--surface`) | `5.33:1` (AA) | `6.26:1` (AA) | `>= 4.5:1` AA |
| Subtle Helper Copy on Canvas (`--cl-subtle` / `--background`) | `4.61:1` (AA) | `5.04:1` (AA) | `>= 4.5:1` AA |
| Primary Button Ink on Teal (`--primary-foreground` / `--primary`) | `4.63:1` (AA) | `7.07:1` (AAA) | `>= 4.5:1` AA |
| Hover Button Ink on Teal Hover (`--primary-foreground` / `--cl-accent-hover`) | `6.17:1` (AA) | `8.57:1` (AAA) | `>= 4.5:1` AA |
| Citation Chip Text (`--cl-accent-ink` / `--cl-accent-soft`) | `5.75:1` (AA) | `6.82:1` (AA) | `>= 4.5:1` AA |
| Highlight Pill Ink (`--highlight-foreground` / `--highlight`) | `17.38:1` (AAA) | `14.86:1` (AAA) | `>= 4.5:1` AA |
| Verified Success Ink (`--success` / `--background` or `--surface`) | `6.12:1` (AA) | `7.35:1` (AAA) | `>= 4.5:1` AA |
| Coverage Warning Ink (`--warning` / `--background` or `--surface`) | `5.51:1` (AA) | `8.95:1` (AAA) | `>= 4.5:1` AA |
| Error / Destructive Ink (`--destructive` / `--background` or `--surface`) | `5.96:1` (AA) | `5.33:1` (AA) | `>= 4.5:1` AA |

---

## 2. Skip Link, Landmarks & Screen-Reader Semantics

1. **Universal Skip Link**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the very first focusable element inside `AnswerEngineShell` and standalone marketing layouts, jumping directly to `<main id="main-content" tabIndex={-1}>`.
2. **Semantic Landmarks**: Distinguish `<aside aria-label="Research navigation">`, `<header>`, `<main id="main-content">`, `<section aria-labelledby="...">` for the source shelf and synthesized answer, and `<footer>`.
3. **Inline Citation Accessibility**: Every clickable inline citation pill (`[1]`) renders as a native `<button type="button">` with a descriptive `aria-label="Inspect source 1: <source title>"` and `aria-pressed={isActive}`, rather than an unlabeled superscript `<span>`.
4. **Live Status Regions**: Streaming completion (`"Synthesized from 5 verified sources"`), copy confirmations (`"Copied brief with citations"`), and saved settings announcements use `role="status" aria-live="polite"`. Retrieval failures use `role="alert" aria-live="assertive"`.

---

## 3. Complete Keyboard Interaction Map

| Shortcut / Key | Target Component | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through skip link, left rail, prompt composer, mode pills, citation shelf, inline citations, and actions with `2px solid var(--focus-ring)` (`outline-offset: 2px`) |
| `Cmd+K` / `Ctrl+K` | `CommandPalette.tsx` | Opens or toggles the research command dialog and moves focus into the combobox input |
| `ArrowUp` / `ArrowDown` | `CommandPalette.tsx` | Cycles highlighted actions across groups (`aria-activedescendant` synced) |
| `Enter` | `FloatingPromptBar.tsx` | Submits the active query when non-empty (`Shift+Enter` inserts a newline) |
| `ArrowLeft` / `ArrowRight` | Mode Toggle (`Search` / `Deep Brief` / `Academic`) | Switches active research mode inside the `role="radiogroup"` segmented pill control |
| `Escape` (Nested Stack) | `CommandPalette`, Mobile Rail Drawer, Source Inspector | Invokes `e.stopPropagation()`, closes **only** the topmost active overlay, and restores focus to its triggering button |

---

## 4. Focus Rings, Touch Targets & Forced Colors

- **Focus Indicators**: `tokens.css` enforces `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` globally. Inside `FloatingPromptBar`, `:focus-within` layers a calm `3px` teal focus halo (`--cl-focus-shadow`) without removing outline visibility for keyboard buttons inside the bar.
- **Target Size (WCAG 2.2 SC 2.5.8)**: Primary buttons, submit triggers, rail items, and mode pills provide `>= 32px`–`44px` hit areas (`min-h-[36px]` for toolbar buttons, `min-h-[44px]` for mobile drawers and primary submit controls). Compact inline citation chips preserve adequate horizontal padding (`px-2 py-0.5`) and `gap-1.5` spacing so adjacent citations never collide.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` automatically remaps `--border` and `--cl-hairline` to `CanvasText`, and `--focus-ring`, `--accent`, and `--primary` to `Highlight` so high-contrast OS users retain complete boundary and selection clarity.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately disables all entrance keyframes, transitions, and ambient pulses while keeping every interactive focus ring and hover contrast change intact.
