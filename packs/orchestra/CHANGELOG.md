# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial Release (`Orchestra — Agent Graph`)**: Complete 27-file UI Skill Pack engineered for multi-agent orchestration platforms, trace waterfall observability workbenches, and scoped tool connector hubs.
- **Dual-Mode Token Architecture**:
  - `tokens.css`: Void slate-black dark ground (`#090d12`), elevated deck (`#111822`), recessed trace gutter (`#0c121a`), ice-blue primary (`#38bdf8` with `#07131c` AAA ink), emerald active-step highlight (`#10b981`), `rgba(237, 242, 247, 0.10)` hairlines, complete ice-paper light mode (`#f7fafc` / `#ffffff` / `#0f172a` / `#0284c7` / `#0369a1`), full semantic token bridge, 6 keyframes (`ocTraceEdgeFlow`, `ocSpanBarExpand`, `ocNodeRingPulse`, `ocDrawerCrispSlide`, `ocLogLineAppend`, `ocSkeletonPulse`), `.oc-reveal` progressive scroll reveal (`html.js-ready` + `@media (scripting: none)`), offscreen pause (`[data-offscreen="true"]`), `prefers-reduced-motion: reduce`, and `forced-colors: active`.
  - `tokens/tokens.json`: 76 W3C DTCG leaf `$value` tokens across Dark, Light, Chart, State, Typography, Spacing, Radius, Shadow, and Motion groups.
  - `tokens/tailwind.css`: Complete Tailwind CSS v4 `@theme` semantic and animation utility bridge.
  - `tokens/figma-variables.json`: 22 typed Light/Dark variables under schema `1.0.0`.
- **7 Semantic CSS-Variable-First TypeScript Templates**:
  - `templates/AgentGraphShell.tsx`: Skip-link-first orchestration shell with responsive drawer, `prod`/`stage` environment toggle, live status header, and right inspector slot.
  - `templates/TraceWaterfallPanel.tsx`: Expandable hierarchical trace tree, span-kind filtering, synchronized `.oc-span-bar` waterfall timeline, click-to-inspect payload drawer, live-appendable `.oc-log-line` event stream, and styled Loading / Empty / Error states.
  - `templates/ToolConnectorMatrix.tsx`: Filterable sandbox connector matrix with live bind/unbind controls, tabular p95 metrics, and procedural `.oc-trace-edge` SVG routing header.
  - `templates/CommandPalette.tsx`: Keyboard-navigable `⌘K` orchestration palette with nested `Escape` (clear query first, then close + restore focus).
  - `templates/StatusBadge.tsx`: Semantic agent step pill with `.oc-node-ring` emerald live ring pulse and non-color icon signifiers.
  - `templates/ScrollReveal.tsx`: Progressive compositor-only reveal with immediate viewport check and reduced-motion guard.
  - `templates/Sparkline.tsx`: Dual-mode `--chart-1..5` telemetry curve with baseline rule and screen-reader data table.
- **14 Commercial Specification & Governance Docs**: Complete `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full application screens), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `lint.json`, and `meta.json`.
