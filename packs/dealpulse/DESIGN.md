# DESIGN.md — Dealpulse — Community Deals (v2.2.0)

## 1. Visual Thesis & Aesthetic DNA

**Dealpulse — Community Deals** turns dense price comparison into an instant crowd-validated feed. A neutral cool-grey canvas (`#f2f4f7`) creates effortless separation around stacked crisp white vote cards (`#ffffff`, `1px solid #dce1ea`, `8px` radius). Every card speaks in three unmistakable visual signals: an interactive **Hot (`#c81e3f`) / Cold (`#1d4ed8`)** temperature control, a tabular **Sale Price + `%` Savings** lockup, and a single saturated **Action Green (`#15803d`)** pill CTA.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA / AAA Audited)

### Light Mode (Default: `:root`, `[data-theme="light"]`, `.light`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Feed Ground | `--background` / `--dp-bg` | `#f2f4f7` | `#151922` (`--foreground`) | `15.6:1` | AAA |
| Deal Vote Card | `--surface` / `--card` | `#ffffff` | `#151922` (`--card-foreground`) | `17.4:1` | AAA |
| Secondary Description | `--dp-ink-secondary` | `#394152` | `#ffffff` (`--card`) | `10.1:1` | AAA |
| Muted MSRP / Timestamps | `--muted-foreground` / `--dp-muted` | `#525b6e` | `#ffffff` (`--card`) | `6.8:1` | AA+ |
| Action Green Pill CTA | `--primary` / `--dp-green` | `#15803d` | `#ffffff` (`--primary-foreground`) | `5.14:1` | AA |
| Hot Temperature Signal | `--dp-hot` / `--destructive` | `#c81e3f` | `#ffffff` (`--card`) | `5.3:1` | AA |
| Warm Rising Signal | `--dp-warm` / `--warning` | `#c2410c` | `#ffffff` (`--card`) | `5.1:1` | AA |
| Cold Downvote Signal | `--dp-cold` | `#1d4ed8` | `#ffffff` (`--card`) | `6.7:1` | AA+ |
| Card Hairline Border | `--border` / `--dp-border` | `#dce1ea` | Structural card separation | — | Structural |

### Dark Companion Mode (`[data-theme="dark"]`, `.dark`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Dark Feed Ground | `--background` / `--dp-bg` | `#0d1017` | `#f1f5f9` (`--foreground`) | `17.6:1` | AAA |
| Dark Deal Card | `--surface` / `--card` | `#161b26` | `#f1f5f9` (`--card-foreground`) | `15.4:1` | AAA |
| Muted Metadata | `--muted-foreground` / `--dp-muted` | `#94a3b8` | `#161b26` (`--card`) | `6.8:1` | AA+ |
| Luminous Deal Green CTA | `--primary` / `--dp-green` | `#22c55e` | `#081a0e` (`--primary-foreground`) | `8.9:1` | AAA |
| Dark Hot Signal | `--dp-hot` | `#fb7185` | `#0d1017` (`--background`) | `7.5:1` | AAA |
| Dark Cold Signal | `--dp-cold` | `#60a5fa` | `#0d1017` (`--background`) | `7.8:1` | AAA |

---

## 3. Typography Scale & Tracking

- **Display Headings**: `Space Grotesk` (`--font-display`) — bold geometric punch (`-0.03em` display tracking) for hero headlines and featured deal titles.
- **Feed UI & Descriptions**: `Inter` (`--font-sans`) — razor-sharp legibility at compact `13px–15px` feed densities.
- **Prices, Votes & Codes**: `JetBrains Mono` (`--font-mono`, `.dp-mono`) — `tabular-nums` for `+412°`, `$189.00`, `-41%`, and `SAVE20`.

