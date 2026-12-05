# Changelog — Bedrock — Carbon Infra

## [2.2.0] — 2026-12-04

### Added
- Complete 27-file commercial UI Skill Pack for enterprise declarative infrastructure-as-code control planes and architectural carbon grids.
- Dual-mode `tokens.css` (Light `#ffffff` / `#f4f4f4` / `#161616` / `#0f62fe` and Dark Carbon `#161616` / `#262626` / `#f4f4f4` / `#4589ff`) with WCAG 2.2 AA/AAA contrast ratios.
- W3C DTCG `tokens/tokens.json` (`65` leaf tokens), Tailwind CSS v4 `tokens/tailwind.css`, and 20-variable Light/Dark `tokens/figma-variables.json`.
- 7 strict-TypeScript, CSS-variable-first starter templates (`InfraControlShell`, `StatePlanDiffPanel`, `ModuleRegistryTable`, `CommandPalette`, `StatusBadge`, `ScrollReveal`, `Sparkline`) using `@phosphor-icons/react` exclusively.
- 5 compositor-only architectural motion primitives (`grid-tile-snap`, `plan-bar-expand`, `hairline-sweep`, `status-square-pulse`, `drawer-rigid-slide`) with `[data-offscreen="true"]` pausing, `prefers-reduced-motion: reduce`, and `@media (scripting: none)` visibility guarantees.
- `lint.json` enforcing strict `0px` sharp geometry (`maxCornerRadiusRem: 0.125`), zero vibecode gradients, and zero placeholder media.
