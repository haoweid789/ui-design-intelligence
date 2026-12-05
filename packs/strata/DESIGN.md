# DESIGN.md — Strata — Database Studio Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Strata — Database Studio** is a **Postgres-first cloud database studio** design system engineered around **crisp dual-luminance neutrality**, **calibrated emerald telemetry**, and **machined inset hairline geometry**.

- **Light Studio Mode (`:root`, `[data-theme="light"]`, `.light`)**: Ultra-clean alabaster (`#fcfcfc`) documentation and marketing canvases, pale neutral stone toolbars (`#f4f5f4`), subtle emerald-washed studio shell framing (`#f8faf9`), and crisp `#ffffff` bento cards ringed with `inset 0 0 0 1px rgba(23, 23, 23, 0.08)` hairlines. Primary interactive elements anchor onto WCAG-AA deep emerald (`#168053`) paired with luminous `#3ecf8e` sparklines and `.st-dot-banner` strips.
- **Obsidian Dark SQL Studio (`[data-theme="dark"]`, `.dark`)**: True neutral obsidian (`#121212`) and deep matte charcoal (`#0f0f0f` app frame, `#171717` cards, `#1c1c1c` elevated toolbars/popovers)—never blue-tinted slate—paired with high-legibility `#ededed` ink, `inset 0 0 0 1px rgba(255, 255, 255, 0.12)` rings, and vivid `#3ecf8e` primary controls anchored on `#091811` dark pine text.
- **Typographic Engineering**: Geometric `Manrope` display headlines (`500` weight, tight negative tracking) establish confident product authority, `Inter` handles dense navigation and studio controls, and `JetBrains Mono` (`tabular-nums`) delivers uncompromising legibility for SQL statements, Postgres types, UUIDs, row counts, and execution latencies.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Studio Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--st-db-bg` | `#fcfcfc` | Primary marketing, docs, and page canvas | `--foreground` `#171717` (**17.4:1 AAA**) |
| `--app-bg` | `--st-db-surface-tint` | `#f8faf9` | Studio shell workspace frame & emerald wash tint | `--foreground` `#171717` (**16.9:1 AAA**) |
| `--surface` | `--st-db-surface` | `#f4f5f4` | Toolbars, announcement headers, table heads, secondary panels | `--foreground` `#171717` (**16.1:1 AAA**) |
| `--card` / `--popover` | — | `#ffffff` | Bento architecture cards, schema explorer, RLS panels, dialogs | `--card-foreground` `#171717` (**18.1:1 AAA**) |
| `--foreground` | `--st-db-ink` | `#171717` | Primary headlines, body copy, and table cells | On `#fcfcfc` (**17.4:1 AAA**) |
| `--muted-foreground` | `--st-db-muted` | `#525252` | Column constraints, subtitles, query timings, breadcrumbs | On `#fcfcfc` (**7.5:1 AAA**), on `#f4f5f4` (**7.0:1 AAA**) |
| `--primary` / `--accent` | `--st-emerald-deep` | `#168053` | Primary CTAs (`Start your project`, `Run SQL`), active nav, focus rings | `--primary-foreground` `#ffffff` (**5.0:1 AA**) |
| `--highlight` | `--st-emerald` | `#3ecf8e` | Sparkline fills, dot-grid matrices, SQL terminal syntax highlight | Pair strictly with `#091811` (**9.6:1 AAA**) or `#121212` (**9.8:1 AAA**); never white text |
| `--accent-wash` | `--st-emerald-wash` | `rgba(62, 207, 142, 0.14)` | RLS enabled pills, selected table tabs, positive metric deltas | `--primary` `#168053` (**4.5:1 AA**) or `--foreground` `#171717` (**14.2:1 AAA**) |
| `--destructive` | `--st-danger` | `#dc2626` | SQL syntax error alerts, dropped connection warnings, danger CTAs | `--destructive-foreground` `#ffffff` (**4.8:1 AA**) |
| `--warning` | — | `#b45309` | Replication lag badges, pool saturation warnings | On `#fcfcfc` (**5.0:1 AA**) and `--warning-wash` (**4.5:1 AA**) |
| `--border` | — | `rgba(23, 23, 23, 0.12)` | Hairline borders, table row dividers, panel outlines | Structural containment & elevation |
| `--input` | — | `rgba(23, 23, 23, 0.16)` | Default form input and textarea borders | Transitions to `var(--ring)` on focus |
| `--st-code-bg` | `--st-db-dark` | `#121212` | SQL DDL preview terminal surface inside light or dark studio | `--st-code-fg` `#ededed` (**15.9:1 AAA**), `--st-code-accent` `#3ecf8e` (**9.8:1 AAA**) |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#121212` | Obsidian dark SQL studio canvas | `--foreground` `#ededed` (**15.9:1 AAA**) |
| `--app-bg` | `#0f0f0f` | Deep obsidian outer workspace shell | `--foreground` `#ededed` (**16.5:1 AAA**) |
| `--card` | `#171717` | Bento cards, schema explorer, policy builders | `--card-foreground` `#ededed` (**15.1:1 AAA**) |
| `--surface` / `--popover` | `#1c1c1c` | Elevated toolbars, table headers, command palettes, modals | `--foreground` `#ededed` (**14.3:1 AAA**) |
| `--st-db-surface-tint` | `#17241e` | Dark emerald-tinted announcement strip & schema wash | `--foreground` `#ededed` (**13.4:1 AAA**) |
| `--foreground` | `#ededed` | High-legibility dark studio typography & SQL text | On `#121212` (**15.9:1 AAA**) |
| `--muted-foreground` | `#a1a1aa` | Secondary dark captions, row IDs, query timing labels | On `#121212` (**7.2:1 AAA**), on `#1c1c1c` (**6.5:1 AA**) |
| `--primary` / `--accent` | `#3ecf8e` | Primary dark CTA fill, active SQL role chips, focus rings | `--primary-foreground` `#091811` (**9.6:1 AAA**) |
| `--destructive` | `#f87171` | Dark SQL syntax error alerts & danger buttons | `--destructive-foreground` `#121212` (**7.1:1 AAA**) |
| `--warning` | `#fbbf24` | Dark replication lag & advisory warning badges | On `#121212` (**11.2:1 AAA**) |
| `--border` | `rgba(255, 255, 255, 0.12)` | Crisp dark inset hairline borders | Structural containment |
| `--st-code-bg` | `#0c0c0c` | Deep recessed SQL DDL block inside dark `#171717` cards | `--st-code-accent` `#3ecf8e` (**10.4:1 AAA**) |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Hex | Dark Hex | Semantic Database Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#168053` | `#3ecf8e` | Primary query throughput (QPS) & committed transactions |
| `--chart-2` | `#3ecf8e` | `#6ee7b7` | Buffer cache hit ratio & read-replica throughput |
| `--chart-3` | `#0284c7` | `#38bdf8` | Active PgBouncer connection pool sessions |
| `--chart-4` | `#f59e0b` | `#fbbf24` | p95 SQL latency & WAL replication lag |
| `--chart-5` | `#dc2626` | `#f87171` | Deadlocks, rollbacks, and syntax/auth errors |

