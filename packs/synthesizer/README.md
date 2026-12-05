# Synthesizer — AI Voice Lab (`v2.2.0`)

Dark cinematic AI voice synthesis and multilingual dubbing studio UI Skill Pack built for `uikits.tech`. Combines serene `Instrument Serif` display typography, deep obsidian studio decks (`#0c0c0e` / `#16161a`), specular top hairlines, inverted ivory pill CTAs (`18.63:1 AAA`), acoustic sky telemetry (`#38bdf8`), and `devicePixelRatio`-crisp procedural `<canvas>` audio waveforms — with complete warm Studio Paper Light mode (`#fafaf9`) parity.

## Quick Install

```bash
# 1. Install the full Skill Pack via uikits-md CLI
npx uikits-md@latest add synthesizer --platform all --out .

# 2. Or install via shadcn-compatible registry JSON
npx shadcn@latest add https://uikits.tech/r/synthesizer.json

# 3. Install peer icon dependency
npm install @phosphor-icons/react
```

## Verify Compliance

```bash
npx uikits-md check synthesizer --dir .
```

## Included 27 UTF-8 Pack Files

| File | Role |
| :--- | :--- |
| `SKILL.md` | Master agent protocol, 12 first-pass rules, task routing, and blueprints |
| `README.md` | Package overview, CLI/registry installation, and file manifest |
| `LICENSE.md` | MIT License (`uikits.tech`) |
| `NOTICE.md` | Independent brand-safe visual system notice |
| `CHANGELOG.md` | Commercial `v2.2.0` release notes |
| `DESIGN.md` | Light + Dark palette contrast matrix, typography, surfaces, and Hero Deck architecture |
| `MOTION.md` | Acoustic motion curves, durations, 5 keyframes, offscreen pause, and reduced-motion |
| `APP_PATTERNS.md` | 11 full-screen blueprints (Hero Deck, Voice Lab, Generations, Settings, Docs, Pricing, Auth, Forms) |
| `ASSETS.md` | `@phosphor-icons/react` rules, anti-clipart SVG mandate, canvas craft, and 6 studio prompts |
| `ACCESSIBILITY.md` | WCAG 2.2 AA/AAA contrast audit, keyboard map, focus rings, and forced-colors |
| `CONTENT.md` | Editorial studio voice, microcopy, tabular metrics, and empty/error patterns |
| `DATA_VIZ.md` | 5-series `--chart-1..5` acoustic telemetry palette, waveform bars, and sparklines |
| `EVALS.md` | 6 automated and visual verification assertions |
| `CHECKLIST.md` | Pre-flight delivery verification gate |
| `tokens.css` | Dual-mode Dark/Light custom properties, semantic bridge, keyframes, reduced-motion, forced-colors |
| `tokens/tokens.json` | W3C DTCG design tokens (60+ leaf `$value` tokens) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` semantic bridge |
| `tokens/figma-variables.json` | Dual-mode (`Light`, `Dark`) design variables export (`schemaVersion: "1.0.0"`) |
| `lint.json` | Automated geometry, token, gradient, placeholder, and icon library guardrails |
| `meta.json` | Machine-readable pack metadata, palette, typography, accessibility, and 27-file index |
| `templates/VoiceStudioShell.tsx` | Responsive voice studio shell with skip link, theme toggle, and `⌘K` trigger |
| `templates/WaveformSynthesisCanvas.tsx` | DPR-crisp procedural `<canvas>` audio waveform with offscreen pause & reduced-motion |
| `templates/VoiceTimbreControls.tsx` | Persona cards + Stability/Clarity/Pace sliders + Generate Speech workflow |
| `templates/CommandPalette.tsx` | Global `Cmd/Ctrl+K` palette with wrap navigation and nested `Escape` |
| `templates/StatusBadge.tsx` | Acoustic state pills and streaming latency telemetry badges |
| `templates/ScrollReveal.tsx` | Mount-safe progressive scroll reveal honoring `prefers-reduced-motion` |
| `templates/Sparkline.tsx` | Accessible 5-series SVG acoustic telemetry sparkline with `sr-only` data table |
