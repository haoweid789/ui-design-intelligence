# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `"radius": "0.5rem"`, 5 kebab-case `motionProfile` slugs (`slot-snap`, `pill-reveal`, `calendar-fade`, `bevel-press`, `shimmer-sweep`), `"metadata.author": "uikits.tech"`, and complete `files` registration (including `meta.json`) in `meta.json`.
- Upgraded `lint.json` with `geometry: "rounded"`, 8 kit-specific `bannedClasses`, 8 `requiredTokens`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, and `requireIconLibrary: "@phosphor-icons/react"`.
- Expanded `tokens/tokens.json` to 52 W3C DTCG leaf tokens (Light + Dark palettes, 5 chart series, state tokens, typography, radius scale, motion durations & easing curves) and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) to 17 Light/Dark variables.
- Added 3 new compositor-only `@keyframes` (`crSlotPop`, `crSkeletonPulse`, `crSyncDash`) alongside `crFadeRise` and `crSweep`, explicit `[data-theme="light"], .light` scope, `.cr-accordion-body`, and `[data-offscreen="true"]` ambient pause rules in `tokens.css`.
- Added `MetricCard` helper alongside `StatusBadge` in `templates/StatusBadge.tsx`.

### Improved
- Refactored all 7 TSX templates (`AvailabilityScheduleEditor.tsx`, `BookingCalendarShell.tsx`, `BookingSlotPicker.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant fallbacks.
- Upgraded `BookingCalendarShell.tsx` mobile drawer with `Tab` focus trapping, body scroll lock, and focus restoration; upgraded `CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter` keyboard traversal and focus restoration; added synchronized `12h`/`24h` slot indexing and timezone selector to `BookingSlotPicker.tsx`; hardened `ScrollReveal.tsx` with `html.js-ready` no-JS safety and immediate mount viewport check.
- Upgraded all markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 depth with strict brand-safety hygiene.

## [2.1.0] - 2026-12-03
- Added `templates/AvailabilityScheduleEditor.tsx` weekly working hours & timezone editor alongside `templates/BookingSlotPicker.tsx`.
- Upgraded `tokens.css` (Light+Dark bridge, `--cr-inset-bevel`, `--cr-pricing-contrast`), `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, `ScrollReveal.tsx`, `Sparkline.tsx`, `BookingCalendarShell.tsx`, and companion specs.

## [2.0.0] - 2026-12-02
- Initial v2.0.0 release with `@phosphor-icons/react` and structured metadata.
