# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `"radius": "0.75rem"`, registered `meta.json` in `files`, converted `motionProfile` to 5 kebab-case slugs (`card-hover-pop`, `instant-play-reveal`, `loot-drop-pulse`, `theater-frame-snap`, `lobby-drawer-slide`), and updated `metadata.author` to `uikits.tech` in `meta.json`.
- Expanded `lint.json` with `geometry: "rounded"`, 7 anti-vibecode `bannedClasses`, and 7 `requiredTokens` (`--background`, `--foreground`, `--surface`, `--accent`, `--highlight`, `--violet`, `--border`).
- Expanded `tokens.css` with explicit `:root, [data-theme="dark"], .dark` and `[data-theme="light"], .light` high-contrast WCAG 2.2 AA scopes, 5 compositor-only `@keyframes` (`bzFadeRise`, `bzShimmer`, `bzPulseDot`, `bzTheaterSnap`, `bzDrawerSlide`), `.bz-btn-lime`, `.bz-pulse-dot`, `.bz-shimmer-track`, `.bz-theater-enter`, `.bz-drawer-enter`, and `[data-offscreen="true"]` ambient pause rules.
- Expanded `tokens/tokens.json` to 52 W3C DTCG leaf tokens covering `color.dark`, `color.light`, `color.chart`, `color.state`, `typography`, `radius`, `motion.duration`, and `motion.easing`; upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 18 Light/Dark typed variables; expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all 7 TSX templates (`ArcadeGameTileGrid.tsx`, `GamePortalShell.tsx`, `LobbyMatchmakingDrawer.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `Sparkline.tsx`, `ScrollReveal.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant fallbacks while preserving all exported types and component props.
- Hardened `GamePortalShell.tsx` mobile drawer with backdrop click, Tab focus trap, body scroll lock, focus restoration, and `role="progressbar"` XP bar; added ArrowUp/ArrowDown keyboard traversal and focus restoration to `CommandPalette.tsx`; hardened `ScrollReveal.tsx` with `html.js-ready` progressive enhancement and immediate `el.getBoundingClientRect().top < window.innerHeight - 24` mount check.
- Upgraded all Markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`) to Commercial v2.2.0 depth with strict brand safety.

## [2.1.0] - 2026-12-03
- Reconciled `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css`, and `tokens/figma-variables.json` against the multi-site arcade audit, adding keyframe specs, `[data-offscreen="true"]` animation pausing, and `ScrollReveal.tsx` passive scroll fallback.
- Hardened `GamePortalShell.tsx`, `ArcadeGameTileGrid.tsx`, `LobbyMatchmakingDrawer.tsx`, `CommandPalette.tsx`, and `StatusBadge.tsx` with semantic CSS variable fallbacks, accessible `role="dialog"` mobile drawer, and rejected-promise-safe clipboard copying.
- Added `templates/LobbyMatchmakingDrawer.tsx` squad matchmaking console alongside `templates/ArcadeGameTileGrid.tsx`.

## [2.0.0] - 2026-12-02
- Initial release of Blitz — Browser Game Portal UI Skill Pack.
