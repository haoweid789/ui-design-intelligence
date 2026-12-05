# DESIGN.md — Chrono Scheduling & Booking System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Chrono — Scheduling & Booking** is a crisp, architectural scheduling interface built around effortless time legibility, tactile monochrome controls, and zero-friction slot confirmation.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Pairs pure crisp white (`#ffffff`) marketing surfaces, calm neutral slate (`#f3f4f6`) toolbars and rails, and warm editorial paper (`#fbfaf7`) booking stages with bold `700`-weight tight-tracked typography (`#242424` / `#111111`), subtle `1px` structural hairlines (`rgba(36, 36, 36, 0.12)`), and tactile top button bevels (`inset 0 1px 0 0 rgba(255, 255, 255, 0.16)`). High-contrast pricing or feature showcase bands pivot cleanly to deep charcoal (`#242424`).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Shifts smoothly to obsidian charcoal (`#111111`), nocturnal console backdrop (`#0d0d0f`), and `#18181b` / `#1c1c1c` layered panels with crisp `#f5f5f5` primary ink, `#a1a1aa` metadata ink, high-contrast `#f5f5f5` primary CTA fills (`#111111` ink), and luminous emerald `#22c55e` booking indicators and focus rings.
- **Timepiece Discipline**: Every timestamp, slot button, duration badge, buffer pill, and KPI count uses `JetBrains Mono` with `tabular-nums`, anchored by emerald (`#22c55e`) confirmation status and crimson (`#ef4444`) conflict/clock-hand accents.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--cr-bg` | `#ffffff` | Primary marketing canvas, inputs & base paper | `--foreground` `#242424` (`15.2:1` AAA) |
| `--app-bg` | `--cr-surface-warm` | `#fbfaf7` | Warm paper scheduling workspace & 3-pane booking backdrop | `--foreground` `#242424` (`14.6:1` AAA) |
| `--surface` | `--cr-surface` | `#f3f4f6` | Toolbars, footers, host info rail & inactive slot cells | `--foreground` `#242424` (`13.8:1` AAA) |
| `--card` | `--cr-bg` | `#ffffff` | Calendar cards, event-type cards & availability panels | `--card-foreground` `#242424` (`15.2:1` AAA) |
| `--cr-pricing-contrast` | `--cr-pricing-contrast` | `#242424` | High-contrast dark pricing showcase band | `#ffffff` display text (`15.2:1` AAA) |
| `--foreground` | `--cr-ink` | `#242424` (`#111111` strong) | Headlines, slot labels, active dates & body copy | On `#ffffff` (`15.2:1` AAA), on `#fbfaf7` (`14.6:1` AAA) |
| `--muted-foreground` | `--cr-muted` | `#676b75` (`#5f6570` alt) | Weekday headers, timezone hints & unavailable rows | On `#ffffff` (`5.3:1` AA), on `#f3f4f6` (`4.8:1` AA) |
| `--primary` / `--accent` | `--cr-accent` | `#18181b` | Primary booking CTAs, selected date pill & focus rings | `--primary-foreground` `#ffffff` (`17.7:1` AAA) |
| `--highlight` | `--cr-booked` | `#22c55e` | Booked indicator dots, live sync icons & chart series 2 | Pair dots/fills with `#111111` (`8.8:1` AAA); use `--booked-ink` `#15803d` for small text (`5.1:1` AA) |
| `--booked-ink` | `--cr-booked-ink` | `#15803d` | Accessible green badge text on `--highlight-wash` | On `#ffffff` (`5.1:1` AA), on `--highlight-wash` (`4.6:1` AA) |
| `--warning` | `--cr-warning` | `#b45309` | Pending approval badges & buffer notice warnings | On `#ffffff` (`5.0:1` AA), on `--warning-wash` (`4.6:1` AA) |
| `--destructive` | `--cr-danger` | `#ef4444` | Conflict borders, destructive actions & timepiece second hand | Use `--destructive-ink` `#b91c1c` on light wash (`6.4:1` AA); `#ffffff` bold text on solid CTA |
| `--border` | `--cr-border` | `rgba(36, 36, 36, 0.12)` | Split-pane `divide-x` rules & subtle card hairlines | Structural framing & pane separation |
| `--input` | — | `rgba(36, 36, 36, 0.18)` | Form inputs & time-bound `<select>` borders | Darkens to `--primary` on `:focus` |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#111111` | Dark mode primary marketing & modal base | `--foreground` `#f5f5f5` (`17.5:1` AAA) |
| `--app-bg` | `#0d0d0f` | Dark scheduling console outer canvas | `--foreground` `#f5f5f5` (`18.1:1` AAA) |
| `--surface` | `#1c1c1c` | Dark toolbars, host metadata rails & subtle pills | `--foreground` `#f5f5f5` (`15.6:1` AAA) |
| `--card` | `#18181b` | Dark calendar panels & availability editors | `--card-foreground` `#f5f5f5` (`16.2:1` AAA) |
| `--popover` | `#242424` | Floating command palette, dropdowns & dialogs | `--popover-foreground` `#f5f5f5` (`14.0:1` AAA) |
| `--foreground` | `#f5f5f5` | High-contrast neutral-white headlines & body ink | On `#111111` (`17.5:1` AAA) |
| `--muted-foreground` | `#a1a1aa` | Weekday columns, duration metadata & unavailable copy | On `#111111` (`7.4:1` AAA), on `#18181b` (`6.9:1` AA+) |
| `--primary` / `--accent` | `#f5f5f5` | Primary booking CTAs & selected calendar dates | `--primary-foreground` `#111111` (`17.5:1` AAA) |
| `--highlight` / `--booked-ink` | `#22c55e` / `#4ade80` | Active sync dot, dark focus ring & badge label | `#4ade80` on `#18181b` (`10.6:1` AAA) |
| `--warning` | `#fbbf24` | Pending status & notice indicators | On `#18181b` (`11.4:1` AAA) |
| `--destructive` / `--destructive-ink` | `#f87171` / `#fca5a5` | Conflict banners & destructive actions | `--destructive-foreground` `#111111` (`7.1:1` AAA) |
| `--border` | `rgba(245, 245, 245, 0.14)` | Split-pane rules & panel outlines | Structural framing across dark surfaces |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Scheduling Analytics Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#18181b` | `#f5f5f5` | Total scheduled volume & primary sparkline stroke |
| `--chart-2` | `#22c55e` | `#22c55e` | Confirmed bookings, show rate & sparkline area fill |
| `--chart-3` | `#3b82f6` | `#60a5fa` | Round-robin routed & rescheduled sessions |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Pending host approval & notice-buffered slots |
| `--chart-5` | `#ef4444` | `#f87171` | Canceled meetings, double-book conflicts & no-shows |

