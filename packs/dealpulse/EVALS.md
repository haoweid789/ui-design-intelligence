# EVALS.md — Dealpulse — Community Deals (6 Verification Assertions, v2.2.0)

1. **Token & Anti-Vibecode Lint (`lint-zero-errors`)**
   - *Command*: `npx uikits-md check dealpulse --dir .`
   - *Pass Criteria*: `0` errors, `0` hardcoded `#hex` fills in reusable templates, `0` banned radii (`rounded-3xl`) or vibecode gradients, and `0` placeholder URLs.
2. **WCAG 2.2 AA Contrast Audit (`contrast-audit`)**
   - *Check*: Verify `#ffffff` on `#15803d` (`5.14:1 AA`) in Light mode, `#081a0e` on `#22c55e` (`8.9:1 AAA`) in Dark mode, and >= `5.0:1` across Hot crimson, Warm orange, and Cold cobalt temperature signals.
3. **Interactive Hot/Cold Voting & Post Deal (`vote-and-post-live`)**
   - *Check*: Clicking `Hot (+10°)` or `Cold (-10°)` updates temperature live with `.dp-vote-pop` and dynamically updates thermal badge polarity. Submitting the `Post Deal` modal validates `salePrice < msrp` and inserts a live card at the top of `Feed`.
4. **Settings Propagation (`settings-affect-targets`)**
   - *Check*: Saving `Sort Hottest/Newest`, `Hide expired deals`, or `Default category` in `Settings` visibly updates `Feed` and `Alerts` immediately.
5. **Keyboard & Capture-Phase Escape (`keyboard-nested-esc`)**
   - *Check*: Custom Select captures `Escape` before parent dialogs/drawers; `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette with nested `Escape` (clear query first, close second, restore focus).
6. **Responsive Drawer Header & Precision SVG (`responsive-zero-overlap`)**
   - *Check*: `0px` horizontal overflow and `0` overlapping header controls across `390px–1440px`, plus `0` colliding SVG text labels on the 30-day price curve.

---

## 100-Point Grading Rubric (Dealpulse — Community Deals)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f2f4f7` / `#ffffff` / `#151922` / `#15803d`) & Dark (`#0d1017` / `#161b26` / `#f1f5f9` / `#22c55e`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`vote-temp-pop`, `deal-row-insert`, `badge-hot-pulse`, `filter-pill-snap`, `drawer-fast-open`); `ScrollReveal` (`.dp-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check dealpulse --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-violet-600`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Dealpulse — Community Deals** visual hierarchy (`Space Grotesk` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
