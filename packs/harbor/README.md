# Harbor — Container Platform (`uikit-harbor` v2.2.0)

Commercial-grade container build, OCI image registry, and local Compose stack orchestrator UI Skill Pack. Anchors developer workflows on a warm off-white ground (`#faf9f7`) with crisp white inspector cards (`#ffffff`), alternating warm oat (`#f3f1ec`), near-black charcoal (`#141923` / `#0f172a`), and saturated engineering-blue (`#1d63ed` with `#ffffff` ink, `5.17:1 AA`) bands, disciplined `0.5rem` (`8px`) panel radii with crisp `4px` developer controls, `Space Grotesk` + `Inter` + `JetBrains Mono` typography, full deep-slate Dark mode (`#0d1117` / `#151b24` / `#f1f5f9` / `#3b82f6`) parity, W3C DTCG tokens, CSS v4 `@theme` bridge, design variables JSON, and **7 CSS-variable-first TypeScript templates**.

---

## Installation

### 1. Via `uikits-md` CLI (Recommended)
```bash
npx uikits-md@latest add harbor --platform all --out .
npm install @phosphor-icons/react
```

### 2. Via shadcn-Compatible Registry CLI
```bash
npx shadcn@latest add https://uikits.tech/r/harbor.json
```

### 3. Via MCP Server (`@uikits-md/mcp`)
Invoke `get_ui_kit_skill` with `{ "kitId": "harbor" }` or inspect individual artifacts via `get_ui_kit_file` (`kitId: "harbor"`, `path: "tokens.css"`).

---

## Core Palette & Dual-Mode Matrix

| Role | Semantic Token | Light Mode (Default) | Dark Mode (`.dark`) |
| :--- | :--- | :--- | :--- |
| **Platform Ground** | `--background` / `--hb-bg` | `#faf9f7` (Warm off-white) | `#0d1117` (Deep runtime canvas) |
| **Oat Band / Sidebar Rail** | `--app-bg` / `--hb-app-bg` | `#f3f1ec` | `#090d12` |
| **CLI Code Well / Panel** | `--muted` / `--hb-panel` | `#f5f3ee` | `#121821` |
| **Inspector Card Surface** | `--surface` / `--card` | `#ffffff` | `#151b24` |
| **Charcoal Contrast Band** | `--hb-charcoal` | `#141923` (`#faf9f7` ink) | `#090d12` (`#f1f5f9` ink) |
| **Slate Terminal Highlight** | `--highlight` / `--hb-highlight` | `#0f172a` (`#faf9f7` ink) | `#1e293b` (`#f1f5f9` ink) |
| **Primary Ink** | `--foreground` / `--hb-ink` | `#141923` (`16.73:1 AAA`) | `#f1f5f9` (`17.27:1 AAA`) |
| **Muted Telemetry** | `--muted-foreground` | `#525b6c` (`6.50:1 AA`) | `#94a3b8` (`7.38:1 AAA`) |
| **Engineering Blue Primary** | `--primary` / `--accent` | `#1d63ed` (`#ffffff` ink, `5.17:1 AA`) | `#3b82f6` (`#0d1117` ink, `5.15:1 AA`) |
| **Running / Cache Hit** | `--success` | `#047857` | `#34d399` |
| **Degraded / Rebuilding** | `--warning` | `#b45309` | `#fbbf24` |
| **Exited / CVE Alert** | `--destructive` | `#be123c` (`#ffffff` ink) | `#fb7185` (`#0d1117` ink) |
| **Warm Hairline Divider** | `--border` / `--hb-border` | `#d7d5cf` | `#263040` |

