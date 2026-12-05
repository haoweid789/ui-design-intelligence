# Changelog — Console01 — Y2K Chrome Web

## [2.2.0] — 2026-12-04

### Added
- Complete commercial v2.2.0 UI Skill Pack (`27` UTF-8 files) engineered around Y2K 2001 brushed-periwinkle metal bevel plates (`#23283d`), halftone carbon-indigo grounds (`#151724`), glowing amber LED primaries (`#f59e0b` with `#120d00` dark ink at `9.9:1 AAA`), and a Brushed-Chrome Light mode companion (`#dce1f2`).
- Dual-Mode token architecture across `tokens.css`, W3C DTCG `tokens/tokens.json` (67 leaf tokens), Tailwind v4 `tokens/tailwind.css`, and `tokens/figma-variables.json` (20 variables across Light & Dark modes).
- 7 CSS-variable-first TypeScript starter templates using `@phosphor-icons/react`:
  - `ChromePortalShell.tsx`
  - `BevelCartridgeGrid.tsx`
  - `CircuitStatusHud.tsx`
  - `CommandPalette.tsx`
  - `StatusBadge.tsx`
  - `ScrollReveal.tsx`
  - `Sparkline.tsx`
- 5 registered Y2K hardware motion primitives (`bevel-press-detent`, `amber-led-blink`, `circuit-trace-flow`, `cartridge-slot-slide`, `marquee-pixel-scroll`) with offscreen animation pausing, `prefers-reduced-motion`, and No-JS visibility guarantees.
- Precision PCB Circuit HUD Hero specification with zero-collision opaque `rx="4"` hardware pills, WCAG 2.2 AA/AAA contrast audits, 11 screen blueprints (`APP_PATTERNS.md`), and agent evaluation gates (`EVALS.md`).
