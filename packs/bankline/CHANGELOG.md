# Changelog — Bankline (`uikit-bankline`)

## [2.2.0] — 2026-12-04

### Added
- Complete 27-file commercial UI Skill Pack for institutional consumer banking (`uikit-bankline`).
- Dual-mode Light (`#ffffff` / `#f3f6fa` / `#0f1c2e` / `#0b5ed7` / `#0f7b4c`) and Dark (`#0b111c` / `#131c2e` / `#f1f5f9` / `#60a5fa` / `#34d399`) token bridge in `tokens.css`, `tokens/tokens.json` (69 W3C DTCG leaves), `tokens/tailwind.css`, and `tokens/figma-variables.json` (22 dual-mode variables).
- Strict two-color banking action system separating Trust Blue navigation/transfer CTAs from Account-Opening Forest Green deposit-commit CTAs.
- 7 strictly typed, 100% CSS-variable-first TypeScript starter templates (`BankingPortalShell.tsx`, `AccountBalancesDeck.tsx`, `QuickTransferFormCard.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) using `@phosphor-icons/react`.
- 5 compositor-only motion primitives (`balance-count-settle`, `card-hover-elevate`, `transfer-confirm-pop`, `tab-bar-glide`, `alert-slide-in`) with offscreen pause and `prefers-reduced-motion` safety.
- Full WCAG 2.2 AA/AAA contrast audits, 11-screen consumer banking pattern specifications, precision SVG rules, and automated CLI `lint.json` checks.
