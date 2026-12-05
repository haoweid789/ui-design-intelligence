# Changelog

All notable changes to **Arena — Console Store (`uikit-arena`)** are documented here.

## [2.2.0] - 2026-12-04

### Added
- Complete 27-file commercial v2.2.0 UI Skill Pack under `registry/kits/arena/`.
- Three-surface console storefront token system in `tokens.css`, `tokens/tokens.json` (61 W3C DTCG leaves), `tokens/tailwind.css` (`@theme` bridge), and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, 21 Light/Dark variables).
- Dual-mode Dark (`#0a0f1c` midnight navy, `#131c31` elevated tile, `#0070d1` cobalt pill, `#38bdf8` cyan hover ring with `#0a0f1c` dark ink) and Light (`#f4f7fc` canvas, `#ffffff` showcase band, `#0f172a` ink, `#005bb5` cobalt primary) WCAG 2.2 AA palette calibration.
- 7 CSS-variable-first TypeScript templates (`ConsoleHubShell.tsx`, `GameTileCarouselRail.tsx`, `ControllerSpecPanel.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) built exclusively on `@phosphor-icons/react`.
- Compositor-only motion suite (`tile-cyan-ring-scale`, `channel-band-glide`, `hero-backdrop-fade`, `badge-live-pulse`, `tab-pill-shift`) with `[data-offscreen="true"]` pausing, `prefers-reduced-motion: reduce`, and `@media (scripting: none)` fallbacks.
- Full Hero Card & Studio Media craft governance in `DESIGN.md`, `ASSETS.md`, `APP_PATTERNS.md`, `EVALS.md`, and `CHECKLIST.md`.