- **Typography**: `Space Grotesk` (`--font-display`, weights `300`–`700`) for tight-tracked display headlines and light-weight metric figures; `Inter` (`--font-sans`, weights `400`–`600`) for UI copy, navigation, and tables; `JetBrains Mono` (`--font-mono`, strict `tabular-nums`) for OCI layer sizes, SHA256 digests, port bindings, build cache gauges, and CLI commands.
- **Geometry**: `0.5rem` (`8px`) rounded card and terminal geometry (`geometry: "rounded"` in `lint.json`), `4px` compact controls and CLI chips, `12px` stat and compute rows, and stacked rounded band tops via `.hb-band-*` CSS utilities.
- **Compatibility**: React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, TypeScript 5+, `@phosphor-icons/react`.

---

## Pack Inventory (27 UTF-8 Files)

| # | Path | Category | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `SKILL.md` | Core Spec | Master agent execution protocol, 12 rules, task routing, blueprints |
| 2 | `README.md` | Release Doc | Pack overview, CLI/registry installation, dual-mode matrix, inventory |
| 3 | `LICENSE.md` | Legal | MIT License and commercial usage terms for `uikits.tech` |
| 4 | `NOTICE.md` | Legal | Independent brand-safety and provenance notice |
| 5 | `CHANGELOG.md` | Release Doc | Commercial v2.2.0 release notes |
| 6 | `DESIGN.md` | Core Spec | Color contrast tables, typography scale, surfaces, shadows, archetypes |
| 7 | `MOTION.md` | Core Spec | Curves, durations, stagger choreography, keyframes, reduced-motion |
| 8 | `APP_PATTERNS.md` | Core Spec | 11 full container-platform screen blueprints |
| 9 | `ASSETS.md` | Core Spec | `@phosphor-icons/react` rules, procedural SVG, 6 image prompt recipes |
| 10 | `ACCESSIBILITY.md` | Governance | WCAG 2.2 AA contrast verification, keyboard map, focus & forced-colors |
| 11 | `CONTENT.md` | Governance | Engineering voice, microcopy, tabular figures, empty/error copy |
| 12 | `DATA_VIZ.md` | Governance | 5-series `--chart-1..5`, layer tables, build cache gauges, sparklines |
| 13 | `EVALS.md` | Governance | 6 automated and visual agent quality assertions |
| 14 | `CHECKLIST.md` | Governance | Pre-flight production verification gate |
| 15 | `tokens.css` | Tokens | Light + Dark `--hb-*` tokens, semantic bridge, 6 keyframes, utilities |
| 16 | `tokens/tokens.json` | Tokens | W3C DTCG machine tokens (98 leaf `$value` entries) |
| 17 | `tokens/tailwind.css` | Tokens | CSS v4 `@theme` semantic token & animation bridge |
| 18 | `tokens/figma-variables.json` | Tokens | Design variables JSON (`schemaVersion: "1.0.0"`, 22 Light/Dark vars) |
| 19 | `lint.json` | Lint | Automated geometry, token, icon, and anti-vibecode rules |
| 20 | `meta.json` | Manifest | Pack manifest, palette, typography, accessibility, 27-file registry |
| 21 | `templates/ContainerHubShell.tsx` | Template | Collapsible container workspace shell with context switcher & top chrome |
| 22 | `templates/ImageLayerInspector.tsx` | Template | OCI layer-size table, build cache gauge, arch toggle & SHA copy |
| 23 | `templates/ComposeStackPanel.tsx` | Template | Multi-container Compose stack controls, CLI chip & live log drawer |
| 24 | `templates/CommandPalette.tsx` | Template | Global `⌘K` runtime launcher with keyboard nav & nested Escape |
| 25 | `templates/StatusBadge.tsx` | Template | Dual-mode container & build status pill with icon signifiers |
| 26 | `templates/ScrollReveal.tsx` | Template | Compositor-only no-JS-safe scroll reveal wrapper |
| 27 | `templates/Sparkline.tsx` | Template | Colorblind-safe multi-series SVG telemetry sparkline |

---

## Quick Verification

```bash
npx uikits-md check harbor --dir .
./node_modules/.bin/tsc --noEmit
```
