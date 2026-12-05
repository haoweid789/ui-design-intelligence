# DATA_VIZ.md — Treasury & Corporate Spend Visualization Grammar (v2.2.0)

## 1. Five-Series Colorblind-Safe Palette (`--chart-1`..`--chart-5`)

Every chart series in **Tally — Corporate Spend** exceeds both WCAG 1.4.11 (`3:1` non-text contrast) and WCAG 2.2 AA (`4.5:1` label contrast) on canvas and card surfaces across both Light and Dark themes:

| Token | Light Mode (on `#ffffff` / `#f4f2f0`) | Dark Mode (on `#0e0e0d` / `#181816`) | Semantic Financial Series |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#1a1919` (`17.54:1` / `15.71:1`) | `#e4f222` (`15.66:1` / `14.41:1`) | Net corporate card spend (primary line / bar) |
| `--chart-2` | `#596e00` (`5.75:1` / `5.15:1`) | `#f5f4f1` (`17.56:1` / `16.17:1`) | Treasury yield & cash reserves |
| `--chart-3` | `#146c43` (`6.45:1` / `5.78:1`) | `#4ade80` (`11.08:1` / `10.20:1`) | Auto-approved in-policy spend & savings |
| `--chart-4` | `#9a5504` (`5.71:1` / `5.12:1`) | `#fbbf24` (`11.57:1` / `10.65:1`) | Pending review / receipt required |
| `--chart-5` | `#b91c1c` (`6.47:1` / `5.79:1`) | `#f87171` (`6.98:1` / `6.43:1`) | Out-of-policy flags & declined attempts |

> **Rule on Raw Acid-Lime in Light Charts**: Never draw thin `1.5px` strokes in `#d9f018` over `#ffffff` (contrast is only `1.28:1`). Use `--chart-1` (`#1a1919`) or `--chart-2` (`#596e00`) for light-mode strokes and reserve `#d9f018` exclusively for solid fill bars enclosed by dark ink or soft low-opacity area washes underneath a high-contrast stroke.

---

## 2. Axis, Gridline & Tooltip Standards

- **Gridlines**: Horizontal-only hairlines using `var(--chart-grid)` (`rgba(12, 10, 8, 0.08)` light / `rgba(245, 244, 241, 0.10)` dark). Omit vertical gridlines on sparklines and 12-month spend trends.
- **Axis Labels**: `11px` `font-mono tabular-nums` in `var(--chart-axis)` (`#686663` light `5.72:1` / `#a8a5a0` dark `7.87:1`). Right-align Y-axis currency ticks (`$0`, `$50k`, `$100k`, `$150k`).
- **Tooltips**: Render inside `var(--tl-charcoal)` (`#1a1919` light / `#262522` dark) cards with `var(--tl-on-charcoal)` ink, `rounded-[var(--radius-btn)]`, `shadow-[var(--tl-shadow-sheet)]`, exact tabular currency readouts, and percentage delta vs prior period.

---

## 3. Chart Archetypes

### KPI Trend Sparklines (`Sparkline.tsx`)
- Fixed crisp `1.75px` polyline stroke in `var(--chart-1)` (or configurable series token) with subtle `12%` opacity area fill beneath.
- Include an accessible `<svg role="img" aria-label="...">` and `<title>` stating the metric trend (e.g., `"30-day operating spend trend from $118,400 to $142,890"`).
- Optional end-point dot (`r="2.5"`) highlighting the latest period without obscuring the slope.

### Policy Utilization & Department Cap Bars
- Horizontal `6px`–`8px` track on `var(--surface)` (`border border-[var(--border)] rounded-full`) with `.tl-policy-bar` (`scaleX` animation).
- Threshold encoding:
  - `0%–79%`: `var(--tl-charcoal)` in light mode (`var(--primary)` in dark mode) or `var(--primary)` framed by dark border.
  - `80%–94%`: `var(--warning)` + explicit percentage label (`86% of cap`).
  - `>= 95%`: `var(--destructive)` + `Warning` icon + `Cap reached` label.

### Financial Ledger Tables (`SpendPolicyLedger.tsx`)
- Always pair sparklines or stacked policy bars with exact tabular ledger rows below.
- Never truncate dollar amounts on desktop (`whitespace-nowrap`). On narrow mobile containers (`< 640px`), hide secondary department/ID columns cleanly or collapse into a stacked card row while keeping Merchant, Status Badge, and Amount visible without horizontal overflow.

---

## 4. Colorblind-Safe Redundant Encoding

Never rely solely on hue to differentiate chart series or expense states:
- Combine **line dash patterns** (`solid` for actual spend, `4 3` dashed for monthly budget cap, `2 2` dotted for prior-year baseline).
- Pair every legend entry and status pill with a distinct shape or `@phosphor-icons/react` glyph (`CheckCircle`, `Warning`, `LockSimple`, `TrendUp`).
