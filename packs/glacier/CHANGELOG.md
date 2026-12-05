# Changelog

All notable releases of **Glacier — Data Cloud** (`uikit-glacier`) are recorded here.

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release (`uikit-glacier`)**: Complete 27-file UI Skill Pack engineered for enterprise cloud data warehouses, SQL analytics workbenches, and compute credit governance portals.
- **Dual-Mode Token Architecture (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
  - Light default pure white (`#ffffff`) and cool ice-grey (`#f2f6fa`) alternating bands, deep slate ink (`#0f1d2e`, `17.00:1 AAA` on white / `15.65:1 AAA` on ice-grey), arctic navy footer and SQL deck (`#071828`), decisive sky-blue primary CTA (`#0284c7`, paired with `#0369a1` hover and small-text link ink at `5.93:1 AA`), and luminous glacier cyan highlight (`#0ea5e9` with `#0f1d2e` ink at `6.13:1 AA`).
  - Full Dark mode (`[data-theme="dark"], .dark`) on deep arctic canvas (`#09111a`), midnight-slate panes (`#111d2c`), frost-white ink (`#edf4fb`, `17.11:1 AAA`), and `#38bdf8` sky-blue accent paired with `#09111a` ink (`8.86:1 AAA`).
  - 87 W3C DTCG leaf tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode Light/Dark variables in `tokens/figma-variables.json`.
- **Calibrated Motion System (`MOTION.md`, `tokens.css`)**:
  - 5 registered data-cloud motion profiles (`credit-meter-fill`, `band-cool-rise`, `query-tab-snap`, `schema-row-fade`, `pill-hover-lift`) plus `.gl-status-pulse` active warehouse beacon and `.gl-skeleton` shimmer.
  - Offscreen ambient pause (`[data-offscreen="true"]`), progressive no-JS visibility (`html.js-ready` + `@media (scripting: none)`), and full `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` support.
- **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
  - `DataCloudShell.tsx`: Skip-to-content link, crisp topbar with active role/region switcher, `⌘K` launcher pill, collapsible ice-grey sidebar with live compute credit meter, mobile `role="dialog"` drawer with `Esc` focus restoration, and optional right inspector slot.
  - `WarehouseCostTable.tsx`: Filterable warehouse compute fleet (`All`/`Running`/`Suspended`/`Scaling`/`Alert`), credit budget utilization meters (`.gl-meter-fill`), `tabular-nums` credits/hr and TB telemetry, live `Resume`/`Suspend` and `Scale Up` controls, `.gl-row-fade` detail inspector, and Loading/Empty/Error states.
  - `SqlQueryWorkbench.tsx`: Multi-tab SQL worksheet editor with `.gl-tab-snap` indicators, arctic navy `var(--gl-code-bg)` editor with line numbers and `Cmd/Ctrl+Enter` execution, tabbed `Results`/`Query Profile`/`JSON` views, right-aligned `tabular-nums` columns, and Loading/Empty/Error states.
  - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` launcher with `ArrowUp`/`ArrowDown`/`Enter` navigation and nested `Escape` handling.
  - `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` (dual-mode `--chart-1..5` SVG telemetry with accessible screen-reader table).
- **Governance & Acceptance Suite**: Authored `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack blueprints), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
