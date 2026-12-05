# Changelog

## [2.2.0] - 2026-12-04

### Added
- `templates/CommandPalette.tsx`: 7th drop-in stark monochrome template providing a `Cmd+K` / `Ctrl+K` deployment, project, and action jump menu with grouped results, arrow-key navigation, `Enter` execution, `Escape` dismissal, and focus restoration.
- Real compositor-only `@keyframes` in `tokens.css`: `moPulseDot`, `moLogLineIn`, `moHairlineLift`, and `moSkeletonPulse`, plus `[data-offscreen="true"]` ambient animation pausing and explicit `[data-theme="light"], .light` symmetry alongside `[data-theme="dark"], .dark`.
- Expanded machine-readable token coverage: 52 leaf `$value` W3C DTCG tokens in `tokens/tokens.json`, 18 dual-mode Light/Dark variables in `tokens/figma-variables.json`, expanded Tailwind v4 `@theme` bindings in `tokens/tailwind.css`, and complete anti-vibecode rules in `lint.json`.
- Commercial v2.2.0 specifications across `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (all 11 full-stack console blueprints), `ASSETS.md` (5-tier resolution tree + 6 brand-locked image-generation prompt templates), `CHECKLIST.md` (with Playwright verification snippet), `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, and `README.md`.

### Improved
- Refactored `templates/BlueprintGridHero.tsx`, `templates/BuildLogStream.tsx`, `templates/DeploymentShell.tsx`, `templates/DeployStatusPill.tsx`, and `templates/Sparkline.tsx` to 100% pure semantic CSS variables without hardcoded `#hex` colors or redundant inline hex fallbacks.
- Hardened `templates/ScrollReveal.tsx` with immediate mount viewport checking (`getBoundingClientRect`), progressive `html.js-ready` + `@media (scripting: none)` visibility, reduced-motion checks, and single-fire `IntersectionObserver` disconnection.
- Updated `templates/Sparkline.tsx` with an `sr-only` data summary table and `templates/BuildLogStream.tsx` with `role="log"`, `aria-live="polite"`, and `moLogLineIn` arrival choreography.

### Fixed
- Replaced legacy media path reference in `ASSETS.md` and `SKILL.md` with brand-safe `/media/monolith-prism-grid.webp`.
- Registered `lint.json` and `templates/CommandPalette.tsx` in `meta.json` `files` and updated `metadata.author` to `uikits.tech`.

## [2.1.0] - 2026-12-03

### Added
- `templates/BlueprintGridHero.tsx`: 12-column / 4-column orthogonal `1px` blueprint grid hero with `+` corner crosshairs, `-45deg` diagonal hatched spacer band, and `-0.055em` display tracking.
- Empirical tokens in `tokens.css`: `--mo-blue: #0072f5`, `--mo-slate-muted: #4d4d4d`, `--mo-customers-bg: #ebebeb`, `.mo-blueprint-grid`, `.mo-hatched-band`, `--mo-ease-expo`, and `--mo-ease-snap`.

### Improved
- `templates/DeploymentShell.tsx` & `templates/DeployStatusPill.tsx`: Replaced hardcoded light-mode hexes (`#eaeaea`, `#171717`, `#fafafa`, `bg-white`) with CSS variables (`var(--border)`, `var(--foreground)`, `var(--surface)`, `var(--card)`) for full Dark Mode parity.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for edge latency & build duration KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/DeploymentShell.tsx`: Added skip-to-content link, `aria-current="page"`, `<main id="main-content">`, semantic CSS variable bindings, and neutral default `"northstar-labs"`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Stark Monochrome UI Skill Pack.
