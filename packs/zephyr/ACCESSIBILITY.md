# ACCESSIBILITY.md — Zephyr — Inference Cloud WCAG 2.2 AA/AAA Specification (v2.2.0)

Zephyr targets full **WCAG 2.2 Level AA** conformance across both Dark Blueprint (`#0a0a0c`) and Daylight Blueprint Sheet (`#f7f7f9`) themes, reaching **Level AAA (`>= 7.0:1`)** on primary ink, Signal Orange dark-mode CTAs, and Violet telemetry highlights.

---

## 1. Verified Contrast Audit Matrix

| Context | Foreground | Background | Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- |
| Dark primary copy | `#f4f4f6` (`--foreground`) | `#0a0a0c` (`--background`) | **18.01:1** | AAA Pass |
| Dark panel copy | `#f4f4f6` (`--foreground`) | `#141418` (`--surface`) | **16.73:1** | AAA Pass |
| Dark muted eyebrows / TH | `#8f8f9e` (`--muted-foreground`) | `#0a0a0c` / `#141418` | **6.21:1 / 5.77:1** | AA Pass |
| Dark primary CTA button | `#0a0a0c` (`--primary-foreground`) | `#f97316` (`--primary`) | **7.06:1** | AAA Pass |
| Dark violet highlight badge | `#0a0a0c` (`--zp-violet-ink`) | `#a78bfa` (`--highlight`) | **7.27:1** | AAA Pass |
| Dark orange inline telemetry | `#f97316` (`--primary`) | `#0a0a0c` / `#141418` | **7.06:1 / 6.55:1** | AAA / AA Pass |
| Dark coral fault text | `#f87171` (`--destructive`) | `#0a0a0c` / `#141418` | **7.15:1 / 6.64:1** | AAA / AA Pass |
| Light primary copy | `#0e0e11` (`--foreground`) | `#f7f7f9` / `#ffffff` | **18.01:1 / 19.27:1** | AAA Pass |
| Light muted metadata | `#575766` (`--muted-foreground`) | `#f7f7f9` / `#ffffff` | **6.63:1 / 7.09:1** | AA / AAA Pass |
| Light primary CTA button | `#ffffff` (`--primary-foreground`) | `#c2410c` (`--primary`) | **5.18:1** | AA Pass |
| Light burnt-orange inline text | `#c2410c` (`--primary`) | `#f7f7f9` / `#ffffff` | **4.84:1 / 5.18:1** | AA Pass |
| Light deep-violet highlight | `#6d28d9` (`--highlight`) | `#f7f7f9` / `#ffffff` | **6.64:1 / 7.10:1** | AA / AAA Pass |

**Hard Rule**: Never pair white text (`#ffffff` / `#f4f4f6`) on `#f97316` Signal Orange in Dark Mode (`2.80:1` failure). Always bind button foregrounds to `var(--primary-foreground)`.

---

## 2. Keyboard Navigation Map & Overlay Contracts

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Every page | Reveals `<a href="#main-content">Skip to content</a>` fixed top-left with `2px` focus ring |
| `Cmd+K` / `Ctrl+K` | Global console | Opens `<CommandPalette />` and focuses search input immediately |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` | Cycles highlighted command row cyclically with visible `2px` orange left bar |
| `Enter` | `<CommandPalette />`, `<GpuClusterMatrix />` | Executes active command or selects focused GPU cluster cell |
| `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` | `<GpuClusterMatrix />` | Moves selection across the `4×4` GPU rack matrix and updates inspector telemetry |
| `Escape` | Nested modals, palettes, drawers | Calls `e.stopPropagation()` and closes **only the topmost overlay**, restoring focus to the opener button |
| `Tab` / `Shift+Tab` | Open mobile drawer (`InferenceCloudShell`) | Wraps keyboard focus strictly inside the drawer until closed |

---

## 3. Focus Rings, Landmarks & ARIA Semantics

- **Focus-Visible Indicator**: Global `:focus-visible` enforces `outline: 2px solid var(--focus-ring); outline-offset: 2px;` (`#f97316` in Dark Mode, `#c2410c` in Light Mode). Never suppress outlines with `outline-none` unless replacing them with an equivalent `focus-visible:outline-2` rule.
- **Landmarks**: Every page renders exactly one `<main id="main-content">`, a labeled `<nav aria-label="...">`, and a `<header>` / `<footer>` outside `<main>`. Active nav items set `aria-current="page"`.
- **Sortable Table Headers**: `<ThroughputBenchmarkTable />` applies `aria-sort="ascending" | "descending" | "none"` on sortable `<th>` columns and renders explicit `<button type="button">` sort controls inside each header.
- **Live Telemetry & Clipboard Feedback**: Copy confirmations (`"COPIED"`), settings persistence toasts, and GPU drain confirmations announce inside `role="status"` / `aria-live="polite"` regions so screen reader users never miss state transitions.
- **Non-Color Status Redundancy**: `<StatusBadge />` and `<GpuClusterMatrix />` always combine color with explicit uppercase status labels (`ACTIVE`, `SCALING`, `THERMAL`, `DRAINING`, `FAULT`) and geometric meter fill percentages—never color alone.

---

## 4. Forced Colors & Reduced Motion

- **Windows High Contrast (`@media (forced-colors: active)`)**: `tokens.css` remaps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight`, ensuring sharp `2px` panel outlines, active tabs, and focus rings remain crisp in system high-contrast palettes.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables all reveals, calibration sweeps, cell snaps, and pulse animations instantly while preserving full visibility and functional clarity.
- **Minimum Touch Targets**: Interactive mobile buttons, drawer triggers, and filter controls maintain at least `36px–44px` hit area with comfortable spacing so narrow `390px` viewports stay effortless to operate.
