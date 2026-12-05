# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of **Spark — Build Framework** (`uikit-spark`), a 27-file UI Skill Pack engineered for frontend build tools, full-stack web frameworks, interactive CLI playgrounds, HMR benchmark portals, and editorial serif documentation hubs.
- `tokens.css`: Dual-mode Dark (`#101116` ruled canvas, `#181a22` cells, `#34d399` mint primary with `#071c14` AAA ink, `#8b5cf6` electric-violet secondary highlight) and Light Editorial Paper (`#fafaf8` paper canvas, `#ffffff` surfaces, `#16181d` ink, `#059669` / `#047857` emerald accents, `#6d28d9` deep-violet docs links) custom properties, `--sp-*` + full semantic bridge, 6 compositor-only `@keyframes` (`spCellHairlineGlow`, `spHmrBarRace`, `spCodeTabGlide`, `spPillSpringSnap`, `spHeroHaloBreathe`, `spSkeletonShimmer`), `.sp-reveal` progressive enhancement, `[data-offscreen="true"]` ambient pause, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
- `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json`, and `meta.json`: Machine-readable W3C DTCG tokens (75 leaf `$value` entries), CSS v4 `@theme` bridge, 21 Light/Dark design-tool variables, rounded-geometry anti-vibecode rules, and complete 27-file manifest.
- `templates/`: Seven strict TypeScript, 100% CSS-variable-first starter templates (`FrameworkDocsShell.tsx`, `HmrBenchmarkPanel.tsx`, `ModuleGraphGrid.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) built exclusively with `@phosphor-icons/react`.
- Full commercial specification suite: `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 full application screens), `ASSETS.md` (6 palette-locked image prompts), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, and `CHECKLIST.md`.
