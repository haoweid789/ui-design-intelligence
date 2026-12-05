# DESIGN.md — Edgehost — Web Edge Cloud Design Specification (v2.2.0)

Edgehost frames global web deployment and edge runtime workflows as a bright, calibrated engineering studio: large `1rem` (`16px`) rounded pure white deployment stages resting on a cool mist floor (`#f3f7f8`), punctuated by deep teal-slate contrast cards (`#0f2228`) that house live edge telemetry, and one unmistakable cyan-teal or electric-cyan pill for every primary action. Whitespace and luminance separation organize the page; structural `1px` hairlines stay quiet, and monospace micro-labels signal machine output.

---

## 1. Dual-Mode Color System & Verified WCAG 2.2 Contrast Matrix

### 1.1 Light Mode (Default — `:root, [data-theme="light"], .light`)

| Token | Hex / Value | Role | Paired With | Verified Contrast | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` / `--eh-bg` | `#f3f7f8` | Studio mist page floor & header bar | `--foreground` (`#0f2228`) | `15.21:1` | AAA |
| `--app-bg` / `--eh-app-bg` | `#eaf2f4` | Recessed workspace rail & inset header | `--foreground` (`#0f2228`) | `14.52:1` | AAA |
| `--surface` / `--card` | `#ffffff` | Pure white rounded deployment stage | `--foreground` (`#0f2228`) | `16.41:1` | AAA |
| `--secondary` / `--muted` | `#e6eff2` | Segmented tab rail track & soft pills | `--foreground` (`#0f2228`) | `13.94:1` | AAA |
| `--eh-contrast-card` | `#0f2228` | Deep teal-slate runtime & log card | `--eh-contrast-ink` (`#edf7f9`) | `15.06:1` | AAA |
| `--eh-contrast-muted` | `#99b8c2` | Secondary copy inside contrast cards | `--eh-contrast-card` (`#0f2228`) | `7.81:1` | AAA |
| `--eh-ink-secondary` | `#334e57` | Stage subheadlines & documentation prose | `--surface` (`#ffffff`) | `8.87:1` | AAA |
| `--muted-foreground` | `#4a656e` | Commit SHAs, PoP captions, mono headers | `--surface` (`#ffffff`) / `#f3f7f8` | `6.22:1` / `5.76:1` | AA+ |
| `--primary` / `--accent` | `#0e7490` | Accessible cyan-teal primary pill & links | `--primary-foreground` (`#ffffff`) | `5.36:1` | AA |
| `--eh-primary-hover` | `#0b5e75` | Hover state for primary cyan-teal pill | `--primary-foreground` (`#ffffff`) | `7.31:1` | AAA |
| `--highlight` | `#14b8a6` | Electric teal active beacons & sweep fill | `--highlight-foreground` (`#0f2228`) | `6.59:1` | AA+ |
| `--eh-electric-cyan` | `#22d3ee` | Electric cyan pill inside contrast cards | `--eh-electric-cyan-ink` (`#071317`) | `10.43:1` | AAA |
| `--success` | `#047857` | Ready / live production deployment text | `--surface` (`#ffffff`) | `5.48:1` | AA |
| `--warning` | `#b45309` | Building / queued / SSL pending text | `--surface` (`#ffffff`) | `5.02:1` | AA |
| `--destructive` | `#be123c` | Failed build / rollback alert foreground | `--surface` (`#ffffff`) | `6.29:1` | AA |
| `--border` | `#d4e2e6` | Crisp `1px` cool-slate structural divider | Structural hairline | Non-text UI | Pass |

### 1.2 Dark Mode (`[data-theme="dark"], .dark`)

| Token | Hex / Value | Role | Paired With | Verified Contrast | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` / `--eh-bg` | `#071317` | Deep abyssal teal primary canvas | `--foreground` (`#edf7f9`) | `17.29:1` | AAA |
| `--app-bg` / `--eh-app-bg` | `#040c0f` | Recessed navigation chrome rail | `--foreground` (`#edf7f9`) | `18.30:1` | AAA |
| `--surface` / `--card` | `#0f2127` | Elevated teal-slate deployment stage | `--foreground` (`#edf7f9`) | `15.21:1` | AAA |
| `--secondary` / `--popover` | `#162d35` | Segmented tab rail track & dialogs | `--foreground` (`#edf7f9`) | `12.88:1` | AAA |
| `--eh-contrast-card` | `#0b191e` | Recessed runtime log & code inspector | `--eh-contrast-ink` (`#edf7f9`) | `16.34:1` | AAA |
| `--eh-ink-secondary` | `#b8d4dc` | Secondary body copy & descriptions | `--surface` (`#0f2127`) | `10.65:1` | AAA |
| `--muted-foreground` | `#8ab0bb` | Metadata, SHAs, axis ticks, timestamps | `--surface` (`#0f2127`) / `#071317` | `7.11:1` / `8.08:1` | AAA |
| `--primary` / `--accent` | `#22d3ee` | Luminous electric-cyan primary pill | `--primary-foreground` (`#071317`) | `10.43:1` | AAA |
| `--highlight` | `#2dd4bf` | Luminous electric teal beacons & sweep | `--surface` (`#0f2127`) | `8.90:1` | AAA |
| `--success` | `#34d399` | Live / ready badge text & icon | `--surface` (`#0f2127`) | `8.62:1` | AAA |
| `--warning` | `#fbbf24` | Queued / building badge text & icon | `--surface` (`#0f2127`) | `9.93:1` | AAA |
| `--destructive` | `#fb7185` | Failed deploy / runtime alert ink | `--surface` (`#0f2127`) | `6.16:1` | AA+ |
| `--border` | `rgba(237, 247, 249, 0.14)` | Translucent porcelain hairline | Structural divider | Non-text UI | Pass |

