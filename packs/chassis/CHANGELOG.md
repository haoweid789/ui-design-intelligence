# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `radius: "0px"`, 5 kebab-case `motionProfile` slugs (`mechanical-detent`, `dial-step-snap`, `led-pulse`, `sequencer-sweep`, `bezel-reveal`), `metadata.author: "uikits.tech"`, and `meta.json` registration in `meta.json`.
- Upgraded `lint.json` with `geometry: "sharp"`, sharp anti-vibecode `bannedClasses`, 7 required CSS custom properties, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, and `requireIconLibrary: "@phosphor-icons/react"`.
- Added explicit `[data-theme="light"], .light` token block, OLED schematic bay variables (`--bay-bg`, `--bay-foreground`, `--bay-muted`, `--bay-border`, `--bay-surface`), semantic status/wash variables (`--warning`, `--success`, `--accent-wash`, `--success-wash`, `--warning-wash`, `--destructive-wash`), `[data-offscreen="true"]` ambient animation pause rules, and `@keyframes chLedPulse` / `chSkeletonPulse` in `tokens.css`.
- Expanded `tokens/tokens.json` to 60 W3C DTCG leaf tokens, upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 21 Light/Dark typed variables, and expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all 7 TSX templates (`HardwareGridShell.tsx`, `HardwareKnobGrid.tsx`, `SequencerStepMatrix.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant `var(...)` hex fallbacks while preserving all exported component and prop signatures.
- Upgraded `templates/HardwareGridShell.tsx` mobile drawer with `Tab` focus trapping, scroll lock, and focus restoration; upgraded `templates/CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter` keyboard navigation and focus trapping; upgraded `templates/HardwareKnobGrid.tsx` with live SVG rotary arc indicators and `aria-pressed` MUTE switches; upgraded `templates/ScrollReveal.tsx` with `js-ready` safety, immediate mount viewport check (`innerHeight - 24`), `prefers-reduced-motion`, and `IntersectionObserver` fallback.
- Deepened all markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 Gold Standard with strict brand safety.

## [2.1.0] - 2026-12-03
- Added `templates/SequencerStepMatrix.tsx` 16-step industrial pattern sequencer alongside `templates/HardwareKnobGrid.tsx`.
- Upgraded `tokens.css` (Aluminum + Dark OLED bridge, `--ch-emboss`, `@keyframes chBulge`), `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, `ScrollReveal.tsx`, `Sparkline.tsx`, `HardwareGridShell.tsx`, and all 10 companion specs.

## [2.0.0] - 2026-12-02
- Initial v2.0.0 release with `@phosphor-icons/react` and full metadata.
