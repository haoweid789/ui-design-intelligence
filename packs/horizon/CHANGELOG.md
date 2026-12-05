# Changelog — Horizon Optics & Drones

All notable releases for `uikit-horizon` follow semantic versioning.

## [2.2.0] — 2026-12-04

### Added
- Complete 27-file commercial UI Skill Pack tailored to aerial robotics, cinema gimbals, optical spec sheets, and firmware management portals.
- Dual-mode `tokens.css` pairing gallery `#ffffff` / `#f5f6f8` light mode (`#0066cc` primary pill with `#ffffff` ink = 5.6:1 AA) and dark cinema bay `#0b0d10` / `#151920` mode (`#38bdf8` primary pill with `#0b0d10` ink = 10.1:1 AAA).
- W3C DTCG `tokens/tokens.json` (58 leaf tokens), Tailwind CSS v4 `tokens/tailwind.css`, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, 21 Light/Dark variables).
- 7 CSS-variable-first TypeScript starter templates: `OpticsStoreShell.tsx`, `FlightTelemetryPanel.tsx`, `GimbalSpecComparator.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.
- Bespoke studio `.webp` hero integration standard (`/images/hero-drone.webp`) with zero-clipart hardware enforcement and calibrated obsidian scrim rules.
- Full motion choreography (`MOTION.md`) covering `horizon-level-glide`, `tile-studio-lift`, `spec-bar-calibrate`, `pill-blue-press`, and `telemetry-pulse`, with `prefers-reduced-motion` and offscreen IntersectionObserver pause.
