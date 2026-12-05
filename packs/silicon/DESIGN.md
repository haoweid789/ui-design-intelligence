# DESIGN.md — Silicon GPU Compute Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Silicon — GPU Compute** is an engineering-grade hardware and AI datacenter design system built around **machined carbon-dark surfaces**, **unapologetically angular `2px` geometry**, and a **single high-voltage kinetic lime signal (`#76b900`)**.

- **Dark Carbon Mode (Default — `:root`, `[data-theme="dark"]`, `.dark`)**: Deep carbon chassis canvas (`#0a0c0a`) paired with matte rack panels (`#141814`), elevated compute cards (`#1a201a`), razor-crisp `#262e26` structural hairlines, `#f4f7f4` primary ink (`18.4:1` AAA), and kinetic lime `#76b900` reserved exclusively for primary actions, active tabs, corner index squares, and flagship benchmark bars.
- **Technical Paper Light Mode (`[data-theme="light"]`, `.light`)**: Cool matte paper canvas (`#f7f8f6`) with pure white specification cards (`#ffffff`), charcoal-carbon `#111511` ink (`17.5:1` AAA), `#d4dcd2` hairlines, and WCAG AA accessible lime-olive (`#4d7c0f`) paired with crisp white ink (`5.1:1` AA).
- **Machined Restraint**: Zero atmospheric neon gradients, zero consumer pill buttons, zero soft drop shadows on static cards. Depth comes from high-craft studio hardware photography, subtle `1px` specular top edges, and dense tabular engineering hierarchy.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Audit

### Dark Mode Tokens (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Semantic Token | Silicon Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--si-bg` | `#0a0c0a` | Primary carbon page & hero canvas | `--foreground` `#f4f7f4` (`18.4:1` AAA) |
| `--app-bg` | `--si-app-bg` | `#060806` | Recessed chassis shell behind sidebar & panels | `--foreground` `#f4f7f4` (`19.2:1` AAA) |
| `--surface` | `--si-surface` | `#141814` | Carbon chapter band, filter bar, table header | `--foreground` `#f4f7f4` (`16.7:1` AAA) |
| `--card` | `--si-surface-elevated` | `#1a201a` | Elevated GPU module card, benchmark stage, modal | `--card-foreground` `#f4f7f4` (`15.4:1` AAA) |
| `--foreground` | `--si-ink` | `#f4f7f4` | Primary headings, body copy, tabular metrics | On `#0a0c0a` (`18.4:1` AAA); on `#1a201a` (`15.4:1` AAA) |
| `--muted-foreground` | `--si-muted-ink` | `#9fb09f` | Secondary metadata, axis ticks, driver dates | On `#0a0c0a` (`8.5:1` AAA); on `#141814` (`7.7:1` AAA) |
| `--primary` / `--accent` | `--si-lime` | `#76b900` | Primary CTAs, active tabs, corner squares, bar 1 | **STRICT**: Pair ONLY with `#0a0c0a` (`8.6:1` AAA). Never white text! |
| `--highlight` | `--si-highlight` | `#a3e635` | Peak metric callouts, focus-visible ring | Pair strictly with `#0a0c0a` ink (`13.7:1` AAA) |
| `--accent-wash` | `--si-lime-wash` | `rgba(118, 185, 0, 0.14)` | Active sidebar item, chip wash | `--foreground` `#f4f7f4` (`13.2:1` AAA) |
| `--destructive` | `--si-destructive` | `#f87171` | Thermal fault alerts, validation errors | On `#0a0c0a` (`7.4:1` AAA); fill pairs with `#0a0c0a` |
| `--warning` | `--si-warning` | `#fbbf24` | Canary branch badges, TDP throttle alerts | On `#0a0c0a` (`12.3:1` AAA); fill pairs with `#0a0c0a` |
| `--border` | `--si-border` | `#262e26` | 1px machined card, table, and divider hairlines | Structural framing |

### Light Mode Tokens (`[data-theme="light"]`, `.light`)

