# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release of `Ratewise — Finance Compare` (`uikit-ratewise`)**:
  - **Dual-Mode Token Suite (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
    - Spruce-green & mint-wash Light default (`#ffffff` canvas, `#eef6f2` mint-wash highlight surface, `#102820` deep spruce ink at `15.53:1 AAA`, `#0c6b48` primary spruce-emerald CTA with `6.34:1 AA+` white ink, `#10b981` highlight, `#e8f8c2` pale-lime editorial callout wash, `#0b5cad` inline reference blue) and Spruce-Dark companion (`#0b1411` canvas, `#13221d` surface, `#edf7f2` ink at `16.72:1 AAA`, `#34d399` emerald primary with `#0b1411` dark ink at `10.64:1 AAA`).
    - 80 W3C DTCG leaf `$value` tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode (`Light`, `Dark`) design variables in `tokens/figma-variables.json`.
    - 6 compositor-only `@keyframes` implementing all 5 registered motion profiles (`rank-row-settle`, `slider-bar-glide`, `mint-wash-fade`, `badge-pick-pop`, `filter-tab-snap`) plus `.rw-skeleton` / `.rw-live-dot` offscreen-pausable pulses, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
  - **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
    - `ComparePortalShell.tsx`: Pure-white sticky editorial header shell with skip link, product category tabs, `⌘K` rate search trigger, single crisp 4px spruce CTA, and mobile drawer with `Escape` focus restoration.
    - `AprComparisonMatrix.tsx`: Hairline-ruled side-by-side institution comparison matrix with live deposit/term yield projection, sorting (`APY`, `Net Return`, `Rating`), effective APR fee breakdown toggle, and compare-pin selection.
    - `YieldEstimatorCard.tsx`: Interactive APY compound yield and mortgage payment estimator card with deposit/term sliders, national average benchmark bar comparison, and tabular annual/total return breakdown.
    - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` rate & guide lookup palette with wrap keyboard navigation, nested `Escape`, and trigger focus restoration.
    - `StatusBadge.tsx`: Semantic `StatusBadge` (`top-pick`, `verified`, `promo`, `variable`, `limited`, `expired`) and `RateHighlightCard` editorial KPI tile.
    - `ScrollReveal.tsx`: Progressive `html.js-ready` reveal wrapper with immediate mount viewport inspection and `IntersectionObserver` fallback.
    - `Sparkline.tsx`: 5-series `--chart-1..5` SVG rate benchmark sparkline with `aria-label` and `sr-only` data summary table.
  - **Complete 14-Document Commercial Spec & Governance Suite**: Authored `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack blueprints), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
