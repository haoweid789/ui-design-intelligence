# Advisory — Consulting Hub — Editorial Voice & Content Standards (v2.2.0)

## 1. Executive Voice Principles

Advisory copy reads like a peer-reviewed quarterly partner memorandum — calm, empirical, concise, and free of promotional exclamation marks or startup slang.

- **Lead with the thesis**: State the quantified shift or strategic conclusion first (`"Capital discipline lifts European industrial EBITDA by 148 bps through FY2028"`), not vague promises.
- **Active, institutional verbs**: Prefer *Inspect*, *Benchmark*, *Allocate*, *Review*, *Download*, *Configure*, *Save preferences* over casual phrasing.
- **Zero hype adjectives**: Never write *"revolutionary"*, *"game-changing"*, *"supercharged"*, or *"magic"*.

---

## 2. Numerals, Currencies & Footnote Formatting

1. **Tabular Numerals Everywhere**: Pair all percentages, basis points, monetary amounts, citation counts, and ISO dates with `.av-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`).
2. **Locale-Formatted Figures**: Always format quantities above `999` with `.toLocaleString("en-US")` (e.g., `$185,000`, `14,280 citations`, `€4.43B`) — never emit raw unseparated digits.
3. **Basis-Point Precision**: Express margin changes in explicit basis points (`+148 bps`, `-34 bps`) alongside percentage totals (`24.6%`).
4. **Footnote Indices**: Use bracketed monospaced indices (`[01]`, `[02]`, `[03]`) linking KPI claims and sector forecasts to empirical methodology notes when the user enables footnote indices in Settings.

---

## 3. Standard UI Microcopy Patterns

| Surface | Good Copy | Avoid |
| :--- | :--- | :--- |
| Primary Hero CTA | `Open Sector Briefings` | `Get Started Free!` |
| Research Filter Empty | `No publications match "grid" under Banking & Capital. Reset filters to view all 8 briefings.` | `Oops! Nothing here yet.` |
| Clipboard Success | `Install command copied to clipboard.` | `Copied!` |
| Clipboard Failure | `Clipboard access was blocked by this browser. Select the command text manually to copy.` | *(silent failure)* |
| Settings Save | `Preferences saved for this session — Briefings, Research, and Engagements updated.` | `Saved!` |
| Form Validation | `Enter a valid corporate email address (for example, partner@northstar.example.com).` | `Invalid input` |

---

## 4. Brand-Safe Entities & Sample Data

Use exclusively fictional, neutral organizations and RFC 2606 domains across all copy, tables, and demos:
- **Organizations**: `Advisory Partners`, `Northstar Industrial`, `Kestrel Financial`, `Vesper Logistics`, `Arbor Health Systems`, `Helios Energy Holdings`.
- **Domains**: `advisory-partners.example.com`, `northstar.example.com`, `kestrel.example.com`.
