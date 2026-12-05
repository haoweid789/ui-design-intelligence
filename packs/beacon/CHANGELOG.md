# Changelog

## [2.2.0] - 2026-12-04

### Added
- `templates/StatusBadge.tsx`: Added 7th drop-in template featuring frosted glass obsidian `StatusBadge` (`verified`, `crimson`, `bound`, `syncing`, `conflict`, `neutral`) with optional inline `<HotkeyChord />` and `TelemetryCard` KPI tile.
- `tokens.css`: Added four compositor-only `@keyframes` (`bcLauncherPop`, `bcBeamPulse`, `bcKeycapSnap`, `bcSkeletonPulse`), offscreen `[data-offscreen="true"]` ambient animation pause, and explicit `[data-theme="dark"], .dark` parity alongside `[data-theme="light"], .light`.
- `lint.json`: Added full commercial anti-vibecode rules (`forbidVibecodeGradients`, `forbidPlaceholders`, `requireIconLibrary`, expanded `bannedClasses` and `requiredTokens`) and registered `lint.json` + `templates/StatusBadge.tsx` in `meta.json`.
- `tokens/tokens.json` & `tokens/figma-variables.json`: Expanded W3C DTCG token coverage to 48 leaf `$value` tokens and Figma Variables to 17 typed Dark & Light variables.

### Improved
- **100% CSS-Variable-First Templates**: Refactored `ExtensionCard.tsx`, `GlassLauncher.tsx`, `HotkeyChord.tsx`, `ProPricingGlass.tsx`, and `Sparkline.tsx` to remove hardcoded hex colors, redundant fallback hexes, and dark-only utility overrides for seamless Dark ↔ Light mode switching.
- `templates/ScrollReveal.tsx`: Added immediate mount viewport check (`getBoundingClientRect().top < window.innerHeight - 24`), `html.js-ready` progressive safety, and strict `prefers-reduced-motion: reduce` support.
- **Commercial v2.2.0 Specification Suite**: Upgraded `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (all 11 full-stack blueprints), `ASSETS.md` (6 brand-locked prompt templates), `CHECKLIST.md` (with Playwright verification snippet), `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, and `README.md`.
- **Brand-Safety & Media Normalization**: Replaced all legacy media paths with `/media/beacon-crimson-beams.webp` and normalized metadata author to `uikits.tech`.

## [2.1.0] - 2026-12-03

### Added
- `templates/ProPricingGlass.tsx`: Free vs Pro (`$8` / `$16` AI toggle) frosted glass pricing comparison cards with specular top rim and `.bc-kbd` hotkey caps.
- Observed empirical tokens in `tokens.css`: `--bc-beam-conic`, `--bc-radial-top`, `--bc-specular`, `--bc-crimson-aura`, `--bc-ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`), and `--bc-ease-expo`.

### Improved
- `templates/ExtensionCard.tsx`: Replaced dark-only hardcodes with CSS variables (`var(--card)`, `var(--border)`, `var(--foreground)`, `var(--muted-foreground)`) for full Light & Dark mode parity plus `tabular-nums` install counters.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Dark & Light collections).
- Light mode (`[data-theme="light"], .light`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for extension install & command frequency KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Glass Launcher UI Skill Pack.
