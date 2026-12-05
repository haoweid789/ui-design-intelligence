# Erpgrid — Enterprise Suite — Data Visualization Specification (v2.2.0)

## 1. Five-Series Enterprise Finance & Supply Palette (`--chart-1..5`)

Every series provides clear luminance separation in Light and Dark modes and pairs hue with explicit stroke dash patterns or labels for colorblind accessibility:

| Series Token | Light Hex | Dark Hex | Semantic Assignment | Stroke / Pattern Aid |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0a6ed1` | `#60a5fa` | Period Close Readiness & Committed Spend | Solid 2px stroke / filled bar |
| `--chart-2` | `#1a1918` | `#d6d3ce` | Authorized Cost-Center Ceiling | Solid 1.5px stroke / framed track |
| `--chart-3` | `#157347` | `#4ade80` | Supply Fill Rate & Reconciled Journals | Dashed `6 3` stroke |
| `--chart-4` | `#9a5b00` | `#fbbf24` | Pending Controller Approvals | Dotted-dash `8 3 2 3` stroke |
| `--chart-5` | `#c73828` | `#f87171` | Policy Holds & Budget Exceptions | Fine dashed `3 3` alert line |

---

## 2. Precision Telemetry & Zero-Collision SVG Rules

1. **Radial Close-Readiness Gauges**: Use clean `stroke-linecap="butt"` or `round` arcs over a muted `var(--ep-panel-inset)` track with centered `JetBrains Mono` percentage readouts (`94%`, `97.4%`) and explicit label text positioned cleanly beneath the ring so glyphs never overlap strokes.
2. **Coordinate Grid & Opaque Pills**: Every overlaid numeric callout on a time-series or spend curve MUST sit inside an opaque rounded rectangle (`rx="4"`, `fill="var(--surface)"`, `stroke="var(--border-strong)"` or series stroke) positioned above/below data points with at least `10px` vertical clearance so text NEVER collides with polylines or horizontal grid rules.
3. **Cost-Center Utilization Bars**: Display department name, spent vs. budget in `.toLocaleString("en-US")`, and percentage outside the `8px`-tall `0.25rem` bar track; shift fill to `--destructive` (`#c73828`) only if utilization exceeds `95%`.
4. **Sparkline Standard (`templates/Sparkline.tsx`)**: Render horizontal midpoint reference rule (`var(--chart-grid)`), `14%` opacity area wash, 2px crisp polyline, terminal data point circle, descriptive `aria-label`, and an `<table className="sr-only">` reporting minimum, average, maximum, latest value, and sample count.

---

## 3. High-Density Financial Ledger Tables

- Right-align every monetary amount, debit, credit, and percentage column (`text-align: right`) in `.ep-mono` (`tabular-nums`).
- Never suppress table row dividers: maintain `1px solid var(--border)` between rows in both `Standard` and `Compact` densities so controllers trace across wide rows without visual drift.
- Pair every status color (`Approved`, `Pending`, `Held`, `Posted`, `Exception`) with a distinct icon and explicit uppercase label so color is never the sole channel of meaning.
