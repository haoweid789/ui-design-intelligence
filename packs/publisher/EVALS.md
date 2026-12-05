# EVALS.md — Publisher — Independent Press

Automated and visual verification assertions required before shipping any interface built with `uikit-publisher` v2.2.0.

## Eval 1 — Schema & Token Completeness
- `meta.json`, `lint.json`, `tokens/tokens.json`, and `tokens/figma-variables.json` parse cleanly as valid UTF-8 JSON.
- `meta.json` lists all 27 UTF-8 files 1:1 with disk (zero binary files).
- `tokens/tokens.json` contains `>= 60` leaf `$value` tokens and `tokens/figma-variables.json` exports `schemaVersion: "1.0.0"` with `["Light", "Dark"]` modes and `>= 20` variables.

## Eval 2 — Dual-Mode CSS & Zero Hardcoded Hex in Templates
- `tokens.css` defines Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) palettes, `.js-ready` + `.pb-reveal.is-in`, `[data-offscreen="true"]` pauses, `@media (prefers-reduced-motion: reduce)`, and `@media (forced-colors: active)`.
- All 7 templates under `templates/` contain **0** hardcoded `#hex` color literals and pass strict `tsc --noEmit`.

## Eval 3 — WCAG 2.2 AA/AAA Contrast & Growth-Green Guardrail
- Light canvas `#ffffff` / ink `#15171a` measures `18.0:1` AAA; dark canvas `#111316` / ink `#f4f6f8` measures `17.4:1` AAA.
- Bright `#30cf43` NEVER appears as body text on `#ffffff`; light UI badges use `#15803d` with `#ffffff` (`5.14:1` AA) or `#14532d` on `#dcfce7` (`8.7:1` AAA).

## Eval 4 — Hero Card Craft & Zero SVG Text Collisions
- The Hero Revenue & Audience Telemetry Card mounts inside a specular-framed dark container (`inset 0 1px 0 rgba(255,255,255,0.14)`), responds live to Paid Member and Monthly Price sliders, formats all figures with `.toLocaleString("en-US")` and `tabular-nums`, and renders opaque `rx="4"` milestone pills with zero text-on-line overlaps.

## Eval 5 — Keyboard, Nested Escape & Live Settings Propagation
- Custom select closes on capture-phase `Escape` without closing outer drawers/modals.
- `Cmd/Ctrl+K` palette clears query on first `Escape` and closes on second `Escape`.
- Saving Settings visibly updates target screens (Sparklines visibility, Default issue access, Default tier filter, Dark studio theme).

## Eval 6 — Brand Safety & Anti-Vibecode Lint
- `uikits-md check publisher` reports `0` errors and `0` warnings.
- Strict brand-safety scan reports `0` third-party trademarks, `0` placeholder image URLs, and `0` banned classes (`rounded-3xl`, `bg-black`, rainbow gradients).

---

## 100-Point Grading Rubric (Publisher — Independent Press)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f3f5f8` / `#15171a` / `#15171a`) & Dark (`#111316` / `#1a1d22` / `#f4f6f8` / `#f4f6f8`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.375rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`band-editorial-rise`, `btn-crisp-press`, `issue-card-lift`, `metric-fade-in`, `drawer-clean-slide`); `ScrollReveal` (`.pb-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check publisher --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Publisher — Independent Press** visual hierarchy (`Inter` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
