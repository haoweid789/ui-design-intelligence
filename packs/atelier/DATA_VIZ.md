# DATA_VIZ.md — Atelier — Luxury Gallery Data Visualization Spec (v2.2.0)

Atelier data visualizations appear in private clienteling consoles, seasonal sell-through briefings, edition allocation trackers, and inventory archives. Charts obey the same gallery discipline as packshots: flat monochrome foundations, hairline rules, `0px` bar corners, `tabular-nums` axes, and a restrained five-series palette anchored by obsidian ink and warm bronze-taupe.

---

## 1. Five-Series Colorblind-Safe Palette (`--chart-1`..`--chart-5`)

All five series pair distinct luminance steps with optional stroke dash patterns (`solid`, `dashed`, `dotted`) so trends stay legible under deuteranopia, protanopia, tritanopia, and monochrome print.

| Token | Light Hex | Dark Hex | Primary Role | Pattern Backup |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0a0a0a` | `#f8f7f5` | Flagship gross volume / primary trend line | Solid `1.75px` stroke |
| `--chart-2` | `#8a7967` | `#b8a692` | Capsule edition sell-through / bronze accent series | Solid `1.75px` + square vertex marker |
| `--chart-3` | `#4b5563` | `#9ca3af` | Prior-season benchmark / private waitlist baseline | Dashed (`4 3`) stroke |
| `--chart-4` | `#2d5a3d` | `#7db892` | Verified provenance / bespoke client retention | Dotted (`2 3`) stroke |
| `--chart-5` | `#9e2a2b` | `#e07a7b` | Allocation deficit / return exception alerts | Double-weight hairline marker |

- **Gridlines (`--chart-grid`)**: `rgba(10, 10, 10, 0.10)` (Light) / `rgba(248, 247, 245, 0.12)` (Dark), horizontal rules only (`1px` crisp stroke; omit vertical gridlines).
- **Axis Labels (`--chart-axis`)**: `#6e6c68` (Light, `5.24:1` AA) / `#a6a29a` (Dark, `7.78:1` AAA), rendered in `10px` uppercase `JetBrains Mono` with `tabular-nums`.

---

## 2. Chart Archetypes & Geometry Rules

1. **Sparkline (`templates/Sparkline.tsx`)**:
   - Crisp `1.75px` polyline bound to `var(--chart-1)` (or `var(--chart-2)` for bronze editions) with a whisper `0.10` fill polygon beneath.
   - Zero rounded linecaps (`strokeLinecap="butt"`, `strokeLinejoin="miter"`) to echo `0px` architectural corners.
   - Terminal data point marked with a crisp `4px × 4px` square node (never a circular dot).
2. **Allocation & Sell-Through Bars**:
   - Horizontal and vertical bars MUST have `0px` corner radius (`rx="0"`).
   - Direct value labels sit right-aligned in `JetBrains Mono` `tabular-nums` beside each bar, removing the need for cluttered hover-only guesswork.
3. **Editorial Data Tables**:
   - Header cells (`<th>`) set in `10px`–`11px` uppercase tracked `Inter` (`font-semibold tracking-[0.12em]`) over a `1px solid var(--at-underline)` bottom rule.
   - Body cells (`<td>`) separated by `1px solid var(--border)` with numeric columns strictly right-aligned in `JetBrains Mono` `tabular-nums`.
   - Zero zebra-striping fills; use crisp horizontal hairlines and subtle hover shift to `var(--at-packshot)`.
4. **Tooltips & Crosshairs**:
   - Sharp `0px` `var(--popover)` tooltip box bordered by `1px solid var(--at-underline)` with `var(--at-shadow-plinth)` and vertical `1px` crosshair in `var(--at-border-strong)`.

---

## 3. Screen-Reader & Accessibility Parity

- Every `<Sparkline />` and analytical `<svg>` declares `role="img"` and a quantitative `aria-label` (e.g., `aria-label="Autumn capsule weekly sell-through rising from 42% to 88%"`).
- Multi-series charts MUST include a visually hidden `<table className="sr-only">` presenting exact period labels and formatted series totals for assistive technology users.
- Never rely solely on hue to signal positive vs. negative allocation deltas: always pair directional prefixes (`+14.2%`, `-3.1%`) or `@phosphor-icons/react` `TrendUp` / `TrendDown` icons with semantic tones.
