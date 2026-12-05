# DATA_VIZ.md — Exchange Charts, Depth Curves & Table Grammar for `uikit-vault` (v2.2.0)

Financial visualizations in **Vault — Crypto Exchange** prioritize fast anomaly spotting, exact price alignment, and colorblind-safe distinction across both Dark trading-floor and Light transactional themes.

---

## 1. Five-Series Exchange Chart Palette

Every chart consumes `--chart-1` through `--chart-5` directly from `tokens.css` so theme switching stays synchronized without re-rendering hardcoded hex arrays:

| Token | Dark Mode (`#161a1e` Surface) | Light Mode (`#ffffff` Surface) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#f0b90b` (`9.70:1` AAA) | `#8a6400` (`5.38:1` AA) | Mark / Index Price, Portfolio NAV, Primary Benchmark |
| `--chart-2` | `#0ecb81` (`8.23:1` AAA) | `#057a4b` (`5.40:1` AA) | Buy Volume, Cumulative Bid Depth, Positive Realized PnL |
| `--chart-3` | `#f6465d` (`4.96:1` AA) | `#c92a42` (`5.39:1` AA) | Sell Volume, Cumulative Ask Depth, Drawdown / Short Exposure |
| `--chart-4` | `#38bdf8` (`8.16:1` AAA) | `#0369a1` (`5.93:1` AA) | Open Interest, Perpetual Funding Basis, Hot-Wallet Flow |
| `--chart-5` | `#b7bdc6` (`9.25:1` AAA) | `#474d57` (`8.44:1` AAA) | 20/50 Moving Average, Custody Reserve Floor, Prior-Period Baseline |

---

## 2. Axis, Gridline & Crosshair Contrast

- **Gridlines (`--chart-grid`)**: `rgba(234, 236, 239, 0.08)` in dark / `rgba(30, 35, 41, 0.08)` in light — whisper-quiet horizontal price levels (`1px` solid or `2 3` dash) that never overpower candles or lines.
- **Axis Labels (`--chart-axis`)**: `#848e9c` (`5.27:1` AA on `#161a1e`) in dark / `#5e6673` (`5.79:1` AA on `#ffffff`) in light, strictly set in `11px` `JetBrains Mono` with `tabular-nums`. Place the price axis on the **right edge** following institutional trading conventions.
- **Interactive Crosshair**: `1px dashed var(--vt-border-strong)` vertical and horizontal guides with solid price/time pill tags anchored directly on the axes using `var(--vt-surface-3)` + `var(--foreground)`.

---

## 3. Core Visualization Archetypes

### A. Market Sparklines (`templates/Sparkline.tsx`)
- Aspect height `28px`–`40px`, `1.75px` crisp polyline, `0.14` opacity area polygon beneath.
- Color tone maps semantically: `bid` (`var(--vt-bid)`), `ask` (`var(--vt-ask)`), or `gold` (`var(--chart-1)`).
- Always attach `role="img"` and an informative `aria-label` summarizing start, end, and net change (e.g., `"BTC/USDT 7-day trend, +3.18% upward"`).

### B. Orderbook Depth Bars (`templates/OrderBookDepthPanel.tsx`)
- Render horizontal cumulative depth bars behind numeric columns using `var(--vt-bid-wash)` and `var(--vt-ask-wash)` (`12%`–`15%` alpha) so foreground numerals keep `>= 10:1` readability in dark mode.
- Scale bar magnitude via `transform: scaleX(ratio)` anchored to the right edge (`transform-origin: right center`) — zero CSS `width` animations.

### C. Candlestick & Funding Charts
- Bullish candles: `var(--vt-bid)` body & wick; bearish candles: `var(--vt-ask)` body & wick.
- Pair volume histogram bars underneath at `20%` chart height with `0.35` opacity so price action remains dominant.
- Display OHLCV readout directly inside the module top header (`O 93,810.00  H 94,640.00  L 93,420.00  C 94,280.50  V 14.2K`) updating live on hover.

### D. Institutional Data Tables & Blotters
- Sticky `32px` uppercase `10.5px` mono column headers in `var(--muted-foreground)` over `var(--surface)`.
- Row height `32px`–`40px` separated by `1px solid var(--border)` hairlines — avoid heavy zebra striping.
- Right-align all numerical columns (`Price`, `Size`, `Notional`, `Fee`, `24h Vol`); left-align symbols, pairs, and status badges.

---

## 4. Colorblind-Safe Encoding Rules

Because red-green color vision deficiency affects ~8% of male traders, Vault enforces redundant encoding on every directional chart and table:

1. **Explicit Signs + Icons**: Always pair bid/ask percentages with `+`/`-` and `TrendUp`/`TrendDown` glyphs.
2. **Spatial & Pattern Separation**: Place asks above the spread bar and bids below it; use dashed strokes (`strokeDasharray="4 3"`) for secondary comparison lines (`--chart-5` moving averages) and solid strokes for primary price (`--chart-1`).
3. **Hollow vs Filled Option**: Allow candlestick modules to toggle hollow bullish candles vs filled bearish candles inside Terminal Settings.
