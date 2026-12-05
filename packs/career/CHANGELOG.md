# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Career — Tasks & Hiring** (`uikit-career`), a warm off-white productivity, project checklist, and AI career/hiring tracker UI Skill Pack for `uikits.tech`.
- **Dual-Mode Token Architecture**:
  - `tokens.css`: Full Light (`#faf8f5` warm paper, `#ffffff` floating cards, `#1c1917` charcoal ink, `#d93829` tactile terracotta-coral accent with `#f7b5a8` pressable lip, `#059669` spring-emerald match highlight) and Dark (`#141210` espresso canvas, `#1f1c19` surface, `#f5f3ef` bone ink, `#f87171` coral accent, `#34d399` spring-mint highlight) bridges, complete shadcn and Tailwind CSS v4 semantic aliases, 6 compositor keyframes, `[data-offscreen="true"]` pauses, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
  - `tokens/tokens.json`: 85 typed W3C DTCG leaf `$value` tokens covering light/dark colors, 5-series charts, interactive states, typography, rounded radii, spacing, paper shadows, and motion curves.
  - `tokens/tailwind.css`: Tailwind CSS v4 `@theme` semantic and animation utility bridge.
  - `tokens/figma-variables.json`: 21 typed `Light` and `Dark` mode design-tool variables under schema `1.0.0`.
- **7 CSS-Variable-First TypeScript Templates** (`@phosphor-icons/react`, zero hardcoded hex values):
  - `templates/TaskBoardShell.tsx`: Collapsible sidebar productivity shell with theme switch hook, mobile `role="dialog"` drawer with `Esc` focus restoration, and `⌘K` search launcher.
  - `templates/PriorityTaskList.tsx`: Live quick-add task manager with `P1`/`P2`/`P3` flags, category filter pills, `.cr-checkbox-pop` animated checkboxes, progress readout, deletion, and empty filter reset.
  - `templates/MatchScoreCard.tsx`: AI career fit card with animated circular SVG progress ring (`.cr-ring-stroke`), matched and growth skill chips, compensation tags, bookmark save, safe clipboard copy, and application status toggle.
  - `templates/CommandPalette.tsx`: Keyboard-navigable `⌘K` task and hiring launcher supporting `ArrowUp`/`ArrowDown`/`Enter`/`Escape` with nested `stopPropagation`.
  - `templates/StatusBadge.tsx`: Icon + text semantic status badge (`match`, `coral`, `warning`, `error`, `neutral`).
  - `templates/ScrollReveal.tsx`: No-JS-safe (`html.js-ready`), reduced-motion-safe reveal wrapper with mount viewport check and passive scroll fallback.
  - `templates/Sparkline.tsx`: Accessible dual-mode SVG velocity and pipeline trendline (`role="img"`, `aria-label`).
- **Complete Governance & Specification Suite**: `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 connected screen blueprints), `ASSETS.md` (6 palette-locked prompts), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `lint.json`, and `meta.json`.
