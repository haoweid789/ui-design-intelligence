# Microfeed — Social Stream (`uikit-microfeed` v2.2.0)

Monochrome, content-first social conversation UI Skill Pack pairing a pure `#ffffff` reading rail and `1px` `#e5e5e5` hairline post rows with `#fafafa` composer surfaces, jet `#0a0a0a` black pill CTAs (`19.8:1` AAA), verified `#2563eb` cobalt identity highlights, full Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

---

## Installation

### 1. uikits-md CLI (Recommended)
```bash
npx uikits-md add microfeed --platform all --out .
npm install @phosphor-icons/react
```

### 2. shadcn CLI Registry Install
```bash
npx shadcn@latest add https://uikits.tech/r/microfeed.json
```

### 3. MCP Server Integration
Configure the `uikits-md` stdio MCP server in your coding agent, then load the Microfeed skill pack:
```json
{
  "tool": "get_ui_kit_skill",
  "arguments": { "kit": "microfeed" }
}
```

---

## Core Palette & Typography

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Stream Canvas** | `--background` | `#ffffff` | `#101010` |
| **Composer / Field Surface** | `--surface` | `#fafafa` | `#181818` |
| **Soft Companion Panel** | `--mf-surface-soft` | `#f5f5f5` | `#1d1d1d` |
| **Primary Jet Ink** | `--foreground` | `#0a0a0a` | `#f5f5f5` |
| **Muted Metadata** | `--muted-foreground` | `#666666` | `#a3a3a3` |
| **Primary Pill CTA** | `--primary` | `#0a0a0a` (`#ffffff` ink) | `#f5f5f5` (`#101010` ink) |
| **Verified Cobalt Accent** | `--highlight` / `--mf-cobalt` | `#2563eb` | `#60a5fa` |
| **Trending Marker** | `--mf-marker-bg` | `#fef08a` (`#14330c` ink) | `#facc15` (`#101010` ink) |
| **Post Hairline Divider** | `--border` | `#e5e5e5` | `#262626` |
| **Column Frame Outline** | `--mf-border-column` | `#d4d4d4` | `#333333` |

- **Typography**: `Inter` (`--font-sans`, `--font-display`) on a calm `15px`/`21px` reading scale paired with `JetBrains Mono` (`--font-mono`, strict `tabular-nums` for engagement counts, timestamps, and character budgets).
- **Geometry**: Rounded `0.75rem` (`12px`) default container radius (`geometry: "rounded"` in `lint.json`), `8px` media frames, `16px` composer sheets, `24px` reading rail frame, and `9999px` pill CTAs and avatars.
- **Stack Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack File Overview (27 Files)

| Category | Files Included |
| :--- | :--- |
| **Execution & Design Specs (10)** | `SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `DATA_VIZ.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting (6)** | `tokens.css`, `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json`, `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/SocialStreamShell.tsx`, `templates/HairlinePostFeed.tsx`, `templates/ReplyComposerModal.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Governance & Legal (4)** | `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |

---

## Quick Setup & Verification

1. Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx` and apply `.mf-root` to `<body>`.
2. Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`.
3. Assemble your conversation rail and composer flows using `templates/*.tsx` and semantic `var(--...)` tokens.
4. Validate with `npx uikits-md check microfeed --dir .` and `npx tsc --noEmit`.
