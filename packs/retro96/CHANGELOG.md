# Changelog — Retro96 (`uikit-retro96`)

All notable releases for the **Retro96 — 1996 Web Catalog** commercial UI Skill Pack follow Semantic Versioning.

## [2.2.0] — 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Retro96 — 1996 Web Catalog** (27 UTF-8 files).
- Strict `0px` sharp geometry specification (`lint.json` `maxCornerRadiusRem: 0.125`) with literal black outer page frame (`.r9-page-frame`), flat pastel product-line ribbon tints (`sage`, `salmon`, `sky`, `peach`), crimson `NEW` seals, yellow direct-order stickers, and classic hypertext blue (`#0000cc`) underlined anchors.
- Full dual-mode token architecture: Light Catalog mode (`#ffffff` / `#e8ebd5` / `#000000` / `#d61f2c`) and CRT Dark companion mode (`#141414` / `#1f211c` / `#f4f4f0` / `#f87171` with `#141414` dark ink for `7.6:1` AAA contrast).
- Complete W3C DTCG `tokens/tokens.json` (74 leaf `$value` tokens), Tailwind CSS v4 `tokens/tailwind.css` `@theme` bridge, and `tokens/figma-variables.json` (`schemaVersion: 1.0.0`, 20 Light/Dark variables).
- Seven CSS-variable-first TypeScript starter templates: `CatalogFrameShell.tsx`, `RibbonProductGrid.tsx`, `SpecOrderTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.
- Full specification suite covering `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, and `CHECKLIST.md`.
- WCAG 2.2 AA/AAA contrast compliance, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`, and `@media (scripting: none)` fallback guarantees.
