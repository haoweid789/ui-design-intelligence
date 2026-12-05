# Aperture — Generative Cinema (`uikit-aperture` v2.2.0)

Midnight-indigo generative media studio design system crafted for AI image & video creation workspaces, editorial film-festival showreels, `JetBrains Mono` prompt parameter decks, interactive storyboard timeline rails, and render-queue telemetry dashboards.

Features midnight-indigo `#0a0c14` screening canvases, `#131726` control decks, `#f5f7ff` starlight ink, soft periwinkle-indigo `#818cf8` primary fills (`#0a0c14` ink), cinema rose `#f472b6` highlights, translucent color-coded glass pills, editorial paper Light mode (`#fafafa` / `#ffffff` / `#11131a` / `#4f46e5`), 5 compositor-only `@keyframes`, W3C DTCG tokens, CSS v4 `@theme`, design variables JSON, and **7 CSS-variable-first React/TSX templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add aperture --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn CLI Registry
```bash
npx shadcn@latest add https://uikits.tech/r/aperture.json
```

### 3. Via MCP Server (`uikits-md`)
Ask your coding agent to invoke:
- `get_ui_kit_skill({ id: "aperture" })` — loads `SKILL.md` execution protocol
- `get_ui_kit_file({ id: "aperture", file: "tokens.css" })` — retrieves dual-mode tokens & cinema keyframes
- `run_ui_check({ kit: "aperture", dir: "." })` — runs the automated anti-vibecode gate

---

## Dual-Mode Color Palette

| Role | Semantic Token | Theater Dark (Default) | Editorial Paper Light |
| :--- | :--- | :--- | :--- |
| **Canvas Ground** | `--background` | `#0a0c14` | `#fafafa` |
| **Workspace Deck** | `--app-bg` | `#0e111d` | `#f2f4f8` |
| **Control Surface** | `--surface` / `--card` | `#131726` | `#ffffff` |
| **Primary Ink** | `--foreground` | `#f5f7ff` | `#11131a` |
| **Muted Metadata** | `--muted-foreground` | `#9aa4c2` | `#4e566e` |
| **Primary Accent** | `--primary` / `--ap-indigo` | `#818cf8` (ink `#0a0c14`) | `#4f46e5` (ink `#ffffff`) |
| **Cinema Highlight** | `--ap-rose` / `--chart-2` | `#f472b6` | `#be185d` |
| **Render Complete** | `--ap-emerald` / `--chart-3` | `#34d399` | `#047857` |
| **Queue Warning** | `--ap-amber` / `--chart-4` | `#fbbf24` | `#b45309` |
| **Motion Pass Sky** | `--ap-sky` / `--chart-5` | `#38bdf8` | `#0369a1` |

---

## Quick Setup

1. **Stack**: React 18+/19+, Next.js 14+/16+ (App Router), CSS v4 `@theme`, TypeScript 5+.
2. **Fonts**: Load `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx`.
3. **Tokens**: Import `tokens.css` (and optionally `tokens/tailwind.css`) in `src/app/globals.css`.
4. **Verify**: Run `npx uikits-md check aperture --dir .` before shipping.

---

## Complete 27-File Pack Inventory

| # | File | Purpose |
| :---: | :--- | :--- |
| 1 | `SKILL.md` | Master v2.2.0 execution protocol, 12 mandatory rules, task routing, and blueprints |
| 2 | `README.md` | Pack overview, CLI + shadcn installation, palette matrix, and 27-file table |
| 3 | `LICENSE.md` | MIT License for `uikits.tech` and commercial deployment terms |
| 4 | `NOTICE.md` | Independent brand-safe provenance and IP hygiene notice |
| 5 | `CHANGELOG.md` | Commercial v2.2.0 release notes |
| 6 | `DESIGN.md` | Light/Dark WCAG AA/AAA color tables, typography scale, surfaces, shadows, Do/Don't |
| 7 | `MOTION.md` | Cinema bezier physics, durations, stagger matrix, 5 `@keyframes`, offscreen pause |
| 8 | `APP_PATTERNS.md` | 11 full screens (Landing, Workspace, Queue, Detail, Settings, Docs, Pricing, Auth, Form, States, Footer) |
| 9 | `ASSETS.md` | `@phosphor-icons/react` icon rules, procedural SVG/Canvas guide, 6 palette-locked image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard shortcut map, skip link, focus rings, forced-colors |
| 11 | `CONTENT.md` | Editorial cinema voice, microcopy, `tabular-nums` timecodes, empty & error states |
| 12 | `DATA_VIZ.md` | 5-series `--chart-1..5`, colorblind-safe patterns, sparklines, and telemetry tables |
| 13 | `EVALS.md` | 100-point rubric and 6 automated & visual agent assertions |
| 14 | `CHECKLIST.md` | Binary pre-flight QA gate and Playwright verification snippet |
| 15 | `tokens.css` | Dual-mode Light/Dark `--ap-*` + semantic CSS tokens, helpers, and 5 `@keyframes` |
| 16 | `tokens/tokens.json` | W3C DTCG JSON containing 72 typed leaf `$value` tokens |
| 17 | `tokens/tailwind.css` | CSS v4 `@theme` semantic bridge for colors, fonts, radii, and cinema easing |
| 18 | `tokens/figma-variables.json` | Design Variables JSON (`schemaVersion: 1.0.0`, Light & Dark modes, 21 typed variables) |
| 19 | `lint.json` | Anti-vibecode lint rules (`rounded`, required tokens, banned classes, icon enforcement) |
| 20 | `meta.json` | Registry manifest with palette, typography, motion profile, and exact 27 UTF-8 files |
| 21 | `templates/CinemaStudioShell.tsx` | Responsive screening studio shell with skip link, translucent topbar, sidebar rail, theme toggle |
| 22 | `templates/StoryboardTimelineRail.tsx` | Interactive multi-clip storyboard rail with play/pause, keyboard scrubbing, cinema-rose playhead |
| 23 | `templates/PromptParameterDeck.tsx` | Monospace prompt deck with aspect presets, CFG slider, seed lock/shuffle, camera motion selector |
| 24 | `templates/CommandPalette.tsx` | Accessible `⌘ K` dialog with live filter, arrow navigation, and two-stage `Escape` |
| 25 | `templates/StatusBadge.tsx` | Glass render `StatusBadge` (`rendered`, `synthesizing`, `queued`, `failed`, `motion`, `neutral`) + `RenderMetricTile` |
| 26 | `templates/ScrollReveal.tsx` | Viewport-checked, `html.js-ready`, reduced-motion & No-JS safe progressive reveal wrapper |
| 27 | `templates/Sparkline.tsx` | Multi-series SVG GPU/frame telemetry sparkline with `aria-label` and `sr-only` summary table |
