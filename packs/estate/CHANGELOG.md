# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `"radius": "0.75rem"`, 5 clean kebab-case `motionProfile` slugs (`listing-card-rise`, `map-pan-glide`, `heart-toggle-pop`, `shimmer-skeleton`, `mortgage-bar-settle`), `"metadata.author": "uikits.tech"`, and registered `meta.json` in `meta.json` `files`.
- Upgraded `lint.json` with `geometry: "rounded"`, 8 estate-specific `bannedClasses`, 8 `requiredTokens`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, and `requireIconLibrary: "@phosphor-icons/react"`.
- Expanded `tokens/tokens.json` to 54 W3C DTCG leaf tokens (complete `color.light`, `color.dark`, `color.chart`, `color.state`, `typography`, `radius`, `shadow`, `motion.duration`, `motion.easing`) and upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 20 dual Light/Dark variables.
- Added explicit `[data-theme="light"], .light` token scoping, status wash/border tokens (`--success-*`, `--warning-*`, `--destructive-*`, `--saved-*`), architectural swatch tokens (`--es-swatch-1..3`), `@keyframes esBarSettle`, and `.es-shimmer-track` / `.es-heart-pop` / `.es-bar-settle` utilities in `tokens.css`.

### Improved
- Refactored all 7 TSX templates (`PropertyPortalShell.tsx`, `PropertyListingFilterGrid.tsx`, `MortgageCalculatorCard.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) to 100% semantic CSS variables with zero hardcoded `#hex` utilities or redundant `var(...)` hex fallbacks while preserving all exported component and prop signatures.
- Hardened `templates/ScrollReveal.tsx` with `html.js-ready` no-JS safety, immediate mount viewport check (`top < window.innerHeight - 24`), `IntersectionObserver` availability and `prefers-reduced-motion` guards, trigger-once disconnect, and passive scroll fallback.
- Enhanced `PropertyPortalShell.tsx` and `CommandPalette.tsx` with nested `Escape` handling (`stopPropagation`) and focus restoration on mobile drawer dismissal.
- Deepened all markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` with all 11 blueprints, `ASSETS.md` with 6 brand-locked prompt templates, `CHECKLIST.md` with Playwright gate, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 Gold Standard.

## [2.1.0] - 2026-12-03

### Improved
- Reconciled `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `SKILL.md`, `tokens.css`, `tokens/*`, and all 7 templates against empirical multi-page property marketplace & brokerage audits (light/dark parity adaptation, `45px`–`48px` display scale, `cubic-bezier(0, 1, 0.5, 1)` snap easing, `[data-offscreen="true"]` animation pause, passive scroll reveal fallback, and safe clipboard handling).
- Added `templates/MortgageCalculatorCard.tsx` interactive home affordability estimator alongside `templates/PropertyListingFilterGrid.tsx`.
- Upgraded starter templates (`PropertyPortalShell.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`), `tokens.css`, `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, `tokens/figma-variables.json`, and all companion specs.

## [2.0.0] - 2026-12-02

### Added
- Initial v2.0.0 release with `@phosphor-icons/react`, W3C DTCG tokens, and starter property portal templates.
