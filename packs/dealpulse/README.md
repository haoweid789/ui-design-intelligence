# Dealpulse — Community Deals (`uikit-dealpulse` v2.2.0)

> High-density community deals feed and live odds rail pairing crisp white vote cards, hot/cold temperature pills, vivid green action tags, and rapid filters.

## Overview

**Dealpulse — Community Deals** is a brand-safe commercial UI Skill Pack built for crowd-voted deals aggregators, coupon trackers, price-drop alerts, and merchant promo hubs. It pairs a cool-grey feed ground (`#f2f4f7`) and crisp white cards (`#ffffff`) with accessible vivid green action pills (`#15803d` Light / `#22c55e` Dark), hot/cold temperature controls (`#c81e3f` / `#1d4ed8`), `Space Grotesk` + `Inter` typography, and `JetBrains Mono` tabular pricing.

## Quick Install

```bash
npx uikits-md@latest add dealpulse --platform all --out .
# or via registry JSON:
npx shadcn@latest add https://uikits.tech/r/dealpulse.json
npm install @phosphor-icons/react
npx uikits-md check dealpulse --dir .
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master execution protocol, routing table, 12 rules, and anti-patterns |
| `README.md` | Package overview, install commands, and file manifest |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system notice |
| `CHANGELOG.md` | Version 2.2.0 commercial release notes |
| `DESIGN.md` | Dual-mode WCAG 2.2 AA color matrix, typography, and Hero Deal Workbench architecture |
| `MOTION.md` | 5 motion profiles, physics curves, offscreen pause, and reduced-motion rules |
| `APP_PATTERNS.md` | 11-screen architectural specs from Hero Deals Feed to Alerts, Settings, and Docs |
| `ASSETS.md` | `@phosphor-icons/react` standards, Anti-Cartoon-SVG mandate, precision SVG rules, and studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, focus rings, and forced-colors mode |
| `CONTENT.md` | Voice, tabular pricing/discount formatting, and empty/error microcopy |
| `DATA_VIZ.md` | 5-series `--chart-1..5` palette, price-history sparklines, and colorblind-safe encoding |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight delivery gate |
| `tokens.css` | Light + Dark CSS variables, semantic bridge, keyframes, and motion safeguards |
| `tokens/tokens.json` | W3C DTCG machine-readable tokens (55+ leaf `$value` entries) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Multi-mode (`Light`, `Dark`) design variables (`schemaVersion: 1.0.0`) |
| `lint.json` | Anti-vibecode geometry, required tokens, and placeholder linter rules |
| `meta.json` | Registry metadata and exact 27-file manifest |
| `templates/DealsFeedShell.tsx` | Responsive deals portal shell with skip link, search pill, and collapsible sidebar |
| `templates/DealVoteFeedCard.tsx` | High-density white deal card with live Hot/Cold temperature pill, savings lockup, and voucher copy |
| `templates/LiveTickerRail.tsx` | Compact live promo & price-drop rail sidebar with tabular delta counters |
| `templates/CommandPalette.tsx` | Global `⌘K` deal search palette with nested `Escape` |
| `templates/StatusBadge.tsx` | Temperature & deal state badges (`Hot`, `Warm`, `Cold`, `Verified`, `Expired`) |
| `templates/ScrollReveal.tsx` | Mount-safe compositor scroll reveal with reduced-motion and No-JS safety |
| `templates/Sparkline.tsx` | Accessible 30-day price-history SVG sparkline with screen-reader table |
