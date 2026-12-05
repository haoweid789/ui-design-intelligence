# Vault — Crypto Exchange (`uikit-vault` v2.2.0)

Institutional trading-floor exchange interface on `#0b0e11` slate-black canvas and `#161a1e` terminal modules with `#f0b90b` bullion-gold actions (`#0b0e11` AAA dark ink), `#0ecb81`/`#f6465d` orderbook depth bars, crisp `0.25rem` (`4px`) corners, `#2b3139` hairlines, full Light transactional mode (`#fafafa` / `#ffffff` / `#c99400`), W3C DTCG tokens, Tailwind CSS v4 `@theme`, `tokens/figma-variables.json`, and 7 CSS-variable-first React/TSX templates.

## Install

### uikits-md CLI (Recommended)

```bash
npx uikits-md@latest add vault --platform all --out .
```

### shadcn Registry CLI

```bash
npx shadcn@latest add https://uikits.tech/r/vault.json
```

### Peer Dependencies

```bash
npm install @phosphor-icons/react
```

### Stylesheet Wiring

Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in your application stylesheet:

```css
@import "tailwindcss";
@import "./styles/uikit-vault.tokens.css";
@import "./styles/uikit-vault.tailwind.css";
```

## Pack Inventory (27 UTF-8 Files)

| Category | Files |
| :--- | :--- |
| **Agent Protocol & Release** | `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md` |
| **Visual, Motion & Pattern Specs** | `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CONTENT.md`, `DATA_VIZ.md` |
| **Accessibility, Evals & QA** | `ACCESSIBILITY.md`, `EVALS.md`, `CHECKLIST.md` |
| **Machine Tokens & Linting** | `tokens.css`, `tokens/tokens.json` (W3C DTCG, 76 tokens), `tokens/tailwind.css` (`@theme`), `tokens/figma-variables.json` (21 Light/Dark variables), `lint.json`, `meta.json` |
| **Drop-In TSX Templates (7)** | `templates/ExchangeTerminalShell.tsx`, `templates/OrderBookDepthPanel.tsx`, `templates/SpotTradeTicket.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |

## Palette Summary

| Role | Dark Mode (Default) | Light Mode (Transactional) | Verified Contrast |
| :--- | :--- | :--- | :--- |
| Canvas (`--background`) | `#0b0e11` | `#fafafa` | `16.35:1` / `15.15:1` AAA vs ink |
| Module Card (`--surface`) | `#161a1e` | `#ffffff` | `14.78:1` / `15.82:1` AAA vs ink |
| Primary Ink (`--foreground`) | `#eaecef` | `#1e2329` | Primary headings, ticks & figures |
| Muted Ink (`--muted-foreground`) | `#848e9c` | `#5e6673` | `5.27:1` / `5.79:1` AA on modules |
| Bullion Primary (`--primary`) | `#f0b90b` | `#c99400` | `10.74:1` / `7.11:1` AAA with `#0b0e11` ink |
| Bid Green (`--vt-bid`) | `#0ecb81` | `#057a4b` | `8.23:1` AAA / `5.40:1` AA |
| Ask Red (`--vt-ask`) | `#f6465d` | `#c92a42` | `4.96:1` AA / `5.39:1` AA |
| Terminal Hairline (`--border`) | `#2b3139` | `#e6e8ec` | Crisp 1px structural module grid |

## Verification

Run the built-in pack linter against any target app using `vault`:

```bash
npx uikits-md@latest check vault
```

## License

MIT License — authored independently for `uikits.tech`. See [LICENSE.md](./LICENSE.md) and [NOTICE.md](./NOTICE.md).
