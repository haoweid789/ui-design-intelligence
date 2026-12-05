# Kinetic — Motion Web Studio — Evaluation Assertions (v2.2.0)

Automated and visual assertions an agent or reviewer MUST confirm before release:

1. **Obsidian Studio Chrome & Electric-Blue Contrast**:
   - Default Dark canvas renders `#08090c`, inspector panes `#12151e` with specular top hairlines, electric-blue primary pills `#0066ff` (`4.83:1 AA` with `#ffffff`), and ice-cyan highlights `#38bdf8` (`9.5:1 AAA` with `#08090c`).
2. **Hero Motion Workbench & Zero SVG Text Collisions**:
   - Hero workbench card displays interactive spring preset tabs (`Snappy`, `Elastic`, `Silk`), collision-free precision SVG plot with opaque rounded label pills (`rx="6"`), offscreen-paused blue-beam sweep, and working `Replay Spring` control.
3. **Interactive Canvas Breakpoints & Sliders**:
   - Switching `Desktop` / `Tablet` / `Mobile` resizes the live stage with spring feedback; tweaking Radius, Padding, and Spring Stiffness sliders visibly updates the rendered preview card; `Play Transition` animates it unless Reduced Motion Preview is active.
4. **Settings Live Propagation to Canvas**:
   - Toggling `Show layout guides`, changing `Default breakpoint`, or toggling `Reduced motion preview` in Settings produces immediately observable changes inside `Canvas`.
5. **Keyboard & Nested Escape Fidelity**:
   - `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette; custom `KineticSelect` handles `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` and capture-phase `Escape` without closing parent panels.
6. **Zero Overflow, Zero Header Overlaps & CLI Gate**:
   - Verified `0px` horizontal overflow and `0` overlapping/clipped header buttons across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` widths, and `npx uikits-md check kinetic` exits with `0` errors.

---

## 100-Point Grading Rubric (Kinetic — Motion Web Studio)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f8fa` / `#ffffff` / `#0c0e14` / `#0052cc`) & Dark (`#08090c` / `#12151e` / `#f5f7fa` / `#0066ff`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`stage-spring-resize`, `keyframe-diamond-pop`, `blue-beam-sweep`, `inspector-accordion`, `canvas-pan-ease`); `ScrollReveal` (`.kn-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check kinetic --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Kinetic — Motion Web Studio** visual hierarchy (`Space Grotesk` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
