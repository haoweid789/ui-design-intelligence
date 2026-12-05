# Cipher — Developer API Craft (`uikit-cipher` v2.2.0)

Commercial-grade pitch-black developer API UI Skill Pack pairing monumental `Newsreader` editorial serif headlines, `"ss01", "ss04", "ss05", "ss11"` OpenType `Inter` UI prose, and `JetBrains Mono tabular-nums` HTTP telemetry with metallic silver top-edge hairlines (`.cp-card-sheen`), cyan-ice washes, full Dark & Light semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add cipher --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/cipher.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then fetch the complete skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "cipher" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Dark Default | Light Mode (`[data-theme="light"]`) |
| :--- | :--- | :--- | :--- |
| **Primary Canvas** | `--background` | `#000000` | `#fafafa` |
| **App Workspace / Code Pane** | `--app-bg` / `--cp-surface-deep` | `#0a0a0c` | `#f4f4f5` |
| **Elevated Card / Surface** | `--card` / `--surface` | `#141517` | `#ffffff` |
| **Overlay / Command Palette** | `--popover` | `#18191c` | `#ffffff` |
| **Primary Ink** | `--foreground` | `#f0f0f0` | `#09090b` |
| **Muted Metadata** | `--muted-foreground` | `#a1a4a5` | `#52525b` |
| **Developer CTA Accent** | `--accent` / `--primary` | `#38bdf8` | `#0284c7` |
| **HTTP 2xx Delivered** | `--success` | `#34d399` | `#059669` |
| **Retry / Pending Warning** | `--warning` | `#fbbf24` | `#b45309` |
| **HTTP 4xx/5xx Bounce Error** | `--destructive` | `#ff6465` | `#dc2626` |

- **Typography**: `Inter` (`--font-sans`), `Newsreader` (`--font-display`), `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- **Geometry**: Engineered rounded `0.5rem` (`8px`) default radius (`--radius-sm: 6px`, `--radius: 8px`, `--radius-lg: 12px`; `geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ApiConsoleShell.tsx`, `templates/SdkEmailTester.tsx`, `templates/WebhookDeliveryTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter`, `Newsreader`, and `JetBrains_Mono` in `src/app/layout.tsx`, attach their CSS variables to `<html>`, and apply `.cp-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose console and landing views with `templates/*.tsx` using semantic `var(--...)` classes so Dark default and `[data-theme="light"]` / `.light` switch cleanly.
4. Run `npx uikits-md check cipher --dir .` and `npx tsc --noEmit` before shipping.
