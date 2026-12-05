# DESIGN.md — Agentops (`uikit-agentops` v2.2.0)

## 1. Visual Thesis

**Agentops — Terminal Agents** is engineered for developers who live inside shells, diffs, and JSON execution traces. The surface runs on an authoritative void-black canvas (`#070a09`) broken only by `1px` pine-slate hairlines (`#1e2d27`), stepped dark panes (`#0f1513`) crowned with specular top-edge lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), ASCII bracket markers (`[+]`, `[~]`, `[x]`), and a single decisive emerald accent (`#10b981` / `#34d399`).

There are zero soft drop-shadow clouds, zero multi-stop gradients, and zero rounded pill buttons competing for visual priority. Every metric reads in tabular `JetBrains Mono`; explanatory architecture notes rest calmly in `Inter`.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 AA/AAA Audit

### Void-Black Terminal (Default: `:root`, `[data-theme="dark"]`, `.dark`)

| Role | CSS Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Void Ground | `--background` / `--ao-bg` | `#070a09` | `--foreground` (`#ecf5f0`) | `18.41:1` | AAA |
| Raw Stream Well | `--app-bg` / `--ao-app-bg` | `#040706` | `--foreground` (`#ecf5f0`) | `19.12:1` | AAA |
| Terminal Pane | `--surface` / `--card` | `#0f1513` | `--foreground` (`#ecf5f0`) | `16.84:1` | AAA |
| Raised Drawer | `--popover` / `--ao-surface-raised` | `#151e1b` | `--foreground` (`#ecf5f0`) | `15.10:1` | AAA |
| Secondary Body | `--ao-ink-secondary` | `#c2d6cc` | `--surface` (`#0f1513`) | `11.82:1` | AAA |
| Muted Telemetry | `--muted-foreground` / `--ao-muted` | `#87a396` | `--surface` (`#0f1513`) | `6.18:1` | AA+ |
| Emerald Primary CTA | `--primary` (`#10b981`) | `#10b981` | `--primary-foreground` (`#041b12`) | `8.53:1` | AAA |
| Active Mint Highlight | `--highlight` (`#34d399`) | `#34d399` | `--highlight-foreground` (`#041b12`) | `11.42:1` | AAA |
| Mint Ink on Pane | `--highlight` (`#34d399`) | `#34d399` | `--surface` (`#0f1513`) | `9.62:1` | AAA |
| Tool RPC Info | `--ao-sky` | `#38bdf8` | `--surface` (`#0f1513`) | `8.85:1` | AAA |
| Token Warning | `--warning` | `#fbbf24` | `--surface` (`#0f1513`) | `11.15:1` | AAA |
| Guardrail Blocked | `--destructive` | `#fb7185` | `--surface` (`#0f1513`) | `6.82:1` | AA+ |

### Sage-Paper Engineering (Light Companion: `[data-theme="light"]`, `.light`)

| Role | CSS Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Light Ground | `--background` / `--ao-bg` | `#f5f8f6` | `--foreground` (`#0c1713`) | `17.52:1` | AAA |
| Terminal Pane | `--surface` / `--card` | `#ffffff` | `--foreground` (`#0c1713`) | `18.61:1` | AAA |
| Secondary Body | `--ao-ink-secondary` | `#2a3f37` | `--surface` (`#ffffff`) | `11.48:1` | AAA |
| Muted Telemetry | `--muted-foreground` / `--ao-muted` | `#4a6359` | `--surface` (`#ffffff`) | `6.68:1` | AA+ |
| Emerald Primary CTA | `--primary` (`#047857`) | `#047857` | `--primary-foreground` (`#ffffff`) | `5.48:1` | AA |
| Emerald Hover CTA | `--ao-primary-hover` | `#065f46` | `--primary-foreground` (`#ffffff`) | `7.58:1` | AAA |
| Warning Amber | `--warning` | `#b45309` | `--surface` (`#ffffff`) | `5.02:1` | AA |
| Guardrail Blocked | `--destructive` | `#be123c` | `--surface` (`#ffffff`) | `6.29:1` | AA |

---

## 3. Typography System

- **Display & CLI (`--font-display`, `--font-mono`)**: `JetBrains Mono`, weights `400`, `500`, `600`, `700` with `font-variant-numeric: tabular-nums`.
- **Documentation Prose (`--font-sans`)**: `Inter`, weights `400`, `500`, `600`, `700`.

