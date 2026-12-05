# Telecom — Global Carrier · Visual Design System (v2.2.0)

**Telecom — Global Carrier** is an architectural, chapter-band visual system engineered for global 5G carriers, fiber backbone operators, and enterprise connectivity portals. It pairs monumental weight-800 uppercase condensed display typography with calm weight-300 supporting sub-displays, strict `0px` sharp corners, high-contrast charcoal/white chapter alternation, and a single decisive signal-red accent.

---

## 1. Color System & WCAG 2.2 AA/AAA Contrast Matrix

No secondary decorative accent competes with Signal Red. Hierarchy is established by crisp surface polarity flips between pure white (`#ffffff`), cool neutral (`#f4f4f6`), deep charcoal (`#121216`), and signal red (`#d9001b`).

### Light Mode (Default — `:root, [data-theme="light"], .light`)

| Token | Hex / Value | Role | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `--background` / `--tc-bg` | `#ffffff` | Primary content chapter canvas | `--tc-ink` (`#121216`) | `18.69:1` | AAA |
| `--surface` / `--tc-surface` | `#f4f4f6` | Alternating chapter band & table header | `--tc-ink` (`#121216`) | `17.01:1` | AAA |
| `--tc-ink` / `--foreground` | `#121216` | Headlines, body text, strong borders | `--tc-bg` (`#ffffff`) | `18.69:1` | AAA |
| `--tc-muted` / `--muted-foreground` | `#52525c` | Metadata, tower IDs, unit captions | `--tc-bg` (`#ffffff`) | `7.72:1` | AAA |
| `--tc-muted` on Surface | `#52525c` | Secondary copy on gray chapter bands | `--tc-surface` (`#f4f4f6`) | `7.03:1` | AAA |
| `--primary` / `--tc-red` | `#d9001b` | Signal-red primary CTAs & chapter hero | `--tc-red-ink` (`#ffffff`) | `5.29:1` | AA |
| `--tc-red-hover` | `#b00016` | Signal-red hover fill | `--tc-red-ink` (`#ffffff`) | `7.35:1` | AAA |
| `--tc-red` on Surface | `#d9001b` | Signal-red metric accents & labels | `--tc-surface` (`#f4f4f6`) | `4.82:1` | AA |
| `--tc-charcoal` | `#121216` | Top chrome, telemetry card, footer | `--tc-charcoal-ink` (`#ffffff`) | `18.69:1` | AAA |
| `--tc-optimal` / `--success` | `#0f7b4c` | Optimal 5G tower SLA badge ink | `--tc-bg` (`#ffffff`) | `5.31:1` | AA |
| `--tc-degraded` / `--warning` | `#9a5b00` | Degraded sector latency badge ink | `--tc-bg` (`#ffffff`) | `5.43:1` | AA |
| `--tc-maintenance` | `#0b5ed7` | Scheduled backhaul update badge ink | `--tc-bg` (`#ffffff`) | `5.84:1` | AA |
| `--tc-border` | `#d8d8e0` | 1px sharp structural hairlines | `--tc-bg` (`#ffffff`) | — | Structural |

### Dark Mode (`[data-theme="dark"], .dark`)

| Token | Hex / Value | Role | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `--background` / `--tc-bg` | `#0d0d10` | Dark carrier operations canvas | `--tc-ink` (`#f6f6f8`) | `17.98:1` | AAA |
| `--surface` / `--tc-surface` | `#18181d` | Alternating dark chapter band & tiles | `--tc-ink` (`#f6f6f8`) | `16.39:1` | AAA |
| `--tc-ink` / `--foreground` | `#f6f6f8` | Primary headings & body copy | `--tc-bg` (`#0d0d10`) | `17.98:1` | AAA |
| `--tc-muted` / `--muted-foreground` | `#a8a8b5` | Dark telemetry labels & descriptions | `--tc-bg` (`#0d0d10`) | `8.25:1` | AAA |
| `--tc-muted` on Surface | `#a8a8b5` | Captions on `#18181d` cards | `--tc-surface` (`#18181d`) | `7.52:1` | AAA |
| `--primary` / `--tc-red` | `#f43f5e` | Dark primary CTA fill | `--tc-red-ink` (`#0d0d10`) | `5.29:1` | AA |
| `--tc-red-hover` | `#fb7185` | Dark primary CTA hover fill | `--tc-red-ink` (`#0d0d10`) | `7.21:1` | AAA |
| `--tc-red` on Surface | `#f43f5e` | Dark signal accents & chart line | `--tc-surface` (`#18181d`) | `4.82:1` | AA |
| `--tc-optimal` / `--success` | `#34d399` | Dark optimal SLA indicator | `--tc-surface` (`#18181d`) | `9.20:1` | AAA |
| `--tc-degraded` / `--warning` | `#fbbf24` | Dark degraded sector indicator | `--tc-surface` (`#18181d`) | `10.60:1` | AAA |
| `--tc-maintenance` | `#60a5fa` | Dark maintenance window indicator | `--tc-surface` (`#18181d`) | `6.96:1` | AA+ |

---

## 2. Typography Architecture

The voice is a deliberate contrast between an **editorial billboard shout** (`Barlow Condensed` 800 uppercase) and a **calm engineering specification** (`Inter` 300/400 + `JetBrains Mono` tabular figures).

