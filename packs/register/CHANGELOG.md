# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release of `Register — Point of Sale` (`uikit-register`)**:
  - **Dual-Mode Token Suite (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
    - Pure gallery-white Light default (`#ffffff` canvas, `#f5f5f5` studio hardware surfaces, `#121212` jet ink at `18.73:1 AAA`, `#005ad9` Register Cobalt primary pill CTA with `#ffffff` ink at `6.06:1 AA+`, `#0d0d0f` deep obsidian footer anchor) and Obsidian Dark companion (`#0e0e10` canvas, `#18181c` card surfaces, `#f5f5f7` ivory ink at `17.71:1 AAA`, `#2563eb` dark cobalt CTA at `5.17:1 AA`, `#3b82f6` accent edge).
    - 84 W3C DTCG leaf `$value` tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode (`Light`, `Dark`) variables in `tokens/figma-variables.json`.
    - 6 compositor-only `@keyframes` implementing all 5 registered motion profiles (`keypad-detent-pop`, `receipt-slide-up`, `serif-hero-fade`, `pill-cta-lift`, `drawer-crisp-open`) plus `.rg-status-dot` / `.rg-skeleton` offscreen-pausable pulses, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
  - **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
    - `PosCommerceShell.tsx`: Merchant POS console shell with skip link, location switcher, reader status indicator, `⌘K` palette trigger, single cobalt pill CTA, and mobile drawer with `Escape` focus restoration.
    - `RegisterKeypadPanel.tsx`: Live checkout workstation combining quick-tap item library, custom numeric keypad with detent pop, sales tax & gratuity preset calculation, and instant digital receipt generation.
    - `HardwareBundleGrid.tsx`: Countertop hardware and transparent processing rate comparison matrix with pay-in-full vs. 24-month financing toggle and `2px` cobalt-bordered featured card.
    - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` merchant command modal with wrap navigation, nested `Escape`, and trigger focus restoration.
    - `StatusBadge.tsx`: Payment & terminal `StatusBadge` (`approved`, `tap-ready`, `pending`, `refunded`, `declined`) and tabular `RegisterMetricCard` KPI tile.
    - `ScrollReveal.tsx`: Progressive `html.js-ready` reveal wrapper with mount viewport inspection and `IntersectionObserver` fallback.
    - `Sparkline.tsx`: 5-series `--chart-1..5` SVG commerce telemetry sparkline with `aria-label` and `sr-only` data summary table.
  - **Complete 14-Document Commercial Spec & Governance Suite**: Authored `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack blueprints), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