| Semantic Token | Silicon Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--si-bg` | `#f7f8f6` | Technical paper page canvas | `--foreground` `#111511` (`17.5:1` AAA) |
| `--app-bg` | `--si-app-bg` | `#eff2ed` | Recessed sidebar & filter bar canvas | `--foreground` `#111511` (`16.3:1` AAA) |
| `--surface` / `--card` | `--si-surface` | `#ffffff` | Pure white spec sheets, cards, modals | `--foreground` `#111511` (`18.4:1` AAA) |
| `--foreground` | `--si-ink` | `#111511` | Primary headings & technical body copy | On `#f7f8f6` (`17.5:1` AAA) |
| `--muted-foreground` | `--si-muted-ink` | `#4b574b` | Secondary specs, footnotes, timestamps | On `#f7f8f6` (`7.1:1` AAA); on `#ffffff` (`7.5:1` AAA) |
| `--primary` / `--accent` | `--si-lime` | `#4d7c0f` | Accessible lime-olive CTAs & active indicators | `--primary-foreground` `#ffffff` (`5.1:1` AA) |
| `--highlight` | `--si-highlight` | `#65a30d` | Chart bar fill & decorative corner squares | Decorative / non-text graphical element (`>= 3:1`) |
| `--destructive` | `--si-destructive` | `#b91c1c` | Fault alerts & form validation | `--destructive-foreground` `#ffffff` (`6.5:1` AA) |
| `--warning` | `--si-warning` | `#b45309` | Canary / throttle caution states | `--warning-foreground` `#ffffff` (`5.0:1` AA) |
| `--border` | `--si-border` | `#d4dcd2` | 1px engineering table & panel border | Structural framing |

---

## 3. Typography Scale & Tracking

Load `Barlow Condensed` (`weight: ["500", "600", "700", "800"]`, `--font-display`), `Inter` (`--font-sans`), and `JetBrains Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Mobile → Desktop | Weight | Tracking / Leading | Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Barlow Condensed` | `38px` → `60px` | `700`–`800` | `+0.01em` / `0.98` | `font-display text-[38px] sm:text-[60px] font-bold uppercase leading-[0.98] tracking-[0.01em]` |
| **Section Title H2** | `Barlow Condensed` | `28px` → `40px` | `700` | `+0.02em` / `1.06` | `font-display text-[28px] sm:text-[40px] font-bold uppercase leading-[1.06] tracking-[0.02em]` |
| **Module Heading H3** | `Barlow Condensed` | `20px` → `24px` | `700` | `+0.02em` / `1.15` | `font-display text-[20px] sm:text-[24px] font-bold uppercase leading-[1.15]` |
| **KPI Readout** | `Barlow Condensed` | `28px` → `36px` | `700` | `-0.01em` / `1.05` | `font-display text-[28px] sm:text-[36px] font-bold uppercase tabular-nums` |
| **Body Lead** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.60` | `font-sans text-[15px] sm:text-[16px] leading-[1.6] text-[var(--muted-foreground)]` |
| **UI Body / Card Copy** | `Inter` | `13.5px` → `14.5px` | `400`–`500` | `0em` / `1.55` | `font-sans text-[14px] leading-[1.55] text-[var(--foreground)]` |
| **Telemetry / SKU Cell** | `JetBrains Mono` | `12px` | `500`–`600` | `0em` / `1.40` | `font-mono text-[12px] font-medium tabular-nums` |
| **Eyebrow / Spec Tag** | `JetBrains Mono` | `10.5px` → `11px` | `600` | `+0.12em` / `1.20` | `font-mono text-[11px] font-semibold uppercase tracking-[0.12em]` |

---

## 4. Hero Card & Visual Centerpiece Architecture

Because Silicon is a flagship hardware-compute kit, the Hero stage follows the **Studio Hardware Plinth + Live Throughput Strip** archetype:

1. **Verified Studio Hardware Render**: Embed `/images/hero-gpu.webp` via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked aspect ratio container so `CLS === 0`) showcasing the machined dark-carbon GPU shroud with `#76b900` lime light channels. Never approximate physical accelerators with clipart `<svg>` polygons.
2. **Calibrated Contrast Scrim**: Apply a directional carbon gradient scrim (`rgba(10, 12, 10, 0.92)` on the copy side fading to `rgba(10, 12, 10, 0.20)` over the machined shroud) so white display headlines achieve `> 15:1` contrast without obscuring the glowing lime chamfer edges.
3. **Specular Top Framing & Edge Scan**: Frame the hero telemetry module with a `1px solid var(--border)` hairline, top specular edge (`inset 0 1px 0 rgba(244, 247, 244, 0.08)`), a `10px` kinetic lime `.si-corner-square`, and a subtle `siLimeEdgeScan` top beam that pauses automatically when offscreen.
4. **Immediate Live Utility Above the Fold**: Pair the studio hero directly with interactive `FP4` / `FP8` / `FP16` precision toggles and animated TFLOPS throughput bars so engineers inspect real generational scaling without scrolling.

