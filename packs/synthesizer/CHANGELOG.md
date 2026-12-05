# Changelog — Synthesizer (`uikit-synthesizer`)

All notable releases for the **Synthesizer — AI Voice Lab** UI Skill Pack follow semantic versioning.

## [2.2.0] — 2026-12-04

### Added
- Initial commercial `v2.2.0` release of the 27-file `Synthesizer — AI Voice Lab` UI Skill Pack.
- Dual-mode Dark Cinematic Obsidian (`#0c0c0e` / `#16161a` / `#f5f5f7` / `#38bdf8`) and Warm Studio Paper Light (`#fafaf9` / `#ffffff` / `#101014` / `#0369a1`) token architecture across `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, and `tokens/figma-variables.json`.
- Specular top-hairline Hero Deck architecture (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`) with low-opacity atmospheric radial studio halos.
- 7 strict CSS-variable-first TypeScript templates: `VoiceStudioShell.tsx`, `WaveformSynthesisCanvas.tsx`, `VoiceTimbreControls.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.
- Procedural `devicePixelRatio`-crisp `<canvas>` audio waveform engine with automatic `IntersectionObserver` offscreen pause and crisp static harmonic fallback under `prefers-reduced-motion: reduce`.
- Full WCAG 2.2 AA/AAA contrast audit, 11 screen blueprints, anti-clipart asset rules, and automated `lint.json` compliance guardrails.
