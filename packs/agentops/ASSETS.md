# ASSETS.md — Agentops (`uikit-agentops` v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Use `@phosphor-icons/react` exclusively across terminal chrome, supervisor stage indicators, trace filters, and status pills. Combine sparingly with literal ASCII markers (`[+]`, `[~]`, `[x]`) in CLI copy.

| Category | Verified Exports | Default Size / Weight |
| :--- | :--- | :--- |
| Terminal & Agents | `TerminalWindow`, `Terminal`, `Cpu`, `Code`, `FileCode`, `Command`, `GitBranch`, `TreeStructure`, `Wrench` | `15px–18px`, `regular` / `bold` |
| Execution & Guardrails | `Play`, `Pause`, `SkipForward`, `Stop`, `ArrowsClockwise`, `ShieldCheck`, `ShieldWarning`, `Lightning`, `Pulse`, `Bug`, `Clock` | `14px–16px`, `fill` / `bold` |
| Navigation & Utilities | `MagnifyingGlass`, `Copy`, `Check`, `CheckCircle`, `WarningCircle`, `X`, `XCircle`, `ArrowRight`, `ArrowUp`, `CaretDown`, `GearSix`, `BookOpen`, `Sun`, `Moon`, `SidebarSimple`, `ListChecks` | `14px–16px`, `regular` / `bold` |

- Always add `aria-hidden="true"` to decorative icons alongside text labels, and supply explicit `aria-label` on icon-only buttons (`Step`, `Kill`, `Copy`, `Close`).

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **NEVER draw real-world objects using primitive `<svg>` clipart**: Do NOT draw laptops, monitors, server racks, robots, or cables out of flat `<rect>`, `<circle>`, or `<polygon>` clipart.
- **Verified Media Rule**: Keep developer product surfaces authentic with real interactive terminal panes, precision telemetry SVGs, and structured JSON viewers. When depicting hardware or editorial portraits, use verified local `.webp` assets (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio`, contrast-safe scrims, zero external stock placeholder URLs).

---

## 3. Precision Technical SVG Craft Rules

Every latency sparkline, execution DAG, or telemetry chart inside Agentops MUST obey these 4 craft rules:

1. **Opaque Rounded Label Pills**: Never place floating `<text>` directly across polylines or dashed gridlines. Wrap every plotted badge inside an opaque `<rect rx="4" fill="var(--surface)" stroke="var(--border-strong)" />` backdrop with `>= 8px` clearance from lines and neighboring pills.
2. **Explicit Coordinate Grid & Units**: Draw restrained horizontal dashed gridlines (`var(--chart-grid)`), left-aligned Y-axis ticks (`0 ms`, `60 ms`, `120 ms`), and bottom sequence labels (`T1..T8`) in `JetBrains Mono` (`tabular-nums`).
3. **Tabular Numerals Everywhere**: Enforce `font-variant-numeric: tabular-nums` and `.toLocaleString("en-US")` on every metric so values never jitter or fuse together.
4. **Specular Cockpit Framing**: House technical charts inside hairline-bordered panes featuring `inset 0 1px 0 rgba(255, 255, 255, 0.14)` top specular lighting in Dark mode.

---

## 4. Palette-Locked Studio Photography Prompts (6 Templates)

When generating optional `.webp` editorial media for Agentops documentation or marketing heroes (`0` baked-in text or logos):

1. **Dark Server Rack Hairline**: *Minimalist architectural photograph of matte black datacenter compute blades in void darkness `#070a09`, faint single horizontal row of emerald `#10b981` optical status LEDs catching brushed anodized metal edges, crisp industrial symmetry, 16:9, no text.*
2. **Mechanical Terminal Desk**: *Overhead macro photography of a matte obsidian split mechanical keyboard on dark slate `#0f1513`, single subtle mint `#34d399` underglow edge light, minimal industrial design, high contrast, 4:3, no logos.*
3. **Fiber Optic Patch Bay**: *Close-up technical studio shot of dark braided fiber patch cables plugged into matte charcoal network switch ports, cool grazing top light and subtle emerald laser reflection `#10b981`, `#070a09` background, 16:9, no text.*
4. **Light-Mode Engineering Manual Still Life**: *Minimalist tabletop photograph on pale sage-white matte paper `#f5f8f6`, anodized aluminum USB security key beside a matte black machined dial, soft crisp north skylight, ultra-clean architectural framing, 3:2, no text.*
5. **Monochrome Circuit Wafer Macro**: *Extreme macro photography of dark silicon lithography traces tinted deep pine-slate `#0f1513` with subtle specular reflection lines and emerald interference shimmer, geometric minimalism, 1:1, no text.*
6. **Operations Control Desk**: *Wide architectural interior of a quiet nocturnal engineering studio, dark matte concrete walls `#070a09`, low-glare neutral task lamp illuminating a clean dark desk surface, serene focused mood, 16:9, no logos.*
