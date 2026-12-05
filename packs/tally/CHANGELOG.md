# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Tally — Corporate Spend** (`uikit-tally`) with 27 UTF-8 files achieving full parity with the `uikits.tech` v2.2.0 specification.
- Dual-mode Light (`#ffffff` canvas, `#f4f2f0` warm stone, `#0c0a08` ink, `#d9f018` acid-lime primary with `#0c0a08` AAA ink, `#1a1919` charcoal secondary pills) and Dark (`#0e0e0d` canvas, `#181816` surface, `#f5f4f1` ink, `#e4f222` acid-lime primary with `#0c0a08` AAA ink) token architecture in `tokens.css`.
- 74 W3C DTCG leaf tokens in `tokens/tokens.json`, full Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 21 dual-mode Light/Dark variables in `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`).
- 5 compositor-only motion profiles (`ledger-row-snap`, `policy-bar-fill`, `card-metallic-tilt`, `sheet-crisp-reveal`, `approval-check-pop`) with `html.js-ready` no-JS visibility safety, `[data-offscreen="true"]` ambient pause, and `@media (prefers-reduced-motion: reduce)` compliance.
- 7 CSS-variable-driven TypeScript/React templates (`TreasuryAppShell.tsx`, `SpendPolicyLedger.tsx`, `VirtualCardWidget.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) built exclusively with `@phosphor-icons/react` and strict TypeScript.
- Complete 11-screen architectural blueprints (`APP_PATTERNS.md`), WCAG 2.2 AA/AAA contrast audit (`ACCESSIBILITY.md`), 5-series colorblind-safe treasury chart grammar (`DATA_VIZ.md`), 6 palette-locked image prompt templates (`ASSETS.md`), voice and tabular formatting standards (`CONTENT.md`), automated agent evals (`EVALS.md`), and pre-flight verification gate (`CHECKLIST.md`).
