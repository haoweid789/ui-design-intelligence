# Touring — German Motorsport — Design Specification (v2.2.0)

## 1. Visual Thesis & Machined Discipline

Touring captures the taut, industrial restraint of European track-engineered automotive divisions. Default dark surfaces sit on satin dark graphite (`#0c0e12`) with sculpted `2px`-cornered modules (`#161a22`) separated by `1px` machined borders (`#272e3d`) and specular top lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.11)`).

Uppercase `Barlow Condensed` headlines lock visually against thin, calm `Inter` engineering notes and tabular `JetBrains Mono` lap/power telemetry. **Motorsport Cobalt (`#1c69d4`)** drives every conversion CTA, while the signature **tri-tone performance pinstripe** (ice blue `#38bdf8` · cobalt `#1c69d4` · racing crimson `#e11d48`) serves exclusively as a `4px` structural heritage signature.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA/AAA Verified)

### Dark Mode (Default Satin Graphite)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#0c0e12` | Primary dark graphite engineering floor | Base surface |
| `--app-bg` | `#07090c` | Deepest pit-lane surround & plinth floor | `#f4f6fa` ink: **18.8:1 (AAA)** |
| `--surface` / `--card` | `#161a22` | Sculpted `2px` atelier & telemetry panels | `#f4f6fa` ink: **16.2:1 (AAA)** |
| `--popover` | `#1e2430` | Lap telemetry sheet drawer & palette | `#f4f6fa` ink: **14.3:1 (AAA)** |
| `--foreground` | `#f4f6fa` | Uppercase display & primary readout ink | On `#0c0e12`: **17.9:1 (AAA)** |
| `--muted-foreground` | `#95a0b5` | Sector deltas, RPM ticks, captions | On `#161a22`: **6.5:1 (AA+)** |
| `--primary` (`--tr-cobalt`) | `#1c69d4` | Motorsport cobalt `2px` primary CTA | With `#ffffff` ink: **5.30:1 (AA)** |
| `--highlight` (`--tr-crimson`) | `#e11d48` | Racing redline & tri-tone crimson band | With `#ffffff` ink: **4.70:1 (AA)** |
| `--tr-ice` | `#38bdf8` | Leading tri-tone band & focus ring | With `#0c0e12` ink: **9.20:1 (AAA)** |

### Light Mode (Daylight Engineering Bay)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#f4f5f7` | Daylight pit bay canvas | Base surface |
| `--surface` / `--card` | `#ffffff` | Pure white specification cards | `#101216` ink: **18.9:1 (AAA)** |
| `--foreground` | `#101216` | Deep carbon uppercase display ink | On `#f4f5f7`: **17.5:1 (AAA)** |
| `--muted-foreground` | `#555d6e` | Secondary notes & circuit labels | On `#ffffff`: **6.4:1 (AA+)** |
| `--primary` (`--tr-cobalt`) | `#1554ad` | Calibrated daylight motorsport cobalt | With `#ffffff` ink: **7.35:1 (AAA)** |
| `--highlight` (`--tr-crimson`) | `#be123c` | Daylight redline crimson accent | With `#ffffff` ink: **6.29:1 (AA)** |

---

## 3. Typography System & Scale

