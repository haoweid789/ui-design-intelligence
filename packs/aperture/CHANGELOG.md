# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial Release (`uikit-aperture` v2.2.0)**: Launched the complete 27-file **Aperture — Generative Cinema** UI Skill Pack for AI image & video synthesis studios and editorial film-festival interfaces.
- **Dual-Mode Token Architecture (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
  - Theater Dark default (`#0a0c14` canvas, `#131726` control deck, `#f5f7ff` ink, `#818cf8` periwinkle-indigo primary with `#0a0c14` ink, `#f472b6` cinema rose highlight) and Editorial Paper Light mode (`#fafafa` canvas, `#ffffff` surface, `#11131a` ink, `#4f46e5` primary with `#ffffff` ink, `#be185d` rose highlight).
  - 72 typed leaf `$value` tokens in W3C DTCG JSON (`tokens/tokens.json`), 21 dual-mode Light/Dark entries in `tokens/figma-variables.json`, and full CSS v4 `@theme` mapping in `tokens/tailwind.css`.
- **Compositor-Only Motion System (`MOTION.md` & `tokens.css`)**:
  - Five GPU-composited `@keyframes` (`apShutterReveal`, `apScrubGlide`, `apPillGlow`, `apRenderSweep`, `apSkeletonPulse`), four cinema easing curves (`--ap-ease-shutter`, `--ap-ease-scrub`, `--ap-ease-pill`, `--ap-ease-spring`), automatic offscreen pause via `[data-offscreen="true"]`, `@media (scripting: none)`, and `@media (prefers-reduced-motion: reduce)`.
- **Seven CSS-Variable-First TypeScript Templates (`templates/*.tsx`)**:
  - `CinemaStudioShell.tsx`: Responsive studio chrome with universal skip link, translucent frosted header, sidebar rail, and Dark/Light theme switcher.
  - `StoryboardTimelineRail.tsx`: Multi-shot storyboard timeline with timecode ruler, keyboard `Space` / `ArrowLeft` / `ArrowRight` scrubbing, cinema-rose playhead, and `.ap-render-sweep` active progress bar.
  - `PromptParameterDeck.tsx`: `JetBrains Mono` generative parameter deck with aspect ratio presets (`21:9`, `16:9`, `4:3`, `1:1`, `9:16`), CFG guidance slider, seed lock/shuffle controls, and camera motion presets.
  - `CommandPalette.tsx`: Keyboard-accessible `⌘ K` palette with synchronous filter, `ArrowUp` / `ArrowDown` selection, and two-stage nested `Escape`.
  - `StatusBadge.tsx`: Translucent render status pills (`rendered`, `synthesizing`, `queued`, `failed`, `motion`, `neutral`) plus `RenderMetricTile` KPI deck card.
  - `ScrollReveal.tsx`: Progressive `html.js-ready` scroll reveal with immediate mount viewport check and reduced-motion compliance.
  - `Sparkline.tsx`: Five-tone SVG telemetry curve bound to `--chart-1..5` with `aria-label` and `sr-only` data summary table.
- **Full Governance & Quality Suite**: Authored `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 complete screens), `ASSETS.md` (6 palette-locked image prompt templates), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
