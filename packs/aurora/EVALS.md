# Aurora — Electric Mobility — Evaluation Assertions (v2.2.0)

Automated and visual assertions to verify before releasing any Aurora surface:

1. **Strict `0px` Sharp Geometry**:
   - All buttons, cards, trim tiles, dropdowns, and drawers render `0px` corners (`maxCornerRadiusRem: 0.125`), and `uikits-md check aurora` passes with `0` errors.
2. **Studio EV Photography Centerpiece (`CLS === 0`)**:
   - Hero embeds verified `/images/hero-ev.webp` (`fetchPriority="high"`, `object-fit: cover`, locked `16:9` ratio, contrast-safe bottom scrim). Zero cartoon car SVGs anywhere.
3. **High-Contrast Amber-Gold (`#f59e0b` + `#0a0b10` Ink)**:
   - Dark mode amber primary fills pair exclusively with `#0a0b10` obsidian ink (`9.8:1 AAA`); Light mode uses `#b45309` with `#ffffff` ink (`5.02:1 AA`).
4. **Live Configurator & Unit Propagation**:
   - Switching Trim, Wheel Aero, and Paint recalculates WLTP range, 0–100s sprint, charging kW, and price in real time; toggling `km` / `mi` in Settings updates displayed values across `Configurator` and `Home`.
5. **Keyboard & Capture-Phase Escape**:
   - `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette; custom `AuroraSelect` region dropdown supports `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` and capture-phase `Escape`.
6. **Zero Overflow & Drawer Header Integrity**:
   - `0px` horizontal overflow and `0` overlapping/clipped header buttons across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` widths.

---

## 100-Point Grading Rubric (Aurora — Electric Mobility)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#fafafa` / `#ffffff` / `#0e1015` / `#b45309`) & Dark (`#0a0b10` / `#141620` / `#f7f8fb` / `#f59e0b`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0px` (`sharp`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`aurora-ribbon-drift`, `range-bar-calibrate`, `btn-zero-invert`, `stage-minimal-fade`, `trim-switch-snap`); `ScrollReveal` (`.au-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check aurora --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `bg-gradient-to-r from-indigo-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Aurora — Electric Mobility** visual hierarchy (`Space Grotesk` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
