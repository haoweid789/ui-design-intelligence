# Changelog

## [2.2.0] - 2026-12-04

### Added
- Commercial release of **Prism — Product Analytics** (`uikit-prism` v2.2.0) with full 27-file parity for `uikits.tech`.
- Authored dual-mode Light (`#fbfbfd` analytical canvas, `#ffffff` chart cards, `#e5e5ef` hairline rules, `#181826` indigo ink, `#7856ff` electric violet, `#ff6b57` coral highlight, `#10b981` emerald delta) and Dark (`#0e0e16` canvas, `#171723` surface, `#f4f4fa` ink, `#9175ff` violet accent, `#ff8573` coral) design tokens in `tokens.css`.
- Built WCAG 2.2 AA verified 6-tier cohort retention color scales (`--pr-cohort-0`..`--pr-cohort-5` with paired `--pr-cohort-ink-0`..`--pr-cohort-ink-5`) achieving `>= 4.59:1` contrast on every tier in both Light and Dark themes.
- Shipped W3C DTCG `tokens/tokens.json` (72 leaf tokens), Tailwind CSS v4 `@theme` bridge (`tokens/tailwind.css`), 20-variable dual-mode `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`), and anti-vibecode `lint.json` (`geometry: "rounded"`).
- Created 7 CSS-variable-first TypeScript templates (`AnalyticsStudioShell.tsx`, `ConversionFunnelChart.tsx`, `RetentionCohortMatrix.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) using `@phosphor-icons/react` exclusively.
- Delivered complete engineering & governance documentation: `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 complete screen recipes), `ASSETS.md` (6 palette-locked image prompts), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, and `NOTICE.md`.
