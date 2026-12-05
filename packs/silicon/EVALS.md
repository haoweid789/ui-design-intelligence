# EVALS.md — Silicon Automated & Visual Agent Evaluation Suite (v2.2.0)

Run all 6 assertions against any application or preview generated with `uikit-silicon`. Every assertion MUST pass before shipping.

---

## Eval 1 — Sharp `2px` Geometry & Anti-Vibecode Lint
- **Check**: Execute `npx uikits-md check silicon --dir .`.
- **Pass Criteria**: `0` errors across all `.tsx`, `.ts`, and `.css` files; zero occurrences of `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `from-indigo-500`, `from-purple-500`, or placeholder strings.

## Eval 2 — Dark-on-Lime AAA Contrast & Dual-Mode Token Integrity
- **Check**: Inspect every CTA, active tab, and verified badge rendered on `#76b900` (`var(--primary)` in dark mode) and `#4d7c0f` (`var(--primary)` in light mode); toggle `[data-theme="dark"]` ↔ `[data-theme="light"]`.
- **Pass Criteria**: Zero hardcoded `#hex` utilities in reusable templates; dark-mode lime fills strictly render `#0a0c0a` ink (`8.6:1` AAA); light-mode lime-olive fills strictly render `#ffffff` ink (`5.1:1` AA); no orphaned light cards in dark mode or vice versa.

## Eval 3 — Real Studio Hardware Media & Zero Clipart SVGs
- **Check**: Audit the hero `<img>` element and all inline `<svg>` nodes at runtime.
- **Pass Criteria**: Hero embeds `/images/hero-gpu.webp` with `fetchPriority="high"`, `complete === true && naturalWidth > 0`, locked aspect ratio (`CLS === 0`), and contrast-safe scrims; zero clipart `<svg>` polygons depicting GPUs or server racks.

## Eval 4 — Observable Cross-Screen Settings Propagation
- **Check**: In `Settings`, switch **Precision Mode** (`FP4` → `FP8`), toggle **Show TDP Watts** (`Off`), set **Default Driver Branch** (`Canary`), toggle **Light Theme**, and click **Save Changes**.
- **Pass Criteria**: Confirmation banner displays; `Benchmarks` immediately reflects `FP8` and hides TDP columns; `Drivers` initializes filtered to `Canary`; entire preview renders in light paper theme.

## Eval 5 — Keyboard Navigation, Nested Escape & Command Palette
- **Check**: Press `Tab` from document start, open `⌘K` Command Palette, navigate with `ArrowDown`/`Enter`, open `SiliconSelect` dropdown on `Drivers`, and press `Escape`.
- **Pass Criteria**: First Tab hits `Skip to content`; `SiliconSelect` closes on capture-phase `Escape` without closing an outer drawer; `⌘K` executes screen navigation and restores focus cleanly.

## Eval 6 — Motion Safety, Offscreen Pause & Responsive Zero-Overlap
- **Check**: Test at `390×844` mobile, `768×1024` drawer/tablet, and `1440×900` desktop; enable `prefers-reduced-motion: reduce`; scroll past the hero.
- **Pass Criteria**: `scrollWidth <= clientWidth` at all three viewports; zero overlapping header buttons in the 50% slide-over drawer; hero `data-offscreen="true"` pauses ambient `siLimeEdgeScan`; reduced-motion keeps every element at `opacity: 1` with no animated transforms.

---

## 100-Point Grading Rubric (Silicon — GPU Compute)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f8f6` / `#ffffff` / `#111511` / `#4d7c0f`) & Dark (`#0a0c0a` / `#141814` / `#f4f7f4` / `#76b900`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.125rem` (`sharp`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`benchmark-bar-surge`, `lime-edge-scan`, `metric-counter-snap`, `rack-tile-rise`, `tab-block-shift`); `ScrollReveal` (`.si-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check silicon --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Silicon — GPU Compute** visual hierarchy (`Barlow Condensed` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