---

## 2. Typography Scale & Tracking Architecture

Edgehost pairs two Google Fonts with strict separation of voices:
- **Display & UI Sans**: `Plus Jakarta Sans` (`--font-sans`, `--font-display`, weights `400`, `500`, `600`, `700`). Headlines stay semibold (`600`) with progressive negative tracking as size scales up (`-0.04em` on `60px`–`80px` heroes, `-0.02em` on `28px`–`32px` section headings, `0` below `20px`).
- **System & Telemetry Mono**: `JetBrains Mono` (`--font-mono`, weights `400`, `500`, `600`). Used strictly where copy reads as machine output: atomic preview URLs, commit SHAs, PoP region codes, build durations, P95 latency counters, CLI commands, and small uppercase eyebrow/stat labels tracked at `+0.08em`.

| Role | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero H1** | Plus Jakarta Sans | `clamp(2.5rem, 5.5vw, 5rem)` (`40px`–`80px`) | `600` | `1.0` | `-0.04em` | Marketing & pricing hero headlines |
| **Stage Heading H2** | Plus Jakarta Sans | `clamp(2rem, 3.8vw, 3.5rem)` (`32px`–`56px`) | `600` | `1.04` | `-0.035em` | White deployment stage & CTA headlines |
| **Metric Readout** | Plus Jakarta Sans | `2.5rem`–`2.625rem` (`40px`–`42px`) | `600` | `1.0` | `-0.03em` | Stat counters (`38 PoPs`, `99.99%`, `11ms`), `tabular-nums` |
| **Section Title H3** | Plus Jakarta Sans | `1.75rem`–`2rem` (`28px`–`32px`) | `600` | `1.12` | `-0.02em` | Feature stage columns & workspace titles |
| **Card Title** | Plus Jakarta Sans | `1.25rem`–`1.5rem` (`20px`–`24px`) | `600` | `1.2` | `-0.015em` | Project cards, pricing tiers, inspector headers |
| **Lead Body** | Plus Jakarta Sans | `1.125rem` (`18px`) | `400` | `1.45` | `0` | Hero subheadlines and product stage summaries |
| **Body** | Plus Jakarta Sans | `1rem` (`16px`) | `400` | `1.5` | `0` | Docs prose, descriptions, footer navigation |
| **UI Control / Nav** | Plus Jakarta Sans | `0.875rem`–`0.9375rem` (`14px`–`15px`) | `500`–`600` | `1.2` | `0` | Pill buttons (`15px`), nav links, form labels |
| **Compact Row** | Plus Jakarta Sans | `0.8125rem` (`13px`) | `400`–`500` | `1.45` | `0` | Deployment messages, table cells, helper notes |
| **Mono Telemetry** | JetBrains Mono | `0.75rem`–`0.8125rem` (`12px`–`13px`) | `400`–`500` | `1.5` | `0` | Preview URLs, commit SHAs, CLI snippets, logs |
| **Mono Eyebrow / Stat** | JetBrains Mono | `0.6875rem`–`0.75rem` (`11px`–`12px`) | `500`–`600` | `1.4` | `+0.08em` | Uppercase section eyebrows, KPI labels, legal row |

---

## 3. Surfaces, Geometry & Restrained Elevation

### 3.1 Corner Radius Ladder (`geometry: "rounded"`, default `1rem`)
- `--radius-xs` (`0.375rem` / `6px`): Commit SHA tags, `<kbd>` shortcut chips, inline code tokens.
- `--radius-sm` (`0.625rem` / `10px`): Form inputs, inset metric wells inside stages, command palette rows.
- `--radius` / `--radius-md` (`1rem` / `16px`): Default pure white deployment cards, atomic preview lists, deep teal-slate contrast cards, dialogs.
- `--radius-lg` (`1.5rem` / `24px`): Outer showcase deployment stages, hero frames, and closing CTA bands (referenced via `rounded-[var(--radius-lg)]`—never emit banned `rounded-2xl` or `rounded-3xl` utility classes).
- `--radius-pill` (`9999px`): Every primary button, secondary outline pill, segmented environment tab rail, and status chip.