| Level | Size | Line Height | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display XL | `clamp(2rem, 4vw, 3.1rem)` | `1.08` | `700` | `-0.03em` | Hero headline (`Crowd-verified price drops in real time`) |
| Heading MD | `clamp(1.35rem, 2.2vw, 1.75rem)` | `1.2` | `700` | `-0.02em` | Section headers, modal titles |
| Deal Price Lockup | `1.375rem` (`22px`) | `1.15` | `800` | `-0.02em` | Primary tabular sale price (`$189`) |
| Deal Card Title | `1rem` (`16px`) | `1.35` | `700` | `-0.01em` | Scannable offer headline |
| Feed Body | `0.875rem` (`14px`) | `1.5` | `400`–`500` | `0em` | Merchant notes, shipping terms, voucher instructions |
| Micro Pill / Temp | `0.75rem` (`12px`) | `1.2` | `700` | `0.02em` | `+412°`, `-41%`, `VERIFIED`, `EXPIRED` |

---

## 4. Surfaces, Borders, Radii & Elevation

- **Radius System (`0.5rem` cards + pill controls)**:
  - `--radius-xs`: `4px` — Voucher code chips (`NORTH15`), discount % badges.
  - `--radius-sm`: `6px` — Search inputs, Selects, ticker rail rows.
  - `--radius-md` / `--radius`: `8px` — Signature crisp white deal cards and inspector sheets.
  - `--radius-lg`: `12px` — Hero Deal Workbench card and Post Deal modal.
  - `--radius-pill`: `9999px` — Reserved for `Go to Deal` action pills, Hot/Cold vote capsules, and category filter pills.
- **Elevation**: Subtle `1px solid var(--border)` + `--dp-shadow-card` keeps cards crisp on `#f2f4f7` without noisy blur halos.

---

## 5. Hero Card & Visual Centerpiece Architecture

Dealpulse's Hero Centerpiece is a **Flagship Interactive Deal-Hunter & Price-Drop Workbench Card**:

1. **Specular Framing**: Crisp `var(--card)` panel framed by `1px solid var(--border-strong)` with top specular inset (`inset 0 1px 0 rgba(255,255,255,0.98)` light / `inset 0 1px 0 rgba(255,255,255,0.12)` dark).
2. **Live Hot/Cold Vote Control**: Visitors click **Hot (`+10°`)** or **Cold (`-10°`)** directly in the hero card, watching the live temperature (`+412°`), heat progress bar, and thermal status tag update immediately.
3. **Precision 30-Day Price-Drop SVG**: Crisp coordinate grid showing MSRP ceiling (`$319`), 30-day average (`$264`), and current verified drop (`$189`, `-41%`), with EVERY data callout enclosed in an opaque rounded `<rect rx="4">` backdrop pill so ZERO text collides with grid lines or curve paths.
4. **Action Green Pill Footer**: Instant voucher copy (`NORTH20`) + `Jump to Live Feed` action.

---

## 6. Card Archetypes

| Archetype | Surface | Key Elements |
| :--- | :--- | :--- |
| **Deal Vote Card** | `--card` (`#ffffff`) | Left/top Hot-Cold vote capsule, bold title, price + strikethrough + `%` savings pill, merchant metadata, single green `Go to Deal` pill |
| **Live Ticker Rail Card** | `--card` (`#ffffff`) | Dense chronological flash-drop list with temperature pills and instant filter jump |
| **Price Alert Drawer** | `--popover` (`#ffffff`) | Target price threshold slider, 30-day `<Sparkline />`, merchant stock telemetry |

---

## 7. Do / Don't Visual Checklist

- **DO** pair every Hot/Cold vote pill with clear icons (`Flame` / `ThermometerCold`) and explicit `+` / `-` sign prefixes (`+412°`, `-18°`).
- **DO** dim expired deals clearly (`opacity: 0.62`, struck price, `Expired` badge) and honor the `Hide expired deals` Settings toggle.
- **DON'T** put white ink over bright `#22c55e` green in Dark mode — ALWAYS use `#081a0e` dark ink (`8.9:1 AAA`).
- **DON'T** draw physical retail items with cartoon SVG clipart.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Dealpulse — Community Deals** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#15803d` | `#22c55e` | Primary series & lead KPI trend |
| `--chart-2` | `#e11d48` | `#fb7185` | Secondary comparison series |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#c2410c` | `#fb923c` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#a78bfa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(21, 25, 34, 0.08)` | `rgba(241, 245, 249, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#525b6e` | `#94a3b8` | Tabular tick labels & legend captions |
