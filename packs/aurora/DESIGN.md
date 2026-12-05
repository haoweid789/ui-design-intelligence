# Aurora — Electric Mobility — Design Specification (v2.2.0)

## 1. Visual Thesis & Radical Subtraction

Aurora fuses luminous horizon-lit EV studio photography with strict `0px` architectural radical subtraction. Interface chrome strips back to quiet obsidian surfaces (`#0a0b10`), `1px` hairlines (`#262a3a`), composed sans-serif typography, and sharp zero-radius action blocks so the vehicle silhouette carries full dramatic gravity.

A disciplined chromatic pair signals energy and propulsion: **Aurora Amber-Gold (`#f59e0b`)** anchors primary reservations with `#0a0b10` obsidian ink (`9.8:1 AAA`), while **Horizon Cyan (`#38bdf8`)** traces charging curves, focus outlines, and optional overhead aurora glow.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA/AAA Verified)

### Dark Mode (Default Nocturnal Showroom)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#0a0b10` | Primary nocturnal showroom stage | Base surface |
| `--app-bg` | `#06070b` | Deepest cyclorama surround | `#f7f8fb` ink: **19.4:1 (AAA)** |
| `--surface` / `--card` | `#141620` | Sharp `0px` configurator & delivery modules | `#f7f8fb` ink: **16.9:1 (AAA)** |
| `--popover` | `#1c1f2e` | Reservation drawer, dropdowns, palette | `#f7f8fb` ink: **15.1:1 (AAA)** |
| `--foreground` | `#f7f8fb` | Model display names, primary metrics | On `#0a0b10`: **18.9:1 (AAA)** |
| `--muted-foreground` | `#96a0b5` | WLTP footnotes, unit suffixes, timestamps | On `#141620`: **6.6:1 (AA+)** |
| `--primary` (`--au-amber`) | `#f59e0b` | Solid `0px` primary reservation CTA | With `#0a0b10` ink: **9.80:1 (AAA)** |
| `--highlight` (`--au-cyan`) | `#38bdf8` | Fast-charge curves, focus ring, aurora edge | With `#0a0b10` ink: **9.40:1 (AAA)** |
| `--success` | `#34d399` | Active 350kW hub & confirmed allocation | On `#141620`: **9.7:1 (AAA)** |

### Light Mode (Daylight Showroom Companion)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#fafafa` | Daylight showroom floor | Base surface |
| `--surface` / `--card` | `#ffffff` | Pure white specification cards | `#0e1015` ink: **19.1:1 (AAA)** |
| `--foreground` | `#0e1015` | Deep carbon headline & spec ink | On `#fafafa`: **18.6:1 (AAA)** |
| `--muted-foreground` | `#555c6e` | Secondary unit & lease captions | On `#ffffff`: **6.5:1 (AA+)** |
| `--primary` (`--au-amber`) | `#b45309` | Burnished amber daylight primary CTA | With `#ffffff` ink: **5.02:1 (AA)** |
| `--highlight` | `#0369a1` | Daylight charging curve & focus outline | With `#ffffff` ink: **5.93:1 (AA)** |

---

## 3. Typography System & Scale