| Role | Font Family | Size | Weight | Line Height | Tracking | Transform | Usage |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `display-hero` | `Barlow Condensed` | `clamp(44px, 7vw, 88px)` | `800` | `0.94` | `-0.015em` | `uppercase` | Signal-red & charcoal hero billboard headlines |
| `display-section` | `Barlow Condensed` | `clamp(30px, 4vw, 48px)` | `800` | `0.98` | `-0.01em` | `uppercase` | Chapter band headings & plan pricing callouts |
| `subdisplay` | `Inter` | `24px–32px` | `300` | `1.18` | `-0.015em` | `none` | Calm editorial sub-displays immediately following hero |
| `card-title` | `Inter` | `18px–20px` | `700` | `1.28` | `-0.01em` | `none` | Plan tier headers, tower titles, drawer headings |
| `body` | `Inter` | `15px–16px` | `400` | `1.55` | `0em` | `none` | Explanatory copy, SLA clauses, documentation prose |
| `eyebrow` | `JetBrains Mono` | `11px–12px` | `700` | `1.3` | `0.08em` | `uppercase` | Chapter index markers (`CHAPTER 01 // 5G CORE`) |
| `telemetry` | `JetBrains Mono` | `12px–28px` | `600` | `1.2` | `-0.01em` | `none` | Throughput `Gbps`, p95 latency `ms`, prices, site IDs (`tabular-nums`) |

---

## 3. Strict 0px Sharp Geometry & Chapter-Band Elevation

- **Corner Radius Rule**: Every button, tile, input, dropdown, badge, table cell, and modal MUST have `border-radius: 0px` (`--radius: 0px`). Zero pills, zero `rounded-xl` cards.
- **Elevation Without Blur**: Depth comes from sharp polarity alternation (`#121216` charcoal top bar -> `#d9001b` red hero -> `#ffffff` canvas -> `#f4f4f6` surface band -> `#121216` charcoal footer) and crisp `1px` hairlines (`--tc-border`), NEVER blurred drop shadows on content cards.
- **Drawer Separation**: Overlays (`CommandPalette`, `IncidentDrawer`, `TelecomSelect` menu) use a `1px` strong border plus a tight crisp shadow (`--tc-shadow-drawer`) and `isolation: isolate`.

---

## 4. Hero Card & Visual Centerpiece Architecture

Every Telecom landing page pairs the monumental signal-red or charcoal chapter headline on the left with a **Flagship 5G Throughput & Latency Telemetry Hero Card** on the right:

1. **Specular Architectural Framing**: Dark `#121216` instrument frame (`1px solid #2e2e38`) with `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14)` specular top edge and crisp `0px` corners.
2. **Interactive Regional Controls**: Built-in region selector tabs (`North America`, `Western Europe`, `East Asia`, `Nordic Core`) switching real throughput curves (`Gbps`), active mmWave cells, p95 latency (`ms`), and 30-day SLA uptime (`99.998%`).
3. **Labeled Precision Coordinate Grid**: Explicit Y-axis (`0` / `2.0` / `4.0 Gbps`) and X-axis (`00:00`–`24:00 UTC`) ticks rendered in `JetBrains Mono` with `tabular-nums`.
4. **Zero-Collision Opaque Data Labels**: Peak throughput and latency callouts sit inside opaque `0px` `#121216` / `#1b1b21` SVG `<rect>` backdrops with `1px` borders and generous vertical clearance so labels NEVER overlap grid lines, curves, or adjacent numbers.
5. **Offscreen Animation Pause**: The live telemetry scan indicator respects `[data-offscreen="true"]` via `IntersectionObserver` and halts completely under `prefers-reduced-motion: reduce`.

---

## 5. Card Archetypes

| Archetype | Surface | Border | Key Structure |
| :--- | :--- | :--- | :--- |
| **Plan Tier Card** | `--card` (`#ffffff` / `#18181d`) | `1px solid var(--border)` (active: `2px solid var(--primary)`) | Eyebrow band + Barlow Condensed tier name + tabular `$XX/mo` + 5G/Fiber spec list + 0px select state |
| **Featured SLA Card (Inverted)** | `--tc-charcoal` (`#121216` light) / `--surface-raised` dark | `1px solid var(--primary)` top 3px signal accent bar | Polarity-flipped charcoal tier card with signal-red primary CTA |
| **Tower Matrix Row** | `--card` -> `--tc-surface-hover` | `1px` horizontal hairline dividers | Site ID (`NA-NYC-5G04`), region, spectrum band, throughput bar, latency ms, `StatusBadge` |
| **Telemetry KPI Strip** | `--surface` (`#f4f4f6` / `#18181d`) | `1px` hairline grid cells | Uppercase mono label + tabular metric (`3.84 Gbps`) + `tc-signal-bar` meter |

---

## 6. Do & Don't

### Do
- Alternate `#ffffff`, `#f4f4f6`, `#121216`, and `#d9001b` full-width chapter bands for unmistakable carrier authority.
- Keep every interactive control strictly `0px` sharp with `min-height: 44px` on primary buttons.
- Format all currency, counts, throughput, and latency metrics with `tabular-nums` and `.toLocaleString("en-US")`.
- Pair `#f43f5e` in Dark mode with `#0d0d10` dark ink (`5.29:1 AA`) on solid buttons and pills.

### Don't
- Never use pill buttons (`rounded-full`) or soft rounded cards (`rounded-md` through `rounded-3xl`).
- Never mix a second bright decorative brand color (violet, cyan neon, magenta) alongside Signal Red.
- Never place unbacked SVG text directly over polyline strokes or grid lines.
- Never use primitive cartoon `<svg>` illustrations for hardware towers, phones, or cities.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Telecom — Global Carrier** strict 0px sharp corners (`--duration-fast: 110ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#d9001b` | `#f43f5e` | Primary series & lead KPI trend |
| `--chart-2` | `#0f7b4c` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#0b5ed7` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#9a5b00` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#52525c` | `#a8a8b5` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(18, 18, 22, 0.12)` | `rgba(246, 246, 248, 0.14)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#52525c` | `#a8a8b5` | Tabular tick labels & legend captions |
