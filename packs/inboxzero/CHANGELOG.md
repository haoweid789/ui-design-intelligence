# Changelog

All notable changes to `Inboxzero — Velocity Comms` (`uikit-inboxzero`) are documented in this file.

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release** of the 27-file `Inboxzero — Velocity Comms` UI Skill Pack (`category: "productivity-comms"`, default tone `dark`, `0.5rem` rounded geometry).
- **Dual-Mode Token Architecture (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
  - Plum-obsidian dark canvas (`#0c0b10`), stepped message-list and popover ladder (`#16151d` -> `#1e1c28` -> `#272434` -> `#312d42`), lilac-white ink (`#f4f3f8`), subtle violet crown glow (`#8b5cf6`), WCAG AA solid violet CTAs (`#7c3aed` with `#ffffff` ink at `5.70:1 AA`), and cobalt highlights (`#3b82f6` / `#60a5fa`).
  - Complete crisp-paper light theme (`#ffffff` canvas, `#f6f6fa` rail/list, `#16151d` ink at `18.12:1 AAA`, `#6d28d9` accent at `7.10:1 AAA`, `#2563eb` cobalt highlight).
  - 70 W3C DTCG leaf `$value` tokens, Tailwind CSS v4 `@theme` bridge, and 20 Light/Dark design-tool variables (`schemaVersion: "1.0.0"`).
- **Signature Compositor-Only Motion System (`tokens.css`, `MOTION.md`)**:
  - Five domain-native keyframes (`izTriageSwipeSnap`, `izKbdHintFade`, `izVioletCrownBreathe`, `izThreadPaneSlide`, `izClipWavePulse`) plus `izReveal`, `izCmdkPop`, and `izSkeletonPulse`.
  - Offscreen ambient pause rules (`[data-offscreen="true"]`), `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
- **Seven Strict TypeScript CSS-Variable Templates (`templates/`)**:
  - `VelocityInboxShell.tsx`, `TriageMessageList.tsx`, `AsyncClipRecorderCard.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` powered exclusively by `@phosphor-icons/react` and semantic CSS variables.
- **Complete Governance, Accessibility & Acceptance Specs**:
  - `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 screens), `ASSETS.md` (6 palette-locked prompt templates), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `lint.json`, and `meta.json`.
