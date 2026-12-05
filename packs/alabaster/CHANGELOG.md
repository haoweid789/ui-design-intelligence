# Changelog

## [2.2.0] - 2026-12-04

### Added
- `templates/CommandPalette.tsx`: 7th drop-in template providing a warm editorial `Cmd/Ctrl+K` command palette with live filtering across `Quick Prompts`, `Artifacts`, and `Navigation`, `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard controls, and automatic focus restoration.
- Real compositor-only `@keyframes` in `tokens.css`: `alPaperRise`, `alDrawerSlide`, `alHaloPulse`, and `alSkeletonPulse`, plus `[data-offscreen="true"]` ambient animation pause guards and explicit `[data-theme="light"], .light` overrides.
- Semantic Light & Dark callout tokens (`--al-info-*`, `--al-verified-*`, `--al-terracotta-*`, `--al-backdrop`, `--app-bg`, `--warning`) across `tokens.css`, `tokens/tokens.json` (51 leaf W3C DTCG tokens), `tokens/figma-variables.json` (20 Light/Dark variables), and `tokens/tailwind.css`.
- Complete Commercial v2.2.0 specifications: expanded `SKILL.md`, `DESIGN.md`, `MOTION.md`, all 11 blueprints in `APP_PATTERNS.md`, 6 brand-locked editorial image-generation prompts referencing `/media/alabaster-editorial-desk.webp` in `ASSETS.md`, Playwright + CLI gates in `CHECKLIST.md`, plus upgraded `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, and `README.md`.

### Improved
- Refactored `ChatArtifactShell.tsx`, `EditorialCallout.tsx`, `PromptComposer.tsx`, `ResearchSplitEditorial.tsx`, and `Sparkline.tsx` to 100% pure semantic CSS variables with zero hardcoded `#hex` colors or fallbacks for seamless Light ↔ Warm Obsidian Dark switching.
- Enhanced `ChatArtifactShell.tsx` with responsive mobile navigation drawer (`role="dialog"`), artifact Copy confirmation, `.al-drawer-slide` entrance, `.al-halo-pulse` live indicator, and nested `Escape` handling.
- Upgraded `ScrollReveal.tsx` mount viewport threshold (`window.innerHeight - 24`) and added `<table className="sr-only">` accessible summary to `Sparkline.tsx`.
- Expanded `lint.json` with `forbidVibecodeGradients`, `forbidPlaceholders`, `requireIconLibrary`, and updated `meta.json` (`version: "2.2.0"`, `author: "uikits.tech"`, full 27-file manifest including `lint.json` and `templates/CommandPalette.tsx`).

## [2.1.0] - 2026-12-03

### Added
- `templates/ResearchSplitEditorial.tsx`: Warm oat `#f5f4ed` 50/50 editorial spotlight paired with a `1px` hairline publication index and `tabular-nums` dates.
- Added `--al-oat` (`#f5f4ed`), `--al-focus-halo`, and `.al-arrow-cta` chevron micro-slide tokens.

### Improved
- `templates/ChatArtifactShell.tsx`: Replaced hardcoded light-mode hexes (`#d97757`, `#dedcd1`, `bg-white`, `#faf9f5`) with CSS variables (`var(--card)`, `var(--surface)`, `var(--border)`, `var(--accent)`, `var(--foreground)`) for full Dark Mode parity.
- `tokens.css`: Removed `blur(6px)` lag from `.al-reveal`, replacing with crisp `480ms cubic-bezier(0.165, 0.84, 0.44, 1)` compositor-only settle.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for evaluation score & token usage KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/ChatArtifactShell.tsx`: Added skip-to-content link, `<main id="main-content">`, `aria-expanded` on artifact toggle, and semantic CSS variable bindings.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Warm Alabaster UI Skill Pack.
