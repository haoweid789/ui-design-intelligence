# EVALS.md — Workstation Automated & Visual QA Assertions (v2.2.0)

Run all 6 assertions before releasing any UI built with `uikit-workstation`:

1. **Token & CLI Lint Integrity**: `npx uikits-md check workstation` completes with `0` errors; `tokens.css` defines Light and Dark modes plus `@media (prefers-reduced-motion: reduce)`.
2. **Zero Hardcoded Hex & Brand Safety**: Reusable templates under `templates/*.tsx` contain zero hardcoded `#hex` color literals, zero banned vibecode gradients, zero external stock placeholder URLs, and zero third-party trademarks.
3. **Studio Media & Zero Clipart Hardware**: Hero stage renders `/images/hero-rig.webp` via `<img>` with `fetchPriority="high"`, explicit `aspect-ratio`, `naturalWidth > 0`, `CLS === 0`, and directional scrim maintaining >= 4.5:1 text contrast.
4. **Live Configurator & Settings Propagation**: Switching silicon/RAM/storage/display tiers recalculates total price, wattage, SKU, and ship date synchronously; toggling `Currency` (`USD`/`EUR`) and `Show acoustic dBA` in Settings updates Configure and Orders visibly.
5. **Nested Keyboard Escape Order**: With a `WorkstationSelect` open inside Orders, pressing `Escape` closes the Select without closing a parent modal or preview drawer; `⌘K` opens `[aria-modal="true"]` palette and closes on `Escape`.
6. **Responsive Container Zero-Overlap**: At `390px`, `720px`, `960px`, and `1440px` container widths, the sticky storefront header wraps cleanly onto 2 rows below `1160px` with zero overlapping links, clipped buttons, or unintended horizontal page scroll.

---

## 100-Point Grading Rubric (Workstation — Tech Retail)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f4f6f9` / `#10141a` / `#0064e0`) & Dark (`#0b0e14` / `#151a24` / `#f2f5fa` / `#2563eb`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`chevron-slide-right`, `device-tile-rise`, `config-price-settle`, `band-polarity-fade`, `pill-cta-snap`); `ScrollReveal` (`.ws-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check workstation --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-r from-pink-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Workstation — Tech Retail** visual hierarchy (`Space Grotesk` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
