# Scuderia — Chiaroscuro Auto (`uikit-scuderia` v2.2.0)

Chiaroscuro black-and-white automotive editorial where racing crimson appears with extreme sparseness across dramatic `0px` gallery chapters and telemetry logs.

## Install

```bash
# 1. Install via uikits-md CLI
npx uikits-md add scuderia --platform all --out .

# 2. Or install via shadcn-compatible registry URL
npx shadcn@latest add https://uikits.tech/r/scuderia.json

# 3. Verify compliance in your workspace
npx uikits-md check scuderia --dir .
```

## Core System Highlights

- **Palette**: Chiaroscuro obsidian `#0a0a0a`, plinth `#151515`, pure white `#ffffff`, sparse racing crimson `#d61f1f` (`5.3:1` AA with white ink), plus Gallery White light polarity (`#ffffff` / `#f5f5f3` / `#0a0a0a` / `#c41818` at `5.9:1` AA).
- **Typography**: `Cormorant Garamond` (dramatic high-contrast display serif, weights 300–700), `Inter` (clean editorial prose), `JetBrains Mono` (lap chronometry, archive plate IDs, uppercase buttons with `tabular-nums`).
- **Geometry**: Strict `0px` gallery corners across cards, buttons, inputs, tables, and telemetry pills.
- **Icons**: `@phosphor-icons/react` exclusively.

## 27-File Commercial Skill Pack Manifest

| File | Purpose |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, 12 contracts, and task routing |
| `README.md` | Overview, CLI/registry install commands, and manifest |
| `LICENSE.md` | MIT License and commercial usage rules |
| `NOTICE.md` | Independent provenance and brand-safety notice |
| `CHANGELOG.md` | Commercial v2.2.0 release log |
| `DESIGN.md` | Chiaroscuro & Gallery White WCAG matrix, serif hierarchy, and Hero Card spec |
| `MOTION.md` | Editorial curves, keyframes, reduced-motion, and offscreen pause contract |
| `APP_PATTERNS.md` | 11 full-screen architectural blueprints (Landing through Footer) |
| `ASSETS.md` | Anti-cartoon-SVG rules, studio plate framing, and 6 prompt templates |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, and forced-colors rules |
| `CONTENT.md` | Italian motorsport editorial voice, chronometry formatting, and microcopy |
| `DATA_VIZ.md` | 5-series lap & torque telemetry palette and collision-free SVG spec |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight compliance gate |
| `tokens.css` | Dual-mode CSS variables, keyframes, `.sd-reveal`, and accessibility rules |
| `tokens/tokens.json` | W3C DTCG JSON export (60+ leaf tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Dual-mode Figma Variables schema (`Light` / `Dark`, 20 variables) |
| `lint.json` | `uikits-md check` sharp geometry and token enforcement rules |
| `meta.json` | Registry metadata, palette, compatibility, and exact 27 UTF-8 `files` |
| `templates/ChiaroscuroEditorialShell.tsx` | Responsive 0px editorial masthead, skip link, and polarity toggle |
| `templates/HeritageArchiveGrid.tsx` | Interactive multi-era heritage timeline with torque & rev-ceiling gauges |
| `templates/TrackTelemetryCard.tsx` | Precision SVG circuit sector telemetry card with opaque 0px pills |
| `templates/CommandPalette.tsx` | `Cmd/Ctrl+K` editorial index dialog with keyboard navigation |
| `templates/StatusBadge.tsx` | Sharp 0px paddock status badge and chronometry cell |
| `templates/ScrollReveal.tsx` | Progressive-enhancement editorial reveal honoring reduced motion |
| `templates/Sparkline.tsx` | Motorsport telemetry sparkline bound to `--chart-1` racing crimson |
