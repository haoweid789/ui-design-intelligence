# DESIGN.md — Apex — Aerospace & Mobility (v2.2.0)

## 1. Visual Thesis & Atmosphere

**Apex — Aerospace & Mobility** synthesizes the austere optical precision of orbital launch telemetry, the radical subtraction of electric mobility flagship showrooms, and the sharp editorial poise of endurance motorsport spec sheets.

The visual system operates through **disciplined negation**:
- **Cinema-black depth (`#050507`)** replaces decorative gradients and blurred card shadows. Negative space behaves like an orbital night sky or a black-box test chamber where illuminated telemetry, high-contrast silhouettes, and razor hairlines command immediate attention.
- **Austere telemetry modules (`#101116`)** sit one calibrated luminance step above the ground, framed exclusively by `1px` translucent hairlines (`rgba(247, 248, 250, 0.14)`).
- **Razor `0px` geometry** governs every button, badge, input, metric bar, and container. Precision hardware never uses pillowy corners.
- **Sparse motorsport crimson (`#e11d2e` dark / `#c81626` light)** provides controlled chromatic voltage. It signals active ignition/reservation actions, telemetry threshold excursions, and calibrated range maxima—never decorative wallpaper.
- **Daylight Hangar Light Mode (`#f7f8fa` / `#ffffff`)** translates the identical architecture into a crisp engineering dossier suitable for brightly lit test bays, showroom tablets, and printable spec sheets.

---

## 2. Empirical Dual-Mode Color System & WCAG Contrast Audit

Every color pairing below is mathematically verified against **WCAG 2.2 AA** (`>= 4.5:1` normal text, `>= 3.0:1` large display text and graphical boundaries).

### Dark Mode (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Role | Token (`--ax-*` / Semantic) | Hex / RGBA | Paired Background | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cinema Canvas** | `--ax-bg` / `--background` | `#050507` | — | — | Floor |
| **Shell Backdrop** | `--ax-app-bg` / `--app-bg` | `#020204` | — | — | Deep Rail |
| **Telemetry Module** | `--ax-surface` / `--surface`, `--card` | `#101116` | `#050507` | Hairline separated | Step +1 |
| **Elevated Drawer** | `--ax-surface-2` / `--popover`, `--muted` | `#181a22` | `#101116` | Hairline separated | Step +2 |
| **Control Hover** | `--ax-surface-3` | `#222530` | `#181a22` | Interactive step | Step +3 |
| **Primary Ink** | `--ax-ink` / `--foreground` | `#f7f8fa` | `#050507` / `#101116` | `19.16:1` / `17.74:1` | **AAA** |
| **Secondary Body** | `--ax-ink-secondary` | `#c9ced8` | `#050507` | `12.90:1` | **AAA** |
| **Muted Telemetry** | `--ax-muted` / `--muted-foreground` | `#939aa8` | `#050507` / `#101116` | `7.20:1` / `6.67:1` | **AA+ / AAA** |
| **Crimson CTA Fill** | `--ax-crimson` / `--primary`, `--accent` | `#e11d2e` | `#ffffff` foreground | `4.75:1` | **AA** |
| **Crimson Hover** | `--ax-crimson-hover` | `#c81626` | `#ffffff` foreground | `5.84:1` | **AA** |
| **Crimson Inline Text** | `--ax-crimson-text` | `#ff4d5a` | `#101116` | `5.80:1` | **AA** |
| **Pure Ghost Highlight** | `--ax-highlight` / `--highlight` | `#ffffff` | `#050507` (inverted fill) | `20.36:1` | **AAA** |
| **Orbital Cyan** | `--ax-cyan` / `--chart-2` | `#38bdf8` | `#101116` | `8.80:1` | **AAA** |
| **Nominal GO Green** | `--ax-success` / `--success` | `#22c55e` | `#101116` | `8.27:1` | **AAA** |
| **Range HOLD Amber** | `--ax-warning` / `--warning` | `#f59e0b` | `#101116` | `8.78:1` | **AAA** |
| **Structural Hairline** | `--ax-border` / `--border` | `rgba(247, 248, 250, 0.14)` | `#050507` | Non-text divider | Spec |
| **Active Hairline** | `--ax-border-strong` | `rgba(247, 248, 250, 0.34)` | `#101116` | `>= 3.0:1` interactive | **AA UI** |

### Light Mode (`[data-theme="light"]`, `.light` — Daylight Hangar Spec Sheet)

