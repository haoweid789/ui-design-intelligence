# Erpgrid — Enterprise Suite — Design System Specification (v2.2.0)

## 1. Visual Thesis

**Erpgrid — Enterprise Suite** brings quiet operational discipline to complex financial, procurement, and supply-chain applications. Rather than leaning on saturated marketing gradients, it separates chrome from operational panels via a calibrated **warm neutral ladder** (`#f8f7f5` canvas, `#f1efec` rail, `#ffffff` pure-white application frames), reserves dark charcoal (`#1a1918`) for decisive primary buttons, uses flat enterprise cobalt (`#0a6ed1`) for structural bands and active tab indicators, and holds crimson (`#c73828`) back exclusively for compliance holds and audit exceptions.

---

## 2. Color System & Verified WCAG 2.2 AA/AAA Matrix

### Light Mode (Default — Warm Neutral Application Frame)

| Token | Hex | Role | Paired Surface | Contrast Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--ep-bg`) | `#f8f7f5` | Warm neutral outer canvas | — | — | Base |
| `--app-bg` (`--ep-app-bg`) | `#f1efec` | Recessed frame strip & secondary well | — | — | Rail |
| `--surface` (`--ep-surface`) | `#ffffff` | Pure white operational panel & ledger card | — | — | Frame |
| `--foreground` (`--ep-ink`) | `#1a1918` | Primary charcoal ink & primary controls | `#f8f7f5` / `#ffffff` | `16.40:1` / `17.56:1` | AAA |
| `--ep-ink-secondary` | `#3f3d3a` | Secondary narrative & line-item details | `#ffffff` | `10.83:1` | AAA |
| `--muted-foreground` (`--ep-muted`) | `#57534e` | GL account codes, timestamps, metadata | `#f8f7f5` / `#ffffff` | `7.13:1` / `7.63:1` | AAA |
| `--primary` (`--ep-cobalt`) | `#0a6ed1` | Flat cobalt header band, active bar & links | `#ffffff` ink / `#ffffff` bg | `5.04:1` / `5.04:1` | AA |
| `--ep-cobalt` on canvas | `#0a6ed1` | Interactive links on warm canvas | `#f8f7f5` | `4.71:1` | AA |
| `--ep-cobalt-hover` | `#0856a6` | Cobalt button hover & pressed state | `#ffffff` ink | `7.26:1` | AAA |
| `--highlight` / `--destructive` | `#c73828` | Sparse policy hold & audit exception signal | `#ffffff` / `#f8f7f5` | `5.22:1` / `4.87:1` | AA |
| `--success` | `#157347` | Approved PO & reconciled journal status | `#ffffff` | `5.87:1` | AA |
| `--warning` | `#9a5b00` | Pending approval queue & variance watch | `#ffffff` | `5.43:1` | AA |
| `--border` | `#e2ded8` | Crisp 1px warm-stone frame border | `#ffffff` | — | Structural |
| `--border-strong` | `#cbc5bc` | Input borders, Select triggers, table rules | `#ffffff` | — | UI 3:1+ |

### Dark Charcoal Mode (`[data-theme="dark"]` / `.dark`)

| Token | Hex | Role | Paired Surface | Contrast Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` | `#121211` | Warm charcoal dark canvas | — | — | Base |
| `--surface` | `#1c1b1a` | Elevated dark application frame panel | — | — | Frame |
| `--foreground` | `#f4f3f1` | Warm ivory-white primary ink | `#121211` / `#1c1b1a` | `16.90:1` / `15.51:1` | AAA |
| `--ep-ink-secondary` | `#d6d3ce` | Secondary ledger prose & notes | `#1c1b1a` | `11.52:1` | AAA |
| `--muted-foreground` | `#a8a29e` | GL account codes & audit timestamps | `#121211` / `#1c1b1a` | `7.43:1` / `6.82:1` | AAA / AA+ |
| `--primary` (`--ep-cobalt`) | `#60a5fa` | Dark-mode enterprise cobalt accent | `#121211` ink / `#1c1b1a` bg | `7.37:1` / `6.76:1` | AAA / AA+ |
| `--highlight` / `--destructive` | `#f87171` | Dark-mode exception hold alert | `#1c1b1a` | `6.22:1` | AA |
| `--success` | `#4ade80` | Dark-mode approved & posted indicator | `#1c1b1a` | `9.87:1` | AAA |
| `--warning` | `#fbbf24` | Dark-mode pending queue warning | `#1c1b1a` | `10.30:1` | AAA |
| `--border` | `#2e2c29` | Dark warm-stone hairline divider | `#1c1b1a` | — | Structural |

---

## 3. Typography Ladder & Tabular Discipline

Erpgrid uses **weight differentiation within `Inter`** paired with **`JetBrains Mono`** for every ledger identifier and financial figure so high-density rows remain immediately scannable:

