# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of `Meridian — Enterprise Ops` (`uikit-meridian`) under `enterprise-data` with dark-first industrial carbon architecture (`#0b0d10` ground, `#13171d` surface, `#eef2f6` ink, `#f5b700` Signal Amber primary, `#4da6ff` Ice Telemetry Blue highlight, `#ef4444` Crimson alert) and full daylight Light Mode parity (`#f4f6f8` canvas, `#ffffff` surface, `#0f1419` ink, `#b45309` accessible amber-ochre).
- Authored dual-mode `tokens.css` with `--mr-*` design tokens, full shadcn/Tailwind v4 semantic bridge, 6 compositor-only `@keyframes` (`mrScanLine`, `mrNodePulse`, `mrPanelSnap`, `mrBeaconBlink`, `mrDrawerSlide`, `mrSkeletonPulse`), progressive `.mr-reveal` (`html.js-ready` + `.is-in`), `[data-offscreen="true"]` ambient pause, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
- Generated 69 W3C DTCG leaf tokens in `tokens/tokens.json`, complete Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, 21 dual-mode variables in `tokens/figma-variables.json`, sharp-geometry `lint.json` (`maxCornerRadiusRem: 0.25`), and full 27-file `meta.json`.
- Shipped 7 CSS-variable-first strict TypeScript templates using `@phosphor-icons/react`:
  - `templates/OperationsShell.tsx` (collapsible sidebar, sticky telemetry bar, accessible mobile drawer with focus trap & nested Escape, skip link)
  - `templates/OntologyGraphPanel.tsx` (interactive supply-chain/service node-link topology with zoom controls, Arrow-key node traversal, active edge highlights, and `sr-only` data table)
  - `templates/TelemetryIncidentTable.tsx` (real-time severity filter pills, search input, column sorting, inline acknowledge/resolve controls, expandable trace drawer, and empty-state reset)
  - `templates/CommandPalette.tsx` (`⌘K` / `Ctrl+K` operational jump dialog with `ArrowUp`/`ArrowDown`/`Enter`/nested `Escape`)
  - `templates/StatusBadge.tsx` (tactical `SEV-1`, `SEV-2`, `SEV-3`, `NOMINAL`, `DEGRADED`, `OFFLINE` badges with animated severity beacons)
  - `templates/ScrollReveal.tsx` (progressive compositor-only scroll reveal with mount viewport check, `IntersectionObserver` fallback, and reduced-motion guard)
  - `templates/Sparkline.tsx` (dual-mode SVG telemetry sparkline with reference baseline, peak marker, and accessible `role="img"` summary)
- Completed all 10 commercial design & governance specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`).
