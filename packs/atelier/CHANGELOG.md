# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial-grade `v2.2.0` release of **Atelier — Luxury Gallery** (`uikit-atelier`) authored for `uikits.tech`.
- Dual Light (`:root, [data-theme="light"], .light`) and Gallery Night Dark (`[data-theme="dark"], .dark`) CSS custom properties in `tokens.css`, pairing `#ffffff` canvas, `#f8f7f5` warm stone packshot tiles, `#0a0a0a` jet ink and primary CTAs, `#6e6c68` secondary ink, and `#8a7967` warm bronze-taupe editorial highlights with `#0a0a0a` / `#141413` / `#f8f7f5` night mode polarity inversion.
- Radical `0px` razor-sharp geometry enforced via `lint.json` (`geometry: "sharp"`, `maxCornerRadiusRem: 0.125`, `bannedClasses`, `requiredTokens`, `forbidVibecodeGradients: true`, `forbidPlaceholders: true`, `requireIconLibrary: "@phosphor-icons/react"`).
- Complete machine-readable token exports: 78 W3C DTCG tokens in `tokens/tokens.json`, Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 21 dual-mode Light/Dark variables in `tokens/figma-variables.json`.
- Five compositor-only motion primitives (`editorial-curtain-reveal`, `packshot-subtle-zoom`, `drawer-silk-slide`, `underline-hairline-draw`, `lookbook-crossfade`) with `prefers-reduced-motion: reduce`, `@media (scripting: none)`, `[data-offscreen="true"]` ambient pause, and `@media (forced-colors: active)` resilience.
- Seven CSS-variable-driven TypeScript starter templates: `MaisonStorefrontShell.tsx`, `LookbookPackshotGrid.tsx`, `SlideOverBagDrawer.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.
- Complete 10-file specification suite (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` covering all 11 screens, `ASSETS.md` with 6 palette-locked prompt templates, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, and `CHECKLIST.md`).
