# Changelog

## [2.2.0] - 2026-12-04

### Added
- `tokens.css`: Added explicit `:root, [data-theme="dark"], .dark` block alongside complete `[data-theme="light"], .light` overrides, four compositor-only `@keyframes` (`obReveal`, `obCmdkPop`, `obBeamSweep`, `obSkeletonShimmer`), `.ob-cmdk-pop`, `.ob-beam`, `.ob-skeleton`, and `[data-offscreen="true"]` ambient pause rules.
- `lint.json`: Added full anti-vibecode governance fields (`bannedClasses`, `requiredTokens`, `forbidVibecodeGradients`, `forbidPlaceholders`, `requireIconLibrary`).
- `meta.json`: Registered `lint.json` in `files` and standardized `metadata.author` to `uikits.tech`.
- `tokens/tokens.json` & `tokens/figma-variables.json`: Expanded Light and Dark W3C DTCG tokens to 58 leaf `$value` entries and 19 typed Light/Dark design-tool variables.
- Commercial v2.2.0 Gold Standard specifications across `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (all 11 application blueprints), `ASSETS.md` (referencing `/media/obsidian-glass-stage.webp` and 6 brand-locked prompt templates), `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, and `README.md`.

### Changed
- `templates/CommandPalette.tsx`, `templates/CustomerEditorialGrid.tsx`, `templates/IssueBadge.tsx`, `templates/PricingColumns.tsx`, `templates/WorkspaceShell.tsx`, and `templates/Sparkline.tsx`: Refactored 100% of hardcoded hex values and redundant `var(..., #hex)` fallbacks to pure semantic CSS variables for seamless Light ↔ Dark theme parity; wired `.ob-cmdk-pop` and focus restoration on `CommandPalette`.
- `templates/ScrollReveal.tsx`: Hardened with `html.js-ready` progressive enhancement, `el.getBoundingClientRect().top < window.innerHeight - 24` immediate mount viewport check, `prefers-reduced-motion` guard, and `IntersectionObserver` availability fallback.
- `SKILL.md`: Removed all third-party company/brand names in favor of generic brand-safety phrasing.

## [2.1.0] - 2026-12-03

### Added
- `templates/PricingColumns.tsx`: 4-column hairline-divided pricing table with interactive `#5e6ad2` `Billed yearly` pill toggle and `tabular-nums` alignment.
- `templates/CustomerEditorialGrid.tsx`: Filterable 3-column `16:9` monochrome/accent case-study grid with `.ob-arrow-cta` chevron motion.
- Observed empirical tokens (`--ob-silver`, `--ob-surface-pill`, `--ob-inset-hairline`, `--ob-shadow-tight`, `--ob-radial-stage`, `--ease-snap`, `--ease-expo`) and `.ob-silver-text` / `.ob-stage-glow` / `.ob-arrow-cta` utilities.

### Improved
- `templates/WorkspaceShell.tsx` & `templates/CommandPalette.tsx`: Replaced hardcoded dark-only hexes with CSS variables (`var(--card)`, `var(--surface)`, `var(--popover)`, `var(--muted)`, `var(--border)`, `var(--foreground)`) for full Light & Dark mode parity, and upgraded the workspace badge to `@phosphor-icons/react` `Cube`.
- `tokens.css`: Removed sluggish `blur(8px)` from `.ob-reveal` in favor of crisp compositor-only `420ms` translate + opacity settle.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Dark & Light collections).
- Light mode (`[data-theme="light"], .light`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for cycle velocity & latency KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/WorkspaceShell.tsx`: Added skip-to-content link, `aria-current="page"`, mobile drawer `role="dialog"` + `aria-modal="true"` + `Esc` close + focus restore, `<main id="main-content">`, and neutral default `"Northstar Core"`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Obsidian Precision UI Skill Pack.
