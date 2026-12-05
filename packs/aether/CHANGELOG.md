# Changelog

## [2.2.0] - 2026-12-04

### Added
- Registered `lint.json` in `meta.json` `files` and expanded `lint.json` with full anti-vibecode rules (`geometry: "pill-and-24"`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, `requireIconLibrary: "@phosphor-icons/react"`, 7 required CSS custom properties, and expanded `bannedClasses`).
- Added explicit `[data-theme="light"], .light` token block, standard bridge tokens (`--app-bg`, `--highlight`, `--warning`, `--duration-fast/base/slow`, `--ease-out`, `--selection-bg`, `--chart-grid`, `--chart-axis`), semantic terminal/badge/wash/tone variables, offscreen `[data-offscreen="true"]` ambient pause rules, and 4 compositor-only `@keyframes` (`aeChipIn`, `aeSurfaceGlide`, `aeOrbitalPulse`, `aeSkeletonPulse`) in `tokens.css`.
- Expanded `tokens/tokens.json` to 53 W3C DTCG leaf tokens, `tokens/figma-variables.json` to 18 Light/Dark variables (including `color/app-bg`, `color/warning`, `color/border`, and `radius/default`), and `tokens/tailwind.css` `@theme` bridge.

### Improved
- Hardened `templates/ScrollReveal.tsx` with `prefers-reduced-motion` detection, immediate mount viewport check (`el.getBoundingClientRect().top < window.innerHeight - 24`), `IntersectionObserver` availability fallback, `html.js-ready` no-JS visibility guard, and trigger-once disconnect.
- Refactored all non-canvas TSX templates (`AgentSurfaceSwitcher.tsx`, `EditorialBentoCard.tsx`, `PlanTierGrid.tsx`, `UseCaseFilterGrid.tsx`, `Sparkline.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` colors while preserving all exported component and prop signatures; enhanced `OrbitalParticleCanvas.tsx` with `visibilitychange`, `ResizeObserver`, and `data-offscreen` pause state.
- Upgraded all markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`) to Commercial v2.2.0 depth with verified WCAG 2.2 contrast matrices, 11 full-stack app blueprints, 6 brand-locked image generation templates, and strict brand safety (`metadata.author: "uikits.tech"`).

## [2.1.0] - 2026-12-03

### Added
- Initial release of `uikit-aether` (`Aether — Weightless Frontier`), empirically compiled from multi-page frontier AI & agent platform design system audits.
- Full Light & Dark mode CSS custom properties (`tokens.css`), W3C DTCG `tokens/tokens.json`, Tailwind v4 `@theme` bridge (`tokens/tailwind.css`), and design variable tokens (`tokens/figma-variables.json`).
- 7 token-driven TSX templates: `ScrollReveal.tsx`, `OrbitalParticleCanvas.tsx`, `AgentSurfaceSwitcher.tsx`, `UseCaseFilterGrid.tsx`, `PlanTierGrid.tsx`, `EditorialBentoCard.tsx`, and `Sparkline.tsx`.
- Complete accessibility, data-viz, content, eval, and anti-vibecode governance specs.
