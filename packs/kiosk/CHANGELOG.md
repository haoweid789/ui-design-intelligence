# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `"radius": "0.5rem"`, 5 clean kebab-case `motionProfile` slugs (`checkout-slide`, `revenue-rise`, `pill-spring`, `merchant-marquee`, `shimmer-sweep`), `"metadata.author": "uikits.tech"`, and complete self-inclusive `"files"` listing (including `meta.json`) to `meta.json`.
- Expanded `lint.json` with `geometry: "rounded"`, 6 anti-vibecode `bannedClasses`, and 7 `requiredTokens` (`--background`, `--foreground`, `--surface`, `--primary`, `--accent`, `--highlight`, `--border`).
- Expanded `tokens/tokens.json` to 53 W3C DTCG leaf `$value` tokens (full Dark & Light palettes, 5-series chart tokens, state tokens, typography, 5-step radii, motion durations & cubic-bezier curves) and upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 19 Light/Dark variables.
- Added explicit `[data-theme="light"], .light` and `:root, [data-theme="dark"], .dark` token parity, semantic wash/border/panel/topbar/backdrop variables, compositor-only `@keyframes kkSkeletonPulse` (4 total keyframes), and `html.js-ready .kk-reveal` no-JS safety in `tokens.css`.

### Improved
- Refactored all 7 TSX templates (`StorefrontConversionCard.tsx`, `MerchantConsoleShell.tsx`, `MerchantOrderFulfillment.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`) to 100% semantic CSS variables with zero hardcoded `#hex` colors or redundant fallbacks while preserving all exported component and prop signatures.
- Enhanced `templates/MerchantConsoleShell.tsx` mobile drawer with `Tab`/`Shift+Tab` focus trap, body scroll lock, and automatic focus restoration; hardened `templates/ScrollReveal.tsx` with `js-ready` activation, immediate `< window.innerHeight - 24` mount check, reduced-motion guard, and `IntersectionObserver` disconnect cleanup.
- Upgraded all markdown specs (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 depth with mathematically verified WCAG 2.2 AA/AAA contrast pairings and strict brand safety.

## [2.1.0] - 2026-11-28
- Audited against 4-page live commerce research (`/`, `/checkout`, `/pricing`, `/customer-accounts`); reconciled `DESIGN.md`, `MOTION.md`, `meta.json` (`#02090a` / `#061a1c` / `#5fd5b6` / `#95bf47`), `tokens/figma-variables.json`, `lint.json`, and all companion specs.
- Added `templates/MerchantOrderFulfillment.tsx` batch fulfillment order table alongside `templates/StorefrontConversionCard.tsx`, with semantic CSS variable fallbacks and native button/focus-visible accessibility.
- Added `[data-offscreen="true"] *` animation pausing to `tokens.css` and passive scroll fallback to `templates/ScrollReveal.tsx`.

## [2.0.0] - 2026-11-15
- Initial v2.0.0 release with `@phosphor-icons/react` and structured metadata.
