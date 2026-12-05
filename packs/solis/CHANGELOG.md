# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of **Solis — Biometric Wellness** (`uikit-solis`) for `uikits.tech`.
- Complete dual-mode token architecture in `tokens.css` covering Warm Cream Parchment Light (`#f7f1e8` canvas, `#ffffff` cards, `#2f241f` espresso ink, `#2a72de` decisive cobalt CTA, `#224228` deep botanical forest highlight, `#bc924c` earth ochre, `#6b443d` terracotta clay) and Espresso-Night Dark (`#141210` canvas, `#1e1b18` cards, `#f5efe6` cream ink, `#5c9dff` luminous cobalt).
- Machine-readable token artifacts: 62-token W3C DTCG `tokens/tokens.json`, Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, 22-variable dual-mode `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`), anti-slop guardrails in `lint.json`, and v2.2.0 catalog manifest in `meta.json`.
- Five GPU-composited motion profiles (`ring-arc-sweep`, `parchment-drift-in`, `breath-halo-pulse`, `card-gentle-settle`, `metric-count-ease`) with automatic `[data-offscreen="true"]` pausing, `prefers-reduced-motion: reduce` compliance, `html.js-ready` no-JS visibility safety, and `@media (forced-colors: active)` support.
- Seven CSS-variable-first TypeScript/React templates built exclusively with `@phosphor-icons/react`:
  - `templates/WellnessAppShell.tsx`
  - `templates/BiometricScoreRing.tsx`
  - `templates/SleepStagesPanel.tsx`
  - `templates/CommandPalette.tsx`
  - `templates/StatusBadge.tsx`
  - `templates/ScrollReveal.tsx`
  - `templates/Sparkline.tsx`
- Full commercial specification suite: `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 complete screen recipes), `ASSETS.md` (6 palette-locked image prompt templates), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, and `CHECKLIST.md`.
