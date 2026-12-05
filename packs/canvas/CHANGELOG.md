# Changelog

## [2.2.0] - 2026-12-04

### Added
- Set `"radius": "0.25rem"`, expanded `motionProfile` to 5 kebab-case slugs (`cursor-glide`, `artboard-stagger`, `prompt-overlay-pop`, `selection-march`, `inspector-snap`), updated `metadata.author` to `"uikits.tech"`, and registered `meta.json` alongside all 27 UTF-8 pack files in `meta.json`.
- Upgraded `lint.json` with `geometry: "rounded"`, 7 kit-specific `bannedClasses`, 7 `requiredTokens`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, and `requireIconLibrary: "@phosphor-icons/react"`.
- Added explicit `[data-theme="light"], .light` token scope, accessible ink & wash tokens (`--accent-ink`, `--highlight-ink`, `--success-ink`, `--warning-ink`, `--destructive-ink`, `--topbar-bg`, `--backdrop`), 4 new compositor-only `@keyframes` (`cvCursorGlide`, `cvPromptPop`, `cvSelectionMarch`, `cvSkeletonPulse`), and `[data-offscreen="true"]` ambient pause rules in `tokens.css`.
- Expanded `tokens/tokens.json` to 58 W3C DTCG leaf tokens (Light + Dark + Chart + State + Typography + Radius + Shadow + Motion), upgraded `tokens/figma-variables.json` to standard `schemaVersion: "1.0.0"` with 20 Light/Dark variables, and expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all 7 TSX templates (`StudioCanvasShell.tsx`, `MultiplayerStage.tsx`, `TokenInspectorPanel.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant fallbacks while preserving all exported signatures.
- Enhanced `MultiplayerStage.tsx` with interactive artboard preset switching, offscreen ambient pause (`data-offscreen`), and `aria-pressed` toolbar states; enhanced `CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter` keyboard navigation and `.cv-prompt-pop` entrance; enhanced `StudioCanvasShell.tsx` with mobile drawer focus restoration and scroll lock; fortified `ScrollReveal.tsx` with `html.js-ready` hydration safety and immediate mount viewport check.
- Deepened all 11 markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`) plus `LICENSE.md` and `NOTICE.md` to Commercial v2.2.0 Gold Standard with verified WCAG 2.2 AA contrast pairings and strict brand safety.

## [2.1.0] - 2026-12-03
- Added `templates/TokenInspectorPanel.tsx` interactive Auto-Layout & color token inspector alongside `templates/MultiplayerStage.tsx`.
- Upgraded `tokens.css` (Light+Dark token bridge, `--cv-mesh-ambient`, `--cv-shadow-stage`), `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, `ScrollReveal.tsx`, `Sparkline.tsx`, `StudioCanvasShell.tsx`, and all 10 Markdown specs.

## [2.0.0] - 2026-12-02
- Initial v2.0.0 release with `@phosphor-icons/react` and full metadata.
