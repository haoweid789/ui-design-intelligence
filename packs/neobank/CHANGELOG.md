# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release of `Neobank — Metal Banking` (`uikit-neobank`)**:
  - **Dual-Mode Token Suite (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
    - Midnight-slate Dark default (`#0b0d12` canvas, `#151923` frosted slate surface, `#f5f7fb` ink at `18.12:1 AAA`, `#2563eb` royal cobalt primary pill CTA with `5.17:1 AA` white ink, `#3b82f6` cobalt highlight/ring, `#10b981` yield emerald at `8.18:1 AAA`) and Gallery-White Light companion (`#f5f7fa` canvas, `#ffffff` surface, `#0e1118` ink, `#1d4ed8` primary cobalt, `#047857` deep yield emerald).
    - 80 W3C DTCG leaf `$value` tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode (`Light`, `Dark`) design variables in `tokens/figma-variables.json`.
    - 6 compositor-only `@keyframes` implementing all 5 registered motion profiles (`metal-card-shimmer`, `fx-rate-tick`, `pill-press-spring`, `sheet-rise-smooth`, `badge-glow-settle`) plus `.nb-skeleton` / `.nb-live-dot` offscreen-pausable pulses, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
  - **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
    - `NeobankAppShell.tsx`: Midnight-slate digital banking cockpit shell with skip link, workspace currency selector, `⌘K` palette trigger, single primary pill CTA, collapsible rail, and mobile dialog drawer with `Escape` focus restoration.
    - `FxRateConverterCard.tsx`: Multi-currency interbank FX converter across `USD`, `EUR`, `GBP`, and `JPY` with instant currency swap, spread breakdown toggle, `.nb-fx-tick` rate animation, live conversion commit action, and accessible validation states.
    - `MetalCardShowcase.tsx`: Interactive brushed-metal payment card stage with finish switcher (Obsidian Titanium, Brushed Slate, Warm Bronze), animated offscreen-paused specular shimmer, instant Freeze Card switch, contactless/online security toggles, and card-digit privacy mask.
    - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` banking command modal with wrap keyboard navigation, quick FX/vault/card actions, nested `Escape`, and trigger focus restoration.
    - `StatusBadge.tsx`: Semantic `StatusBadge` (`settled`, `active`, `converting`, `frozen`, `pending`, `declined`) and `BalanceMetricCard` tabular KPI tile.
    - `ScrollReveal.tsx`: Progressive `html.js-ready` reveal wrapper with immediate mount viewport inspection and `IntersectionObserver` fallback.
    - `Sparkline.tsx`: 5-series `--chart-1..5` SVG banking telemetry sparkline with `aria-label` and `sr-only` data summary table.
  - **Complete 14-Document Commercial Spec & Governance Suite**: Authored `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack blueprints), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