| Role | Font Family | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Frame Display | `Inter` | `clamp(30px, 3.6vw, 44px)` | `700` | `1.12` | `-0.025em` |
| Section Heading | `Inter` | `24px–28px` | `600` | `1.22` | `-0.02em` |
| Panel Frame Title | `Inter` | `16px–18px` | `600` | `1.30` | `-0.01em` |
| Lead Summary | `Inter` | `16px` | `400` | `1.55` | `0em` |
| Standard Body & Table Cell | `Inter` | `13.5px–14.5px` | `400` | `1.45` | `0em` |
| Navigation & Button Label | `Inter` | `13px` | `500` | `1.20` | `0em` |
| Table Header / Eyebrow | `Inter` | `11px` | `600` | `1.30` | `0.07em` (uppercase) |
| KPI Value | `JetBrains Mono` | `24px–30px` | `600` | `1.10` | `-0.02em` (`tabular-nums`) |
| GL Code / PO ID / Currency | `JetBrains Mono` | `12px–13.5px` | `500` | `1.35` | `0em` (`tabular-nums`) |

---

## 4. `0.25rem` Application-Frame Geometry & Specular Framing

- **Radius Budget**: Primary buttons, text inputs, custom Select triggers, table containers, and status chips stay crisp at `0.25rem` (`4px`). Outer workspace frames and command dialogs step gently to `0.375rem` (`6px`). Never exceed `0.5rem` (`8px`).
- **Specular Hairline Depth (`--ep-shadow-frame`)**: Every white application frame on the `#f8f7f5` warm neutral canvas carries a subtle specular inner top edge (`0 1px 0 rgba(255, 255, 255, 0.9) inset`) paired with a crisp `1px solid #e2ded8` border and faint structural grounding shadow (`0 1px 2px rgba(26, 25, 24, 0.06)`). In Dark mode, top-edge specular framing uses `0 1px 0 rgba(255, 255, 255, 0.08) inset`.

---

## 5. Flagship Hero Card & Visual Centerpiece Architecture

Erpgrid's landing hero replaces decorative illustrations with a live **Executive Finance & Supply Application Frame**:

1. **Flat Cobalt Frame Header**: Anchors the hero card with a `#0a6ed1` cobalt band (or dark `#1c2d4a` specular band in Dark mode) displaying active fiscal period (`FY2026 · Period 11 Close`), live entity selector buttons (`Consolidated`, `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`), and live close-status indicator.
2. **Real-Time Close-Readiness SVG Radial Gauges**: Paired high-precision rings for `Period Close Readiness (%)` and `Supply Fill Rate (%)` with `JetBrains Mono` centered percentages and zero stroke clipping.
3. **Collision-Free Cash & Procurement Coordinate Grid**: Multi-week reconciled vs. committed trajectory plotted on labeled horizontal rules where every value annotation sits inside an **opaque rounded pill (`rx="4"`)** with guaranteed clearance from gridlines, axes, and neighboring labels.
4. **Live Synchronized Ledger State**: Approving or holding purchase orders inside the `Ledger` screen updates the Hero Frame's pending count, committed spend, and close-readiness percentage in real time.

---

## 6. Card Archetypes & Do / Don't

### Approved Archetypes
1. **Application Frame Panel (`.ep-frame`)**: `#ffffff` ground, `1px solid #e2ded8`, `0.25rem` radius, specular top hairline, `16px–24px` padding, optional flat `#f3f1ee` inset header bar.
2. **KPI Metric Tile**: Compact white tile with eyebrow label, `JetBrains Mono` figure formatted via `.toLocaleString("en-US")`, subtle delta badge, and bottom hairline accent.
3. **Dense Approval Ledger Table**: Crisp horizontal hairlines, optional `Compact` (`7px` vertical cell padding) vs `Standard` (`12px`) density toggle, toggleable `GL Account` mono column, right-aligned amounts, and charcoal `Approve` / crimson-outline `Hold` actions.

### Do / Don't

| Do | Don't |
| :--- | :--- |
| Keep primary workflow buttons charcoal (`#1a1918` / `#ffffff`). | Never make every row action bright red or saturated neon. |
| Reserve `#c73828` crimson strictly for holds & audit exceptions. | Never use crimson for general branding or positive metrics. |
| Format every amount via `.toLocaleString("en-US")` & `tabular-nums`. | Never print unformatted ledger amounts like `$482900`. |
| Place SVG labels inside opaque `rx="4"` pills with generous spacing. | Never let chart labels collide with lines or adjacent digits. |
| Support live Row Density and GL Code toggles from Settings. | Never hardcode static table density that ignores user settings. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Erpgrid — Enterprise Suite** `var(--radius)` (`0.25rem`) geometry (`--duration-fast: 130ms`, `--disabled-opacity: 0.46`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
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
| `--chart-1` | `#0a6ed1` | `#60a5fa` | Primary series & lead KPI trend |
| `--chart-2` | `#1a1918` | `#d6d3ce` | Secondary comparison series |
| `--chart-3` | `#157347` | `#4ade80` | Positive / throughput / cohort series |
| `--chart-4` | `#9a5b00` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#c73828` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(26, 25, 24, 0.09)` | `rgba(244, 243, 241, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#57534e` | `#a8a29e` | Tabular tick labels & legend captions |
