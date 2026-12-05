# Changelog — Monograph — Plain-Text DB

## [2.2.0] — 2026-12-04

### Added
- Complete 27-file commercial UI Skill Pack for plain-text database manuals and schema branching consoles.
- Dual-mode `tokens.css` (Light Manual `#ffffff` / `#f5f5f4` / `#111111` / `#c2410c` and Dark Terminal `#101010` / `#191919` / `#f0f0ee` / `#fb923c`) with WCAG 2.2 AA/AAA contrast ratios.
- W3C DTCG `tokens/tokens.json` (`65` leaf tokens), Tailwind CSS v4 `tokens/tailwind.css`, and 20-variable Light/Dark `tokens/figma-variables.json`.
- 7 strict-TypeScript, CSS-variable-first starter templates (`ManualInfraShell`, `AsciiTopologyCard`, `BranchSchemaDiffTable`, `CommandPalette`, `StatusBadge`, `ScrollReveal`, `Sparkline`) using `@phosphor-icons/react` exclusively.
- 5 compositor-only mechanical motion primitives (`rule-draw-horizontal`, `ascii-line-fade`, `spec-row-snap`, `cursor-block-blink`, `tab-underline-shift`) with `[data-offscreen="true"]` pausing, `prefers-reduced-motion: reduce`, and `@media (scripting: none)` visibility guarantees.
- `lint.json` enforcing strict `0px` sharp geometry (`maxCornerRadiusRem: 0.125`), zero vibecode gradients, and zero placeholder media.
