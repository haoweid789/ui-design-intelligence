# Coffeehouse — Craft Retail (`uikit-coffeehouse` v2.2.0)

Warm oat-cream retail flagship built on a four-tier botanical earth-green palette (`#1e3932`, `#006241`, `#00754a`, `#d4e9e2`), roasted-gold loyalty star ceremony (`#cba258`), friendly `12px` rounded menu cards, full-pill `9999px` interactive buttons, and a complete Light + Dark design token architecture.

## Quick Install

```bash
# Install via uikits-md CLI (tokens, specs, lint rules, and 7 React templates)
npx uikits-md@latest add coffeehouse --platform all --out .

# Or install via shadcn-compatible registry JSON
npx shadcn@latest add https://uikits.tech/r/coffeehouse.json

# Verify compliance against anti-vibecode & geometry rules
npx uikits-md check coffeehouse --dir .
```

## Core Visual DNA

| Attribute | Light Flagship (Default) | Roasted-Pine Dark Companion |
| :--- | :--- | :--- |
| **Canvas (`--background`)** | `#f7f5f0` (Warm Oat-Cream) | `#111c19` (Roasted Pine) |
| **Card Surface (`--surface`)** | `#ffffff` (Pure Café White) | `#182924` (Botanical Pine) |
| **Primary Ink (`--foreground`)** | `#1e3932` (House Green · 11.2:1 AAA) | `#f4f1ea` (Oat Ivory · 13.9:1 AAA) |
| **Primary CTA (`--primary`)** | `#00754a` + `#ffffff` ink (5.67:1 AA+) | `#34d399` + `#0c1a16` ink (10.2:1 AAA) |
| **Rewards Highlight (`--highlight`)** | `#cba258` (Roasted Gold · Ceremony Only) | `#dfc49d` (Warm Gold · 9.5:1 AAA) |
| **Typography** | `Plus Jakarta Sans` + `JetBrains Mono` | `Plus Jakarta Sans` + `JetBrains Mono` |
| **Geometry** | `0.75rem` (12px) cards · `9999px` pill CTAs | `0.75rem` (12px) cards · `9999px` pill CTAs |

## Included Pack Files (27 UTF-8 Files)

| File | Role |
| :--- | :--- |
| `SKILL.md` | Agent execution protocol, Task Routing Table, 12 mandatory rules, banned patterns |
| `README.md` | Package overview, install commands, and file inventory |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | Semantic release history (`v2.2.0`) |
| `DESIGN.md` | Four-tier earth-green color matrix, WCAG contrast ratios, typography scale, hero & card archetypes |
| `MOTION.md` | Tactile press physics, 5 registered motion curves, keyframes, offscreen pause, reduced-motion rules |
| `APP_PATTERNS.md` | 11 production screen blueprints (Landing, Order Customizer, Rewards, Detail, Settings, Docs, Pricing, Auth, Forms, States, Footer) |
| `ASSETS.md` | `@phosphor-icons/react` catalog, anti-cartoon-SVG photography mandate, and 6 studio prompt blueprints |
| `ACCESSIBILITY.md` | WCAG 2.2 AA audit table, keyboard map, focus rings, and forced-colors mode |
| `CONTENT.md` | Warm hospitality voice guidelines, calorie/price tabular rules, empty/error microcopy |
| `DATA_VIZ.md` | 5-series hospitality telemetry palette (`--chart-1..5`), accessible sparklines, sr-only data tables |
| `EVALS.md` | 6 automated and visual verification assertions for AI coding agents |
| `CHECKLIST.md` | Pre-flight release verification gate |
| `tokens.css` | Light + Dark semantic CSS variables, motion keyframes, `.cf-reveal`, reduced-motion & forced-colors |
| `tokens/tokens.json` | W3C DTCG JSON design tokens (66 leaf `$value` definitions) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme inline` semantic bridge |
| `tokens/figma-variables.json` | Design-tool variable collection (`schemaVersion: "1.0.0"`, Light + Dark modes, 20 variables) |
| `lint.json` | Machine-readable `uikits-md check` geometry, gradient, icon, and required-token rules |
| `meta.json` | Registry metadata, capabilities, palette, and 27-file manifest |
| `templates/FlagshipRetailShell.tsx` | Sticky café header, House Green announcement strip, pickup bag trigger, and dark-green footer bookend |
| `templates/RoastMenuCustomizer.tsx` | Interactive beverage/roast customizer (size, milk, espresso shots, live calorie & price telemetry) |
| `templates/RewardsTierMeter.tsx` | Loyalty Star tier progress bar, milestone markers, and interactive reward redemption controls |
| `templates/CommandPalette.tsx` | Keyboard `⌘K` menu, roast, and café finder modal with nested `Escape` handling |
| `templates/StatusBadge.tsx` | Semantic status pill and loyalty tier badge (`Brewing`, `Ready`, `Gold Tier`, `Seasonal`) |
| `templates/ScrollReveal.tsx` | Mount-safe, reduced-motion-aware progressive scroll reveal wrapper |
| `templates/Sparkline.tsx` | Accessible tabular hospitality sparkline with `sr-only` data summary |