---

## 5. Surfaces, Borders, Geometry & Card Archetypes

- **Radius Policy (`--radius: 0.125rem`)**:
  - `0px`: Sticky header, chapter bands, footer, `.si-corner-square`, benchmark bar tracks inside full-bleed rows.
  - `2px` (`0.125rem`): Every interactive button, card, input, select menu, badge, and benchmark bar.
  - `4px` (`0.25rem`): Hard maximum cap reserved strictly for modal dialog frames (`maxCornerRadiusRem: 0.25`).
- **Elevation Hierarchy (Zero Heavy Drop Shadows)**:
  1. **Base Carbon Canvas**: `bg-[var(--background)]` (`#0a0c0a`)
  2. **Chapter Band**: `bg-[var(--surface)]` (`#141814`) bounded by `1px solid var(--border)`
  3. **Machined Compute Card (`.si-rack-panel`)**: `bg-[var(--card)]` (`#1a201a`) + `1px solid var(--border)` + `box-shadow: var(--si-specular-edge)`
  4. **Featured / Active Module**: Adds `border-[var(--accent)]` and a top-right `10px` `.si-corner-square`
  5. **Floating Overlay (`⌘K` Palette / Release Inspector Drawer)**: `bg-[var(--popover)]` + `1px solid var(--border-strong)` over `var(--backdrop)`

---

## 6. Do & Don't Guardrails

| Do | Don't |
| :--- | :--- |
| Pair `#76b900` kinetic lime strictly with `#0a0c0a` dark carbon ink (`8.6:1` AAA). | Never place white `#ffffff` text onto `#76b900` or `#a3e635`. |
| Keep every card, button, badge, and input at `0px–2px` radius (`rounded-[var(--radius)]`). | Never use `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or pill CTAs. |
| Separate dense hardware grids with crisp `1px` hairlines and `.si-corner-square` index tags. | Never apply soft blur shadows (`shadow-xl`) or rainbow/purple gradients to hardware cards. |
| Embed verified `/media/silicon-*.webp` studio renders for GPU hardware photography. | Never draw physical GPU shrouds or racks with primitive `<svg>` polygons. |
| Format every TFLOPS, GB/s, Watt, and price readout in `font-mono tabular-nums` with locale separators. | Never mix variable-width proportional figures inside spec columns or benchmark bars. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Silicon — GPU Compute** strict 0.125rem sharp corners (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#4d7c0f` | `#76b900` | Primary series & lead KPI trend |
| `--chart-2` | `#0284c7` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#b45309` | `#fbbf24` | Positive / throughput / cohort series |
| `--chart-4` | `#475569` | `#94a3b8` | Warning / threshold / delta series |
| `--chart-5` | `#b91c1c` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 21, 17, 0.11)` | `rgba(244, 247, 244, 0.12)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4b574b` | `#9fb09f` | Tabular tick labels & legend captions |
