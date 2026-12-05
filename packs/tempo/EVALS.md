# EVALS.md — Tempo — Audio Studio Agent Evaluation Assertions (v2.2.0)

Run these 6 automated and visual assertions whenever an AI coding agent implements or updates a surface using `uikit-tempo`.

---

## Eval 1 — Dark Listening-Room Token Fidelity & Zero Hardcoded Hex
- **Assertion**: Inspect all generated `.tsx` / `.ts` components under the target project. Zero inline `#hex` color literals or dark-only utility classes (`bg-slate-900`, `bg-indigo-600`, `text-purple-500`) appear inside component styles or `className` strings. Every surface, text, border, accent, and chart binding references semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--chart-1..5)`).
- **Pass Criteria**: `npx uikits-md check tempo --dir .` exits `0` with `0` errors; toggling `data-theme="light"` switches the entire viewport to `#f8f9fa` / `#ffffff` / `#111315` / `#128a3d` with zero unreadable surfaces.

## Eval 2 — AAA Playback Voltage Contrast Lock
- **Assertion**: Every button, circular `.tm-play-orb`, or active pill filled with `#1ed760` (`var(--primary)`) in dark mode renders its icon and text in `#07140b` (`var(--primary-foreground)`, **9.82:1 AAA**).
- **Pass Criteria**: Automated computed-style check confirms foreground luminance contrast on all primary emerald buttons is `>= 9.0:1` in dark mode and `>= 4.4:1` (`5.81:1` on hover/status) in light mode.

## Eval 3 — Canvas Visualizer Offscreen Pause & Reduced-Motion Static Bars
- **Assertion**: Mount `<AudioWaveformCanvas playing={true} />` in a scrollable viewport.
  1. While intersecting and playing with normal motion, `<canvas>` paints live frequency bars (`> 0` non-transparent pixels).
  2. When scrolled out of view (`IntersectionObserver` reports `isIntersecting: false`), `requestAnimationFrame` stops scheduling new frames.
  3. Under `emulateMedia({ reducedMotion: "reduce" })`, the canvas still paints crisp deterministic static frequency bars without running an animation loop.
- **Pass Criteria**: Zero idle CPU animation frames offscreen; static waveform visible under reduced motion.

## Eval 4 — Sticky Transport Bar & Track Queue Interaction Loop
- **Assertion**: Render `<ListeningRoomShell />` with `<TrackQueueTable />`.
  1. Typing a query in the queue search pill filters rows instantaneously; clicking a stem filter pill narrows results accurately.
  2. Navigating rows with `ArrowDown` and pressing `Enter` updates the active playing track row, activates the 3-bar `.tm-eq-bar` indicator, and updates the sticky bottom transport bar track title and duration.
  3. Clicking the circular `.tm-play-orb` toggles play/pause state and updates `aria-label` (`Play` ↔ `Pause`).
- **Pass Criteria**: All controls reflect synchronized live state with zero console errors.

## Eval 5 — Keyboard Command Palette (`⌘K`), Nested Escape & Focus Restore
- **Assertion**: Open `<CommandPalette />` via button click or `⌘K`, type `"Vesper"`, press `Escape` once (must clear query without closing dialog), press `Escape` a second time (must close dialog and restore focus), and verify skip link (`#main-content`) is the first tab stop.
- **Pass Criteria**: Nested `Escape` obeys query-clear-before-close priority; mobile drawer `Escape` restores focus to the menu toggle.

## Eval 6 — Responsive Geometry, Brand Safety & TypeScript Cleanliness
- **Assertion**:
  1. Viewport check at `390×844` (mobile) and `1440×900` (desktop) reports `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow) and sticky bottom transport never obscures interactive main controls.
  2. Strict `tsc --noEmit` exits `0`.
  3. Brand-safety scan finds zero third-party trademarks, external stock placeholder hosts, or non-Phosphor icons.
- **Pass Criteria**: Zero overflow, zero TypeScript errors, zero brand or placeholder violations.

---

## 100-Point Grading Rubric (Tempo — Audio Studio)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f8f9fa` / `#ffffff` / `#111315` / `#128a3d`) & Dark (`#101012` / `#18181c` / `#f5f5f7` / `#1ed760`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`equalizer-bar-pulse`, `cover-art-lift`, `play-orb-spring`, `queue-row-glide`, `transport-progress-flow`); `ScrollReveal` (`.tm-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check tempo --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-gradient-to-br from-fuchsia-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Tempo — Audio Studio** visual hierarchy (`Plus Jakarta Sans` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
