# DESIGN.md — Console Internal Ops Design System (v2.2.0)

## 1. Visual Thesis & Architectural Identity

**Console — Internal Ops** is crafted for engineering teams who live inside internal-tools builders, SQL/API query consoles, and CI automation servers all day. Rather than mimicking soft consumer dashboards or neon dark-only marketing pages, Console establishes a crisp, durable utilitarian aesthetic built on four structural pillars:

1. **Warm Bone Canvas + Pure White Panes + Warm Charcoal Chrome**: Light mode grounds every workspace in quiet warm bone (`#f5f4f0`) instead of glaring white or clinical blue-gray. Elevated inspector panes, query results, and build job matrices lift cleanly to pure white (`#ffffff`), framed beneath a decisive warm charcoal top operational bar (`#1c1b19`) that anchors navigation and deployment context. Dark mode inverts seamlessly to deep warm charcoal (`#141413`), stepped inspector panes (`#1e1d1b`), and bone ink (`#f3f2ee`).
2. **Drawn Structure Through `1px` Warm Stone Hairlines**: Structure comes from drawn rules (`#d8d5ce` light; `#2e2d29` dark) rather than blurry shadows. Query gutters, table cells, pipeline stage grids, and footer columns divide cleanly at `1px` with compact `4px` (`0.25rem`) utilitarian corners—while primary and secondary calls to action use crisp pill geometry (`9999px`) so pressable controls stand apart instantly from rectangular data cells.
3. **Decisive Single-Blue Action Focus**: With a neutral bone-and-charcoal structural canvas, a single decisive blue (`#2563eb` light with `#ffffff` ink at `5.17:1 AA`; `#60a5fa` dark with `#141413` ink at `7.25:1 AAA`) carries every high-intent action (`Run Query`, `Deploy Release`, `Trigger Build`) and focus ring without visual noise.
4. **Light-Weight `Inter` Architecture + `JetBrains Mono` Precision**: Hero and section headings use calm `Inter` weight `300`–`400` with tight negative tracking (`-0.025em`) so large headings feel precise rather than heavy. Every SQL query, API path, commit SHA, build duration, row count, runner tag, and keyboard hint renders in `JetBrains Mono` (`tabular-nums`).

---

## 2. Complete Color Token Matrix & Verified WCAG 2.2 Contrast

### A. Light Mode Tokens (`:root, [data-theme="light"], .light` — Default)

| Semantic Token | Console Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--cn-bg` | `#f5f4f0` | Foundational warm bone page & workspace canvas |
| `--app-bg` | `--cn-app-bg` | `#eceae3` | Recessed left navigation rail & shell framing |
| `--muted` | `--cn-gutter` | `#efede7` | Query gutter, matrix column headers, footer metadata wells |
| `--surface` / `--card` / `--popover` | `--cn-surface` | `#ffffff` | Pure white inspector panes, SQL results, build matrix sheets |
| — | `--cn-surface-raised` | `#f9f8f5` | Subtle elevated utility strips & toolbar sub-bands |
| `--secondary` | `--cn-surface-hover` | `#f0eee8` | Interactive row hover & outlined pill hover fill |
| — | `--cn-surface-active` | `#e6e4dc` | Selected query row, active nav rail item, focused command row |
| — | `--cn-chrome` | `#1c1b19` | Warm charcoal top operational bar chrome |
| — | `--cn-chrome-ink` | `#f5f4f0` | Warm bone foreground ink inside charcoal chrome (`15.64:1 AAA`) |
| — | `--cn-chrome-muted` | `#b6b3ab` | Quiet topbar links & environment metadata on charcoal (`8.22:1 AAA`) |
| — | `--cn-code-bg` | `#1c1b19` | Warm charcoal SQL/API editor & CI job log transcript well |
| `--foreground` | `--cn-ink` | `#1c1b19` | Primary warm charcoal headlines & body copy (zero pure `#000000`) |
| — | `--cn-ink-secondary` | `#44413c` | Secondary descriptions, documentation prose, row subtext |
| `--muted-foreground` | `--cn-muted` | `#635f57` | Timestamps, query latency ms, runner specs, audit authors |
| — | `--cn-faint` | `#76726a` | Input placeholder text & quiet editor gutter line numbers |
| `--primary` / `--accent` / `--ring` | `--cn-blue` | `#2563eb` | Decisive primary CTA pill, Run Query trigger, focus-visible ring |
| — | `--cn-blue-hover` | `#1d4ed8` | Hover fill for decisive blue primary buttons |
| `--primary-foreground` / `--accent-foreground` | `--cn-blue-ink` | `#ffffff` | Crisp white ink over `#2563eb` primary pills (`5.17:1 AA`) |
| `--highlight` | `--cn-highlight` | `#1c1b19` | Warm charcoal utilitarian secondary pill CTA |
| `--highlight-foreground` | `--cn-highlight-ink` | `#f5f4f0` | Warm bone text over `#1c1b19` highlight pills (`15.64:1 AAA`) |
| `--success` | `--cn-emerald` | `#047857` | Passed CI pipeline, `200 OK` query status, healthy runner pool |
| `--warning` | `--cn-amber` | `#b45309` | Queued CI build, slow query budget warning, approval gate |
| `--chart-3` | `--cn-violet` | `#6d28d9` | Scheduled cron trigger, webhook integration, staged rollout |
| `--destructive` | `--cn-crimson` | `#be123c` | Failed CI build, SQL syntax error, destructive confirmation |
| `--destructive-foreground` | — | `#ffffff` | White text on `#be123c` destructive pills (`6.29:1 AA`) |
| `--border` | `--cn-border` | `#d8d5ce` | Signature `1px` warm stone hairline grid divider |
| `--input` | `--cn-border-strong` | `#c4c0b7` | Form input outlines, secondary pill rims, split-pane dividers |

