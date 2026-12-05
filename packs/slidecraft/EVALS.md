# EVALS.md — Slidecraft — AI Decks (v2.2.0)

Six verifiable assertions for automated and visual agents auditing any application built with `uikit-slidecraft`.

---

## Eval 1 — Token & Manifest Integrity
- `meta.json` lists all 27 UTF-8 files 1:1 with zero binary paths, `version: "2.2.0"`, and `radius: "1rem"`.
- `tokens/tokens.json` contains `>= 55` leaf `$value` tokens; `tokens/figma-variables.json` declares `schemaVersion: "1.0.0"`, modes `["Light", "Dark"]`, and `18–22` variables.

## Eval 2 — WCAG 2.2 AA/AAA Contrast Compliance
- Every `#38bdf8` luminous sky surface in Dark mode uses `#081521` dark ink (`8.60:1` AAA); Light mode primary switches to `#0369a1` with `#ffffff` ink (`5.93:1` AA).
- All primary and muted body text achieves `>= 4.5:1` contrast in both Dark and Light themes.

## Eval 3 — Zero Hardcoded Colors & Clean TypeScript
- Zero `#hex` literals in `templates/*.tsx`; all styling flows through semantic `var(--*)` CSS custom properties.
- `tsc --noEmit` exits `0` across all 7 templates and `@phosphor-icons/react` imports.

## Eval 4 — CLI Anti-Vibecode Check
- `npx uikits-md check slidecraft --dir .` returns `errors === 0` (no `rounded-3xl`, no vibecode purple/pink gradients, no placeholder media patterns, reduced-motion CSS present).

## Eval 5 — Responsive Zero-Overlap Drawer & Viewport Audit
- At `390px`, `720px`, `960px`, `1160px`, and `1440px` container widths, header controls show `0` overlapping bounding boxes and `0px` unintended horizontal page overflow.

## Eval 6 — Interactive Workflow & Motion Verification
- Switching themes (`Twilight`, `Dawn`, `Nebula`, `Ice`), selecting slides in the 5-slide outline, editing a slide title live, filtering decks with keyboard `SlidecraftSelect`, opening `⌘K`, and saving Settings (`16:9`/`4:3`, speaker notes, Light Paper mode) produce immediate observable updates across target views.
- Ambient sky drift pauses under `[data-offscreen="true"]` and stops cleanly under `prefers-reduced-motion: reduce`.

---

## 100-Point Grading Rubric (Slidecraft — AI Decks)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f9ff` / `#ffffff` / `#11162b` / `#0369a1`) & Dark (`#0c1024` / `#161c3a` / `#f5f7ff` / `#38bdf8`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `1rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`slide-card-glide`, `sky-gradient-drift`, `outline-reorder-snap`, `present-curtain-fade`, `pill-glow-lift`); `ScrollReveal` (`.sc-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check slidecraft --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Slidecraft — AI Decks** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
