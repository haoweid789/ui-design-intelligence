# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial v2.2.0 release of `Silicon — GPU Compute` (`uikit-silicon`) spanning 27 UTF-8 files across specifications, machine tokens, anti-vibecode linting, and TypeScript templates.
- Full dual-mode token system in `tokens.css` (dark carbon default `#0a0c0a` / `#141814` / `#1a201a` with `#76b900` kinetic lime paired strictly with `#0a0c0a` AAA dark ink; light technical paper companion `#f7f8f6` / `#ffffff` with `#4d7c0f` accessible lime-olive paired with `#ffffff` ink).
- 69 W3C DTCG leaf tokens in `tokens/tokens.json`, Tailwind v4 `@theme` bridge in `tokens/tailwind.css`, and 20 dual-mode design-tool variables (`schemaVersion: "1.0.0"`) in `tokens/figma-variables.json`.
- Sharp-geometry `lint.json` enforcing `maxCornerRadiusRem: 0.25`, `@phosphor-icons/react`, required semantic tokens, and anti-vibecode guards.
- Seven 100% CSS-variable-first TypeScript/React templates: `ComputeRackShell.tsx`, `TflopsBenchmarkStage.tsx`, `ArchitectureSpecTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.
- Five compositor-only hardware motion primitives (`benchmark-bar-surge`, `lime-edge-scan`, `metric-counter-snap`, `rack-tile-rise`, `tab-block-shift`) with `[data-offscreen="true"]` pause, `prefers-reduced-motion: reduce`, and `@media (scripting: none)` guards.
