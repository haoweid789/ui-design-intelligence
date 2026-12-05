# Changelog — Forge — AI Code IDE (`uikit-forge`)

All notable releases of `uikit-forge` are documented here using Semantic Versioning.

## [2.2.0] — 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of **Forge — AI Code IDE** (`devtools-ide`), a warm obsidian AI code editor, interactive patch diff queue, and block command terminal design system.
- Authored complete 6-file machine-readable token and governance suite:
  - Dual-mode `tokens.css` (`:root, [data-theme="dark"], .dark` warm obsidian `#111113` default + `[data-theme="light"], .light` warm code paper `#f7f7f5` override), full `--fg-*` system tokens, complete shadcn/Tailwind semantic bridge, 6 compositor-only `@keyframes`, `.fg-reveal` progressive scroll reveal (`html.js-ready` + `@media (scripting: none)`), offscreen animation pause (`[data-offscreen="true"]`), `prefers-reduced-motion: reduce`, and `forced-colors: active`.
  - W3C DTCG `tokens/tokens.json` with 74 documented leaf tokens across Dark/Light colors, 5-series telemetry charts, typography, spacing, radii, shadows, and motion curves.
  - Complete Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css` mapping semantic colors, fonts, radii, easing curves, and `--animate-*` utilities.
  - 21-variable dual-mode `tokens/figma-variables.json` (`Light` and `Dark` modes).
  - Strict `lint.json` enforcing rounded developer geometry (`0.5rem`), required semantic tokens, `@phosphor-icons/react`, and banning neon gradients and placeholders.
  - Full 27-file `meta.json` manifest.
- Delivered 7 strict TypeScript, 100% CSS-variable-driven templates under `templates/`:
  - `IdeWorkbenchShell.tsx` — Multi-pane IDE shell with activity rail, collapsible file explorer, gliding amber editor tab bar, branch badge, and `⌘K` trigger.
  - `PatchDiffViewer.tsx` — Interactive multi-hunk agent diff queue with per-hunk accept/reject, context toggle, line-number gutters, and live `+added/-removed` counters.
  - `BlockTerminalPanel.tsx` — Block-based developer terminal grouping commands, exit codes, durations, stdout/stderr, copy/rerun triggers, and interactive prompt execution with blinking agent caret.
  - `CommandPalette.tsx` — Keyboard-first `⌘K` palette supporting `ArrowUp`/`ArrowDown`/`Enter`, grouped command filtering, and nested `Escape`.
  - `StatusBadge.tsx` — Semantic agent stage and CI status pills plus compact `WorkbenchMetricCard` telemetry tiles.
  - `ScrollReveal.tsx` — Compositor-only progressive reveal with immediate above-the-fold detection and reduced-motion/no-observer fallback.
  - `Sparkline.tsx` — Token-driven SVG sparkline for patch velocity, index latency, and build pass-rate trends.
- Completed 14 commercial specification and governance documents (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`).