### 3.2 Elevation Hierarchy
Edgehost relies on `#ffffff` on `#f3f7f8` contrast and `1px` cool hairlines first, reserving elevation for deliberate floating anchors:
- **Level 0 (Flat Contrast)**: Nested metric wells (`--secondary`), table stripes, and dot-grid topology panels (`.eh-dot-panel`).
- **Level 1 (Hairline Frame)**: `1px solid var(--border)` on deployment cards, search bars, and accordion lists.
- **Level 2 (Studio Stage — `--eh-shadow-stage`)**: `0 10px 24px -8px rgba(15, 34, 40, 0.08)` on primary white stages and interactive cards.
- **Level 3 (Floating Anchor — `--eh-shadow-float`)**: `0 16px 40px -12px rgba(15, 34, 40, 0.16), 0 0 0 1px rgba(15, 34, 40, 0.04)` reserved exclusively for deep teal-slate contrast cards, `⌘K` command palettes, and floating prompt/deploy drawers.

---

## 4. Signature Card & Control Archetypes

1. **White Deployment Stage (`.eh-stage` / `.eh-stage-outer`)**: Pure white `#ffffff` rounded container (`16px`–`24px`) floating on cool mist `#f3f7f8` with generous `24px`–`32px` internal inset and zero visual clutter.
2. **Deep Teal-Slate Contrast Card (`.eh-contrast-card`)**: `#0f2228` card (`#0b191e` dark) housing live edge function responses, PoP latency readouts, and an electric-cyan `#22d3ee` invoke pill (`#071317` ink).
3. **Segmented Environment Tab Rail**: Pill-shaped `--secondary` (`#e6eff2` / `#162d35`) track holding `All`, `Production`, `Preview`, and `Failed` pills; the active selection lifts onto pure white `--card` (`#ffffff` / `#0f2127`) with crisp ink and `--eh-primary` count badge.
4. **DOM-First Anycast PoP Routing Workbench (`.eh-workbench`)**: Studio-framed multi-band container pairing a crisp header bar (`GLOBAL ANYCAST EDGE MESH` · `38 / 38 PoPs online` · active release hash), 5 interactive HTML/DOM PoP region cards (`sfo1`, `iad1`, `fra1`, `sin1`, `hnd1`) on recessed `--eh-app-bg` with warm P95 latency micro-bars and upstream/downstream peer highlighting, a dedicated-gutter active routing-hop trace strip, and a flush deep teal-slate telemetry footer bar (never floating concentric SVG radar circles).
5. **Action Pill Pair**: Always pair one filled pill (`.eh-pill-primary` on light stages or `.eh-pill-electric` on contrast cards) with a secondary outline pill (`border-[var(--eh-border-strong)]`) or soft `--secondary` pill.

---

## 5. Do's and Don'ts

### Do
- Float pure white `16px`–`24px` deployment stages on the cool mist `#f3f7f8` canvas (`#0f2127` on `#071317` in Dark mode).
- Use `.eh-pill-primary` (`#0e7490` + `#ffffff` ink) on light stages and `.eh-pill-electric` (`#22d3ee` + `#071317` ink) inside deep teal-slate contrast cards and Dark mode.
- Set display headlines in `Plus Jakarta Sans` weight `600` with `-0.04em` tracking and telemetry/URLs in `JetBrains Mono` with `tabular-nums`.
- Separate sections generously (`48px`–`96px` vertical rhythm) and reserve `Level 3` shadows strictly for contrast cards and dialogs.

### Don't
- Never put white text on `#22d3ee` electric cyan or `#14b8a6` electric teal fills.
- Never place two filled primary cyan pills side by side in the same header or toolbar.
- Never use `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `bg-black`, or generic purple/indigo/fuchsia gradients.
- Never tint body copy in bright cyan; body prose stays `--foreground`, `--eh-ink-secondary`, or `--muted-foreground`.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Edgehost — Web Edge Cloud** full-pill actions paired with `var(--radius)` (`1rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0e7490` | `#22d3ee` | Primary series & lead KPI trend |
| `--chart-2` | `#14b8a6` | `#2dd4bf` | Secondary comparison series |
| `--chart-3` | `#0369a1` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#d97706` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(15, 34, 40, 0.08)` | `rgba(237, 247, 249, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4a656e` | `#8ab0bb` | Tabular tick labels & legend captions |
