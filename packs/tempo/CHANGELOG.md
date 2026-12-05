# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of **Tempo — Audio Studio** (`uikit-tempo`), a dark listening-room streaming and AI audio studio UI Skill Pack with full Dark (default `#101012`) and Light (`#f8f9fa`) dual-mode parity.
- Authored complete machine-readable token suite: dual-mode `tokens.css` (`--tm-*` palette, full shadcn/Tailwind semantic bridge, 6 compositor-only `@keyframes`, `.tm-reveal` with `html.js-ready` + `@media (scripting: none)`, offscreen animation pause, `prefers-reduced-motion`, and `forced-colors`), W3C DTCG `tokens/tokens.json` (72 leaf tokens), Tailwind CSS v4 `tokens/tailwind.css` `@theme` bridge, 21-variable dual-mode `tokens/figma-variables.json`, `lint.json`, and `meta.json`.
- Shipped 7 CSS-variable-driven strict TypeScript templates using `@phosphor-icons/react`:
  - `templates/ListeningRoomShell.tsx` — Responsive listening-room shell with skip link, collapsible sidebar/mobile drawer (focus restore + nested `Escape`), `⌘K` search trigger, and sticky bottom transport bar with play/pause orb, progress scrub slider, and volume control.
  - `templates/AudioWaveformCanvas.tsx` — Procedural `<canvas>` frequency waveform visualizer reading live CSS tokens via `getComputedStyle`, automatic `IntersectionObserver` offscreen pause, static bars under `prefers-reduced-motion: reduce`, and accessible status summary.
  - `templates/TrackQueueTable.tsx` — Interactive searchable/filterable track and stem queue with `ArrowUp`/`ArrowDown`/`Enter` keyboard controls, live equalizer pulse on the active row, favorite heart toggles, and `tabular-nums` BPM/LUFS/duration columns.
  - `templates/CommandPalette.tsx` — Keyboard-navigable `⌘K` audio command palette with nested `Escape` query-clear-before-close behavior and group badges.
  - `templates/StatusBadge.tsx` — Token-driven studio status badges (`live`, `lossless`, `stem`, `mastering`, `clipping`, `neutral`) and `AudioMetricCard` telemetry tiles.
  - `templates/ScrollReveal.tsx` — Progressive no-JS-safe scroll reveal with immediate mount viewport inspection, `IntersectionObserver` disconnect, and reduced-motion bypass.
  - `templates/Sparkline.tsx` — Accessible SVG loudness and play-velocity sparkline driven by `--chart-1..5` with `sr-only` data table fallback.
- Authored full 14-document v2.2.0 specification suite (`SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`).
