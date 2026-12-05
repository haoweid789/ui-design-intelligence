# Mint — Developer Docs — Agent Evaluation Assertions (`v2.2.0`)

Run these 6 deterministic and visual assertions to verify any UI implementation built with `uikit-mint`.

---

## Eval 1 — Dual-Mode Token Discipline & Zero Hardcoded Hex
- **Check**: Scan all component `.tsx` files for `#hex` color literals or light-only Tailwind grays (`bg-white`, `text-black`, `bg-zinc-950`).
- **Pass Criteria**: Zero hardcoded hex values inside JSX/inline styles; toggling `[data-theme="dark"]` flips the entire shell (`#ffffff` → `#0b1110`, `#f8faf9` → `#121c1a`, `#11181c` → `#eef5f2`, `#0d9373` → `#2dd4a8`) with zero unreadable dark-on-dark or light-on-light elements.

## Eval 2 — Blueprint Drafting Geometry & Anti-Slop Lint
- **Check**: Run `npx uikits-md check mint --dir .`.
- **Pass Criteria**: `0` errors; zero banned classes (`rounded-3xl`, `bg-black`, `text-black`, `bg-zinc-950`, `shadow-2xl`, generic indigo/purple/pink gradients); required `--mt-*` and shadcn semantic tokens imported and verified.

## Eval 3 — 3-Column Documentation Layout & Collapsible Sidebar
- **Check**: Inspect the portal at `1440×900` and `390×844` viewports.
- **Pass Criteria**: At `1440px`, left sidebar (`256px`), centered reading column (`<= 74ch`), and sticky right rail render cleanly with `1px` blueprint hairlines and zero horizontal overflow (`scrollWidth <= clientWidth`). Collapsing the sidebar removes the entire rail horizontally while keeping the active document intact. At `390px`, the sidebar defaults closed behind a toggle button.

## Eval 4 — Interactive REST Playground & Copy Confirmation
- **Check**: Edit a path parameter (`workspace_id`), switch code tabs (`cURL` → `TS` → `Python` → `Go`), click `Copy`, and click `Send Request`.
- **Pass Criteria**: Generated code snippet updates live with the edited parameter; `Copy` animates `.mt-copy-pop` (`Copied`) and updates the polite live region; `Send Request` reveals an updated JSON response with `.mt-json-reveal`, HTTP status pill, and tabular latency (`ms`).

## Eval 5 — Motion Safety, Offscreen Pause & Reduced Motion
- **Check**: Toggle `prefers-reduced-motion: reduce`, disable JavaScript (`scripting: none`), and scroll skeleton/animated blocks offscreen.
- **Pass Criteria**: All `.mt-reveal` blocks remain `opacity: 1` without JS; all animations and transitions neutralize cleanly under `prefers-reduced-motion: reduce`; `[data-offscreen="true"]` pauses repeating `.mt-skeleton` pulses.

## Eval 6 — Keyboard Accessibility, Nested Escape & Brand Safety
- **Check**: Press `Tab` from top of page, open `⌘K`, type a query, press `Escape` twice, and scan all project files for banned third-party brand terms or placeholder domains.
- **Pass Criteria**: Skip link focuses `#main-content`; first `Escape` clears the command query, second `Escape` closes the dialog; every icon uses `@phosphor-icons/react`; zero third-party brand leaks or placeholder media URLs exist anywhere.

---

## 100-Point Grading Rubric (Mint — Developer Docs)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f8faf9` / `#11181c` / `#0d9373`) & Dark (`#0b1110` / `#121c1a` / `#eef5f2` / `#2dd4a8`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`rail-indicator-slide`, `response-json-reveal`, `callout-subtle-rise`, `copy-badge-confirm`, `toc-heading-fade`); `ScrollReveal` (`.mt-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check mint --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Mint — Developer Docs** visual hierarchy (`Inter` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
