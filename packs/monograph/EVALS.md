# EVALS.md — Monograph — Plain-Text DB (v2.2.0)

Run all 6 verification gates whenever generating or modifying interfaces with `uikit-monograph`:

1. **Manifest & Machine Token Integrity**:
   - Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary entries in `meta.json`.
   - Confirm `tokens/tokens.json` parses cleanly with `>= 55` leaf `$value` tokens and `tokens/figma-variables.json` exposes `schemaVersion: "1.0.0"` with `>= 18` Light/Dark variables.
2. **Strict `0px` Sharp Geometry & CLI Anti-Vibecode Gate**:
   - Run `npx uikits-md check monograph --dir .` and assert `summary.errors === 0`.
   - Assert zero occurrences of `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or vibecode indigo/purple/pink gradients in template code.
3. **Dual-Mode Token & Contrast Parity**:
   - Confirm `tokens.css` defines both Light (`:root`, `[data-theme="light"]`) and Dark (`[data-theme="dark"]`, `.dark`) blocks plus `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)`.
   - Assert zero hardcoded `#hex` literals in reusable `.tsx` template files and verify Light + Dark primary ink pairs achieve `>= 4.5:1` WCAG 2.2 AA (`#c2410c` on `#ffffff` = `5.18:1`; `#fb923c` with `#101010` = `8.88:1`).
4. **TypeScript & Icon Export Verification**:
   - Run `tsc --noEmit` across all 7 templates under `templates/*.tsx` with zero errors.
   - Verify every icon import originates strictly from `@phosphor-icons/react` using valid exported symbol names.
5. **Interactive Hero Workbench & Keyboard Escape Discipline**:
   - Verify `<AsciiTopologyCard />` node switching and failover simulation update QPS, lag, and active primary role live without SVG/text collisions.
   - Verify `<CommandPalette />` (`Cmd/Ctrl+K`) and custom `<Select />` dropdowns handle `ArrowUp`/`ArrowDown`/`Enter` and capture-phase nested `Escape` without closing parent overlays prematurely.
6. **Brand-Safety & Responsive Drawer Clearance**:
   - Confirm zero third-party vendor trademarks, zero external stock placeholder URLs, and zero horizontal overflow or header button overlap across `390px`, `720px`, `960px`, `1080px`, and `1440px`.

---

## 100-Point Grading Rubric (Monograph — Plain-Text DB)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f5f5f4` / `#111111` / `#c2410c`) & Dark (`#101010` / `#191919` / `#f0f0ee` / `#fb923c`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0px` (`sharp`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`rule-draw-horizontal`, `ascii-line-fade`, `spec-row-snap`, `cursor-block-blink`, `tab-underline-shift`); `ScrollReveal` (`.mg-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check monograph --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Monograph — Plain-Text DB** visual hierarchy (`IBM Plex Mono` display, `IBM Plex Mono` UI, `IBM Plex Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
