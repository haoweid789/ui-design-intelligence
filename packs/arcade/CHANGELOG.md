# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `radius: "0.25rem"`, expanded `motionProfile` to 5 kebab-case slugs (`brutalist-press`, `card-pop`, `ticker-marquee`, `coin-float`, `stamp-reveal`), registered `meta.json` in `files`, and updated `metadata.author` to `uikits.tech`.
- Upgraded `lint.json` with `geometry: "sharp"`, neo-brutalist `bannedClasses` (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `backdrop-blur-xl`, etc.), and 7 `requiredTokens`.
- Expanded `tokens.css` with explicit `:root, [data-theme="light"], .light` and `[data-theme="dark"], .dark` scopes, 5 compositor-only `@keyframes` (`arFadeRise`, `arMarquee`, `arCoinFloat`, `arSweep`, `arSkeletonPulse`), `[data-offscreen="true"]` ambient pause rules, and WCAG-verified `--success` / `--warning` / `--destructive` / pop-chip semantic tokens.
- Expanded `tokens/tokens.json` to 58 W3C DTCG leaf tokens, upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 20 Light/Dark variables, and expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Replaced sample product copy in `templates/CreatorPayoutLedger.tsx` with `"Vector Wireframe Kit PRO"` and verified zero third-party trademarks or brand assets across all specs and templates.
- Refactored all 7 templates (`BrutalistProductCard.tsx`, `CreatorPayoutLedger.tsx`, `CreatorStoreShell.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant hex fallbacks inside `var(...)`.
- Upgraded `CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter` keyboard navigation, nested `Escape` propagation control, and hard neo-brutalist offset shadow framing; upgraded `CreatorStoreShell.tsx` with mobile drawer focus restoration; hardened `ScrollReveal.tsx` with `js-ready` progressive enhancement and mount viewport check (`rect.top < window.innerHeight - 24`).
- Deepened all commercial specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 gold standard.

## [2.1.0] - 2026-12-03
- Added `templates/CreatorPayoutLedger.tsx` earnings & 10% platform fee calculator alongside `templates/BrutalistProductCard.tsx`.
- Upgraded `tokens.css` (Paper+Dark offset shadow bridge, `--ar-acid`, `.ar-bubble`), `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, `ScrollReveal.tsx`, `Sparkline.tsx`, `CreatorStoreShell.tsx`, and companion specs.

## [2.0.0] - 2026-12-02
- Initial v2.0.0 release with `@phosphor-icons/react` and metadata.