### B. Dark Mode Tokens (`[data-theme="dark"], .dark`)

| Semantic Token | Console Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--cn-bg` | `#141413` | Warm charcoal dark canvas |
| `--app-bg` / `--cn-chrome` | `--cn-app-bg` | `#10100f` | Deepest recessed nav rail, topbar chrome, and code wells |
| — | `--cn-gutter` | `#191816` | Dark query gutter, column header strip, and toolbar well |
| `--surface` / `--card` | `--cn-surface` | `#1e1d1b` | Warm dark inspector pane, query card, and build job matrix |
| `--popover` / `--muted` | `--cn-surface-raised` | `#252421` | Floating job log drawer, command palette, skeleton bars |
| `--secondary` | `--cn-surface-hover` | `#2d2c28` | Row hover highlight and secondary outline pill hover |
| — | `--cn-surface-active` | `#363430` | Selected row well, active nav item, active palette option |
| `--foreground` | `--cn-ink` | `#f3f2ee` | Warm bone primary ink on dark surfaces (`16.46:1 AAA`) |
| — | `--cn-ink-secondary` | `#cfcdc5` | Secondary descriptions & documentation text (`10.58:1 AAA`) |
| `--muted-foreground` | `--cn-muted` | `#a3a097` | Timestamps, durations, runner specs (`6.44:1 AA`) |
| `--primary` / `--accent` / `--ring` | `--cn-blue` | `#60a5fa` | Luminous sky-blue primary CTA, active row bar, focus ring |
| `--primary-foreground` / `--accent-foreground` | `--cn-blue-ink` | `#141413` | Warm charcoal ink paired on `#60a5fa` fills (`7.25:1 AAA`) |
| `--highlight` | `--cn-highlight` | `#f3f2ee` | Warm bone utilitarian pill button in dark mode |
| `--highlight-foreground` | `--cn-highlight-ink` | `#141413` | Warm charcoal text on `#f3f2ee` dark-mode pills (`16.46:1 AAA`) |
| `--success` | `--cn-emerald` | `#34d399` | Passed CI stage & healthy pool ink (`8.76:1 AAA`) |
| `--warning` | `--cn-amber` | `#fbbf24` | Queued CI stage & warning threshold ink (`10.09:1 AAA`) |
| `--chart-3` | `--cn-violet` | `#a78bfa` | Scheduled webhook & workflow series (`6.19:1 AA`) |
| `--destructive` | `--cn-crimson` | `#fb7185` | Failed job & SQL error ink (`6.26:1 AA`, `#141413` fill ink `6.85:1`) |
| `--border` | `--cn-border` | `#2e2d29` | Warm dark `1px` hairline structural divider |
| `--input` | `--cn-border-strong` | `#42403a` | Dark input border & floating drawer outline |

### C. Verified WCAG 2.2 AA / AAA Contrast Table