| Role | Token (`--ax-*` / Semantic) | Hex / RGBA | Paired Background | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Daylight Canvas** | `--ax-bg` / `--background` | `#f7f8fa` | — | — | Floor |
| **Shell Backdrop** | `--ax-app-bg` / `--app-bg` | `#eef0f4` | — | — | Recessed Rail |
| **Spec Sheet Card** | `--ax-surface` / `--surface`, `--card` | `#ffffff` | `#f7f8fa` | Hairline separated | Sheet |
| **Elevated Surface** | `--ax-surface-2` / `--secondary`, `--muted` | `#f0f2f5` | `#ffffff` | Subtle step | Panel |
| **Primary Ink** | `--ax-ink` / `--foreground` | `#090a0d` | `#f7f8fa` / `#ffffff` | `18.63:1` / `19.80:1` | **AAA** |
| **Secondary Body** | `--ax-ink-secondary` | `#2c313c` | `#ffffff` | `13.03:1` | **AAA** |
| **Muted Telemetry** | `--ax-muted` / `--muted-foreground` | `#505664` | `#f7f8fa` / `#ffffff` | `6.92:1` / `7.35:1` | **AA+ / AAA** |
| **Daylight Crimson** | `--ax-crimson` / `--primary`, `--accent` | `#c81626` | `#ffffff` text & surface | `5.84:1` | **AA** |
| **Ghost Highlight** | `--ax-highlight` / `--highlight` | `#090a0d` | `#ffffff` (inverted fill) | `19.80:1` | **AAA** |
| **Orbital Steel Cyan** | `--ax-cyan` / `--chart-2` | `#0369a1` | `#ffffff` | `5.93:1` | **AA** |
| **Nominal GO Green** | `--ax-success` / `--success` | `#15803d` | `#ffffff` | `5.02:1` | **AA** |
| **Range HOLD Amber** | `--ax-warning` / `--warning` | `#b45309` | `#ffffff` | `5.02:1` | **AA** |
| **Structural Hairline** | `--ax-border` / `--border` | `rgba(9, 10, 13, 0.14)` | `#ffffff` | Non-text divider | Spec |

---

## 3. Typography System & Empirical Scale

Apex pairs three functionally isolated font families:
1. **`Barlow Condensed` (`--font-display`)**: Industrial condensed sans-serif (`700` weight, strictly uppercase, tight vertical leading `0.94–1.05`, positive horizontal tracking `+0.03em` to `+0.06em`) for mission titles, vehicle designations, and monumental spec readouts.
2. **`Inter` (`--font-sans`)**: Precision geometric sans-serif (`400`–`600`) for engineering descriptions, configurator option summaries, and flight manual prose.
3. **`JetBrains Mono` (`--font-mono`)**: Fixed-width telemetry face with mandatory `font-variant-numeric: tabular-nums` for T-minus clocks, coordinates, altitudes, thrust ratings, button labels, and uppercase eyebrows.

| Tier | Family | Size (px / rem) | Weight | Leading | Tracking | Transform | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | Barlow Condensed | `76px` / `4.75rem` | `700` | `0.94` | `+0.04em` | Uppercase | Cinema mission title card (`clamp(2.75rem, 6vw, 4.75rem)`) |
| **Display Section** | Barlow Condensed | `52px` / `3.25rem` | `700` | `0.98` | `+0.04em` | Uppercase | Vehicle showcase & telemetry stage headers |
| **Display Stat** | Barlow Condensed | `44px` / `2.75rem` | `700` | `1.00` | `+0.02em` | Uppercase | Hero performance specs (`1.98S`, `150T LEO`, `840 KM`) |
| **Module Heading** | Barlow Condensed | `28px` / `1.75rem` | `700` | `1.06` | `+0.04em` | Uppercase | Configurator modules, manifest group headers |
| **Subheading** | Inter | `18px` / `1.125rem` | `600` | `1.30` | `-0.01em` | Sentence | Subsection titles, drawer headers |
| **Lead Prose** | Inter | `16px` / `1.0rem` | `400` | `1.60` | `0` | Sentence | Mission overview & hardware engineering briefs |
| **Body UI** | Inter | `14px` / `0.875rem` | `400` | `1.50` | `0` | Sentence | Configurator option copy, table notes, forms |
| **Ghost CTA / Nav** | JetBrains Mono | `12px` / `0.75rem` | `600` | `1.00` | `+0.12em` | Uppercase | Hairline ghost buttons, crimson CTAs, top nav items |
| **Telemetry Readout** | JetBrains Mono | `13px` / `0.8125rem` | `500` | `1.40` | `+0.04em` | Tabular | Live altitude, velocity, delta-v, timestamps |
| **Eyebrow / Badge** | JetBrains Mono | `11px` / `0.6875rem` | `500` | `1.40` | `+0.12em` | Uppercase | Pad codes, telemetry channels, status tags |

---

## 4. Surface, Border & Elevation Grammar

Apex forbids blurred drop shadows on resting cards and telemetry modules. Depth communicates exclusively through **4 flat engineering mechanisms**:

| Level | Surface Token | Border / Shadow Formula | Intended Role |
| :--- | :--- | :--- | :--- |
| **Level 0 — Void** | `--background` (`#050507`) | None (optional `.ax-telemetry-grid` `40px` reticle lines) | Cinema heroes, full-bleed stages, page floor |
| **Level 1 — Module** | `--surface` (`#101116`) | `1px solid var(--border)` + `0 1px 0 rgba(247,248,250,0.04) inset` | Telemetry panels, spec sheets, configurator cards |
| **Level 2 — Active** | `--surface-elevated` (`#181a22`) | `1px solid var(--ax-border-strong)` | Hovered options, selected trims, sticky headers |
| **Level 3 — Overlay** | `--popover` (`#181a22`) | `1px solid var(--ax-border-strong)` + `var(--ax-shadow-overlay)` | `⌘K` command palette, modal dialogs, slide-over drawers |

