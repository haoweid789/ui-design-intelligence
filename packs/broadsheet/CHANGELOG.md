# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Broadsheet — Tech Editorial** (`uikit-broadsheet`) with complete 27-file `uikits.tech` parity.
- Authored dual-mode `tokens.css` (default dark `#111114` editorial canvas, `#1c1c21` slate tiles, `#f4f4f6` ink, `#3cffd0` acid-mint with `#0b0d0e` AAA ink, `#6c2eff` electric violet highlights, and crisp `1px` hairlines with zero soft drop shadows; plus `[data-theme="light"]` / `.light` Broadsheet Paper mode using `#fafaf9` paper, `#ffffff` cards, `#111114` ink, and `#0f766e` deep mint-teal).
- Added 78 W3C DTCG leaf tokens in `tokens/tokens.json`, Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, 22 dual-mode variables in `tokens/figma-variables.json`, `lint.json` (`geometry: "rounded"`, zero drop-shadow classes, `@phosphor-icons/react` enforcement), and `meta.json` registering all 27 UTF-8 files.
- Built 7 strictly typed, 100% CSS-variable-driven React/TSX templates:
  - `templates/EditorialStreamShell.tsx` (hairline masthead, live-wire ticker with pause & `IntersectionObserver` offscreen pause, skip link, mobile dialog drawer with nested `Escape` & focus restoration).
  - `templates/StoryStreamTimeline.tsx` (chronological vertical dashed-rail feed with mono uppercase timestamps, desk filter pills, live search, bookmark snap, safe clipboard copy, and empty-state reset).
  - `templates/FeatureBlockCard.tsx` (24px saturated color-block editorial feature tiles across `mint`, `violet`, `amber`, `coral`, `slate`, and `spotlight` variants).
  - `templates/CommandPalette.tsx` (`⌘K` flat hairline keyboard command dialog with `ArrowUp`/`ArrowDown`/`Enter` and nested `Escape`).
  - `templates/StatusBadge.tsx` (mono-uppercase editorial status pills across `live`, `exclusive`, `review`, `correction`, and `neutral` tones).
  - `templates/ScrollReveal.tsx` (compositor-only reveal with `html.js-ready` no-JS safety, immediate viewport check, `prefers-reduced-motion` guard, and passive scroll fallback).
  - `templates/Sparkline.tsx` (5-series semantic `--chart-1..5` readership & CMS telemetry sparkline).
- Published full commercial specification suite (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` with 11 screen blueprints, `ASSETS.md` with 6 palette-locked image prompts, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`).
