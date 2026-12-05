# Changelog

## [2.2.0] - 2026-12-04

### Added
- Released commercial-grade **Haven — Hospitality & Stays** (`uikit-haven` v2.2.0) UI Skill Pack with complete 27-file UTF-8 parity.
- Authored dual-mode `tokens.css` (`:root, [data-theme="light"], .light` and `[data-theme="dark"], .dark`) with `--hv-*` hospitality tokens, full shadcn/Tailwind semantic bridge, 5 compositor-only keyframes (`hvCardReveal`, `hvHeartPop`, `hvGalleryFade`, `hvSheetGlide`, `hvShimmer`), offscreen animation pause (`[data-offscreen="true"]`), `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
- Published machine-readable token exports: `tokens/tokens.json` (72 W3C DTCG tokens across light/dark colors, chart series, typography, spacing, radius, shadow, and motion), `tokens/tailwind.css` (`@theme` bridge), `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, 21 Light/Dark variables), `lint.json`, and `meta.json`.
- Shipped 7 strict-TypeScript, 100% CSS-variable-driven templates using `@phosphor-icons/react`:
  - `templates/StayMarketplaceShell.tsx` (3-tab Homes/Retreats/Local Guides header, category ribbon, transparent total-with-taxes switch, mobile dialog drawer with Escape focus restore, `⌘K` trigger).
  - `templates/PillSearchBar.tsx` (hairline-divided `Where`/`When`/`Who` rounded-full search bar with destination suggestions, night presets, guest stepper, and coral-rose search orb).
  - `templates/StayListingCard.tsx` (`14px` photo-first stay card with `.hv-gallery-fade` slides, floating Guest Favorite pill, `.hv-heart-pop` wishlist toggle, ink star rating, copy-link fallback, and live nightly/total-with-taxes pricing).
  - `templates/CommandPalette.tsx` (`⌘K` destination, collection, saved, and host-tool palette with `↑`/`↓`/`Enter`/`Esc` keyboard navigation).
  - `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx`.
- Authored all 10 commercial specification and governance manuals (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` with 11 screen blueprints, `ASSETS.md` with 6 palette-locked prompt templates, `ACCESSIBILITY.md` with verified WCAG 2.2 contrast matrix, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`) plus `README.md`, `LICENSE.md`, and `NOTICE.md`.