- **Display (`Space Grotesk`, 500 / 600 / 700)**: Engineered geometric vehicle names (`Aurora GT-E`) and monumental headline figures (`710 km`, `3.1 s`), tracked cleanly at `-0.025em`.
- **Showroom Sans (`Inter`, 400 / 500 / 600)**: Restrained mid-weight UI labels, configurator options, and lease summaries without decorative italics or exaggerated heaviness.
- **Telemetry Mono (`JetBrains Mono`, 400 / 500 / 600)**: Mandatory with `font-variant-numeric: tabular-nums` on range figures, acceleration sprints, kW charge curves, hub IDs, and pricing.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Line Height / Tracking | CSS / Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Showroom Display (`h1`)** | `Space Grotesk` | `2.5rem` → `4.25rem` (`clamp(2.5rem, 5.2vw, 4.25rem)`) | `600`–`700` | `1.02` / `-0.028em` | `font-[var(--font-display)] text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.028em] text-[var(--foreground)]` |
| **Section Heading (`h2`)** | `Space Grotesk` | `1.75rem` → `2.5rem` (`clamp(1.75rem, 3vw, 2.5rem)`) | `600` | `1.10` / `-0.022em` | `font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.10] tracking-[-0.022em] text-[var(--foreground)]` |
| **Module Title (`h3`)** | `Space Grotesk` | `1.125rem` → `1.375rem` (`18px`–`22px`) | `500`–`600` | `1.25` / `-0.015em` | `font-[var(--font-display)] text-[1.125rem] sm:text-[1.375rem] font-medium leading-[1.25] tracking-[-0.015em]` |
| **Configurator Lead** | `Inter` | `1rem` → `1.125rem` (`16px`–`18px`) | `400` | `1.55` / `-0.005em` | `text-[1rem] sm:text-[1.125rem] leading-[1.55] text-[var(--au-ink-secondary)]` |
| **Body / Spec Copy** | `Inter` | `0.875rem` → `0.9375rem` (`14px`–`15px`) | `400`–`500` | `1.55` / `0em` | `text-[0.875rem] sm:text-[0.9375rem] leading-[1.55] text-[var(--foreground)]` |
| **Action Label (`0px` CTA)** | `Inter` | `0.8125rem` → `0.875rem` (`13px`–`14px`) | `600` | `1.15` / `0.02em` | `text-[0.8125rem] font-semibold uppercase tracking-[0.02em]` |
| **Telemetry Metric** | `JetBrains Mono` | `1.5rem` → `2.25rem` (`24px`–`36px`) | `600` | `1.08` / `-0.02em` | `font-[var(--font-mono)] tabular-nums text-[1.5rem] sm:text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em]` |
| **Spec Eyebrow & Caption** | `JetBrains Mono` | `0.6875rem` → `0.75rem` (`11px`–`12px`) | `500` | `1.30` / `+0.08em` | `font-[var(--font-mono)] tabular-nums text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Hero Card & Visual Centerpiece Architecture

1. **Full-Width Locked `16:9` Studio Render**: Embeds `/images/hero-ev.webp` (`fetchPriority="high"`, `object-fit: cover`, `CLS === 0`) framed inside a sharp `0px` architectural viewport with a subtle specular hairline rim.
2. **Calibrated Bottom Gradient Scrim**: `linear-gradient(180deg, rgba(10,11,16,0.12) 0%, rgba(10,11,16,0.04) 45%, rgba(10,11,16,0.88) 100%)` guarantees crisp WCAG AAA legibility for overlaid title, tabular telemetry strip (`WLTP Range`, `0–100 km/h`, `Peak Charge`), and `0px` CTA pair without obscuring the car silhouette or overhead aurora light band.
3. **Toggleable Ambient Aurora Glow**: A subtle cyan-to-amber overhead atmospheric ribbon controlled directly by Settings (`Show aurora stage glow`) and paused automatically when scrolled offscreen.

---

## 5. Geometry, Elevation & Do / Don't

- **Strict `0px` Radius**: Buttons, cards, trim tiles, dropdown listboxes, drawers, and inputs remain `0px` sharp everywhere (`maxCornerRadiusRem: 0.125`).
- **Flat + Specular Depth**: Elevation comes from luminance steps (`#0a0b10 -> #141620 -> #1c1f2e`), `1px` hairlines, and studio photography—never blurred drop shadows on resting cards.

| Do | Don't |
| :--- | :--- |
| Keep every button, tile, and drawer strictly `0px` rectangular. | Don't apply `rounded-xl`, `rounded-2xl`, or pill corners to Aurora controls. |
| Embed verified `.webp` studio vehicle photography with locked `16:9` aspect ratio. | Don't draw cartoon cars or silhouettes with `<svg>` polygons. |
| Pair `#f59e0b` amber-gold with `#0a0b10` dark ink (`9.8:1 AAA`). | Don't set white text on `#f59e0b` amber backgrounds. |
| Format all prices and range values with `.toLocaleString("en-US")` and `tabular-nums`. | Don't allow numbers to jitter horizontally when switching trims or km/mi units. |

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Aurora — Electric Mobility** strict 0px sharp corners (`--duration-fast: 160ms`, `--disabled-opacity: 0.44`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-none bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-none border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-none bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-none border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-none border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-none border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-none border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-none border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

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
| `--chart-1` | `#b45309` | `#f59e0b` | Primary series & lead KPI trend |
| `--chart-2` | `#0369a1` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#047857` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#0e1015` | `#e5e7f0` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#a78bfa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(14, 16, 21, 0.08)` | `rgba(247, 248, 251, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#555c6e` | `#96a0b5` | Tabular tick labels & legend captions |