### Geometry Cap (`lint.json`)
- **Default Radius**: `0px` (`--radius`, `--radius-btn`, `--radius-pill`).
- **Hard Maximum**: `0.125rem` (`2px`, `--radius-overlay`), allowed only on floating command dialogs.
- **Status Beacons**: `6px × 6px` razor square indicators (`rounded-none`) instead of circular dots.

---

## 5. Signature Card & Control Archetypes

1. **Hairline 1px Ghost CTA (`.ax-ghost-btn`)**:
   - Rest: transparent fill, `1px solid var(--ax-ghost-border)` (`#ffffff` dark / `#090a0d` light), `0px` corners, `min-height: 44px`, `padding: 0 24px`, uppercase `JetBrains Mono` `12px` tracked `+0.12em`.
   - Hover / Focus: `::before` layer sweeps upward (`scaleY(0) -> scaleY(1)`) in `330ms` with `--ease-out`, cleanly inverting text to `var(--highlight-foreground)`.
2. **Sparse Crimson Primary CTA (`.ax-crimson-btn`)**:
   - Solid `var(--accent)` (`#e11d2e` dark / `#c81626` light), `#ffffff` uppercase mono label, `0px` corners, `min-height: 44px`. Use at most once per viewport band for primary reservation, ignition confirmation, or destructive abort actions.
3. **Telemetry Spec Cell**:
   - Hairline-divided cell (`border-r border-b border-[var(--border)]`) displaying uppercase mono label (`11px`), condensed display value (`36px–44px` `tabular-nums`), unit suffix (`kN`, `km/s`, `kWh`), and a `2px` calibrated fill bar (`.ax-spec-bar-fill`).
4. **Full-Bleed Cinema Showcase Band**:
   - Edge-to-edge dark photographic or procedural orbital stage with bottom-left aligned `.ax-display` title, concise 2-line telemetry summary, and a single `.ax-ghost-btn`. No dark scrim clutter—frame subject imagery with clean dark negative space.
5. **Flight Manifest Row**:
   - `1px` bottom hairline row listing Mission ID (`KST-09`), Vehicle Class, Target Orbit / Track, Launch Window (tabular UTC), and sharp `<StatusBadge />`.

---

## 6. Spacing Ladder & Responsive Breakpoints

- **Base Grid**: `4px` micro-unit, `8px` architectural ladder (`4, 8, 12, 16, 24, 32, 48, 64, 96`).
- **Containers**: Marketing showcase bands run full-bleed with an inner `1280px` reading grid; application telemetry shells cap at `1440px`.
- **Breakpoints**:
  - `< 640px` (Mobile): `390px` zero-overflow target; hero display steps to `44px`; top nav collapses to full-height dark drawer; 4-up spec grids collapse to `2-up` or `1-up`.
  - `640px – 1023px` (Tablet): Hero display steps to `56px`; configurator uses stacked split view; `2-up` telemetry modules.
  - `>= 1024px` (Desktop): Full `76px` hero display, persistent collapsible mission rail (`248px`), `2-column` configurator (`60/40`), `4-up` spec strips.

---

## 7. Do / Don't Guardrails

### Do
- Pair cinema-black `#050507` grounds with `#101116` modules and razor `1px` hairlines.
- Set every primary display headline in uppercase `Barlow Condensed` `700` with tight `0.94–1.02` leading.
- Use `.ax-ghost-btn` (`1px` border, hover fill-sweep invert) as the default showcase action.
- Reserve motorsport crimson (`#e11d2e` / `#c81626`) for high-signal telemetry peaks, critical alerts, and single primary reservation CTAs.
- Apply `font-mono tabular-nums` to every numeric readout, timer, price, and axis value.

### Don't
- Never round corners above `2px` (`0px` is the universal standard across cards, buttons, badges, and inputs).
- Never flood hero backgrounds, sidebars, or multi-card sections with solid red fills.
- Never apply generic purple/indigo/pink gradients or soft blurred drop shadows (`shadow-xl`, `shadow-2xl`) to cards.
- Never render unstyled emojis, placeholder stock URLs, or third-party aerospace/automotive brand marks.
- Never place more than two action buttons in a hero band or stack competing visual chrome over trajectory charts.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Apex — Aerospace & Mobility** strict 0px sharp corners (`--duration-fast: 160ms`, `--disabled-opacity: 0.42`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#c81626` | `#e11d2e` | Primary series & lead KPI trend |
| `--chart-2` | `#0369a1` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#15803d` | `#22c55e` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#f59e0b` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#a78bfa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(9, 10, 13, 0.10)` | `rgba(247, 248, 250, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#505664` | `#939aa8` | Tabular tick labels & legend captions |
