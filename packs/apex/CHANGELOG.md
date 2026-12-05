# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of `Apex — Aerospace & Mobility` (`uikit-apex`) under `automotive-aerospace`, built on cinema-black `#050507` grounds, austere `#101116` telemetry modules, `#f7f8fa` primary ink, sparse `#e11d2e` motorsport crimson alerts, pure `#ffffff` hairline ghost highlights, and Daylight Hangar Light Mode (`#f7f8fa` / `#ffffff` / `#090a0d` / `#c81626`) parity.
- Authored dual-mode `tokens.css` with `--ax-*` tokens, complete shadcn/Tailwind v4 semantic bridge, `.ax-ghost-btn` upward fill-sweep inversion, `.ax-crimson-btn`, 6 compositor-only `@keyframes` (`axCounterRoll`, `axStageCurtain`, `axTrajectoryTrace`, `axSpecCalibrate`, `axBeaconPulse`, `axSkeletonPulse`), progressive `.ax-reveal` (`html.js-ready` + `.is-in`), `[data-offscreen="true"]` suspension, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
- Generated 77 W3C DTCG leaf tokens in `tokens/tokens.json`, Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, 21 dual-mode variable definitions in `tokens/figma-variables.json`, razor-sharp `lint.json` (`geometry: "sharp"`, `maxCornerRadiusRem: 0.125`), and full 27-file `meta.json`.
- Shipped 7 CSS-variable-driven strict TypeScript templates powered exclusively by `@phosphor-icons/react`:
  - `templates/MissionShowcaseShell.tsx` (skip link, collapsible mission rail, sticky telemetry bar with live clock & unit toggle, theme switch, `⌘K` trigger, focus-trapped mobile drawer with nested Escape)
  - `templates/TelemetrySpecConfigurator.tsx` (interactive vehicle/propulsion trim switcher, option package checkboxes, metric/imperial unit conversion, animated `.ax-spec-bar-fill` calibration bars, payload/weight validation)
  - `templates/OrbitalTrajectoryCanvas.tsx` (animated SVG flight envelope + Canvas telemetry trajectory with `IntersectionObserver` + `visibilitychange` pause, reduced-motion static schematic fallback, interactive stage scrubber, and `sr-only` telemetry data table)
  - `templates/CommandPalette.tsx` (`⌘K` / `Ctrl+K` mission jump palette with `ArrowUp`/`ArrowDown`/`Enter`/nested `Escape`)
  - `templates/StatusBadge.tsx` (razor `0px` operational status badges `NOMINAL`, `HOLD`, `ABORT`, `ARMED`, `STANDBY` with optional pauseable beacon plus `TelemetryMetricCell` helper)
  - `templates/ScrollReveal.tsx` (progressive compositor-only scroll reveal with viewport mount check, `IntersectionObserver` fallback, and reduced-motion guard)
  - `templates/Sparkline.tsx` (dual-mode SVG telemetry sparkline with square miter geometry, baseline rule, terminal reticle marker, and quantitative `role="img"` summary)
- Completed all 10 commercial design, motion, accessibility, data visualization, and governance specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`).
