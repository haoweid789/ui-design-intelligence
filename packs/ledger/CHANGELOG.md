# Changelog

## [2.2.0] - 2026-12-04

### Added
- `tokens.css`: Added compositor-only `@keyframes` (`ldDashFlow`, `ldCardReveal`, `ldPulseRing`), explicit `[data-theme="light"], .light` dual-mode overrides, `[data-offscreen="true"]` ambient animation pausing, `.ld-accordion-body` CSS Grid disclosures, and semantic tokens for dark navy pricing (`--ld-navy-ink`, `--ld-navy-muted`, `--ld-navy-border`), SDK panels (`--ld-code-foreground`, `--ld-code-muted`, `--ld-code-border`), and backdrop scrims (`--ld-scrim`).
- `lint.json`: Added full anti-vibecode validation schema (`forbidVibecodeGradients`, `forbidPlaceholders`, `requireIconLibrary`, expanded `bannedClasses` and `requiredTokens`).
- `tokens/tokens.json` & `tokens/figma-variables.json`: Expanded W3C DTCG token tree to 55 leaf tokens across light, dark, chart, state, typography, radius, and motion groups, and harmonized 16 typed Light/Dark variables in `tokens/figma-variables.json`.
- `ASSETS.md`: Documented curated kit media (`/media/ledger-studio-kettle.webp`, `/media/ledger-silk-ribbon.webp`), 5-tier asset resolution tree, and 6 brand-locked image-generation prompt templates.

### Improved
- **100% CSS-Variable-First TSX Templates**: Refactored `BentoFlowCard.tsx`, `LedgerAppShell.tsx`, `SdkCodeTabs.tsx`, `SplitPricingCards.tsx`, and `Sparkline.tsx` to consume semantic CSS variables without hardcoded hex literals or redundant hex fallbacks inside `var(...)`.
- `templates/ScrollReveal.tsx`: Upgraded immediate mount viewport check to `rect.top < window.innerHeight - 24`, added `threshold` prop, `IntersectionObserver` fallback, and trigger-once disconnect.
- `templates/MeshHeroBackdrop.tsx`: Added `visibilitychange` background-tab pause and `IntersectionObserver` availability guard.
- `templates/BentoFlowCard.tsx`: Wired `ld-pulse-ring` concentric radar animation and `[data-offscreen="true"]` ambient pause observer.
- `templates/SdkCodeTabs.tsx`: Added `role="tablist"`, `role="tab"`, `aria-selected`, `aria-live="polite"`, and cleanup of copy timer on unmount.
- Upgraded `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (all 11 full-stack blueprints), `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, and `README.md` to Commercial v2.2.0 Gold Standard with strict brand safety and `meta.json` manifest parity (including `lint.json` and `"author": "uikits.tech"`).

## [2.1.0] - 2026-12-03

### Added
- `templates/BentoFlowCard.tsx`: Live DOM marketplace flow card with concentric radar rings, animated `.ld-dash-flow` SVG connector, and `tabular-nums` rows.
- `templates/SplitPricingCards.tsx`: Split Light (`Standard`) vs Deep Navy (`#0a2540` / `#0f3459` `Custom`) pricing cards with 13-band `.ld-shutter-bar` and `.ld-arrow-cta` chevron slide.
- Architectural 4-column dashed grid tokens/utilities (`.ld-grid-frame`, `.ld-dashed-v`, `.ld-dashed-b`, `--ld-border-dashed`), `--ld-card-accent-bar`, `--ld-shadow-elevated`, and extracted easing curves (`--ease-snap`, `--ease-bento`, `--ease-expo`, `--ease-accordion`).

### Improved
- `templates/MeshHeroBackdrop.tsx`: Upgraded from static CSS `clip-path` polygon to animated HTML5 `<canvas>` silk-ribbon backdrop (`variant="home" | "payments" | "billing" | "connect"`) with `IntersectionObserver` pause, edge feather mask, and reduced-motion static fallback.
- `templates/LedgerAppShell.tsx`: Replaced hardcoded light hexes with CSS variables (`var(--card)`, `var(--surface)`, `var(--border)`, `var(--foreground)`) for full Dark Mode parity and replaced bare square badge with `@phosphor-icons/react` `Vault` icon.
- `tokens.css`: Removed blurry `blur(8px)` from `.ld-reveal` in favor of crisp compositor-only `480ms` translate + opacity settle.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for net volume and MRR KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/LedgerAppShell.tsx`: Added skip-to-content link, `aria-current="page"`, mobile drawer `role="dialog"` + `aria-modal="true"` + `Esc` close + focus restore, `<main id="main-content">`, and neutral default `"Meridian Treasury"`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Fintech Ledger UI Skill Pack.
