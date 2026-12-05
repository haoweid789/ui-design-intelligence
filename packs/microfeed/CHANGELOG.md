# Changelog — Microfeed — Social Stream

## [2.2.0] — 2026-12-04

### Added
- Complete 27-file commercial UI Skill Pack for monochrome social streams and text-first community apps.
- Dual-mode `tokens.css` supporting Light (`#ffffff` / `#fafafa` / `#0a0a0a` / `#2563eb`) and Dark (`#101010` / `#181818` / `#f5f5f5` / `#60a5fa`) palettes with WCAG 2.2 AA/AAA contrast ratios.
- W3C DTCG `tokens/tokens.json` (71 leaf `$value` tokens), Tailwind v4 `tokens/tailwind.css` `@theme` bridge, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, 20 dual-mode variables).
- Seven CSS-variable-first TypeScript templates (`SocialStreamShell.tsx`, `HairlinePostFeed.tsx`, `ReplyComposerModal.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) built exclusively with `@phosphor-icons/react`.
- Five signature compositor-only motion profiles (`like-heart-pop`, `post-row-insert`, `repost-spin-snap`, `composer-sheet-rise`, `tab-underline-glide`) with `prefers-reduced-motion`, `[data-offscreen="true"]`, and `@media (scripting: none)` safety guards.
- Full 11-screen application pattern guide (`APP_PATTERNS.md`), accessibility audit (`ACCESSIBILITY.md`), data visualization guide (`DATA_VIZ.md`), automated eval suite (`EVALS.md`), and pre-flight verification checklist (`CHECKLIST.md`).
