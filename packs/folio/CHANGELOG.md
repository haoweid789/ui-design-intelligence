# Changelog

## [2.2.0] - 2026-12-04

### Added
- Set `radius: "0.375rem"`, expanded `motionProfile` to 5 kebab-case slugs (`slash-menu-pop`, `block-drag-settle`, `sidebar-collapse`, `arrow-cta-slide`, `editor-caret-blink`), registered `meta.json` in `files`, and updated `metadata.author` to `uikits.tech` in `meta.json`.
- Upgraded `lint.json` with `geometry: "rounded"`, Folio-specific `bannedClasses`, 7 `requiredTokens`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, and `requireIconLibrary: "@phosphor-icons/react"`.
- Expanded `tokens.css` with explicit `[data-theme="light"], .light` scope, full Light/Dark contextual tint triads (`--fl-tint-blue/amber/pink/green` + `-ink` + `-border`), semantic washes (`--accent-wash`, `--warning-wash`, `--destructive-wash`, `--topbar-bg`, `--backdrop`), `.fl-accordion-body`, `.fl-pop-in`, `.fl-skeleton`, and `[data-offscreen="true"]` ambient pause rules.
- Expanded `tokens/tokens.json` to 71 W3C DTCG leaf tokens (Light + Dark + Chart + State + Typography + Radius + Shadow + Motion), upgraded `tokens/figma-variables.json` to standard `schemaVersion: "1.0.0"` with 20 Light/Dark variables, and expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all 7 TSX templates (`BlockSlashEditor.tsx`, `DatabaseRollupView.tsx`, `BlockWorkspaceShell.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`) to 100% semantic CSS variables with zero hardcoded `#hex` utilities or redundant `#hex` fallbacks while preserving all exported component and prop signatures.
- Hardened `templates/ScrollReveal.tsx` with `html.js-ready` hydration gating, immediate `getBoundingClientRect().top < window.innerHeight - 24` mount check, `prefers-reduced-motion` and `IntersectionObserver` availability guards, and disconnect-on-reveal cleanup.
- Enhanced `templates/CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter` keyboard navigation and `.fl-pop-in` entrance, and `templates/BlockWorkspaceShell.tsx` with body scroll lock, backdrop overlay, and toggle focus restoration.
- Upgraded all Markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 Gold Standard with strict brand safety.

## [2.1.0]
- Added `templates/DatabaseRollupView.tsx` interactive Table/Board relational database switcher with live rollup sums, alongside `templates/BlockSlashEditor.tsx`.
- Upgraded `tokens.css` (Light+Dark token bridge, chart palette, reduced-motion, forced-colors), `tokens/tailwind.css` `@theme` bridge, `tokens/tokens.json`, `ScrollReveal.tsx`, `Sparkline.tsx`, `BlockWorkspaceShell.tsx`, and all 10 companion Markdown specs to full parity.

## [2.0.0]
- Initial v2.0.0 release with `@phosphor-icons/react` and full metadata.
