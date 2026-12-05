# Changelog

## [2.2.0] - 2026-12-04

### Added
- Initial commercial v2.2.0 release of **Vault — Crypto Exchange** (`uikit-vault`) with 27 UTF-8 files achieving complete parity with the `uikits.tech` v2.2.0 specification.
- Dual-mode Dark default (`#0b0e11` slate-black canvas, `#161a1e` terminal modules, `#2b3139` hairlines, `#eaecef` ink, `#848e9c` muted metadata, `#f0b90b` bullion-gold actions with `#0b0e11` AAA dark ink, `#0ecb81` bid-green and `#f6465d` ask-red depth semantics) and Light transactional mode (`#fafafa` canvas, `#ffffff` module cards, `#1e2329` ink, `#c99400` accessible bullion accent, `#057a4b` bid, `#c92a42` ask) in `tokens.css`.
- 76 W3C DTCG leaf tokens in `tokens/tokens.json`, complete Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 21 dual-mode Light/Dark variables in `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`).
- 5 compositor-only motion profiles (`depth-bar-scale`, `price-tick-flash`, `order-fill-toast`, `book-row-snap`, `ticket-tab-shift`) with `html.js-ready` no-JS visibility safety, `[data-offscreen="true"]` ambient pause, and `@media (prefers-reduced-motion: reduce)` compliance.
- 7 CSS-variable-driven TypeScript/React templates (`ExchangeTerminalShell.tsx`, `OrderBookDepthPanel.tsx`, `SpotTradeTicket.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) built exclusively with `@phosphor-icons/react` and strict TypeScript.
- Complete 11-screen architectural blueprints (`APP_PATTERNS.md`), WCAG 2.2 AA/AAA contrast audit (`ACCESSIBILITY.md`), 5-series exchange data-visualization spec (`DATA_VIZ.md`), 6 palette-locked image prompt templates (`ASSETS.md`), trading-desk voice and tabular formatting standards (`CONTENT.md`), 6 automated agent eval assertions (`EVALS.md`), and pre-flight verification gate (`CHECKLIST.md`).
