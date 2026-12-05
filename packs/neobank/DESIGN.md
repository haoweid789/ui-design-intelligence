# Neobank — Metal Banking Design System Specification (`DESIGN.md`)

## 1. Visual Architecture & Aesthetic Philosophy

**Neobank — Metal Banking** pairs high-contrast obsidian-slate digital banking surfaces (`#0b0d12`) with frosted titanium tiles (`#151923`), specular top-edge hairlines (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), royal cobalt action pills (`#2563eb` / `#3b82f6`), and yield emerald status signals (`#10b981`). Every decision prioritizes financial precision and tactile restraint:

- **Two-Mode Polarity**: Midnight-slate dark mode (`#0b0d12`) serves as the flagship cockpit and storytelling stage; Gallery-White light mode (`#f5f7fa` / `#ffffff`) delivers high-legibility statements, fee disclosures, and daylight trading views.
- **Luminance-First Depth**: Cards separate through surface luminance steps (`#07090d` → `#0b0d12` → `#151923` → `#1d2230`) and `1px` crisp structural hairlines (`#23293a`) rather than blurry neon glows.
- **Pill-vs-Tile Geometry Split**: Action controls, currency chips, and navigation pills run at `9999px` (`--radius-pill`) for unmistakable touch targets, while data panels, inputs, and vault cards stay anchored at `0.75rem` (`12px`) and metallic payment cards adopt `1.25rem` (`20px`) hardware corners.

---

## 2. Dual-Mode Color Matrix & Verified WCAG 2.2 Contrast Ratios

### Dark Mode Default (`:root`, `[data-theme="dark"]`, `.dark`)

| Token | Hex / Value | Role | Contrast Pair & Ratio |
| :--- | :--- | :--- | :--- |
| `--nb-bg` / `--background` | `#0b0d12` | Primary cockpit & hero canvas | Baseline |
| `--nb-app-bg` / `--app-bg` | `#07090d` | Sidebar rail & code/trace deck | Deepest recess |
| `--nb-surface` / `--card` | `#151923` | Wallet tiles, FX desk & plan cards | Stepped elevation |
| `--nb-surface-raised` | `#1d2230` | Command palette, select menus & drawers | Raised layer |
| `--nb-ink` / `--foreground` | `#f5f7fb` | Display headlines & balance numerals | `18.12:1` AAA on `#0b0d12` · `16.07:1` AAA on `#151923` |
| `--nb-ink-secondary` | `#cfd6e6` | Supporting copy & card descriptions | `13.45:1` AAA on `#0b0d12` |
| `--nb-muted` | `#98a3ba` | FX spread captions, timestamps & IBAN hints | `7.45:1` AAA on `#0b0d12` · `6.61:1` AA on `#151923` |
| `--nb-primary` | `#2563eb` | Royal cobalt primary pill CTA fill | `5.17:1` AA with `#ffffff` ink |
| `--nb-contrast-pill-bg` | `#f5f7fb` | Inverted white hero CTA pill | `18.12:1` AAA with `#0b0d12` ink |
| `--nb-accent` | `#3b82f6` | Active borders, Metal featured halo, chart-1 | `4.82:1` AA on `#0b0d12` |
| `--nb-blue-link` | `#60a5fa` | Inline interactive links & focus ring | `7.34:1` AAA on `#0b0d12` · `6.51:1` AA on `#151923` |
| `--nb-highlight` / `--success` | `#10b981` | Yield APY figures & settled badges | `8.18:1` AAA on `#0b0d12` · `7.86:1` AAA with `#051c13` ink |
| `--nb-warning` | `#f59e0b` | Frozen card lock & weekend FX notice | `9.24:1` AAA on `#0b0d12` |
| `--nb-destructive` | `#fb7185` | Declined authorization & card cancel | `6.89:1` AA on `#0b0d12` |
| `--nb-border` | `#23293a` | `1px` panel & ledger row hairline | Structural boundary |

### Light Mode Companion (`[data-theme="light"]`, `.light`)

| Token | Hex / Value | Role | Contrast Pair & Ratio |
| :--- | :--- | :--- | :--- |
| `--nb-bg` / `--background` | `#f5f7fa` | Gallery-white page ground | Baseline |
| `--nb-surface` / `--card` | `#ffffff` | Pure white wallet & transfer cards | Elevated card |
| `--nb-ink` / `--foreground` | `#0e1118` | Primary headlines & balances | `17.52:1` AAA on `#f5f7fa` · `18.88:1` AAA on `#ffffff` |
| `--nb-muted` | `#4a5568` | Supporting labels & FX spread text | `7.03:1` AAA on `#f5f7fa` · `7.58:1` AAA on `#ffffff` |
| `--nb-primary` | `#1d4ed8` | Light-calibrated royal cobalt CTA | `6.70:1` AA+ with `#ffffff` ink |
| `--nb-highlight` / `--success` | `#047857` | Light-calibrated yield emerald | `5.48:1` AA on `#ffffff` |
| `--nb-warning` | `#b45309` | Light frozen/pending amber | `5.02:1` AA on `#ffffff` |
| `--nb-destructive` | `#be123c` | Light declined/error crimson | `6.29:1` AA on `#ffffff` |
| `--nb-border` | `#d7dfec` | Cool-slate `1px` structural hairline | Structural boundary |

---

## 3. Typography Scale & Tabular Discipline

