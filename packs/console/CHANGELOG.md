# Changelog

All notable releases of **Console — Internal Ops** (`uikit-console`) are recorded here.

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release (`uikit-console`)**: Complete 27-file UI Skill Pack engineered for internal-tools builders, SQL/API query workbenches, and CI/CD automation consoles.
- **Dual-Mode Token Architecture (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
  - Light default warm bone canvas (`#f5f4f0`), pure white inspector panes (`#ffffff`), warm charcoal top chrome and ink (`#1c1b19`), warm stone hairline dividers (`#d8d5ce`), and decisive blue primary CTA (`#2563eb` with `#ffffff` ink, `5.17:1 AA`).
  - Full Dark mode (`[data-theme="dark"], .dark`) on warm charcoal (`#141413`), elevated panes (`#1e1d1b`), warm bone ink (`#f3f2ee`), and `#60a5fa` accent paired with `#141413` ink (`7.25:1 AAA`).
  - 83 W3C DTCG leaf tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode Light/Dark variables in `tokens/figma-variables.json`.
- **Calibrated Motion System (`MOTION.md`, `tokens.css`)**:
  - 5 registered operational motion profiles (`grid-panel-settle`, `query-run-pulse`, `row-select-snap`, `drawer-crisp-open`, `status-dot-fade`) plus `.cn-skeleton` loading shimmer.
  - Offscreen ambient pause (`[data-offscreen="true"]`), progressive no-JS visibility (`html.js-ready` + `@media (scripting: none)`), and full `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` support.
- **7 CSS-Variable-First TypeScript Templates (`templates/`)**:
  - `InternalOpsShell.tsx`: Skip-to-content link, warm charcoal operational topbar, environment switcher (`production`/`staging`), collapsible left nav rail with mobile `role="dialog"` + `Esc` focus restoration, and right inspector slot.
  - `QueryBuilderPanel.tsx`: Switchable SQL/REST query tabs, warm charcoal editor with line numbers and `Cmd/Ctrl+Enter` execution, live `.cn-query-pulse` runner indicator, tabbed Results/JSON/Explain views, `.cn-row-snap` selectable rows, and full Loading/Empty/Error states.
  - `BuildPipelineMatrix.tsx`: Filterable CI pipeline matrix (`All`/`Passed`/`Running`/`Queued`/`Failed`), stage progression indicators (`Lint`, `Unit`, `Build`, `Deploy`), `Trigger Build` and `Re-run Job` actions, and slide-open `.cn-drawer-open` Job Log Drawer.
  - `CommandPalette.tsx`: Global `Cmd/Ctrl+K` launcher with `ArrowUp`/`ArrowDown`/`Enter` navigation and nested `Escape` handling.
  - `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` (dual-mode `--chart-1..5` SVG telemetry with accessible screen-reader table).
- **Governance & Acceptance Suite**: Authored `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full-stack blueprints), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
