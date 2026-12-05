# Changelog — Harbor — Container Platform

All notable changes to the `uikit-harbor` commercial UI Skill Pack are documented in this file.

## [2.2.0] — 2026-12-04

### Added
- **Full 27-File Commercial Skill Pack (`uikit-harbor`)**: Authored complete execution protocol (`SKILL.md`), design language specification (`DESIGN.md`), choreography specification (`MOTION.md`), 11-screen container platform architecture (`APP_PATTERNS.md`), iconography and asset prompts (`ASSETS.md`), WCAG 2.2 AA accessibility audit (`ACCESSIBILITY.md`), engineering voice guide (`CONTENT.md`), 5-series telemetry visualization guide (`DATA_VIZ.md`), automated/visual evals (`EVALS.md`), and pre-flight release checklist (`CHECKLIST.md`).
- **Dual-Mode Token Architecture**: Shipped `tokens.css` (`--hb-*` prefix plus complete semantic UI bridge for Light `#faf9f7` warm off-white and Dark `#0d1117` deep runtime canvas), W3C DTCG `tokens/tokens.json` (98 leaf `$value` tokens), CSS v4 `@theme` bridge (`tokens/tailwind.css`), design variables JSON (`tokens/figma-variables.json` with 22 Light/Dark entries), and automated `lint.json` rules.
- **5 Registered Motion Behaviors**: Implemented compositor-only `layer-bar-stack`, `container-status-pulse`, `band-contrast-rise`, `cmd-copy-confirm`, and `panel-crisp-open` animations alongside `hbSkeletonPulse`, offscreen `[data-offscreen="true"]` pauses, `@media (scripting: none)` fallback, and `@media (prefers-reduced-motion: reduce)` guards.
- **7 CSS-Variable-First TypeScript Templates**: Delivered `ContainerHubShell.tsx`, `ImageLayerInspector.tsx`, `ComposeStackPanel.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` with exclusive verified `@phosphor-icons/react` exports, zero hardcoded hex values in JSX, and strict TypeScript compliance.