| Mode | Foreground on Background | Contrast Ratio | WCAG 2.2 Tier |
| :--- | :--- | :--- | :--- |
| **Light** | `#1c1b19` on `#f5f4f0` (Primary ink on warm bone) | **15.64 : 1** | AAA |
| **Light** | `#1c1b19` on `#ffffff` (Primary ink on white pane) | **17.21 : 1** | AAA |
| **Light** | `#44413c` on `#ffffff` (Secondary operational prose) | **10.16 : 1** | AAA |
| **Light** | `#635f57` on `#f5f4f0` / `#ffffff` (Muted telemetry) | **5.77 : 1** / **6.35 : 1** | AA |
| **Light** | `#ffffff` on `#2563eb` (Primary decisive blue pill) | **5.17 : 1** | AA |
| **Light** | `#2563eb` on `#f5f4f0` / `#ffffff` (Blue inline link) | **4.70 : 1** / **5.17 : 1** | AA |
| **Light** | `#f5f4f0` on `#1c1b19` (Charcoal chrome & dark pill) | **15.64 : 1** | AAA |
| **Light** | `#b6b3ab` on `#1c1b19` (Muted chrome nav links) | **8.22 : 1** | AAA |
| **Light** | `#047857` on `#ffffff` / `#f5f4f0` (Passed status) | **5.48 : 1** / **4.98 : 1** | AA |
| **Light** | `#b45309` on `#ffffff` / `#f5f4f0` (Queued / warning) | **5.02 : 1** / **4.56 : 1** | AA |
| **Light** | `#be123c` on `#ffffff` / `#f5f4f0` (Failed / error) | **6.29 : 1** / **5.71 : 1** | AA |
| **Dark** | `#f3f2ee` on `#141413` / `#1e1d1b` (Bone ink on dark) | **16.46 : 1** / **15.04 : 1** | AAA |
| **Dark** | `#a3a097` on `#1e1d1b` / `#141413` (Dark muted ink) | **6.44 : 1** / **7.05 : 1** | AA / AAA |
| **Dark** | `#141413` on `#60a5fa` (Dark primary blue CTA) | **7.25 : 1** | AAA |
| **Dark** | `#60a5fa` on `#1e1d1b` (Dark blue link / active label) | **6.62 : 1** | AA |
| **Dark** | `#34d399` on `#1e1d1b` (Dark passed status) | **8.76 : 1** | AAA |
| **Dark** | `#fbbf24` on `#1e1d1b` (Dark queued status) | **10.09 : 1** | AAA |
| **Dark** | `#141413` on `#fb7185` (Dark destructive button) | **6.85 : 1** | AA |

---

## 3. Typography Scale & Tracking Cadence

