# Solis — Biometric Wellness (`uikit-solis` v2.2.0)

Commercial-grade personal biometric wellness, sleep-recovery, and editorial health UI Skill Pack pairing warm cream-parchment canvases (`#f7f1e8`), crisp `#ffffff` reading cards, espresso ink (`#2f241f`), `Instrument Serif` regular-weight display headings, earth clay (`#6b443d`), ochre (`#bc924c`), and deep botanical forest (`#224228`) surfaces, a single decisive cobalt primary CTA (`#2a72de`), live animated SVG recovery rings, interactive nocturnal sleep-stage hypnograms, dual Light & Espresso-Night Dark semantic tokens, W3C DTCG JSON, Tailwind CSS v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first TypeScript/React templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add solis --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/solis.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the Solis skill package:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "solis" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Espresso-Night Dark (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Parchment Canvas** | `--background` | `#f7f1e8` | `#141210` |
| **Secondary Band** | `--app-bg` | `#efe6db` | `#191613` |
| **Editorial Card** | `--surface` / `--card` | `#ffffff` | `#1e1b18` |
| **Primary Ink** | `--foreground` | `#2f241f` (13.43:1 AAA) | `#f5efe6` (16.35:1 AAA) |
| **Stone Metadata** | `--muted-foreground` | `#5d554d` (6.51:1 AA) | `#aca398` (7.52:1 AAA) |
| **Decisive Cobalt CTA** | `--primary` / `--accent` | `#2a72de` (`#ffffff` ink) | `#5c9dff` (`#141210` ink) |
| **Botanical Forest** | `--highlight` | `#224228` (`#f5efe6` ink) | `#2f5a38` (`#f5efe6` ink) |
| **Earth Ochre** | `--sl-ochre` | `#bc924c` (`#7c5514` text) | `#e0b56a` |
| **Terracotta Clay** | `--sl-clay` | `#6b443d` | `#c9887b` |
| **Validation Alert** | `--destructive` | `#c93722` (`#ffffff` ink) | `#f47a69` (`#141210` ink) |
| **Parchment Hairline** | `--border` | `#dfd6c9` | `rgba(245, 239, 230, 0.14)` |

- **Typography**: `Instrument Serif` (`--font-display`, regular `400`, tight tracking) paired with `Inter` (`--font-sans`) for calm reading and `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for scores, HRV, heart rate, and sleep durations.
- **Geometry**: Soft rounded `1rem` (`16px`) cards (`geometry: "rounded"` in `lint.json`), `0.75rem` (`12px`) form fields, `1.5rem` (`24px`) botanical bands, and `9999px` full-pill buttons and chips.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Manifests (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/WellnessAppShell.tsx`, `templates/BiometricScoreRing.tsx`, `templates/SleepStagesPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Instrument_Serif`, `Inter`, and `JetBrains_Mono` via `next/font/google` in `src/app/layout.tsx` and attach `.sl-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Assemble readiness hubs, sleep architecture views, and editorial wellness landings with `templates/*.tsx` using semantic `var(--...)` custom properties exclusively.
4. Run `npx uikits-md check solis --dir .` and `npx tsc --noEmit` to verify zero token, radius, or type errors before release.
