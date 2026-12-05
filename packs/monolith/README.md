# Monolith — Stark Cloud (`uikit-monolith` v2.2.0)

Stark monochrome design system for cloud deployment consoles, CI/CD pipelines, streaming build logs, and architectural developer platforms. Engineered around `#fafafa` / `#000000` high-contrast duality, `1px` orthogonal blueprint grids, `Geist` + `Geist Mono` typography, semantic-only status telemetry, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 7 CSS-variable-first React/TSX templates.

## Installation

### Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add monolith --platform all --out .
```

### Via `shadcn` CLI
```bash
npx shadcn@latest add https://uikits.tech/r/monolith.json
```

### Via MCP Server (`@uikits-md/mcp`)
Invoke these MCP tools directly from your coding agent:
- `get_ui_kit_skill({ id: "monolith" })` — loads `SKILL.md` execution protocol
- `get_ui_kit_file({ id: "monolith", file: "tokens.css" })` — fetches any spec, token file, or template
- `run_ui_check({ kit: "monolith", dir: "." })` — runs the automated anti-vibecode gate

### Peer Dependencies
```bash
npm install @phosphor-icons/react
```

## Palette Overview (Light & Dark)

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--background` | `#fafafa` | `#000000` |
| **Card / Surface** | `--card`, `--surface` | `#ffffff` | `#0a0a0a` |
| **Primary Ink** | `--foreground` | `#171717` | `#ededed` |
| **Hairline Border** | `--border` | `#eaeaea` | `#262626` |
| **Edge Focus Accent** | `--accent` | `#0070f3` | `#3291ff` |
| **Ready Highlight** | `--success`, `--chart-3` | `#50e3c2` | `#50e3c2` |
| **Building Amber** | `--warning`, `--chart-4` | `#f5a623` | `#f5a623` |
| **Error Red** | `--destructive`, `--chart-5` | `#ee0000` | `#ff4545` |

## Package Contents (27 Files)

- **Execution & Specs**: `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `CHANGELOG.md`, `LICENSE.md`, `NOTICE.md`
- **Tokens & Governance**: `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json`
- **7 Drop-In Templates (`templates/`)**:
  1. `BlueprintGridHero.tsx` — Orthogonal 4-column blueprint hero with `+` crosshairs & hatched band
  2. `DeploymentShell.tsx` — Monochrome project breadcrumb shell, skip link, and tab rail
  3. `CommandPalette.tsx` — Stark `Cmd+K` / `Ctrl+K` deployment, project, and action jump menu
  4. `BuildLogStream.tsx` — Streaming `Geist Mono` terminal log viewer with `moLogLineIn` & copy feedback
  5. `DeployStatusPill.tsx` — Semantic `Ready`, `Building` (`moPulseDot`), and `Error` status pill
  6. `Sparkline.tsx` — Accessible SVG telemetry sparkline with `sr-only` data summary table
  7. `ScrollReveal.tsx` — Mount-viewport-checked, reduced-motion-safe architectural scroll reveal

## Quick Setup

1. Load `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) in `src/app/layout.tsx`.
2. Import `tokens.css` and `tokens/tailwind.css` in `src/app/globals.css` right after `@import "tailwindcss";`.
3. Copy needed templates from `templates/` into `src/components/uikit-monolith/`.
4. Verify with `npx uikits-md check monolith --dir .` before shipping.
