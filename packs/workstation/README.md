# Workstation — Tech Retail (`uikit-workstation` v2.2.0)

Binary light-and-dark flagship PC, reference display, and mixed-reality hardware retail UI skill pack. Anchored in pure gallery white (`#ffffff`), cool studio hardware cards (`#f4f6f9`), deep studio contrast bands (`#0f172a`), electric signal-blue CTAs (`#0064e0` / `#2563eb`), `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono` typography, and precision directional chevrons.

## Quick Install

```bash
# Install via uikits-md CLI
npx uikits-md add workstation --platform all --out .

# Or install directly via shadcn registry
npx shadcn@latest add https://uikits.tech/r/workstation.json

# Install icon peer dependency
npm install @phosphor-icons/react
```

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent execution protocol, 12 first-pass contracts, and task routing |
| `README.md` | Pack overview, CLI/registry installation, and file inventory |
| `LICENSE.md` | MIT License and commercial deployment terms |
| `NOTICE.md` | Independent brand-safe provenance policy |
| `CHANGELOG.md` | Commercial v2.2.0 release notes |
| `DESIGN.md` | Light/Dark WCAG AA/AAA palette matrix, typography scale, hero & card architecture |
| `MOTION.md` | Compositor-only motion physics, keyframes, offscreen pause, reduced-motion contract |
| `APP_PATTERNS.md` | 11 production screen blueprints from flagship storefront to enterprise fleet portal |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart studio media mandate, 6 prompt templates |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast verification, keyboard map, focus rings, forced-colors |
| `CONTENT.md` | Hardware retail voice, microcopy, tabular SKU formatting, empty/error states |
| `DATA_VIZ.md` | 5-series thermal, wattage, and fleet chart tokens with colorblind safety |
| `EVALS.md` | 6 automated and visual QA assertions |
| `CHECKLIST.md` | Pre-flight production verification checklist |
| `tokens.css` | Complete Light & Dark CSS custom properties, utility classes, and keyframes |
| `tokens/tokens.json` | W3C DTCG design token specification (65+ leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic token bridge |
| `tokens/figma-variables.json` | Design-tool variable schema (`1.0.0`) with Light & Dark modes |
| `lint.json` | Automated `uikits-md check` design governance rules |
| `meta.json` | Registry metadata, palette, typography, and 27-file manifest |
| `templates/TechRetailShell.tsx` | Sticky retail navigation header, search trigger, theme toggle, mobile drawer |
| `templates/DeviceConfiguratorCard.tsx` | Live build-to-order hardware configurator with price, wattage, and acoustic dBA |
| `templates/BinaryShowcaseBands.tsx` | Alternating pure-white product gallery and deep studio dark contrast band |
| `templates/CommandPalette.tsx` | Keyboard-navigable `⌘K` hardware & fleet order command modal |
| `templates/StatusBadge.tsx` | Semantic stock, burn-in, and shipment status pills |
| `templates/ScrollReveal.tsx` | Mount-safe, reduced-motion-compliant IntersectionObserver reveal wrapper |
| `templates/Sparkline.tsx` | Accessible SVG thermal and throughput sparkline driven by `--chart-1..5` |

## Verification

```bash
npx uikits-md check workstation
```
