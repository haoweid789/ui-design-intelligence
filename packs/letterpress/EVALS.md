# EVALS.md — Letterpress Automated & Visual Verification Suite (v2.2.0)

Run these 6 deterministic assertions before shipping any application built with `uikit-letterpress`.

---

## Eval 1 — Semantic Token Purity & Dual-Mode Readiness
- **Check**: Inspect all TSX templates and app views for inline `#hex` color literals inside styles or Tailwind arbitrary classes.
- **Pass Criteria**: `0` hardcoded UI `#hex` values in TSX; toggling `[data-theme="dark"]` flips canvas (`#fbf8f1` → `#151412`), paper sheets (`#ffffff` → `#201e1b`), cobalt (`#1d4ed8` → `#60a5fa`), and marker wash (`#fde047` → `#5b3e82`) cleanly with `>= 4.5:1` contrast everywhere.

## Eval 2 — Highlighter & Ink Contrast Lock
- **Check**: Inspect every `.lp-mark` / `--lp-highlight` span in Light and Dark modes.
- **Pass Criteria**: `border-radius` is `0px`; Light mode pairs `#fde047` strictly with `#1f1d1a` (`12.75:1 AAA`); Dark mode pairs `#5b3e82` strictly with `#f5f1e8` (`7.58:1 AAA`); font weight steps to `600`.

## Eval 3 — Hero Letter Sheet Craft & Zero Collisions
- **Check**: Inspect the landing Hero Card at `390px`, `768px`, `1024px`, and `1440px`.
- **Pass Criteria**: Layered white sheet displays specular hairline edge, animated highlighter sweep, calligraphic SVG signature (`lp-signature-path`), working interactive toggle, `tabular-nums` edition badges, and `0` overlapping text nodes or clipped buttons.

## Eval 4 — Keyboard & Capture-Phase Nested Escape
- **Check**: Press `Cmd/Ctrl+K` to open `CommandPalette`, navigate with `ArrowUp`/`ArrowDown`, close with `Escape`. Open the custom Topic Select on Archive and press `Escape`.
- **Pass Criteria**: Select dropdown closes cleanly on `Escape` without dismissing any enclosing preview drawer or modal, returning focus to its trigger; `CommandPalette` traps Escape cleanly and restores focus.

## Eval 5 — Live Settings Propagation
- **Check**: Toggle **Show marker highlights**, switch **Reading measure** (`64ch` ↔ `76ch`), and update **Default archive topic** in Settings, then save.
- **Pass Criteria**: Letters workspace reflects marker visibility and reading width immediately; Archive pre-selects the saved default topic.

## Eval 6 — CLI Anti-Vibecode & Reduced-Motion Gate
- **Check**: Run `npx uikits-md check letterpress --dir .` and emulate `prefers-reduced-motion: reduce`.
- **Pass Criteria**: `0` errors (`rounded-3xl`, `shadow-2xl`, `bg-black`, neon gradients, and placeholder references absent); under reduced motion, all `.lp-reveal` sections remain `opacity: 1` and `.lp-signature-path` renders fully traced at `stroke-dashoffset: 0`.

---

## 100-Point Grading Rubric (Letterpress — Editorial Docs)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#fbf8f1` / `#ffffff` / `#1f1d1a` / `#1d4ed8`) & Dark (`#151412` / `#201e1b` / `#f5f1e8` / `#60a5fa`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`marker-highlight-draw`, `page-card-settle`, `signature-stroke-trace`, `pastel-band-fade`, `note-drawer-slide`); `ScrollReveal` (`.lp-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check letterpress --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `shadow-2xl`, `bg-black`, `bg-slate-950`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Letterpress — Editorial Docs** visual hierarchy (`Instrument Serif` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
