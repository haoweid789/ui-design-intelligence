# DATA_VIZ.md — Whiteboard — Infinite Canvas (v2.2.0)

Data visualization rules for workshop participation sparklines, sticky-cluster vote distributions, and flow diagrams.

---

## 1. Five-Series Workshop Telemetry Palette

| Token | Light Hex | Dark Hex | Semantic Assignment |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#3b5bfd` | `#60a5fa` | Total board participation & active collaborators |
| `--chart-2` | `#0f766e` | `#34d399` | Mint cluster resolution & shipped action items |
| `--chart-3` | `#d97706` | `#ffd02f` | Sunlit yellow ideation volume & top-voted proposals |
| `--chart-4` | `#be123c` | `#fb7185` | Coral blockers & dependency risk flags |
| `--chart-5` | `#6d28d9` | `#c4b5fd` | Facilitator template reuse & cross-team forks |

---

## 2. Colorblind-Safe Cluster Encoding

- Never identify sticky clusters or vote leaders by color fill alone. Pair every sticky color (`Yellow`, `Mint`, `Coral`, `Sky`) with a text cluster tag (`Discovery`, `Ship`, `Risk`, `Research`) and explicit numeric vote tally (`+12`).
- Connector strokes maintain `>= 3:1` graphical contrast against the dot-grid floor in both Light and Dark modes.

---

## 3. Sparklines, Connectors & Tables

- **Sparklines (`Sparkline.tsx`)**: Smooth `1.8px` cobalt stroke over soft area wash (`14%` opacity) with `role="img"` and descriptive `aria-label`.
- **Flow Connector SVG**: Curved cubic Bezier connectors (`strokeWidth="2.2"`) terminating in crisp directional dots/arrowheads, with opaque pill labels (`rx="6"`) guaranteed clear of every line and card edge.
- **Directory Tables**: Right-align numeric columns (`Stickies`, `Votes`, `Participants`) with `font-mono tabular-nums`.
