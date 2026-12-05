# Changelog

## [2.2.0] — 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Kinetic — Motion Web Studio (`uikit-kinetic`)**.
- Full dual-mode token system (`tokens.css`, W3C DTCG `tokens/tokens.json`, CSS v4 `tokens/tailwind.css`, and `tokens/figma-variables.json`) with WCAG 2.2 AA/AAA contrast verification for Studio Black (`#08090c` / `#12151e` / `#0066ff` / `#38bdf8`) and Daylight Studio (`#f7f8fa` / `#ffffff` / `#0c0e14` / `#0052cc`).
- 5 registered compositor-only motion profiles (`stage-spring-resize`, `keyframe-diamond-pop`, `blue-beam-sweep`, `inspector-accordion`, `canvas-pan-ease`) with offscreen animation pause, no-JS visibility, and `prefers-reduced-motion` support.
- 7 strict-TypeScript CSS-variable-first starter templates (`WebStudioShell.tsx`, `KeyframeTimelineBar.tsx`, `ResponsiveStageFrame.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) using `@phosphor-icons/react`.
- Interactive Desktop/Tablet/Mobile breakpoint stage, spring physics curve workbench, and 11-screen application blueprints.