| Scale Token | Family | Size | Weight | Line Height | Tracking | Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-hero` | `JetBrains Mono` | `clamp(2rem, 4.2vw, 3.25rem)` | `600` | `1.10` | `-0.03em` | Hero CLI headline |
| `display-section` | `JetBrains Mono` | `clamp(1.5rem, 2.8vw, 2.125rem)` | `600` | `1.16` | `-0.025em` | Section headers |
| `eyebrow-caps` | `JetBrains Mono` | `0.75rem` (`12px`) | `600` | `1.35` | `0.12em` | Uppercase section markers |
| `body-base` | `Inter` | `0.9375rem` (`15px`) | `400` | `1.58` | `0` | Documentation prose, descriptions |
| `cli-line` | `JetBrains Mono` | `0.8125rem` (`13px`) | `400` | `1.55` | `0` | Terminal output, JSON payloads |
| `metric-mono` | `JetBrains Mono` | `0.75rem` (`12px`) | `600` | `1.25` | `0` | `42 ms p50`, `14,280 tok`, `0 retries` |

---

## 4. Hero Card & Visual Centerpiece Architecture

Every Agentops landing route centers on a **Flagship Terminal Cockpit Hero Card** (`.ao-pane`):

1. **Specular Top-Edge Lighting**: Apply `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 14px 36px rgba(0, 0, 0, 0.56)` on Dark panes so the terminal window reads like precision-milled dark anodized steel.
2. **Command Header & Interactive Controls**: Shows active agent session ID (`agentops run --supervisor`), live emerald status pill, and real interactive **Run / Pause / Step / Reset** controls.
3. **Live Streaming Terminal Lines**: Displays timestamped `[PLAN]`, `[TOOL]`, `[GUARD]`, and `[OUT]` execution lines with `.ao-line-append` cadence, blinking emerald block caret (`.ao-caret`), and `IntersectionObserver` offscreen pause.
4. **Tool-Call Latency Strip & Collision-Free SVG Sparkline**: Directly below the terminal output sits a crisp 3-metric tabular latency strip (`p50 42 ms`, `p95 118 ms`, `14,280 tok`) paired with a labeled SVG coordinate sparkline where every data annotation rests inside an opaque rounded `rx="4"` pill (`fill="var(--surface)"`, `stroke="var(--border-strong)"`) with verified coordinate margins and zero text-on-line overlaps.

---

## 5. Surfaces, Geometry & Elevation

- **Interactive Control Radius (`--radius`)**: `0.25rem` (`4px`) for primary buttons, outline buttons, inputs, tabs, and command bars.
- **Terminal Pane Radius (`--radius-md`)**: `0.375rem` (`6px`) for cockpit frames, trace tables, and modal palettes.
- **Inline Code Chip Radius (`--radius-xs`)**: `0.125rem` (`2px`) for keybinding hints (`⌘K`, `Esc`) and inline flags.
- **Status Pill Exception (`--radius-pill`)**: `9999px` strictly reserved for live execution status badges (`Running`, `Completed`, `Blocked`) and pulse dots.
- **Dashed Rhythm Dividers**: Separate major bands with `1px dashed var(--ao-border-dashed)` hairlines rather than heavy horizontal boxes.

---

## 6. Do / Don't Discipline

- **DO** pair `#10b981` and `#34d399` emerald fills with `#041b12` dark ink in Dark mode (`>= 8.5:1 AAA`) and switch to `#047857` with `#ffffff` white ink in Light mode (`5.48:1 AA`).
- **DO** keep buttons crisp `4px` rectangles (`0.25rem`) and communicate status with ASCII markers (`[+]`, `[~]`, `[x]`) plus structured JSON traces.
- **DO** place every SVG sparkline annotation inside an opaque `rx="4"` pill well clear of gridlines and polylines.
- **DON'T** put white ink on `#10b981`, inflate cards to `rounded-2xl`, or paint hero backgrounds with purple/indigo neon blurs.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Agentops — Terminal Agents** full-pill actions paired with `var(--radius)` (`0.25rem`) containers (`--duration-fast: 120ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

### Z-Index Scale
| Layer | Token / Utility | Purpose |
| :--- | :--- | :--- |
| **Base Canvas** | `z-0` | Page background, subtle grids, ambient backdrop graphics |
| **Content** | `z-10` | Cards, tables, forms, inline metric rails |
| **Sticky Chrome** | `z-20` / `z-30` | Sticky topbars, table headers, pinned side rails |
| **Floating Overlays** | `z-40` | Dropdown menus, popovers, combobox listboxes, tooltips |
| **Dialogs & Palette** | `z-50` | Modal dialogs, slide-over drawers, `⌘K` command palette |
| **Notifications** | `z-[60]` | Live toast banners (`role="status"` / `aria-live="polite"`) |
| **Skip Navigation** | `z-[100]` | Keyboard-only `Skip to main content` focus target |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#047857` | `#10b981` | Primary series & lead KPI trend |
| `--chart-2` | `#065f46` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#0369a1` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(12, 23, 19, 0.08)` | `rgba(236, 245, 240, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4a6359` | `#87a396` | Tabular tick labels & legend captions |
