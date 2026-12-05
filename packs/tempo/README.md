# Tempo — Audio Studio (`uikit-tempo` v2.2.0)

Commercial-grade dark listening-room streaming and AI audio studio UI Skill Pack pairing near-black `#101012` listening rooms and `#18181c` studio decks with `#1ed760` playback voltage (`#07140b` AAA ink), pill transport controls, album-art ambient glow, procedural `<canvas>` frequency spectrum visualizer, interactive track queues, dual Dark & Light CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, design-tool variable exports (`tokens/figma-variables.json`), and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md@latest add tempo --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/tempo.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then request the complete Tempo skill bundle:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "tempo" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Mode (Default) | Light Mode (`.light`) |
| :--- | :--- | :--- | :--- |
| **Listening-Room Canvas** | `--background` | `#101012` | `#f8f9fa` |
| **Recessed Studio Frame** | `--app-bg` | `#09090b` | `#f1f3f5` |
| **Elevated Deck / Card** | `--surface` / `--card` | `#18181c` | `#ffffff` |
| **Interactive Hover** | `--tm-surface-hover` | `#24242b` | `#ebeff2` |
| **Active Selection** | `--highlight` | `#2a2a32` | `#e2e7ec` |
| **Primary Ink** | `--foreground` | `#f5f5f7` | `#111315` |
| **Secondary Metadata** | `--muted-foreground` | `#a1a1aa` | `#525866` |
| **Playback Voltage** | `--primary` / `--accent` | `#1ed760` (`#07140b` ink) | `#128a3d` (`#ffffff` ink) |
| **Vocal / Spatial Bus** | `--info` / `--tm-sky` | `#38bdf8` | `#0369a1` |
| **Headroom Warning** | `--warning` | `#f59e0b` | `#b45309` |
| **Clipping / Error** | `--destructive` | `#f87171` | `#dc2626` |
| **Structural Hairline** | `--border` | `rgba(245, 245, 247, 0.10)` | `rgba(17, 19, 21, 0.11)` |

- **Typography**: `Plus Jakarta Sans` (`--font-sans`, `--font-display`) paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for timecodes, BPM, LUFS loudness, bitrates, and queue numbers).
- **Geometry**: Rounded `0.75rem` (`12px`) default deck and card radius (`geometry: "rounded"` in `lint.json`), `8px` queue rows/inputs, and `9999px` pill CTAs and circular play orbs.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ListeningRoomShell.tsx`, `templates/AudioWaveformCanvas.tsx`, `templates/TrackQueueTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and attach `.tm-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose listening rooms, stem workspaces, and streaming catalogs with `templates/*.tsx` and semantic `var(--...)` tokens for automatic Dark ↔ Light parity.
4. Run `npx uikits-md check tempo --dir .` and `npx tsc --noEmit` before shipping.
