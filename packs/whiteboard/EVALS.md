# EVALS.md — Whiteboard — Infinite Canvas (v2.2.0)

Six verifiable assertions for automated and visual agents auditing any application built with `uikit-whiteboard`.

---

## Eval 1 — Token & Manifest Integrity
- `meta.json` lists all 27 UTF-8 files 1:1 with zero binary paths, `version: "2.2.0"`, and `radius: "0.75rem"`.
- `tokens/tokens.json` contains `>= 55` leaf `$value` tokens; `tokens/figma-variables.json` declares `schemaVersion: "1.0.0"`, modes `["Light", "Dark"]`, and `18–22` variables.

## Eval 2 — WCAG 2.2 AA/AAA Contrast Compliance
- `#ffd02f` sunlit yellow and all four pastel sticky colors ALWAYS use `#050038` midnight-indigo ink (`>= 13.4:1` AAA).
- Light mode `#3b5bfd` cobalt primary uses `#ffffff` ink (`5.12:1` AA); Dark mode `#60a5fa` primary uses `#081226` ink (`7.34:1` AAA).

## Eval 3 — Zero Hardcoded Colors & Clean TypeScript
- Zero `#hex` literals in `templates/*.tsx`; all colors flow through `var(--*)` CSS custom properties.
- `tsc --noEmit` passes with `0` errors across all 7 templates and `@phosphor-icons/react` imports.

## Eval 4 — CLI Anti-Vibecode Check
- `npx uikits-md check whiteboard --dir .` returns `errors === 0` (no `rounded-3xl`, no vibecode gradients, no placeholders, reduced-motion CSS present).

## Eval 5 — Responsive Zero-Overlap Drawer & Viewport Audit
- At `390px`, `720px`, `960px`, `1160px`, and `1440px` container widths, header controls have `0` overlaps and `0px` horizontal overflow.

## Eval 6 — Interactive Workshop & Motion Verification
- Adding a sticky note, switching sticky color (`Yellow`/`Mint`/`Coral`/`Sky`), clicking `+1` vote chips, changing zoom (`75%`/`100%`/`125%`), filtering Boards via keyboard `WhiteboardSelect`, opening `⌘K`, and saving Settings (`Show dot grid`, `Show vote tallies`, `Default board filter`, Dark theme) all produce immediate visible changes.
- Collaborator presence glides pause under `[data-offscreen="true"]` and stop under `prefers-reduced-motion: reduce`.

---

## 100-Point Grading Rubric (Whiteboard — Infinite Canvas)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#fbfbfa` / `#ffffff` / `#050038` / `#3b5bfd`) & Dark (`#11121d` / `#1a1c2b` / `#f5f6fc` / `#60a5fa`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`sticky-note-tilt`, `tool-dock-spring`, `connector-curve-draw`, `cursor-tag-glide`, `zoom-panel-settle`); `ScrollReveal` (`.wb-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check whiteboard --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Whiteboard — Infinite Canvas** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
