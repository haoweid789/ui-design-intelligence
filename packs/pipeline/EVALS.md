# EVALS.md — Pipeline — Automation Studio (6 Verification Assertions, v2.2.0)

Run these 6 automated and visual assertions before approving any Pipeline implementation:

1. **Token & Semantic Purity (`lint-zero-hex`)**
   - *Command*: `npx uikits-md check pipeline --dir .`
   - *Pass Criteria*: `0` errors, `0` vibecode gradient tokens (`from-indigo-500`, `to-pink-500`), `0` banned radii (`rounded-3xl`), `0` hardcoded `#hex` fills in reusable templates, and `0` placeholder media URLs.
2. **Dual-Mode WCAG 2.2 AA Contrast (`contrast-audit`)**
   - *Check*: Verify Light (`#201e1a` on `#fffdf9` >= 16:1, `#ffffff` on `#d94300` >= 4.5:1) and Dark (`#faf7f2` on `#141210` >= 17:1, `#141210` on `#fb923c` >= 8.5:1) contrast pairs across buttons, badges, inputs, and disabled step cards.
3. **Live Workflow Causality (`interactive-test-run`)**
   - *Check*: Toggling step 2 (`Enrich`) off dims the step card, switches its connector to dashed, and reduces total calculated latency. Clicking `Run Test` executes enabled steps in sequence and appends a new traceable run entry into `History`.
4. **Settings Propagation (`settings-live-effect`)**
   - *Check*: Changing `Show step latency (ms)`, `Auto-retry on HTTP 429`, or `Default History filter` in `Settings` and saving produces immediate, observable DOM changes in `Builder` and `History`, plus a visible `.pp-toast-rise` confirmation banner.
5. **Keyboard & Nested Escape Hierarchy (`keyboard-nested-esc`)**
   - *Check*: Open a custom Select dropdown (`Status filter`), press `ArrowDown` -> `Enter` -> re-open -> press `Escape`. Confirm the dropdown closes WITHOUT dismissing an open Command Palette or host slide-over drawer. Open `Cmd/Ctrl+K`, type a query, press `Escape` once (clears query), press `Escape` again (closes modal and restores trigger focus).
6. **Responsive Drawer & Hero Craft (`responsive-zero-overlap`)**
   - *Check*: Audit `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px` viewports: `0px` horizontal overflow (`scrollWidth <= innerWidth`), `0` overlapping or clipped header controls, `0` SVG text collisions inside workflow diagrams, and `prefers-reduced-motion: reduce` disables sweeps cleanly.

---

## 100-Point Grading Rubric (Pipeline — Automation Studio)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#fffdf9` / `#f7f3eb` / `#201e1a` / `#d94300`) & Dark (`#141210` / `#1f1c18` / `#faf7f2` / `#fb923c`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`step-connector-draw`, `trigger-card-pop`, `run-pulse-sweep`, `payload-expand`, `toast-crisp-rise`); `ScrollReveal` (`.pp-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check pipeline --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-violet-600`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Pipeline — Automation Studio** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
