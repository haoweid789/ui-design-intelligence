# Horizon — Optics & Drones (`uikit-horizon` v2.2.0)

Precision aerial robotics and cinema camera storefront design system for `uikits.tech`. Built around crisp `#ffffff` gallery surfaces, `#f5f6f8` studio product plinths, `#14171c` obsidian hardware ink, `#0066cc` engineering-blue pill CTAs, tightly tracked `Space Grotesk` + `Inter` + `JetBrains Mono` telemetry, and full Light/Dark semantic CSS custom properties.

## Quick Install

```bash
# Install via uikits-md CLI
npx uikits-md add horizon --platform all --out .

# Or install via shadcn-compatible registry
npx shadcn@latest add https://uikits.tech/r/horizon.json

# Peer icon library
npm install @phosphor-icons/react
```

## Core Tokens Snapshot

| Role | Light Mode | Dark Mode | Contrast |
| :--- | :--- | :--- | :--- |
| Canvas (`--background`) | `#ffffff` | `#0b0d10` | Base |
| Studio Plinth (`--surface`) | `#f5f6f8` | `#151920` | Subtle separation |
| Primary Ink (`--foreground`) | `#14171c` | `#f2f5f9` | `18.0:1` / `17.8:1` AAA |
| Secondary Ink (`--muted-foreground`) | `#4c5563` | `#a0aec0` | `7.6:1` / `8.7:1` AAA |
| Primary CTA (`--primary` / `--primary-foreground`) | `#0066cc` / `#ffffff` | `#38bdf8` / `#0b0d10` | `5.6:1` AA / `10.1:1` AAA |
| Tier Marker (`--hz-tier`) | `#a84304` | `#fb923c` | `6.3:1` AA / `8.5:1` AAA |

## Complete 27-File Skill Pack Inventory

| # | File | Purpose |
| :-: | :--- | :--- |
| 1 | `SKILL.md` | Master execution protocol, task routing, and 12-point first-pass contract |
| 2 | `README.md` | Package overview, installation commands, and file directory |
| 3 | `LICENSE.md` | MIT License (`uikits.tech`) |
| 4 | `NOTICE.md` | Independent brand-safe design system notice |
| 5 | `CHANGELOG.md` | Release history and v2.2.0 commercial specification notes |
| 6 | `DESIGN.md` | Dual-mode palette matrix, typography scale, studio geometry, and hero architecture |
| 7 | `MOTION.md` | Gimbal easing curves, stagger choreography, keyframes, and reduced-motion rules |
| 8 | `APP_PATTERNS.md` | 11 full-page blueprints from flagship studio hero to firmware logs and care plans |
| 9 | `ASSETS.md` | Studio `.webp` hardware photography rules, anti-clipart mandate, and 6 image prompts |
| 10 | `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard matrix, skip links, and forced-colors |
| 11 | `CONTENT.md` | Optical engineering voice, microcopy, metric/imperial formatting, and error states |
| 12 | `DATA_VIZ.md` | 5-series telemetry palette (`--chart-1..5`), endurance curves, and spec bars |
| 13 | `EVALS.md` | 6 automated and visual quality verification gates |
| 14 | `CHECKLIST.md` | Pre-flight production readiness gate |
| 15 | `tokens.css` | Light + Dark CSS custom properties, semantic bridge, keyframes, and media queries |
| 16 | `tokens/tokens.json` | W3C DTCG JSON design tokens (58 leaf `$value` definitions) |
| 17 | `tokens/tailwind.css` | Tailwind CSS v4 `@theme` bridge |
| 18 | `tokens/figma-variables.json` | Design-tool Light/Dark variable collection (`schemaVersion: "1.0.0"`, 21 variables) |
| 19 | `lint.json` | Anti-vibecode geometry, token, and iconography guardrails |
| 20 | `meta.json` | Registry metadata, palette summary, and 1:1 file manifest |
| 21 | `templates/OpticsStoreShell.tsx` | Responsive studio header, navigation rail, and footer chrome |
| 22 | `templates/FlightTelemetryPanel.tsx` | Live flight endurance, wind load, and optical sensor telemetry card |
| 23 | `templates/GimbalSpecComparator.tsx` | Multi-rig optical and flight spec comparator with calibration bars |
| 24 | `templates/CommandPalette.tsx` | Accessible `Cmd/Ctrl+K` quick jump modal (`role="dialog" aria-modal="true"`) |
| 25 | `templates/StatusBadge.tsx` | Calibration, firmware, and stock status badges + tabular KPI card |
| 26 | `templates/ScrollReveal.tsx` | Mount-safe, reduced-motion-compliant scroll reveal wrapper |
| 27 | `templates/Sparkline.tsx` | Semantic `--chart-1` SVG telemetry sparkline |
