# Apex — Aerospace & Mobility (`uikit-apex` v2.2.0)

Commercial-grade aerospace launch showcase, performance electric mobility configurator, and orbital flight telemetry UI Skill Pack. Built on cinema-black `#050507` grounds, austere `#101116` telemetry modules, razor `0px` corner geometry, condensed uppercase `Barlow Condensed` display typography, hairline `1px` ghost buttons with upward fill-sweep inversion, sparse motorsport crimson (`#e11d2e`) voltage, animated SVG/Canvas trajectory telemetry, and full Daylight Hangar Light Mode (`#f7f8fa` / `#ffffff` / `#c81626`) parity.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add apex --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/apex.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding assistant, then load the Apex skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "apex" }
}
```

---

## Core Dual-Mode Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Cinema / Hangar Canvas** | `--background` | `#050507` | `#f7f8fa` |
| **Shell Backdrop** | `--app-bg` | `#020204` | `#eef0f4` |
| **Telemetry Module / Sheet** | `--surface` / `--card` | `#101116` | `#ffffff` |
| **Elevated Drawer / Popover** | `--popover` / `--secondary` | `#181a22` | `#f0f2f5` |
| **Primary Ink** | `--foreground` | `#f7f8fa` (`19.16:1`) | `#090a0d` (`18.63:1`) |
| **Muted Telemetry Ink** | `--muted-foreground` | `#939aa8` (`7.20:1`) | `#505664` (`7.35:1`) |
| **Motorsport Crimson CTA** | `--primary` / `--accent` | `#e11d2e` (`#ffffff` ink, `4.75:1`) | `#c81626` (`#ffffff` ink, `5.84:1`) |
| **Crimson Inline Alert** | `--ax-crimson-text` | `#ff4d5a` (`5.80:1`) | `#c81626` (`5.84:1`) |
| **Ghost Button Highlight** | `--highlight` / `--focus-ring` | `#ffffff` (`20.36:1` inverted) | `#090a0d` (`19.80:1` inverted) |
| **Nominal GO Green** | `--success` | `#22c55e` (`8.27:1`) | `#15803d` (`5.02:1`) |
| **Range HOLD Amber** | `--warning` | `#f59e0b` (`8.78:1`) | `#b45309` (`5.02:1`) |
| **Structural Hairline** | `--border` | `rgba(247, 248, 250, 0.14)` | `rgba(9, 10, 13, 0.14)` |

- **Typography**: `Barlow Condensed` (`700` uppercase display with tight `0.94–1.02` leading), `Inter` (engineering prose & specs), and `JetBrains Mono` (uppercase ghost CTA labels, mission clocks, and strict `tabular-nums` telemetry).
- **Geometry**: Razor `0px` default corners (`geometry: "sharp"`, `maxCornerRadiusRem: 0.125` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 77 leaf tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 dual-mode variables), `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/MissionShowcaseShell.tsx`, `templates/TelemetrySpecConfigurator.tsx`, `templates/OrbitalTrajectoryCanvas.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Barlow_Condensed` (`--font-barlow-condensed`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and apply `.ax-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` directly after `@import "tailwindcss";` in `src/app/globals.css`.
3. Assemble launch showcases, vehicle configurators, and flight telemetry consoles with `templates/*.tsx` and semantic `var(--...)` variables.
4. Run `npx uikits-md check apex --dir .` and `npx tsc --noEmit` prior to shipping.