> **100% CSS-Variable-First Rule**: Bind every surface, ink, border, badge, and chart utility in JSX to semantic CSS variables (`bg-[var(--card)]`, `text-[var(--foreground)]`, `border-[var(--border)]`, `text-[var(--primary)]`) without redundant `#hex` fallbacks so Light ↔ Dark toggles stay 100% consistent.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Manrope` (`--font-manrope`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google` in `src/app/layout.tsx`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Marketing Hero H1** | `Manrope` | `32px` → `46px` | `500` | `-0.03em` / `1.08` | `font-display text-[32px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Feature / Pricing H1** | `Manrope` | `26px` → `34px` | `500` | `-0.025em` / `1.12` | `font-display text-[26px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-[var(--foreground)]` |
| **Section / Studio H2** | `Manrope` | `20px` → `26px` | `600` | `-0.02em` / `1.20` | `font-display text-[20px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **Bento Module H3** | `Inter` | `15px` → `16px` | `600` | `-0.01em` / `1.35` | `text-sm sm:text-base font-semibold tracking-[-0.01em] text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.60` | `text-[15px] sm:text-base leading-relaxed text-[var(--muted-foreground)]` |
| **Body UI Compact** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.50` | `text-xs sm:text-sm leading-relaxed text-[var(--foreground)]` |
| **KPI Metric Value** | `JetBrains Mono` | `22px` → `28px` | `600` | `-0.03em` / `1.15` | `font-mono text-2xl sm:text-[28px] font-semibold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **SQL / Schema / DDL** | `JetBrains Mono` | `12px` → `13px` | `400` | `0em` / `1.60` | `font-mono text-xs leading-relaxed tabular-nums` |
| **Micro Table Header** | `JetBrains Mono` | `10.5px` | `500` | `+0.08em` / `1.20` | `font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Database Studio Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Bento Architecture Grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4` (with featured SQL/RLS modules spanning `lg:col-span-2` and subtle `.st-dot-banner` announcement strips spanning full width).
- **Empirically Audited Radius Ladder (`geometry: "rounded"`, default `--radius: 0.5rem`)**:
  - `6px` (`--radius-sm` / `0.375rem`): Primary buttons, SQL role/operation toggles, `<StatusBadge />`, compact `<kbd>` hints.
  - `8px` (`--radius` / `0.5rem`): Default form inputs, `.st-surface` toolbars, navigation controls, table wrappers.
  - `10.67px` (`--radius-card`): `.st-bento-card`, `<SqlSchemaExplorer />`, `<RlsPolicyMatrix />`, `<CommandPalette />` panels.
  - `15px` (`--radius-bento`): Full-bleed architectural showcase bays and multi-panel studio showcases.
  - `21.33px` (`--radius-pill`) / `9999px`: Announcement pills (`RLS ENABLED`, `auth.uid() = owner_id`) and live `6px` replication beacon dots.
  - **Hard Cap**: Never exceed `15px` on rectangular containers—`rounded-3xl` (`24px`) is explicitly banned by `lint.json`.
- **Elevation Hierarchy (Inset Hairline First)**:
  1. **Base Canvas**: `bg-[var(--background)]` (marketing/docs) or `bg-[var(--app-bg)]` (studio workspace)
  2. **Toolbar / Secondary Strip**: `.st-surface` (`bg-[var(--surface)]`, `1px solid var(--border)`, `var(--st-inset-hairline)`)
  3. **Bento / Schema Card**: `.st-bento-card` (`bg-[var(--card)]`, `var(--st-inset-hairline)`, `var(--st-shadow-card)`, transitions border to `var(--accent-border)` on hover)
  4. **Recessed SQL Terminal**: `bg-[var(--st-code-bg)] text-[var(--st-code-fg)] border border-[var(--st-code-border)]`
  5. **Floating Overlay (`⌘K`, Modal, Drawer, Toast)**: `bg-[var(--popover)] border border-[var(--border)] shadow-[var(--st-inset-hairline)]` over `bg-[var(--backdrop)] backdrop-blur-xs`
- **Z-Index Scale**:
  - `z-0` / `z-10`: `.st-dot-banner` background grids and section content
  - `z-20`: Sticky table headers & inner studio subbars
  - `z-30`: Sticky `h-14` `<DatabaseStudioShell />` top navigation header
  - `z-40`: Mobile studio navigation drawer backdrop & slide-down panel
  - `z-50`: Modal dialogs, `<CommandPalette />`, slide-over detail drawers, and toast viewport
  - `z-[100]`: Keyboard skip-to-content link on `:focus`

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons (`--radius-sm` / `--radius`)
- **Primary Studio CTA**: `st-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer` (binds `var(--primary)` + `var(--primary-foreground)`)
- **Secondary Hairline**: `inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--foreground)] shadow-[var(--st-inset-hairline)] hover:border-[var(--accent-border)] transition-colors cursor-pointer`
- **Ghost Toolbar Action**: `inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] transition-colors cursor-pointer`
- **Arrow CTA**: `st-arrow-cta inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--primary)] cursor-pointer`
- **Destructive Drop Action**: `inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--destructive)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--destructive-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`

### Cards, Banners & SQL Panels
- **Bento Architecture Card**: `st-bento-card p-5 space-y-3`
- **Emerald Dot-Grid Announcement Strip**: `st-dot-banner rounded-[var(--radius-card)] border border-[var(--accent-border)] bg-[var(--st-db-surface-tint)] px-4 py-3 text-xs text-[var(--foreground)]`
- **SQL DDL Terminal Block**: `rounded-[var(--radius)] border border-[var(--st-code-border)] bg-[var(--st-code-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--st-code-accent)]`

### Inputs & Status Badges
- **Form Input / Select**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none`
- **Validation Error Input**: `border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Pills & KPI Tiles**: Use `<StatusBadge tone="success" | "warning" | "error" | "neutral" />` and `<StudioMetricCard />` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** render white text (`#ffffff`) over bright `#3ecf8e` emerald; always pair `#3ecf8e` with `#091811` dark pine ink, and pair `#ffffff` exclusively with `#168053` deep emerald.
- **NEVER** use `rounded-3xl`, `blur-3xl`, `bg-slate-900`, `bg-indigo-950`, or purple/indigo/fuchsia gradients (`lint.json` enforces automatic failure).
- **NEVER** hardcode `#fcfcfc`, `#121212`, `#525252`, or raw Tailwind `emerald-*`/`zinc-*` utilities in reusable React components—always use semantic CSS custom properties.
- **NEVER** omit `font-mono tabular-nums` on SQL row counts, query execution latencies, storage sizes, connection counts, or timestamps.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, UI copy, or sample database fixtures.
