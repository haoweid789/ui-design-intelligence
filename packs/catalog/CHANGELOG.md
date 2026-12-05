# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release (`uikit-catalog`)**: Complete 27-file UI Skill Pack for interactive UI component workshops, design-system catalogs, live prop benches, and cross-platform web/mobile device preview simulators.
- **Dual-Mode Token Architecture (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
  - Midnight-navy Dark mode (`#0f1422` canvas, `#131a2b` story sidebar, `#171e30` toolbars, `#f4f6fc` ink, `#db2777` WCAG AA primary CTA with `#ffffff` ink, `#f43f8e` coral highlight pins, `#38bdf8` electric cyan active links).
  - Crisp White Catalog Light mode (`#ffffff` stage, `#f5f7fb` sidebar, `#111827` ink, `#be185d` primary/pin accent, `#0369a1` active story links).
  - 75 typed W3C DTCG leaf `$value` tokens, CSS v4 `@theme` semantic bridge, and 22 dual-mode design variables.
- **Six Compositor-Only Workshop `@keyframes`**: `ctStageResizeGlide`, `ctPropKnobSnap`, `ctStoryTreeReveal`, `ctGlowAccentPulse`, `ctInspectorTabShift`, and `ctSkeletonPulse`, with `[data-offscreen="true"]` ambient pause, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
- **Seven CSS-Variable-First React/TSX Templates**:
  - `templates/WorkshopShell.tsx`: Responsive workshop shell with universal skip link, collapsible filtered story-tree sidebar, mobile dialog drawer, translucent topbar, and theme switch.
  - `templates/ComponentPropStage.tsx`: Isolated dot-grid component stage with reactive prop controls (text, enum, size, radius slider, boolean switches), action event logger, A11y contrast audit, and live copyable JSX snippet.
  - `templates/ViewportDeviceFrame.tsx`: Multi-device simulator (`Mobile 390px`, `Tablet 768px`, `Desktop 1080px`, `Fluid 100%`) with orientation flip, zoom steps, and toggleable canvas grid.
  - `templates/CommandPalette.tsx`: `⌘ K` quick-jump palette across components, viewports, addons, and tokens with two-stage nested `Escape`.
  - `templates/StatusBadge.tsx`: Workshop `StatusBadge` (`passed`, `coral`, `cyan`, `diff`, `failed`, `neutral`) and `WorkshopMetricTile` KPI tile.
  - `templates/ScrollReveal.tsx`: Progressive `html.js-ready` reveal with immediate mount viewport inspection and observer fallback.
  - `templates/Sparkline.tsx`: Semantic 5-series SVG sparkline with `aria-label` and `sr-only` data summary table.
- **Governance, Accessibility & QA Suite**: `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full screens), `ASSETS.md` (6 palette-locked image prompts), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
