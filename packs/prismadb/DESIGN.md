# DESIGN.md — Prismadb — TypeScript ORM Design System (v2.2.0)

## 1. Visual Thesis & Studio Paper-Drafting Identity

**Prismadb — TypeScript ORM** synthesizes an airy, precision-drafted developer platform aesthetic designed for declarative schemas, type-safe query studios, migration deploy pipelines, and edge connection accelerators.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light` — Default)**: Soft white stacked-paper cards (`#ffffff`) float cleanly over a subtle cool drafting-grain canvas (`#f9fafb` with `20px` dot matrix `.pm-drafting-grain`) and `#f3f4f6` recessed studio rails. Every surface stays calm and legible through `1px solid #e5e7eb` hairlines and calibrated multi-layer ambient shadows (`--pm-shadow-card`, `--pm-shadow-diagram`). Primary commitments use crisp near-black pill CTAs (`#111827` with `#ffffff` ink at `17.74:1 AAA`), while functional data-layer intelligence speaks in two high-contrast chromatic signals: **accessible teal (`#0f766e`, `5.47:1 AA` with white ink)** for ORM schema integrity and active studio focus, and **indigo (`#4f46e5`, `6.29:1 AA` with white ink)** for foreign-key relations, edge caching, and connection pooling.
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Shifts smoothly onto a deep ink-slate studio canvas (`#0c1017`), elevated `#151b26` model and query cards, `#1c2433` popovers, high-contrast porcelain `#f3f6fa` typography (`17.58:1 AAA`), `#94a3b8` secondary descriptors (`7.43:1 AAA`), luminous `#2dd4bf` teal accent paired with `#0c1017` ink (`10.24:1 AAA`), and soft `#818cf8` indigo relation edges (`6.39:1 AA`).
- **Geometric Display Over Crisp Technical Prose**: `Space Grotesk` (`500`) sets every display headline, section heading, card title, and tier price with crisp geometric authority and restrained weight, `Inter` (`400`–`600`) carries interface copy and button labels, and `JetBrains Mono` (`tabular-nums`) renders every schema column, TypeScript ORM query, generated SQL plan, and latency readout.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Audit

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Kit Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--pm-bg` | `#f9fafb` | Primary drafting-grain studio & landing canvas | `--foreground` `#111827` (**16.98:1 AAA**) |
| `--app-bg` | `--pm-app-bg` | `#f3f4f6` | Recessed sidebar backdrop & segmented track | `--foreground` `#111827` (**16.22:1 AAA**) |
| `--surface` / `--card` | `--pm-surface` | `#ffffff` | Stacked paper model cards, query studio & modals | `--card-foreground` `#111827` (**17.74:1 AAA**) |
| `--pm-surface-subtle` | `--pm-surface-row` | `#f8fafc` | Table group rows, pill switch tracks, footer bars | `--foreground` `#111827` (**17.11:1 AAA**) |
| `--pm-surface-mist` | — | `#f0fdfa` | ORM layer cards & numbered onboarding chips | `--pm-teal` `#0f766e` (**5.25:1 AA**) |
| `--pm-surface-indigo` | — | `#eef2ff` | Accelerator layer cards & relation badge washes | `#4338ca` / `--pm-indigo` (**7.07:1 AAA**) |
| `--pm-code-bg` | — | `#0c1017` | Deep slate TypeScript query & generated SQL wells | `--pm-code-foreground` `#f3f6fa` (**17.58:1 AAA**) |
| `--foreground` | `--pm-ink` | `#111827` | Headings, model names, active values | On `#ffffff` (**17.74:1 AAA**), on `#f9fafb` (**16.98:1 AAA**) |
| `--pm-ink-secondary` | — | `#374151` | Body prose, documentation paragraphs, descriptions | On `#ffffff` (**10.31:1 AAA**) |
| `--muted-foreground` | `--pm-muted` | `#4b5563` | Subheads, schema column types, table labels | On `#ffffff` (**7.56:1 AAA**), on `#f9fafb` (**7.23:1 AAA**) |
| `--pm-pill` | — | `#111827` | Near-black primary pill CTA fill | `--pm-pill-ink` `#ffffff` (**17.74:1 AAA**) |
| `--primary` / `--accent` | `--pm-teal` | `#0f766e` | Accessible teal primary ORM signal, active nav, focus ring | `--primary-foreground` `#ffffff` (**5.47:1 AA**) |
| `--pm-teal-hover` | — | `#115e59` | Deepened teal hover state for primary controls | `#ffffff` (**7.58:1 AAA**) |
| `--highlight` | `--pm-indigo` | `#4f46e5` | Foreign-key relation edges & pool accelerator highlight | `--highlight-foreground` `#ffffff` (**6.29:1 AA**) |
| `--success` | `--pm-emerald` | `#047857` | Applied migration & healthy pool badge ink | On `#ffffff` (**5.48:1 AA**) |
| `--warning` | `--pm-amber` | `#b45309` | Schema drift & slow-query tail warning ink | On `#ffffff` (**5.02:1 AA**) |
| `--destructive` | `--pm-crimson` | `#be123c` | Failed migration, lock error & danger zone CTA | `--destructive-foreground` `#ffffff` (**6.29:1 AA**) |
| `--border` | `--pm-border` | `#e5e7eb` | Crisp `1px` structural edge on cards & panels | Transitions to `--pm-border-strong` (`#d1d5db`) on hover |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#0c1017` | Deep slate studio canvas | `--foreground` `#f3f6fa` (**17.58:1 AAA**) |
| `--app-bg` / `--pm-code-bg` | `#080b10` | Recessed rail & deep code well backdrop | `--foreground` `#f3f6fa` (**18.42:1 AAA**) |
| `--surface` / `--card` | `#151b26` | Elevated schema cards, query panels & sidebars | `--foreground` `#f3f6fa` (**15.92:1 AAA**) |
| `--popover` / `--secondary` | `#1c2433` | Command palette, dropdowns & hover states | `--foreground` `#f3f6fa` (**14.12:1 AAA**) |
| `--foreground` | `#f3f6fa` | Primary porcelain display & model titles | On `#0c1017` (**17.58:1 AAA**) |
| `--pm-ink-secondary` | `#cbd5e1` | Dark mode prose & schema descriptions | On `#151b26` (**11.63:1 AAA**) |
| `--muted-foreground` | `#94a3b8` | Column types, captions & chart axis ticks | On `#0c1017` (**7.43:1 AAA**), on `#151b26` (**6.73:1 AA**) |
| `--pm-pill` | `#f3f6fa` | High-contrast porcelain pill CTA in dark mode | `--pm-pill-ink` `#0c1017` (**17.58:1 AAA**) |
| `--primary` / `--accent` | `#2dd4bf` | Luminous teal ORM accent & keyboard focus ring | `--primary-foreground` `#0c1017` (**10.24:1 AAA** — NEVER white ink) |
| `--highlight` | `#818cf8` | Indigo relation connectors & pool highlights | `--highlight-foreground` `#0c1017` (**6.39:1 AA** — NEVER white ink) |
| `--success` | `#34d399` | Synced schema & applied migration ink | On `#151b26` (**8.98:1 AAA**) |
| `--warning` | `#fbbf24` | Drift & lock warning ink | On `#151b26` (**10.34:1 AAA**) |
| `--destructive` | `#fb7185` | Failed migration & validation alert ink | `--destructive-foreground` `#0c1017` (**7.08:1 AAA**) |
| `--border` | `#242e40` | Restrained dark `1px` structural hairline | Clean stacked-surface depth without bright glare |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | ORM & Accelerator Series Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0f766e` | `#2dd4bf` | Pooled query p50 latency & edge cache hit ratio |
| `--chart-2` | `#4f46e5` | `#818cf8` | Relation join throughput & accelerator requests/sec |
| `--chart-3` | `#b45309` | `#fbbf24` | Slow query tail p95 & advisory lock wait duration |
| `--chart-4` | `#be123c` | `#fb7185` | Failed transactions, deadlocks & schema drift alerts |
| `--chart-5` | `#0369a1` | `#38bdf8` | Active read-replica pool utilization |

