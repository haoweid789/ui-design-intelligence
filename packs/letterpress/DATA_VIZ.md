# DATA_VIZ.md — Letterpress Editorial Metrics & Accessible Charts (v2.2.0)

Editorial tools need calm, scannable metrics—readership cadence, check-in participation, highlight density, and archive growth—never noisy neon control rooms.

---

## 1. Five-Series Semantic Palette (`--chart-1..5`)

| Token | Light Mode | Dark Mode | Editorial Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#1d4ed8` (Cobalt) | `#60a5fa` | Primary readership / published letters |
| `--chart-2` | `#b45309` (Warm Ochre) | `#fbbf24` | Highlighted passages & annotations |
| `--chart-3` | `#166534` (Botanical Sage) | `#4ade80` | Team check-in completion rate |
| `--chart-4` | `#7c3aed` (Evening Plum) | `#c4b5fd` | Long-form handbook revisions |
| `--chart-5` | `#b91c1c` (Pressroom Crimson) | `#f87171` | Overdue reviews / stalled drafts |

Grid lines bind strictly to `--chart-grid` (`rgba(31, 29, 26, 0.08)` light / `rgba(245, 241, 232, 0.1)` dark) and axis labels bind to `--chart-axis` (`--muted-foreground`).

---

## 2. Colorblind-Safe Distinction

Never distinguish multi-series charts by color alone:
- Pair line series with distinct stroke dashes (`solid`, `6 3`, `2 3`) or endpoint markers (circle, diamond, triangle).
- Place direct end-of-series value callouts in `JetBrains Mono` (`tabular-nums`) inside opaque rounded pill backdrops (`rx="4"`) so labels never collide with strokes or neighboring numbers.
- Keep chart legends aligned top-left directly beneath the card title so readers parse units before scanning curves.

---

## 3. Sparkline & Table Accessibility Contract

- Every `<Sparkline />` (`templates/Sparkline.tsx`) MUST render:
  1. An `<svg role="img" aria-label="...">` bound purely to `var(--chart-1)`..`var(--chart-5)` with zero hardcoded `#hex` fills.
  2. A companion `<table className="sr-only">` listing every period and exact value so screen readers access raw figures effortlessly.
- Tabular reports align text left, right-align numbers with `tabular-nums`, and separate rows using `1px solid var(--border)` hairlines without heavy alternating zebra stripes.
