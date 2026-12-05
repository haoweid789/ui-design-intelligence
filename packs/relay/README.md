# Relay — AI Chatbot & Support (`uikit-relay` v2.2.0)

Commercial-grade omnichannel AI chatbot and customer support UI Skill Pack built for live 3-pane support inboxes, AI copilot draft composers, knowledge-base grounding consoles, and SLA telemetry dashboards. Ships with crisp `#ffffff`/`#fcfcfd` cards, `#030d26` midnight ticket strips, `#0d66e9` electric support blue pills, full dual-mode Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add relay --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/relay.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then load the full skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "relay" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#ffffff` | `#0b1120` |
| **App Workspace** | `--app-bg` | `#f7f9fc` | `#080d1a` |
| **Inbox Surface / Card** | `--surface` / `--card` | `#fcfcfd` / `#ffffff` | `#131b2e` |
| **Sky Secondary Wash** | `--secondary` / `--rl-surface-sky` | `#f0f7ff` | `#17223b` |
| **Midnight Escalation Strip** | `--rl-surface-navy` | `#030d26` | `#030d26` |
| **Primary Ink** | `--foreground` | `#242f47` | `#f1f5f9` |
| **Electric Support Blue** | `--primary` / `--accent` | `#0d66e9` | `#3b82f6` |
| **Resolution Highlight** | `--highlight` | `#22c55e` | `#34d399` |
| **Review Warning** | `--warning` | `#9d4b0f` | `#fbbf24` |
| **Delivery Alert** | `--destructive` | `#ef4444` | `#f87171` |

- **Typography**: `Inter` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`, `tabular-nums` for ticket IDs, SLAs, and confidence scores).
- **Geometry**: Rounded utility scale with `0.5rem` (`8px`) default control radius, `0.75rem` (`12px`) cards, and `9999px` workflow pills (`geometry: "rounded"` in `lint.json`).
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ChatbotInboxShell.tsx`, `templates/AiSupportCopilotThread.tsx`, `templates/KnowledgeBaseSources.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` and `JetBrains_Mono` in `src/app/layout.tsx`, attach their CSS variables to `<html>`, and apply `.rl-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`.
3. Compose support surfaces with `templates/*.tsx` and semantic `var(--...)` tokens so `[data-theme="dark"]` / `.dark` switches seamlessly.
4. Run `npx uikits-md check relay --dir .` and `npx tsc --noEmit` before shipping.
