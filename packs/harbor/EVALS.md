# EVALS.md — Harbor — Container Platform (v2.2.0)

Run these 6 automated and visual verification assertions on every generated application or update built with `uikit-harbor`.

---

## Eval 1 — Automated `uikits-md check` & Strict TypeScript Gate
- **Check**: Execute `npx uikits-md check harbor --dir <targetDir>` and `tsc --noEmit`.
- **Pass Criteria**: `0` errors (`summary.errors === 0`), zero banned radius/shadow/gradient classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `text-black`, `bg-zinc-950`, `from-indigo-500`, `from-purple-500`, `blur-3xl`), zero external placeholder URLs, required semantic tokens imported, and `@media (prefers-reduced-motion: reduce)` present in CSS.

## Eval 2 — Zero Hardcoded Hex & Dual-Mode Contrast Parity
- **Check**: Inspect all reusable TSX templates under Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`).
- **Pass Criteria**: Zero hardcoded `#hex` values in component `className` or `style` props. In Light mode, canvas resolves to `#faf9f7`, cards to `#ffffff`, ink to `#141923` (`16.73:1 AAA`), and primary CTA to `#1d63ed` with `#ffffff` ink (`5.17:1 AA`). In Dark mode, canvas resolves to `#0d1117`, cards to `#151b24`, ink to `#f1f5f9` (`17.27:1 AAA`), and primary CTA to `#3b82f6` with `#0d1117` ink (`5.15:1 AA` — never white ink on `#3b82f6`).

## Eval 3 — All 5 Motion Behaviors, Offscreen Pause & Reduced Motion
- **Check**: Verify live DOM animation classes in running UI and under `prefers-reduced-motion: reduce`.
- **Pass Criteria**:
  1. `layer-bar-stack` (`.hb-layer-bar`) animates OCI layer bars with staggered `--hb-delay`.
  2. `container-status-pulse` (`.hb-status-pulse`) pulses on running/building badges and pauses when `[data-offscreen="true"]`.
  3. `band-contrast-rise` (`.hb-band-rise` / `.hb-reveal`) lifts sections smoothly without trapping elements at `opacity: 0` when JS is disabled.
  4. `cmd-copy-confirm` (`.hb-copy-confirm`) triggers visibly when copying a CLI command or SHA256 digest.
  5. `panel-crisp-open` (`.hb-panel-open`) animates layer drawers, container log panels, and `⌘K` palette.
  6. Enabling `prefers-reduced-motion: reduce` removes all transitions/animations immediately while keeping 100% of content visible.

## Eval 4 — Keyboard, Nested Escape & Focus Restoration
- **Check**: Navigate the entire workspace using keyboard only (`Tab`, `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, `Escape`).
- **Pass Criteria**: First `Tab` reveals `"Skip to content"` jumping to `<main id="main-content">`. `Cmd/Ctrl+K` opens `<CommandPalette />`; typing a query and pressing `Escape` once clears only the query; pressing `Escape` a second time closes the modal and restores focus to the opener. Layer drawers and mobile navigation drawers close cleanly on `Escape` and restore focus.

## Eval 5 — Interactive Workflow & State Coverage
- **Check**: Exercise interactive controls in `<ImageLayerInspector />`, `<ComposeStackPanel />`, and `<ContainerHubShell />`.
- **Pass Criteria**: Switching image tags or target architecture (`linux/arm64` ↔ `linux/amd64`) visibly recalculates layer bars, byte totals, and build cache hit rate. Clicking Start/Stop/Restart on a Compose service updates its `<StatusBadge />`, CPU/RAM readout, and log stream. Loading, Empty, and Error views render cleanly with zero layout break.

## Eval 6 — Responsive Overflow & Brand-Safety Hygiene
- **Check**: Render at `390×844` (mobile), `768×1024` (tablet), and `1440×900` (desktop), and grep source files for third-party trademarks or placeholder media URLs.
- **Pass Criteria**: `document.documentElement.scrollWidth <= window.innerWidth` (`0px` horizontal overflow across all three viewports), sidebar collapses cleanly below `1024px`, all icons resolve to verified `@phosphor-icons/react` exports, and zero third-party brands or placeholder URLs appear anywhere in code or copy.

---

## 100-Point Grading Rubric (Harbor — Container Platform)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#faf9f7` / `#ffffff` / `#141923` / `#1d63ed`) & Dark (`#0d1117` / `#151b24` / `#f1f5f9` / `#3b82f6`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`layer-bar-stack`, `container-status-pulse`, `band-contrast-rise`, `cmd-copy-confirm`, `panel-crisp-open`); `ScrollReveal` (`.hb-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check harbor --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Harbor — Container Platform** visual hierarchy (`Space Grotesk` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
