# Tally — Corporate Spend (`uikit-tally` v2.2.0)

Quiet monochrome corporate spend and treasury system on white (`#ffffff`) and warm stone (`#f4f2f0`) surfaces with acid-lime (`#d9f018`) primary actions (`#0c0a08` AAA dark ink), charcoal (`#1a1919`) secondary pills, razor-clean `#dfdddb` borders, dual Light & Dark semantic CSS tokens, W3C DTCG tokens, Tailwind CSS v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

## Install

### uikits-md CLI (Recommended)

```bash
npx uikits-md@latest add tally --platform all --out .
```

### shadcn Registry CLI

```bash
npx shadcn@latest add https://uikits.tech/r/tally.json
```

### Peer Dependencies

```bash
npm install @phosphor-icons/react
```

### Stylesheet Wiring

Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in your application stylesheet:

```css
@import "tailwindcss";
@import "./styles/uikit-tally.tokens.css";
@import "./styles/uikit-tally.tailwind.css";
```

## Pack Inventory (27 UTF-8 Files)

| Category | Files |
| :--- | :--- |
| **Agent Protocol & Release** | `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Visual, Motion & Pattern Specs** | `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CONTENT.md`, `DATA_VIZ.md` |
| **Accessibility, Evals & QA** | `ACCESSIBILITY.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 74 tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 Light/Dark variables), `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/TreasuryAppShell.tsx`, `templates/SpendPolicyLedger.tsx`, `templates/VirtualCardWidget.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

## Palette Summary

| Role | Light Mode | Dark Mode | Contrast Target |
| :--- | :--- | :--- | :--- |
| Canvas (`--background`) | `#ffffff` | `#0e0e0d` | `19.76:1` / `17.56:1` AAA vs ink |
| Warm Stone (`--surface`) | `#f4f2f0` | `#181816` | `17.70:1` / `16.17:1` AAA vs ink |
| Primary Ink (`--foreground`) | `#0c0a08` | `#f5f4f1` | Primary text & headings |
| Muted Ink (`--muted-foreground`) | `#686663` | `#a8a5a0` | `5.72:1` AA / `7.87:1` AAA |
| Acid-Lime Primary (`--primary`) | `#d9f018` | `#e4f222` | `15.46:1` / `16.02:1` AAA with `#0c0a08` ink |
| Charcoal Pill (`--secondary`) | `#1a1919` | `#262522` | `17.54:1` / `14.18:1` AAA with `#ffffff` / `#f5f4f1` ink |
| Structural Border (`--border`) | `#dfdddb` | `rgba(245, 244, 241, 0.13)` | Crisp 1px surface partition |

## Verification

Run the built-in pack linter against any target app using `tally`:

```bash
npx uikits-md@latest check tally
```

## License

MIT License — authored independently for `uikits.tech`. See [LICENSE.md](./LICENSE.md) and [NOTICE.md](./NOTICE.md).