> **Zero Hardcoded Hex Rule**: Bind every surface, ink, border, badge, and chart utility in JSX to semantic CSS variables (`bg-[var(--card)]`, `text-[var(--foreground)]`, `border-[var(--border)]`, `bg-[var(--primary)] text-[var(--primary-foreground)]`) without inline `#hex` fallbacks inside `var(...)`.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`400`, `500`, `600`, `700` → `--font-inter`) and `JetBrains Mono` (`400`, `500`, `600`, `700` → `--font-jetbrains-mono`).

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `38px` → `64px` → `80px` | `700` | `-0.03em` / `1.08` | `text-[38px] sm:text-[64px] lg:text-[80px] font-bold tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Directory / App Store H1** | `Inter` | `32px` → `56px` → `72px` | `700` | `-0.025em` / `1.10` | `text-[32px] sm:text-[56px] lg:text-[72px] font-bold tracking-[-0.025em] leading-[1.1] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `28px` → `44px` → `56px` | `700` | `-0.02em` / `1.12` | `text-[28px] sm:text-[44px] lg:text-[56px] font-bold tracking-[-0.02em] leading-[1.12] text-[var(--foreground)]` |
| **Console Page H1** | `Inter` | `22px` → `28px` | `700` | `-0.02em` / `1.22` | `text-[22px] sm:text-[28px] font-bold tracking-[-0.02em] leading-[1.22] text-[var(--foreground)]` |
| **Widget / Card Title H3** | `Inter` | `17px` → `20px` | `700` | `-0.02em` / `1.30` | `text-lg font-bold tracking-[-0.02em] text-[var(--foreground)]` |
| **Eyebrow Badge** | `JetBrains Mono` | `10.5px` → `11px` | `600` | `+0.06em` / `1.20` | `inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]` |
| **Body Lead** | `Inter` | `15px` → `17px` | `400` | `-0.005em` / `1.60` | `text-[15px] sm:text-[17px] leading-relaxed text-[var(--muted-foreground)]` |
| **Body UI Copy** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.55` | `text-sm leading-relaxed text-[var(--foreground)]` |
| **KPI Metric Figure** | `JetBrains Mono` | `24px` → `32px` | `700` | `-0.03em` / `1.15` | `font-mono text-[28px] sm:text-[32px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Slot Pill & Clock Time** | `JetBrains Mono` | `11px` → `13px` | `600` | `0em` / `1.30` | `font-mono text-xs font-semibold tabular-nums text-[var(--foreground)]` |
| **Micro Label / Timezone** | `JetBrains Mono` | `10.5px` → `11px` | `500` | `0em` / `1.30` | `font-mono text-[11px] font-medium tabular-nums text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Scheduling Console Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Section Vertical Rhythm**: `py-16 lg:py-24` with crisp `1px solid var(--border)` dividers or alternating `#ffffff` ↔ `#fbfaf7` warm booking bands.
- **3-Pane Booking Split Grid**: `grid-cols-1 lg:grid-cols-[240px_1fr_220px]` separated by `border-b lg:border-b-0 lg:border-r border-[var(--border)]` so `390px` mobile stacks cleanly without horizontal scroll.
- **Radius Policy (`--radius: 0.5rem`, `geometry: "rounded"`)**:
  - `6px` (`--radius-sm` / `0.375rem`): Time selects, notice buffer pills (`0m`/`15m`/`30m`), status badges, `kbd` tags.
  - `8px` (`--radius` / `0.5rem`): Primary bevel buttons, text inputs, calendar date buttons, time slot buttons, nav pills.
  - `14px` (`--radius-lg` / `0.875rem`): `.cr-card`, 3-pane `BookingSlotPicker`, `AvailabilityScheduleEditor`, `CommandPalette`, KPI cards.
  - `22px` (`--radius-xl` / `1.375rem`): Hero interactive booking showcase wrapper and dark pricing band frame.
  - `9999px` (`rounded-full`): Strictly reserved for `role="switch"` tracks/thumbs, circular host avatars, and `6px–8px` status dots. Never apply `rounded-3xl` to standard cards or forms.
- **Elevation Hierarchy**:
  1. **Base Canvas**: `bg-[var(--background)]` (marketing) or `bg-[var(--app-bg)]` (warm booking console)
  2. **Inset Rail / Toolbar**: `bg-[var(--surface)] border border-[var(--border)]`
  3. **Elevated Card (`.cr-card`)**: `bg-[var(--card)] border border-[var(--border)] shadow-[var(--cr-shadow-card)] rounded-[var(--radius-lg)]`
  4. **Primary Bevel Control (`.cr-btn-primary`)**: `bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)] rounded-[var(--radius)]`
  5. **Floating Overlay (Modal / `⌘K` / Drawer / Toast)**: `bg-[var(--popover)] border border-[var(--border)] shadow-[var(--cr-shadow-overlay)] rounded-[var(--radius-lg)]`
- **Z-Index Scale**:
  - `z-0` / `z-10`: Page canvas and main scheduling content
  - `z-20`: Sticky table headers & secondary toolbars
  - `z-30`: Sticky frosted console header (`h-14`, `bg-[var(--topbar-bg)] backdrop-blur-md`)
  - `z-40`: Sticky booking summary bar & floating confirmation strip
  - `z-50`: Modal dialogs, mobile drawer, `⌘K` command palette & toast container
  - `z-[100]`: Keyboard skip-to-content link on `:focus`

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons (Top-Bevel Tactile Geometry)
- **Primary Bevel CTA**: `cr-btn-primary inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)] cursor-pointer`
- **Primary Arrow CTA**: Add `.cr-arrow-cta` class around a button containing a trailing `@phosphor-icons/react` `ArrowRight` / `CaretRight` icon for crisp `3px` horizontal shift on hover.
- **Secondary Outline**: `inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] hover:border-[var(--primary)] cursor-pointer`
- **Ghost Navigation Pill**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] px-3 py-1.5 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)] cursor-pointer`
- **Destructive Action**: `inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] bg-[var(--destructive)] px-4 py-2 text-xs font-semibold text-[var(--destructive-foreground)] transition-opacity hover:opacity-90 cursor-pointer`

### Cards, Inputs, Switches & Badges
- **Standard Scheduling Card**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 text-[var(--card-foreground)] shadow-[var(--cr-shadow-card)]`
- **Warm Booking Showcase Card**: `rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--cr-surface-warm)] p-6 shadow-[var(--cr-shadow-card)]`
- **Input / Select Control**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none`
- **Validation Error Input**: `border-[var(--destructive)] bg-[var(--destructive-wash)]` paired with `aria-invalid="true"` and `text-[var(--destructive-ink)]` helper text (`role="alert"`).
- **Status Badges & KPI Cards**: Use `StatusBadge` (`success`, `warning`, `error`, `neutral`) and `MetricCard` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** apply generic neon purple/indigo gradients (`bg-gradient-to-r from-indigo-500`, `from-fuchsia-500`), `rounded-3xl` blobs, or heavy `backdrop-blur-3xl` panels.
- **NEVER** hardcode `#ffffff`, `#f3f4f6`, `#18181b`, `text-white`, or raw `emerald-500` / `red-500` classes in reusable templates where `.dark` / `[data-theme="dark"]` toggles the theme.
- **NEVER** render timestamps, slot times, durations, or booking totals without `tabular-nums`.
- **NEVER** use raw ASCII characters (`▾`, `→`, `●`) in place of `@phosphor-icons/react` components.
- **NEVER** include third-party trademarks or brand assets anywhere in copy, sample booking links, or image prompts.
