# Payflow — Agent Verification & Eval Gates (v2.2.0)

Run all 6 verification gates before certifying any Payflow build or release.

---

## Eval 1: Exact Registry & Machine Token Integrity
- Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary files referenced.
- Verify `tokens/tokens.json` parses cleanly with `>= 55` W3C DTCG leaf `$value` entries.
- Verify `tokens/figma-variables.json` declares `"schemaVersion": "1.0.0"`, `"modes": ["Light", "Dark"]`, and `18–22` dual-mode variables.

## Eval 2: Dual-Mode WCAG 2.2 AA Contrast & Monochrome Capsule Discipline
- Confirm Light warm cream (`#faf7f2` / `#ffffff` / `#111111`) and Dark espresso (`#121110` / `#1d1b19` / `#faf7f2`) both pass `>= 4.5:1` across body text, muted labels, and primary capsule CTAs.
- Confirm vermilion `#ea580c` and dark amber `#f59e0b` fills pair strictly with dark ink (`#111111` / `#121110`, `>= 5.3:1 AA` / `8.78:1 AAA`), and colored orange text uses `#c2410c` (`4.85:1 AA` on cream) or `#fb923c` (`7.59:1 AAA` on dark card).

## Eval 3: Zero Hardcoded `#hex`, Zero Vibecode Gradients & Zero Clipart
- Run `npx uikits-md check payflow --dir <target>` and assert `errors === 0`.
- Confirm all 7 TSX templates in `templates/` contain zero hardcoded `#hex` literals and use `@phosphor-icons/react` exclusively.
- Confirm zero cartoon `<svg>` clipart and zero external stock placeholder URLs.

## Eval 4: Strict TypeScript & Live Interactive Workflow
- Compile all 7 templates under strict TypeScript (`tsc --noEmit`) with `0` errors.
- Verify interactive card fan selection + instant freeze toggle, peer-to-peer send & group bill-split per-person calculation, instant fee preview toggle, searchable receipt filter + drawer, and USD/EUR settings propagation.

## Eval 5: Keyboard, Nested Escape & Reduced-Motion Compliance
- Verify skip link (`#main-content`), custom `<PayflowSelect>` arrow/Home/End/Enter navigation, and capture-phase `Escape` stopping propagation before modals/drawers.
- Verify `⌘K` Command Palette clears active query on first `Escape` and closes on second `Escape`.
- Verify `prefers-reduced-motion: reduce` disables all animations while keeping every surface visible.

## Eval 6: Responsive Container & Drawer Layout Clearance
- Verify `0px` horizontal overflow and zero header overlap at `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px` container widths inside both full-tab and 50% slide-over drawer viewports.

---

## 100-Point Grading Rubric (Payflow — Global Payments)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#faf7f2` / `#ffffff` / `#111111` / `#111111`) & Dark (`#121110` / `#1d1b19` / `#faf7f2` / `#f59e0b`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `1rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`orbital-pill-slide`, `headline-bold-rise`, `wallet-card-fan`, `send-confirm-pop`, `band-color-reveal`); `ScrollReveal` (`.pf-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check payflow --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-slate-900`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Payflow — Global Payments** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
