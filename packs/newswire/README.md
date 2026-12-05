# Newswire — Global News (`uikit-newswire` v2.2.0)

Flat white global news network UI Skill Pack built for high-density breaking news, minute-by-minute live dispatch wires, multi-desk broadsheets, and correspondent archives. Designed for React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, and TypeScript 5+ with full Light & Dark token parity and WCAG 2.2 AA compliance.

## Quick Install

```bash
# Install via uikits-md CLI
npx uikits-md add newswire --platform all --out .

# Or install via shadcn-compatible registry URL
npx shadcn@latest add https://uikits.tech/r/newswire.json

# Peer dependency
npm install @phosphor-icons/react
```

## Core Aesthetic

- **Flat Broadsheet Paper**: Pure `#ffffff` canvas and `#f6f6f6` index boxes (`#101010` / `#1a1a1a` in Dark mode) structured by `1px` hairlines and `2px` ink top rules—zero card drop shadows.
- **Live Crimson Signal (`#c81e1e`)**: Reserved strictly for LIVE badges, breaking wire bands, and pulsing minute-by-minute timeline beacons (`5.96:1` AA with white ink).
- **Signature Warm Amber (`#d97706`)**: `8px` vertical section-eyebrow bars fronting every editorial desk (`#111111` dark ink when used as a fill, `5.93:1` AA).
- **Typography**: `Instrument Serif` for lead broadsheet features paired with high-density `Inter` headlines and `JetBrains Mono` (`tabular-nums`) for UTC wire timestamps and bureau indices.

## Pack Contents (27 UTF-8 Files)

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent execution protocol, 12 first-pass contracts, task routing |
| `README.md` | Overview, CLI/registry install commands, file manifest |
| `LICENSE.md` | MIT License for `uikits.tech` |
| `NOTICE.md` | Independent brand-safe design system attribution notice |
| `CHANGELOG.md` | v2.2.0 release notes |
| `DESIGN.md` | Light/Dark color contrast matrix, type scale, Hero Card architecture, rules |
| `MOTION.md` | Compositor-only wire physics, easing curves, offscreen pause, reduced motion |
| `APP_PATTERNS.md` | 11 complete screen blueprints (Landing, Live Wire, Editions, Reader, Settings, etc.) |
| `ASSETS.md` | `@phosphor-icons/react` rules, Anti-Cartoon-SVG mandate, 6 studio image prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA contrast audit, keyboard map, landmarks, forced colors |
| `CONTENT.md` | Dateline voice, microcopy standards, tabular UTC numerals, empty/error states |
| `DATA_VIZ.md` | 5-series `--chart-1..5` editorial palette, colorblind patterns, sparklines |
| `EVALS.md` | 6 automated and visual quality assertions |
| `CHECKLIST.md` | Pre-flight production verification gate |
| `tokens.css` | Dual-mode Light/Dark CSS variables, semantic bridge, keyframes, accessibility rules |
| `tokens/tokens.json` | W3C DTCG token dictionary (78 leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` bridge |
| `tokens/figma-variables.json` | Dual-mode Figma variables schema v1.0.0 (22 variables) |
| `lint.json` | Automated geometry, token, gradient, and icon lint policy |
| `meta.json` | Registry metadata, palette, typography, motion profile, and 27-file manifest |
| `templates/NewsroomShell.tsx` | Full newsroom layout with skip link, breaking wire strip, masthead, and footer |
| `templates/LiveWireFeedList.tsx` | Chronological dispatch timeline with pulsing crimson rail and region filters |
| `templates/BroadsheetLeadGrid.tsx` | 3-column broadsheet grid (lead story, secondary stack, Most Read index) |
| `templates/CommandPalette.tsx` | `Cmd/Ctrl+K` modal search for dispatches, desks, and archive editions |
| `templates/StatusBadge.tsx` | Semantic LIVE, BREAKING, VERIFIED, DEVELOPING, and ANALYSIS badges |
| `templates/ScrollReveal.tsx` | Progressive JS-safe compositor scroll reveal with reduced-motion fallback |
| `templates/Sparkline.tsx` | Editorial SVG velocity sparkline backed by `--chart-1` |
