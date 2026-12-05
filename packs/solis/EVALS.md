# EVALS.md — Solis — Biometric Wellness Agent Evaluation Suite (v2.2.0)

Run these 6 automated and visual evaluation assertions whenever an AI coding agent builds or updates an application with `uikit-solis`. All 6 assertions MUST pass before handoff.

---

## Eval 1 — Warm Parchment & Dual-Mode Token Integrity
- **Assertion**: Root canvas renders `#f7f1e8` (`--background`) in Light mode and `#141210` (`--background`) in Espresso-Night Dark mode; elevated cards render `#ffffff` / `#1e1b18` (`--card`); zero hardcoded `#hex` color utilities (`bg-[#...]`, `text-[#...]`) exist inside React component JSX.
- **Verification**: Inspect `getComputedStyle(document.documentElement).getPropertyValue("--background")` in both `.light` and `.dark`, and run a regex audit confirming zero inline `#hex` classes in `templates/*.tsx` and app components.

## Eval 2 — Typography Hierarchy & Tabular Biometric Discipline
- **Assertion**: Display `<h1>`/`<h2>` headings load `Instrument Serif` at weight `400` with tight negative tracking (`<= -0.015em`); body prose renders in `Inter`; all biometric scores, HRV values, resting heart rates, and sleep durations use `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Verification**: Check `document.fonts` for loaded faces and verify `getComputedStyle` on hero `h1`, body copy, and score numerals.

## Eval 3 — Action Cobalt Discipline & Earth Surface Blocking
- **Assertion**: Primary conversion CTA uses decisive action cobalt (`--primary: #2a72de` light with `#ffffff` ink; `#5c9dff` dark with `#141210` ink) at full-pill radius (`9999px`) with at most one primary cobalt button competing per focal region; secondary buttons use espresso stone or parchment outline; zero banned classes (`rounded-3xl`, `shadow-2xl`, `bg-black`, `bg-slate-950`, neon gradients) appear anywhere.
- **Verification**: Run `npx uikits-md check solis --dir .` and confirm `summary.errors === 0` and `summary.warnings === 0`.

## Eval 4 — Live Biometric Motion, Offscreen Pause & Reduced Motion
- **Assertion**: `<BiometricScoreRing>` sweeps smoothly (`ring-arc-sweep`) and counts upward (`metric-count-ease`); `<ScrollReveal>` reveals via `parchment-drift-in` and stays visible without JS (`@media (scripting: none)`); ambient `.sl-breath-halo` pauses when `data-offscreen="true"`; enabling `prefers-reduced-motion: reduce` disables all spatial animations and reveals scores immediately.
- **Verification**: Toggle `emulateMedia({ reducedMotion: "reduce" })` and inspect `animationName` / `opacity` on `.sl-reveal` and `.sl-breath-halo`.

## Eval 5 — Keyboard Accessibility, Nested Escape & Screen-Reader Data Parity
- **Assertion**: First `Tab` reveals the `Skip to biometric overview` link; `Cmd/Ctrl+K` opens `<CommandPalette>`, `ArrowDown`/`ArrowUp` updates `aria-activedescendant`, `Enter` selects, and `Escape` closes only the topmost modal while restoring focus; `<BiometricScoreRing>` exposes `role="meter"` and `<SleepStagesPanel>` + `<Sparkline>` include populated `<table className="sr-only">` tables.
- **Verification**: Execute a keyboard-only walkthrough and inspect accessible roles and contrast ratios (`>= 4.5:1` text, `>= 3:1` UI).

## Eval 6 — Responsive Viewport & Brand-Safety Hygiene
- **Assertion**: Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at both `390×844` (mobile, sidebar closed by default) and `1440×900` (desktop, collapsible sidebar); zero third-party trademarks, unverified stock image domains, or bare text stubs anywhere in the workspace.
- **Verification**: Measure overflow at `390px`, `768px`, and `1440px`, and run `tsc --noEmit` + brand-safety grep with zero matches.

---

## 100-Point Grading Rubric (Solis — Biometric Wellness)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f1e8` / `#ffffff` / `#2f241f` / `#2a72de`) & Dark (`#141210` / `#1e1b18` / `#f5efe6` / `#5c9dff`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `1rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`ring-arc-sweep`, `parchment-drift-in`, `breath-halo-pulse`, `card-gentle-settle`, `metric-count-ease`); `ScrollReveal` (`.sl-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check solis --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `shadow-2xl`, `bg-black`, `bg-slate-950`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Solis — Biometric Wellness** visual hierarchy (`Instrument Serif` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
