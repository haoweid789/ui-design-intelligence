# EVALS.md — Sportline — Athletic Retail (6 Verification Assertions, v2.2.0)

1. **Token & Anti-Vibecode Lint (`lint-zero-errors`)**
   - *Command*: `npx uikits-md check sportline --dir .`
   - *Pass Criteria*: `0` errors, `0` hardcoded `#hex` fills in reusable templates, `0` vibecode gradients or `rounded-3xl`, and `0` placeholder media URLs.
2. **Mandatory Studio Photography Hero (`studio-hero-media`)**
   - *Check*: Confirm `/images/hero-runner.webp` renders via `<img>` with `fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio` (`CLS === 0`), descriptive `alt`, and AAA dark contrast scrim (zero cartoon shoe SVGs).
3. **Interactive US/EU Size Grid & Bag Subtotal (`size-grid-and-bag`)**
   - *Check*: Selecting a size tile snaps cleanly and clicking `Add to Bag` updates header bag counter and slide-over bag subtotal formatted with `.toLocaleString("en-US")`.
4. **Settings Propagation (`settings-affect-targets`)**
   - *Check*: Switching `Size system` (`US` ↔ `EU`) or toggling `Show drop countdown badges` and `Dark mode` in `Settings` immediately updates `Drops`, `Releases`, and `Home`.
5. **Keyboard & Capture-Phase Escape (`keyboard-nested-esc`)**
   - *Check*: Custom Select captures `Escape` before parent modals/drawers; `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette with nested `Escape` restoring trigger focus.
6. **Responsive Drawer Header & Zero Overflow (`responsive-zero-overlap`)**
   - *Check*: `0px` horizontal overflow and `0` overlapping header controls across `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px`.

---

## 100-Point Grading Rubric (Sportline — Athletic Retail)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f5f5f5` / `#111111` / `#111111`) & Dark (`#0a0a0a` / `#161616` / `#ffffff` / `#ffffff`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.25rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`headline-impact-slam`, `drop-tile-zoom`, `size-chip-snap`, `pill-black-press`, `bag-drawer-glide`); `ScrollReveal` (`.sp2-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check sportline --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-violet-600`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Sportline — Athletic Retail** visual hierarchy (`Barlow Condensed` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
