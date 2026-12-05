# EVALS.md — Workgrid — Multi-Status OS (6 Verification Assertions, v2.2.0)

Run these 6 automated and visual checks before approving any Workgrid implementation:

1. **Token & Anti-Vibecode Lint (`lint-zero-errors`)**
   - *Command*: `npx uikits-md check workgrid --dir .`
   - *Pass Criteria*: `0` errors, `0` hardcoded `#hex` fills in reusable TSX templates, `0` vibecode gradient tokens (`from-indigo-500`, `to-pink-500`), `0` banned `rounded-3xl` / `shadow-2xl`, and `0` external placeholder media URLs.
2. **Multi-Status WCAG 2.2 AA Audit (`status-contrast-audit`)**
   - *Check*: Verify all 5 status pills meet >= `4.5:1` AA contrast in BOTH Light mode (`#ffffff` on `#007a55`, `#b45309`, `#cc294b`, `#0267a8`, `#5b3fd6`) and Dark mode (`#0f111c` on `#34d399`, `#fbbf24`, `#fb7185`, `#38bdf8`, `#a78bfa`).
3. **Click-to-Cycle Status & Rollup Causality (`status-cycle-live`)**
   - *Check*: Clicking any status pill in `Boards` cycles `Working -> Stuck -> Done -> Review`, triggers `.wg-pill-flip`, and immediately updates both the group's stacked progress bar and overall completion KPIs.
4. **Inline Row Insert & Settings Propagation (`inline-add-and-settings`)**
   - *Check*: Submitting the inline Add Item form appends a live row (`.wg-row-insert`) into the active group. Saving `Show owner avatars`, `Compact row height`, or `Default status filter` in `Settings` visibly mutates `Boards` and `Updates`.
5. **Keyboard & Capture-Phase Escape Hierarchy (`keyboard-nested-esc`)**
   - *Check*: Navigate custom Select with `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`; press `Escape` while Select is open and confirm it closes ONLY the Select without closing a host drawer or modal. Press `Cmd/Ctrl+K`, enter a filter query, press `Escape` once to clear query and twice to close palette and restore focus.
6. **Responsive Drawer Header & Zero Overflow (`responsive-zero-overlap`)**
   - *Check*: Verify `0px` horizontal overflow (`scrollWidth <= innerWidth`), `0` overlapping or clipped header controls, and crisp table wrapping across `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px`.

---

## 100-Point Grading Rubric (Workgrid — Multi-Status OS)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f5f6fa` / `#1b1f3b` / `#4f46e5`) & Dark (`#0f111c` / `#181b2b` / `#f2f4fb` / `#818cf8`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`status-pill-flip`, `grid-row-insert`, `view-tab-glide`, `cell-focus-snap`, `progress-bar-fill`); `ScrollReveal` (`.wg-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check workgrid --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-violet-600`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Workgrid — Multi-Status OS** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
