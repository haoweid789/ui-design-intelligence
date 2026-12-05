# Changelog — Letterpress (`uikit-letterpress`)

## [2.2.0] — 2026-12-04

### Added
- Complete 27-file commercial v2.2.0 UI Skill Pack (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`).
- Full W3C DTCG token specification (`tokens/tokens.json`), Tailwind CSS v4 `@theme` bridge (`tokens/tailwind.css`), and dual-mode `Light` / `Dark` variable export (`tokens/figma-variables.json`, `schemaVersion: "1.0.0"`).
- Dual-mode `tokens.css` pairing warm rag paper (`#fbf8f1`), rotating pastel stationery stocks (mint, lilac, peach, sky), yellow marker highlights (`#fde047` with `#1f1d1a` dark ink), and cobalt actions (`#1d4ed8`) with an Evening Folio dark mode (`#151412` canvas, `#5b3e82` evening plum marker wash, `#60a5fa` cobalt).
- 7 strictly typed, zero-hardcoded-hex TSX templates built on `@phosphor-icons/react`: `EditorialDocShell.tsx`, `HighlightLetterCard.tsx`, `ProjectCheckinFeed.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.
- Built-in accessibility guards: WCAG 2.2 AA/AAA contrast pairings, `prefers-reduced-motion: reduce`, `scripting: none` visibility, `forced-colors: active` high-contrast mapping, and offscreen ambient animation pausing.
