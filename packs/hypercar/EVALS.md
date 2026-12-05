# EVALS.md — Hypercar — Bespoke Cathedral (v2.2.0)

Run these 6 deterministic and visual assertions before approving any application built with `uikit-hypercar`.

## Eval 1 — Zero-Radius Monolithic Geometry Gate
- **Check**: Run `npx uikits-md check hypercar --dir .` and inspect rendered computed `border-radius` across buttons, cards, inputs, modals, and badges.
- **Pass Criteria**: `0` errors from `lint.json`, and `border-radius === "0px"` across all architectural containers and buttons.

## Eval 2 — Dual-Mode Token & Contrast Integrity
- **Check**: Toggle `[data-theme="dark"]` (Cinema Black) and `[data-theme="light"]` (Limestone Gallery) while verifying zero hardcoded `#hex` utilities in template TSX.
- **Pass Criteria**: Primary CTA maintains `>= 10.1:1` (`#050506` on `#d4af37`) in dark mode and `>= 5.7:1` (`#ffffff` on `#7c6112`) in light mode; body ink exceeds `17:1`.

## Eval 3 — Bespoke Studio Media & Zero Cartoon Vehicle SVGs
- **Check**: Inspect the hero stage DOM and network load state.
- **Pass Criteria**: Hero renders `<img src="/images/hero-cathedral.webp" fetchPriority="high" ...>` with `complete === true && naturalWidth > 0`, locked `aspect-ratio` (`CLS === 0`), calibrated scrim, and zero vector-polygon car drawings.

## Eval 4 — Aerodynamic SVG Collision & Offscreen Pause Audit
- **Check**: Toggle `Vmax`, `Corsa`, and `Track` modes inside `AeroDownforcePanel` and scroll the panel offscreen.
- **Pass Criteria**: All curve paths and metric values update smoothly; opaque `rx="0"` label pills have zero overlap with plotted lines or axes; scrolling offscreen sets `data-offscreen="true"` pausing ambient animation.

## Eval 5 — Drawer & Mobile Header Zero-Overlap Check
- **Check**: Render at container widths `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- **Pass Criteria**: Zero horizontal page overflow (`scrollWidth <= clientWidth`), zero overlapping header controls, clean 2-row drawer header at `<= 1160px`, and compact wordmark/action strip at `<= 520px`.

## Eval 6 — Nested Escape & Live Settings Propagation
- **Check**: Open Command Palette or Provenance Drawer, open a custom `HypercarSelect`, press `Escape` once; then toggle Units (`Imperial`) and Theme (`Limestone`) in Settings and save.
- **Pass Criteria**: First `Escape` closes only the select dropdown and restores focus to its trigger; saved Settings immediately recalculate speeds/weights (`mph`, `lb`, `lbf`) and switch the theme across Home, Commission, and Registry.

---

## 100-Point Grading Rubric (Hypercar — Bespoke Cathedral)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f6f2` / `#ffffff` / `#09090b` / `#7c6112`) & Dark (`#050506` / `#101013` / `#f6f5f0` / `#d4af37`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0px` (`sharp`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`monolith-curtain-rise`, `gold-hairline-draw`, `aero-curve-trace`, `chassis-serial-reveal`, `cta-austere-invert`); `ScrollReveal` (`.hc-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check hypercar --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Hypercar — Bespoke Cathedral** visual hierarchy (`Barlow Condensed` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
