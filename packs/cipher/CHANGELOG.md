# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `"radius": "0.5rem"`, 5 kebab-case `motionProfile` slugs (`metallic-sheen-sweep`, `api-stream-reveal`, `pill-hover-glow`, `panel-drawer-snap`, `telemetry-pulse`), updated `metadata.author` to `uikits.tech`, and registered `meta.json` in `meta.json` `files` (27 total UTF-8 text files).
- Upgraded `lint.json` with `"geometry": "rounded"`, kit-specific `bannedClasses`, 7 `requiredTokens`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, and `requireIconLibrary: "@phosphor-icons/react"`.
- Expanded `tokens.css` with complete `[data-theme="dark"], .dark` and `[data-theme="light"], .light` parity (including semantic `--app-bg`, `--topbar-bg`, `--backdrop`, `--accent-wash`, `--success*`, `--warning*`, `--destructive*`, `--radius-sm/lg`), 4 compositor-only `@keyframes` (`cpFadeRise`, `cpSweep`, `cpTelemetryPulse`, `cpSkeletonPulse`), `.cp-accordion-body`, and `[data-offscreen="true"]` ambient pause rules.
- Expanded `tokens/tokens.json` to 56 W3C DTCG leaf tokens across `color.dark`, `color.light`, `color.chart`, `color.state`, `typography`, `radius`, and `motion`; upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 19 Light/Dark variables; expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all 7 TSX templates (`ApiConsoleShell.tsx`, `SdkEmailTester.tsx`, `WebhookDeliveryTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant fallbacks while preserving all exported component and prop signatures.
- Upgraded `ApiConsoleShell.tsx` mobile drawer with focus trap, body scroll lock, `Escape` dismissal, and focus restoration; added arrow-key + `Enter` navigation and nested `Escape` isolation to `CommandPalette.tsx`; wired live recipient input into `SdkEmailTester.tsx`; added `.cp-accordion-body` smooth payload disclosure and empty-filter reset to `WebhookDeliveryTable.tsx`; hardened `ScrollReveal.tsx` with immediate mount viewport check, `js-ready` No-JS safety, reduced-motion guard, and `IntersectionObserver` disconnect.
- Deepened all 10 markdown specifications and `README.md` (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`) to Commercial v2.2.0 Gold Standard with strict brand safety.

## 2.1.0
- Added `templates/WebhookDeliveryTable.tsx` signed webhook event stream with expandable payloads and replay, alongside `templates/SdkEmailTester.tsx`.
- Upgraded `tokens.css` (255 lines Dark+Light bridge, `--cp-silver-hairline`, `--cp-sheen-diagonal`, `--cp-cyan-wash`), `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, `ScrollReveal.tsx`, `Sparkline.tsx`, `ApiConsoleShell.tsx`, and all 10 Markdown specs.

## 2.0.0
- Initial v2.0.0 release with @phosphor-icons/react and full metadata.
