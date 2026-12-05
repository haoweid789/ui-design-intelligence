# Changelog

All notable releases of **Leafdb — Document Database** (`uikit-leafdb`) are documented here.

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release (`uikit-leafdb`)**: Complete 27-file UI Skill Pack crafted for cloud document databases, JSON aggregation studios, vector search platforms, and sharded cluster monitors.
- **Dual-Mode Token System (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
  - Default Dark evergreen-slate ground (`#001e2b`), elevated canopy cards (`#062a3a`), frost-mint primary ink (`#f2f8f5`, `15.99:1 AAA`), vibrant spring-leaf primary CTA (`#00ed64` strictly paired with `#001e2b` dark ink at `10.89:1 AAA`), and deep forest badges (`#00684a`).
  - Full Light mode (`[data-theme="light"], .light`) on crisp white (`#ffffff`), tinted evergreen surfaces (`#f5f9f7`), `#001e2b` primary ink (`17.20:1 AAA`), and `#00684a` accessible forest accent (`#ffffff` ink, `6.82:1 AA`).
  - 88 W3C DTCG leaf tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 Light/Dark design variables in `tokens/figma-variables.json`.
- **Calibrated Motion Profile (`MOTION.md`, `tokens.css`)**:
  - 5 registered database motion behaviors (`stage-pipe-flow`, `leaf-pulse-glow`, `doc-tree-expand`, `shard-bar-calibrate`, `drawer-smooth-slide`) plus `.lf-skeleton` loading shimmer.
  - Offscreen ambient pause (`[data-offscreen="true"]`), progressive no-JS reveal safety (`html.js-ready` + `@media (scripting: none)`), and complete `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` enforcement.
- **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
  - `DocumentDbShell.tsx`: Skip-to-content link, evergreen-slate topbar chrome, deployment tier switcher (`Dedicated M40`/`Serverless`), collapsible collection/cluster rail with mobile `role="dialog"` + `Escape` focus restoration, and right document inspector slot.
  - `AggregationPipelineCard.tsx`: Switchable JSON pipeline presets (`$vectorSearch`, `$group`, `$lookup`), stage add/toggle controls, live JSON editor with line numbers and `Cmd/Ctrl+Enter` execution, `.lf-pipe-flow` runner rail, interactive expandable JSON document tree (`.lf-doc-expand`), Raw JSON & Explain Stats views, and full Loading/Empty/Error states.
  - `ClusterTopologyGrid.tsx`: Filterable shard & replica set topology tiles (`All`/`Healthy`/`Indexing`/`Rebalancing`/`Degraded`), live search, `.lf-shard-bar` calibrated storage/memory gauges, `.lf-leaf-pulse` primary dots, `Rebalance Shards` and `Step Down Primary` triggers, and slide-open `.lf-drawer-slide` Node Inspector Drawer.
  - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` launcher with `ArrowUp`/`ArrowDown`/`Enter` navigation and nested `Escape` query-clear before close.
  - `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` (dual-mode `--chart-1..5` SVG telemetry with accessible screen-reader table).
- **Governance & Acceptance Suite**: Authored `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack screens), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