- **Display (`Barlow Condensed`, 600 / 700, Uppercase)**: Stamped motorsport model codes (`TOURING RS-640`) and monumental horsepower headlines (`640 HP`, `780 NM`), set tight at `0.96` line-height and `+0.02em` tracking.
- **Engineering Sans (`Inter`, 300 / 400 / 500 / 600)**: Clean contrast pairing light/regular explanatory copy against heavy condensed headings.
- **Telemetry Mono (`JetBrains Mono`, 400 / 500 / 600)**: Mandatory `tabular-nums` for lap times (`1:24.812`), curb weight (`1,518 kg`), downforce (`340 kg`), speed (`318 km/h` / `198 mph`), and build pricing.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Line Height / Tracking | CSS / Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chassis Display (`h1`)** | `Barlow Condensed` | `2.75rem` → `4.75rem` (`clamp(2.75rem, 5.8vw, 4.75rem)`) | `700` | `0.96` / `+0.02em` | `font-[var(--font-display)] uppercase text-[clamp(2.75rem,5.8vw,4.75rem)] font-bold leading-[0.96] tracking-[0.02em] text-[var(--foreground)]` |
| **Division Heading (`h2`)** | `Barlow Condensed` | `1.875rem` → `2.75rem` (`clamp(1.875rem, 3.4vw, 2.75rem)`) | `600`–`700` | `1.00` / `+0.02em` | `font-[var(--font-display)] uppercase text-[clamp(1.875rem,3.4vw,2.75rem)] font-bold leading-none tracking-[0.02em] text-[var(--foreground)]` |
| **Telemetry Module (`h3`)** | `Barlow Condensed` | `1.25rem` → `1.5rem` (`20px`–`24px`) | `600` | `1.12` / `+0.015em` | `font-[var(--font-display)] uppercase text-[1.25rem] sm:text-[1.5rem] font-semibold leading-[1.12] tracking-[0.015em]` |
| **Engineering Lead** | `Inter` | `1rem` → `1.0625rem` (`16px`–`17px`) | `300`–`400` | `1.55` / `0em` | `text-[1rem] sm:text-[1.0625rem] font-light leading-[1.55] text-[var(--tr-ink-secondary)]` |
| **Body / Atelier Notes** | `Inter` | `0.875rem` → `0.9375rem` (`14px`–`15px`) | `400`–`500` | `1.52` / `0em` | `text-[0.875rem] sm:text-[0.9375rem] leading-[1.52] text-[var(--foreground)]` |
| **Machined CTA Label** | `Inter` | `0.8125rem` → `0.875rem` (`13px`–`14px`) | `600` | `1.15` / `+0.03em` | `text-[0.8125rem] font-semibold uppercase tracking-[0.03em]` |
| **Lap / Power Readout** | `JetBrains Mono` | `1.5rem` → `2.25rem` (`24px`–`36px`) | `600` | `1.05` / `-0.02em` | `font-[var(--font-mono)] tabular-nums text-[1.5rem] sm:text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.02em]` |
| **Sector / RPM Caption** | `JetBrains Mono` | `0.6875rem` → `0.75rem` (`11px`–`12px`) | `500` | `1.28` / `+0.08em` | `font-[var(--font-mono)] tabular-nums text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Hero Plinth & Tachometer Centerpiece Architecture

1. **Full-Bleed Studio Chassis Plinth**: Embeds verified `/images/hero-motorsport.webp` (`fetchPriority="high"`, `object-fit: cover`, locked `16:9` aspect ratio, `CLS === 0`) framed inside a `2px` graphite housing with calibrated dark bottom gradient scrim.
2. **Interactive SVG Tachometer Telemetry Module**: Sits beside or cleanly anchored with the hero stage, allowing users to switch `Road` / `Sport` / `Track` engine maps while animating the tachometer sweep arc (`0–9,000 RPM`) and updating HP, Torque Nm, 0–100s, and Top Speed (`km/h` or `mph`) inside opaque collision-free readout cells.
3. **Toggleable Tri-Tone Performance Pinstripe**: A crisp `4px` 3-band rule (ice blue · cobalt · crimson) controllable via Settings (`Show tri-tone telemetry`).

---

## 5. Geometry, Elevation & Do / Don't

- **Strict `2px` (`0.125rem`) Machined Corners**: Uniform across buttons, chassis option cards, dropdown listboxes, drawers, and inputs (`maxCornerRadiusRem: 0.25`).

| Do | Don't |
| :--- | :--- |
| Keep every button and panel at `2px` machined corners (`rounded-[2px]`). | Don't use pill CTAs or soft `rounded-xl` / `rounded-2xl` SaaS cards. |
| Embed verified `.webp` studio motorsport photography with locked `16:9` aspect. | Don't draw cartoon sports cars with flat `<svg>` polygons. |
| Reserve the tri-tone pinstripe for `4px` structural accents and telemetry markers. | Don't use tri-tone gradients as full-page backgrounds or button fills. |
| Format every weight, downforce, lap time, and price with `tabular-nums`. | Don't let numerals jitter when toggling Carbon Ceramics or `km/h` vs `mph`. |

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Touring — German Motorsport** strict 0.125rem sharp corners (`--duration-fast: 150ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#1554ad` | `#1c69d4` | Primary series & lead KPI trend |
| `--chart-2` | `#be123c` | `#e11d48` | Secondary comparison series |
| `--chart-3` | `#0284c7` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#047857` | `#34d399` | Warning / threshold / delta series |
| `--chart-5` | `#b45309` | `#fbbf24` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(16, 18, 22, 0.08)` | `rgba(244, 246, 250, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#555d6e` | `#95a0b5` | Tabular tick labels & legend captions |
