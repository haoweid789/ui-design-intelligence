# Changelog

All notable changes to `Clarity — Answer Engine` (`uikit-clarity`) are documented in this file.

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of `Clarity — Answer Engine` (`uikit-clarity`) with all 27 UTF-8 specification, token, governance, and React/TypeScript template files.
- Dual Light (`#fcfcfa` canvas, `#f3f3ee` surface, `#13343b` teal-navy ink, `#20808d` primary teal, `#0f172a` highlight) and Dark (`#14181a` canvas, `#1d2326` surface, `#eef3f4` ink, `#38b2c2` accent) semantic token bridges across `tokens.css`, `tokens/tokens.json` (79 W3C DTCG tokens), `tokens/tailwind.css` (`@theme`), and `tokens/figma-variables.json` (21 Light/Dark variables).
- Six compositor-only answer-engine `@keyframes` (`clPromptPillLift`, `clCitationChipFade`, `clAnswerStreamReveal`, `clSourceCardGlide`, `clFocusRingSettle`, `clLivePulse`) paired with `html.js-ready` No-JS reveal safety, `[data-offscreen="true"]` ambient pausing, `prefers-reduced-motion: reduce`, and `forced-colors: active` rules.
- Seven CSS-variable-first TypeScript templates using `@phosphor-icons/react`:
  - `templates/AnswerEngineShell.tsx` — Quiet left-rail answer engine layout with collapsible mobile drawer, skip link, theme toggle slot, and `⌘K` launcher.
  - `templates/CitationThreadPanel.tsx` — Grounded answer prose (`<= 68ch`) with clickable `[1]..[n]` inline citation chips synchronized to a horizontal/grid source verification shelf and copy confirmation.
  - `templates/FloatingPromptBar.tsx` — Centered `20px`-rounded floating prompt composer with `Search` / `Deep Brief` / `Academic` mode toggle, source-scope pills, `Enter` submit (`Shift+Enter` newline), and focus-ring settle halo.
  - `templates/CommandPalette.tsx` — Keyboard-navigable `Cmd/Ctrl+K` research command dialog with live filtering, `ArrowUp`/`ArrowDown`/`Enter`/`Escape`, and automatic focus restoration.
  - `templates/StatusBadge.tsx` — Accessible verification and telemetry pill (`verified`, `teal`, `warning`, `error`, `neutral`) with optional offscreen-safe live pulse.
  - `templates/ScrollReveal.tsx` — Compositor-only scroll reveal with `html.js-ready`, mount viewport check, passive scroll fallback, and reduced-motion short-circuit.
  - `templates/Sparkline.tsx` — Semantic SVG recall/latency sparkline with built-in `<table className="sr-only">` data fallback.
- Complete commercial documentation suite: `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 connected screens), `ASSETS.md` (6 palette-locked prompts), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