| Role | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Plus Jakarta Sans` | `clamp(38px, 5vw, 72px)` | `700`–`800` | `1.04` | `-0.035em` | One per landing view |
| **Section Display** | `Plus Jakarta Sans` | `clamp(26px, 3vw, 40px)` | `700` | `1.12` | `-0.03em` | Band openers & Metal plan titles |
| **Card Heading** | `Plus Jakarta Sans` | `18px`–`22px` | `600`–`700` | `1.25` | `-0.02em` | Vault names, converter headers |
| **Body Prose** | `Plus Jakarta Sans` | `15px`–`16px` | `400`–`500` | `1.5` | `0` | Feature copy, disclosures, drawer notes |
| **Pill Control** | `Plus Jakarta Sans` | `13.5px`–`15px` | `600` | `1.2` | `0.01em` | Primary & secondary pill buttons |
| **Tabular Balance** | `JetBrains Mono` | `24px`–`34px` | `600` | `1.1` | `-0.03em` | Consolidated balances & converted sums |
| **FX Quote / Meta** | `JetBrains Mono` | `11px`–`13px` | `500`–`600` | `1.35` | `0.04em` | Mid-market rates, spreads, IBANs, card last-4 |

All financial numerals MUST enforce `font-variant-numeric: tabular-nums` (`.nb-mono`) and US-standard grouping via `.toLocaleString("en-US")`.

---

## 4. Hero Card & Visual Centerpiece Architecture

The Neobank hero avoids decorative clipart or empty concentric rings. Instead, the right-hand visual centerpiece is a **Flagship Dual-Module Metal Banking Hero Card**:

1. **Specular Hairline Frame**: Outer card container uses `background: var(--nb-surface)`, `border: 1px solid var(--nb-border-strong)`, `border-radius: var(--radius-lg)`, and specular top-edge lighting `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 22px 54px rgba(3, 5, 10, 0.64)`.
2. **Interactive Brushed-Metal Payment Card (`1.586:1` ISO aspect)**:
   - Displays metallic finish selector (`Obsidian Titanium`, `Brushed Slate`, `Warm Bronze`), metallic EMV contact chip detail rendered via precision geometric lines, masked/revealed last-4 digits, and an offscreen-pausable diagonal `.nb-metal-sheen` highlight sweep.
   - Wired directly to an instant **Freeze Card** pill toggle that updates card lock badge (`Active` ↔ `Frozen`), applies a crisp frosted lock state, and disables live authorization badge feedback.
3. **Embedded Multi-Currency FX Converter & 7-Day Rate Curve**:
   - Allows switching between `USD`, `EUR`, `GBP`, and `JPY`, swapping base/quote currencies in one click, and viewing live interbank rate + optional spread breakdown.
   - Companion SVG 7-day mid-market trajectory features subtle coordinate grid lines (`var(--chart-grid)`), labeled min/max ticks, and **opaque rounded SVG pill badges (`rx="4"`)** for the active quote and delta so text NEVER collides with the trend curve or axes.

---

## 5. Card Archetypes, Elevation & Borders

| Archetype | Radius | Border / Shadow | Purpose |
| :--- | :--- | :--- | :--- |
| **Cockpit Tile (`.nb-panel`)** | `0.75rem` | `1px solid var(--border)` + subtle top inset highlight | Currency vaults, KPI cards, ledger table shell |
| **Featured Plan Card (`.nb-panel-featured`)** | `1rem` | `1px solid var(--accent)` + `--nb-featured-halo` | Highlighted `Metal` subscription tier |
| **Brushed Metal Card (`.nb-metal-card`)** | `1.25rem` | `1px solid rgba(255,255,255,0.16)` + specular frame | Interactive virtual/physical card visual |
| **Slide-Over Drawer / Palette** | `1rem` | `1px solid var(--nb-border-strong)` + `--nb-shadow-drawer` | Transfer trace inspector & `⌘K` command modal |

---

## 6. Do's and Don'ts

### Do
- Pair `#0b0d12` midnight slate with `#151923` elevated tiles and `#23293a` `1px` hairlines.
- Use sharp `9999px` full pills for every CTA button, tab chip, and status pill.
- Keep `#2563eb` royal cobalt (white ink `5.17:1 AA`) or inverted `#f5f7fb` contrast pills as the single focal action per section.
- Format every balance, conversion amount, and fee in `.nb-mono` (`tabular-nums`) with `.toLocaleString("en-US")`.
- Reflect `Freeze Card`, currency conversion, and Settings changes across target screens immediately.

### Don't
- Don't place white ink over `#10b981` emerald badges—use `#051c13` dark ink on filled emerald pills in dark mode.
- Don't use `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or purple/pink multi-stop gradients.
- Don't embed hardcoded `#hex` values in reusable TSX templates—consume semantic CSS tokens exclusively.
- Don't leave continuous card shimmer animations running when scrolled offscreen or when `prefers-reduced-motion: reduce` is enabled.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Neobank — Metal Banking** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#1d4ed8` | `#3b82f6` | Primary series & lead KPI trend |
| `--chart-2` | `#047857` | `#10b981` | Secondary comparison series |
| `--chart-3` | `#b45309` | `#f59e0b` | Positive / throughput / cohort series |
| `--chart-4` | `#6d28d9` | `#a78bfa` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(14, 17, 24, 0.08)` | `rgba(245, 247, 251, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4a5568` | `#98a3ba` | Tabular tick labels & legend captions |