- **Primary UI & Display Sans**: `Inter` (`weight 300, 400, 500, 600`), synthesizing calm light-weight display authority (`weight 300` at `-0.025em` tracking) with crisp medium-weight operational headers (`weight 500`) and readable `1.55` documentation prose.
- **Query & Telemetry Monospace**: `JetBrains Mono` (`weight 400, 500, 600`) with `.cn-mono` (`font-variant-numeric: tabular-nums`) mandatory across SQL/API editors, commit hashes, pipeline stages, latency counters, runner tags, and `<kbd>` hints.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Class Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `Inter` | `36px` → `64px` | `300` | `-0.025em` / `1.06` | `cn-display text-[clamp(36px,4.6vw,64px)] font-light tracking-[-0.025em] leading-[1.06] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `Inter` | `28px` → `44px` | `300` / `400` | `-0.02em` / `1.12` | `text-[clamp(28px,3.2vw,44px)] font-light tracking-[-0.02em] leading-[1.12] text-[var(--foreground)]` |
| **Pane / Card Title (`h3`)** | `Inter` | `15px` → `18px` | `500` | `-0.015em` / `1.30` | `text-[15px] sm:text-[17px] font-medium tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Lead Copy** | `Inter` | `16px` → `18px` | `400` | `0em` / `1.55` | `text-[16px] sm:text-[18px] leading-[1.55] text-[var(--cn-ink-secondary)]` |
| **Operational Body** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.55` | `text-[13px] sm:text-[14px] leading-[1.55] text-[var(--muted-foreground)]` |
| **Mono Eyebrow / Column Head** | `JetBrains Mono` | `10px` → `11px` | `500` | `+0.08em` / `1.20` | `cn-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |
| **Pill Action Label** | `Inter` | `12px` → `13px` | `500` | `0em` / `1.00` | `text-[12px] sm:text-[13px] font-medium leading-none` |
| **SQL / Log / Hash Telemetry** | `JetBrains Mono` | `11px` → `12px` | `400` | `0em` / `1.50` | `cn-mono text-[12px] tabular-nums leading-[1.5] text-[var(--foreground)]` |
| **KPI Metric Figure** | `JetBrains Mono` | `24px` → `34px` | `500` | `-0.03em` / `1.10` | `cn-mono text-[24px] sm:text-[32px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |

---

## 4. Surfaces, Hairlines, Radii & Card Archetypes

### Spacing & Grid Cadence
- **Base unit**: `4px` (`0.25rem`).
- **Workbench Density**: `48px` charcoal topbar, `232px` left navigation rail, `12px`–`16px` internal pane padding (`p-3` / `p-4`), `12px` grid gaps (`gap-3`), and compact `40px` table/matrix rows.
- **Marketing & Docs Cadence**: `max-w-[1220px] mx-auto px-5 lg:px-8` with `72px`–`88px` vertical band padding (`py-18 lg:py-22`) separated cleanly by `1px solid var(--border)` rules.

### Radii Scale (`--radius: 0.25rem` / `4px`)
- `2px` (`var(--radius-xs)`): Inline `<kbd>` keycaps, tiny commit tags, active row snap bars.
- `4px` (`var(--radius)` / `var(--radius-sm)`): Inspector panes, SQL code wells, inputs, dropdowns, build stage cells, and status badges.
- `6px` (`var(--radius-md)`): Floating job log drawers and `⌘K` command palettes.
- `8px` (`var(--radius-lg)`): Outer landing workbench showcase frames.
- `9999px` (`var(--radius-pill)`): Primary blue action pills, charcoal/bone highlight pills, outline pills, environment switchers, and status filter chips.

### Elevation & Pane Archetypes
- **Inspector Pane (`.cn-pane`)**: `bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--cn-shadow-panel)]` — crisp white sheet resting calmly over `#f5f4f0` warm bone.
- **Charcoal Top Chrome (`.cn-chrome`)**: `bg-[var(--cn-chrome)] text-[var(--cn-chrome-ink)] border-b border-[var(--cn-chrome-border)]` — grounds every internal workspace with immediate operational authority.
- **SQL / Log Code Well**: `bg-[var(--cn-code-bg)] text-[var(--cn-code-foreground)] border border-[var(--cn-code-border)] rounded-[var(--radius)]` — consistent high-contrast warm charcoal editing deck across both Light and Dark polarity.
- **Floating Inspector & Command Palette**: `bg-[var(--popover)] border border-[var(--input)] rounded-[var(--radius-md)] shadow-[var(--cn-shadow-drawer)]`.

---

## 5. Do's and Don'ts

### Do
- Keep Light mode anchored on `#f5f4f0` warm bone canvas with `#ffffff` inspector panes and `#d8d5ce` hairlines.
- Reserve `#2563eb` (light) / `#60a5fa` (dark) for decisive execution triggers (`Run Query`, `Deploy Release`, `Trigger Build`) and keyboard focus rings.
- Pair dark-mode `#60a5fa` exclusively with `#141413` (`--primary-foreground`, `7.25:1 AAA`).
- Use compact `4px` corners on panes, inputs, and matrix cells while keeping primary and secondary buttons as crisp utilitarian pills (`rounded-full`).
- Enforce `.cn-mono` (`JetBrains Mono` + `tabular-nums`) on every SQL statement, commit SHA, duration, runner pool, and numeric table cell.

### Don't
- Never use pure `#000000` (`bg-black`, `text-black`) or cold generic `bg-zinc-950` / `bg-slate-950` shells.
- Never place white ink on `#60a5fa` in Dark mode (`2.54:1` WCAG failure).
- Never use `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or neon rainbow gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`).
- Never hardcode `#f5f4f0`, `#ffffff`, or `#1c1b19` directly in reusable TSX templates—consume semantic CSS variables exclusively.
- Never build color-only build status indicators without explicit text labels and distinct `@phosphor-icons/react` glyphs.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Console — Internal Ops** full-pill actions paired with `var(--radius)` (`0.25rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#2563eb` | `#60a5fa` | Primary series & lead KPI trend |
| `--chart-2` | `#047857` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#6d28d9` | `#a78bfa` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(28, 27, 25, 0.09)` | `rgba(243, 242, 238, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#635f57` | `#a3a097` | Tabular tick labels & legend captions |
