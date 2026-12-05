# Beacon — Glass Launcher (`uikit-beacon` v2.2.0)

Frosted obsidian design system crafted for keyboard-first command launchers, extension marketplaces, hotkey consoles, telemetry dashboards, and atmospheric desktop utility landing pages.

Features pitch obsidian `#07080a` surfaces, diagonal crimson `#ff6363` optical beams, specular-edged `.bc-glass` panels, tactile `.bc-kbd` physical keycaps, full Dark & Light dual-mode semantic CSS parity, compositor-only `@keyframes` (`bcLauncherPop`, `bcBeamPulse`, `bcKeycapSnap`, `bcSkeletonPulse`), W3C DTCG tokens, Tailwind v4 `@theme`, Figma Variables JSON, and **7 CSS-variable-first React/TSX templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md add beacon --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn CLI Registry
```bash
npx shadcn@latest add https://uikits.tech/r/beacon.json
```

### 3. Via MCP Server (`uikits-md`)
Ask your coding agent to invoke:
- `get_ui_kit_skill({ id: "beacon" })` — loads `SKILL.md` execution protocol
- `get_ui_kit_file({ id: "beacon", file: "tokens.css" })` — retrieves dual-mode tokens & keyframes
- `run_ui_check({ kit: "beacon", dir: "." })` — runs the automated anti-vibecode gate

---

## Dual-Mode Color Palette

| Role | Semantic Token | Obsidian Dark (Default) | Alabaster Light |
| :--- | :--- | :--- | :--- |
| **Canvas Ground** | `--background` | `#07080a` | `#f8f8fa` |
| **App Workspace** | `--app-bg` | `#0b0c10` | `#f1f2f5` |
| **Elevated Surface** | `--surface` / `--card` | `#111215` | `#ffffff` |
| **Primary Ink** | `--foreground` | `#ffffff` | `#111215` |
| **Muted Metadata** | `--muted-foreground` | `#a1a1aa` | `#52525b` |
| **Crimson Accent** | `--primary` / `--accent` | `#ff6363` | `#e11d48` |
| **Utility Sky** | `--chart-2` / `--bc-blue` | `#58a6ff` | `#0284c7` |
| **Verified Mint** | `--chart-3` / `--bc-mint` | `#59d499` | `#059669` |
| **Telemetry Amber** | `--chart-4` / `--bc-amber` | `#f59e0b` | `#d97706` |

---

## Quick Setup

1. **Stack**: React 18+/19+, Next.js 14+/16+ (App Router), Tailwind CSS v4, TypeScript 5+.
2. **Fonts**: Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx`.
3. **Tokens**: Import `tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
4. **Verify**: Run `npx uikits-md check beacon --dir .` before shipping.

---

## Pack Contents & Drop-In Templates

| File / Directory | Purpose |
| :--- | :--- |
| `SKILL.md`, `DESIGN.md`, `MOTION.md` | Master protocol, dual-mode color/type system, and compositor motion contracts |
| `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md` | 11 full-stack app blueprints, 6 brand-locked image prompts, and QA gate |
| `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md` | WCAG 2.2 AA contract, chart palette, voice guide, and 100-point eval rubric |
| `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json` | CSS tokens + `@keyframes`, W3C DTCG JSON, Tailwind v4 `@theme`, Figma Variables |
| `templates/GlassLauncher.tsx` | Split command palette with live search, category chips, keyboard nav & inspector |
| `templates/ExtensionCard.tsx` | Frosted extension tile with interactive `Install` ↔ `Installed` state |
| `templates/StatusBadge.tsx` | Glass extension/hotkey `StatusBadge` + `TelemetryCard` KPI tile |
| `templates/HotkeyChord.tsx` | Tactile physical keycap chord with `.bc-keycap-snap` press feedback |
| `templates/ProPricingGlass.tsx` | Free vs Pro frosted pricing cards with interactive AI add-on toggle |
| `templates/Sparkline.tsx` | Multi-tone SVG telemetry sparkline with `sr-only` data summary table |
| `templates/ScrollReveal.tsx` | Viewport-checked, reduced-motion & No-JS safe progressive reveal wrapper |
