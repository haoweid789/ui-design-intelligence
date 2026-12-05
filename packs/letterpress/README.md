# Letterpress — Editorial Docs (`uikit-letterpress` v2.2.0)

Expressive single-page editorial letter and pastel document studio pairing warm `Instrument Serif` headlines, crisp white sheets over cream rag paper (`#fbf8f1`), rotating pastel stationery tints, hard-edged yellow highlighter washes (`#fde047`), and single-hue cobalt (`#1d4ed8`) actions.

## Quick Install

### Via `uikits-md` CLI
```bash
npx uikits-md add letterpress
npx uikits-md check letterpress --dir .
```

### Via `shadcn` Registry
```bash
npx shadcn@latest add https://uikits.tech/r/letterpress.json
```

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Pack Contents (27 UTF-8 Files)

| File | Role |
| :--- | :--- |
| `SKILL.md` | Master agent execution protocol, task routing, 12-point contract |
| `README.md` | Overview, CLI & registry installation, file manifest |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Release history (`v2.2.0`) |
| `DESIGN.md` | Light & Dark WCAG 2.2 AA/AAA token matrix, typography, elevation, Hero Card spec |
| `MOTION.md` | Marker sweep, page settle, signature trace, offscreen pause, reduced motion |
| `APP_PATTERNS.md` | 11 full-screen blueprints (Landing, Letters, Archive, Detail, Settings, Docs, Pricing, Auth, Editor, States, Footer) |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart mandate, 6 brand-locked image prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard choreography, focus & forced-colors |
| `CONTENT.md` | Plain-spoken editorial voice, microcopy, dates, empty & error states |
| `DATA_VIZ.md` | 5-series semantic chart tokens (`--chart-1..5`), accessible sparklines & tables |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight implementation gate |
| `tokens.css` | Light & Evening Dark tokens, pastel stationery stocks, semantic bridge, keyframes |
| `tokens/tokens.json` | W3C DTCG design tokens (60+ leaf `$value` entries) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Schema v1.0.0 dual-mode (`Light`, `Dark`) design variables |
| `lint.json` | Anti-vibecode geometry, token, gradient, and icon lint rules |
| `meta.json` | Pack registry metadata, palette, typography, and 27-file manifest |
| `templates/EditorialDocShell.tsx` | Responsive editorial document shell with pastel stock selector & sidebar drawer |
| `templates/HighlightLetterCard.tsx` | Flagship editorial letter sheet with animated marker wash & SVG signature trace |
| `templates/ProjectCheckinFeed.tsx` | Rotating pastel async team check-in stream with live reply composer |
| `templates/CommandPalette.tsx` | Keyboard-first `Cmd/Ctrl+K` letter & archive command palette |
| `templates/StatusBadge.tsx` | Semantic status pill (`published`, `highlighted`, `draft`, `archived`, `alert`) |
| `templates/ScrollReveal.tsx` | Progressive `.js-ready` visible-by-default paper settle reveal |
| `templates/Sparkline.tsx` | Semantic token SVG sparkline paired with `sr-only` accessible data table |

## Verification

```bash
npx uikits-md check letterpress --dir .
```
