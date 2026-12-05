# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release of `Searchly — Search API` (`uikit-searchly`)**:
  - **Dual-Mode Token Suite (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
    - Midnight-navy Dark default (`#0a1026` canvas, `#131c3d` surface, `#f1f5ff` ink, `#2563eb` electric-blue CTA with `5.17:1 AA` white ink, `#3b82f6` accent, `#38bdf8` cyan sub-10ms latency telemetry) and Cloud-White Light companion (`#f7f9fc` canvas, `#ffffff` surface, `#0f172a` ink, `#1d4ed8` primary blue, `#0369a1` sky telemetry).
    - 81 W3C DTCG leaf `$value` tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode (`Light`, `Dark`) variables in `tokens/figma-variables.json`.
    - 6 compositor-only `@keyframes` implementing all 5 registered motion profiles (`hit-row-cascade`, `latency-bar-snap`, `facet-chip-pop`, `stage-band-fade`, `score-meter-fill`) plus `.sr-skeleton` / `.sr-telemetry-dot` offscreen-pausable pulses, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
  - **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
    - `SearchPlatformShell.tsx`: Midnight-navy search console shell with skip link, index switcher, `⌘K` search-pill trigger, single primary CTA, collapsible rail, and mobile dialog drawer with `Escape` focus restoration.
    - `InstantSearchPlayground.tsx`: Live hybrid/keyword/vector search playground with `.sr-search-pill`, `.sr-latency-snap` sub-10ms gauge, `.sr-facet-pop` removable chips, `.sr-hit-cascade` hit rows, `.sr-score-fill` meters, JSON payload copy, and complete Loading/Empty/Error states.
    - `RelevanceRankingPanel.tsx`: Keyboard-reorderable tie-breaking criteria stack, numeric weight sliders, query guardrails, and live composite score preview.
    - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` discovery modal with wrap keyboard navigation, simulated sub-10ms lookup timing, nested `Escape`, and trigger focus restoration.
    - `StatusBadge.tsx`: Semantic `StatusBadge` (`indexed`, `live`, `hybrid`, `reindexing`, `degraded`, `error`) and `LatencyGaugeCard` KPI tile.
    - `ScrollReveal.tsx`: Progressive `html.js-ready` reveal wrapper with immediate mount viewport inspection and `IntersectionObserver` fallback.
    - `Sparkline.tsx`: 5-series `--chart-1..5` SVG telemetry sparkline with `aria-label` and `sr-only` data summary table.
  - **Complete 14-Document Commercial Spec & Governance Suite**: Authored `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack blueprints), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