---

## 3. Typography Scale, Tracking & Utility Recipes

Load `Space Grotesk` (`500`, `600`), `Inter` (`400`, `500`, `600`), and `JetBrains Mono` (`400`, `500`, `600`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Utility Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Space Grotesk` | `38px` → `52px` → `62px` | `500` | `-0.025em` / `1.06` | `pm-display text-[38px] sm:text-[52px] lg:text-[62px] tracking-[-0.025em] leading-[1.06] text-[var(--foreground)]` |
| **Section H2** | `Space Grotesk` | `30px` → `40px` → `48px` | `500` | `-0.02em` / `1.10` | `pm-display text-[30px] sm:text-[40px] lg:text-[48px] tracking-[-0.02em] leading-[1.1] text-[var(--foreground)]` |
| **Studio Workspace H1** | `Space Grotesk` | `24px` → `30px` | `500` | `-0.015em` / `1.20` | `pm-display text-[24px] sm:text-[30px] tracking-[-0.015em] leading-[1.2] text-[var(--foreground)]` |
| **Card / Model Title** | `Space Grotesk` | `18px` → `22px` | `500` | `-0.01em` / `1.32` | `pm-display text-[18px] sm:text-[22px] tracking-[-0.01em] leading-[1.32] text-[var(--foreground)]` |
| **Tier Price Figure** | `Space Grotesk` | `40px` → `48px` | `500` | `-0.03em` / `1.00` | `pm-display text-[40px] sm:text-[48px] tabular-nums tracking-[-0.03em] leading-none text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `16px` → `18px` | `400` | `0em` / `1.60` | `text-[16px] sm:text-[18px] leading-[1.6] text-[var(--pm-ink-secondary)]` |
| **Body Standard** | `Inter` | `14px` → `15px` | `400` | `0em` / `1.58` | `text-[14px] sm:text-[15px] leading-[1.58] text-[var(--muted-foreground)]` |
| **Pill Button / Check** | `Inter` | `14px` → `15px` | `600` | `0em` / `1.45` | `text-[14px] sm:text-[15px] font-semibold leading-[1.45]` |
| **Schema / SQL Code** | `JetBrains Mono` | `12px` → `12.5px` | `400` | `0em` / `1.65` | `pm-mono text-[12.5px] leading-[1.65] text-[var(--pm-code-foreground)]` |
| **Latency / Pool Metric** | `JetBrains Mono` | `22px` → `28px` | `600` | `-0.02em` / `1.15` | `pm-mono text-[22px] sm:text-[28px] font-semibold tabular-nums tracking-[-0.02em]` |
| **Eyebrow / Badge Pill** | `JetBrains Mono` | `10.5px` → `11px` | `600` | `+0.07em` / `1.20` | `pm-mono text-[11px] font-semibold uppercase tracking-[0.07em]` |

---

## 4. Surfaces, Borders, Radii & Calibrated Elevation

- **Container Scale**: Marketing bands run up to `1280px` (`mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8`); full ORM studio workspaces expand to `1440px` (`max-w-[1440px]`); documentation prose narrows to `740px` for comfortable reading measure.
- **Spacing Cadence (`4px` grid)**: `4px` micro gaps, `8px` chip gutters, `12px` compact form controls, `16px` inner stacks, `24px`–`32px` card padding, `96px`–`128px` marketing band rhythm.
- **Border Radius Ladder (`--radius: 0.75rem`)**:
  - `8px` (`var(--radius-sm)`): Schema file chips (`schema.pmdb`), step number tiles (`1`, `2`, `3`), inputs, `<kbd>` hints.
  - `10px` (`var(--radius-md)`): Sidebar active items, stack swap options, compact tabs.
  - `12px` (`var(--radius)`): Default white studio cards (`.pm-card`), query editor panels, command palette, dialogs.
  - `18px` (`var(--radius-lg)`): Elevated product comparison cards, pricing tier headers, testimonial cards.
  - `24px` (`var(--radius-band)`): Framed drafting-grain hero and closing CTA bands.
  - `9999px` (`rounded-full`): Every primary/outline CTA pill (`.pm-btn-pill`, `.pm-btn-primary`, `.pm-btn-outline`), floating nav bar, and `<StatusBadge />`.
- **Elevation Ladder (Restrained Ambient Shadows)**:
  1. **Base Canvas**: `var(--background)` + `.pm-drafting-grain` (flat, zero shadow).
  2. **Chip Level (`--pm-shadow-chip`)**: `0 1px 3px rgba(17,24,39,0.08), 0 1px 2px -1px rgba(17,24,39,0.06)` — file pills, loop badges.
  3. **Card Level (`--pm-shadow-card`)**: `0 1px 2px rgba(17,24,39,0.04), 0 8px 24px -10px rgba(17,24,39,0.10)` — standard `.pm-card` model & telemetry sheets.
  4. **Floating Level (`--pm-shadow-floating`)**: `0 1px 2px rgba(17,24,39,0.04), 0 12px 32px -14px rgba(17,24,39,0.16)` — sticky floating header pill, hovered interactive cards.
  5. **Diagram & Dialog Level (`--pm-shadow-diagram`)**: `0 1px 2px rgba(17,24,39,0.04), 0 20px 48px -24px rgba(17,24,39,0.18)` — interactive schema graph showcase, `⌘K` palette.
  6. **Pill CTA Level (`--pm-shadow-pill-cta`)**: `inset 0 1px 0 rgba(255,255,255,0.16), 0 1px 2px rgba(17,24,39,0.18), 0 8px 20px -10px rgba(17,24,39,0.42)` — tactile near-black primary pill actions.

---

## 5. Signature Card & Control Archetypes

1. **Near-Black Primary Pill (`.pm-btn-pill`)**: `h-10` to `h-12` full-pill action (`px-5` / `px-6`), `--pm-pill` fill, `--pm-pill-ink` label, tactile `scale(0.975)` active press. Used for the single highest-priority CTA per band or panel (`Deploy Migration`, `Run Query`, `Start Free`).
2. **Accessible Teal Primary Pill (`.pm-btn-primary`)**: `var(--primary)` fill (`#0f766e` light / `#2dd4bf` dark) with `var(--primary-foreground)` (`#ffffff` / `#0c1017`). Used for inline data-layer confirmations (`Generate Client`, `Apply Schema`).
3. **Outlined Secondary Pill (`.pm-btn-outline`)**: Crisp `var(--surface)` fill, `1px solid var(--input)` border, full pill radius (`Copy schema.pmdb`, `Inspect SQL`, `Read Docs`).
4. **Schema Model Card (`.pm-card.pm-card-interactive`)**: Soft white `12px`-radius card listing model name in `Space Grotesk 500`, cardinality pill (`1:N`, `1:1`), `JetBrains Mono` fields with teal `@id` key icons and indigo foreign-key link glyphs, plus row-count footer.
5. **Typed Query Code Well (`.pm-code-well`)**: Deep slate `#0c1017` code frame with line-number gutter, syntax-tokenized TypeScript ORM methods, `⌘↵` keyboard run pill, and attached light/dark tabular output tray (`Typed Output` / `Generated SQL` / `Explain Plan`).
6. **Layer Strip Cards**: Soft teal mist (`var(--pm-surface-mist)`) for the **Typed ORM Layer** and soft indigo mist (`var(--pm-surface-indigo)`) for the **Connection Accelerator Layer**, connected by dashed SVG relation curves.

---

## 6. Do / Don't Guardrails

| DO | DON'T |
| :--- | :--- |
| Pair `#f9fafb` `.pm-drafting-grain` backdrops with `#ffffff` `1px`-bordered `.pm-card` panels (`12px` radius). | Stack neon purple/pink gradients, `blur-3xl` blobs, or heavy `shadow-2xl` panels over dark zinc backdrops. |
| Use near-black `.pm-btn-pill` for primary commitments and `.pm-btn-outline` pills beside them. | Turn every secondary filter or toolbar button into a bright saturated fill competing for attention. |
| Bind Dark-mode `#2dd4bf` teal and `#818cf8` indigo backgrounds strictly to `#0c1017` foreground ink (`>= 6.39:1`). | Put `#ffffff` white ink on dark-mode `#2dd4bf` teal buttons (fails contrast at `1.92:1`). |
| Render all latency figures (`3.4 ms`), row counts (`612,400`), pool metrics (`42/100`), and code gutters in `.pm-mono`. | Let live telemetry or SQL execution timers jitter horizontally with proportional digits. |
| Keep every TSX template 100% bound to semantic CSS variables so Light ↔ Dark switching is instant. | Hardcode `#ffffff`, `#111827`, `#0f766e`, or `bg-zinc-950` inside reusable React components. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Prismadb — TypeScript ORM** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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

### Data Visualization & Backbone Bridge Tokens
- Bind all charts, sparklines, and status meters to `--chart-1` through `--chart-5`, with structural gridlines on `--chart-grid` (Light `rgba(17, 24, 39, 0.08)` / Dark `rgba(243, 246, 250, 0.09)`) and tabular axis labels on `--chart-axis` (Light `#4b5563` / Dark `#94a3b8`).
- Recessed control surfaces and secondary table headers bind to `--surface-muted` (Light `#f3f4f6` / Dark `#1c2433`) and elevated framing borders bind to `--border-strong` (Light `#d1d5db` / Dark `#334155`).
