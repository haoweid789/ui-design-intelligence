# Sportline — Athletic Retail (`uikit-sportline` v2.2.0)

> High-impact monochrome athletic flagship with massive uppercase condensed display headlines, stark black pill CTAs, size grids, and kinetic product drops.

## Overview

**Sportline — Athletic Retail** is a brand-safe commercial UI Skill Pack crafted for performance footwear stores, seasonal drop calendars, and monochrome DTC athletic flagships. It combines pure white galleries (`#ffffff`) and concrete plinths (`#f5f5f5`) with monumental uppercase `Barlow Condensed` display type, stark `#111111` black pill CTAs, sparse `#dc2626` drop-alert badges, and bespoke studio footwear photography (`/images/hero-runner.webp`).

## Quick Install

```bash
npx uikits-md@latest add sportline --platform all --out .
# or via registry JSON:
npx shadcn@latest add https://uikits.tech/r/sportline.json
npm install @phosphor-icons/react
npx uikits-md check sportline --dir .
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master execution protocol, routing table, 12 rules, and anti-patterns |
| `README.md` | Package overview, install commands, and file manifest |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system notice |
| `CHANGELOG.md` | Version 2.2.0 commercial release notes |
| `DESIGN.md` | Dual-mode WCAG 2.2 AA color matrix, typography, and Studio Hero architecture |
| `MOTION.md` | 5 motion profiles, kinetic curves, offscreen pause, and reduced-motion safeguards |
| `APP_PATTERNS.md` | 11-screen architectural specs from Campaign Hero to Drops, Releases, and Settings |
| `ASSETS.md` | `@phosphor-icons/react` rules, Mandatory Studio Media rule, and 6 photography prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, size-grid focus rings, and forced-colors mode |
| `CONTENT.md` | Voice, US/EU sizing & telemetry formatting, and empty/error microcopy |
| `DATA_VIZ.md` | 5-series `--chart-1..5` palette, energy-return telemetry charts, and colorblind-safe encoding |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight delivery gate |
| `tokens.css` | Light + Dark CSS variables, semantic bridge, keyframes, and motion safeguards |
| `tokens/tokens.json` | W3C DTCG machine-readable tokens (55+ leaf `$value` entries) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Multi-mode (`Light`, `Dark`) design variables (`schemaVersion: 1.0.0`) |
| `lint.json` | Anti-vibecode geometry, required tokens, and placeholder linter rules |
| `meta.json` | Registry metadata and exact 27-file manifest |
| `templates/AthleticDropShell.tsx` | Responsive flagship store shell with skip link, live bag badge, and collapsible sidebar |
| `templates/DropCountdownHeroCard.tsx` | Studio photography drop campaign hero (`fetchPriority="high"`, contrast scrim, countdown strip) |
| `templates/SizeGridBagPanel.tsx` | Interactive US/EU footwear size selector grid + slide-over shopping bag & live subtotal |
| `templates/CommandPalette.tsx` | Global `⌘K` drop search palette with nested `Escape` |
| `templates/StatusBadge.tsx` | Drop availability badges (`Live Drop`, `Member Access`, `Low Stock`, `Upcoming`, `Sold Out`) |
| `templates/ScrollReveal.tsx` | Mount-safe compositor scroll reveal with reduced-motion and No-JS safety |
| `templates/Sparkline.tsx` | Accessible energy-return / pace telemetry SVG sparkline with screen-reader table |
