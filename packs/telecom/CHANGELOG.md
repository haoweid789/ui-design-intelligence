# Changelog — Telecom — Global Carrier (`uikit-telecom`)

## [2.2.0] — 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Telecom — Global Carrier** (`uikit-telecom`), a strict `0px` sharp architectural global carrier design system.
- **Machine Tokens & Bridges**:
  - Dual-mode `tokens.css` (Light `#ffffff`/`#f4f4f6`/`#121216`/`#d9001b` + Dark `#0d0d10`/`#18181d`/`#f6f6f8`/`#f43f5e` with `#0d0d10` dark ink), complete semantic bridge, 5 carrier motion keyframes, `.js-ready` progressive reveals, offscreen animation pause, `prefers-reduced-motion`, and `forced-colors` rules.
  - W3C DTCG `tokens/tokens.json` with 60+ structured design tokens.
  - Tailwind CSS v4 `tokens/tailwind.css` `@theme` bridge locked to `0px` radii.
  - `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) with 20 Light/Dark variables.
  - `lint.json` anti-vibecode rule profile (`geometry: "sharp"`, `maxCornerRadiusRem: 0.125`).
- **7 CSS-Variable-First TypeScript Templates** (`@phosphor-icons/react` exclusively):
  - `CarrierFlagshipShell.tsx`
  - `PlanTierConfigurator.tsx`
  - `CoverageStatusMatrix.tsx`
  - `CommandPalette.tsx`
  - `StatusBadge.tsx`
  - `ScrollReveal.tsx`
  - `Sparkline.tsx`
- **Comprehensive 14-Document Specification Suite**: `SKILL.md`, `README.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `CHANGELOG.md`, `LICENSE.md`, and `NOTICE.md`.
