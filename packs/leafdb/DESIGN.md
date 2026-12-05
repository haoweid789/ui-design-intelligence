# DESIGN.md — Leafdb Document Database Design System (v2.2.0)

## 1. Visual Thesis & Evergreen-Slate Identity

**Leafdb — Document Database** is designed for backend engineers, data architects, and AI application builders who author JSON aggregation pipelines, tune vector search indexes, and monitor globally distributed replica sets. Rather than falling back to generic charcoal-and-violet dark themes, Leafdb builds an unmistakable dual-mode botanical engineering identity on four structural pillars:

1. **Deep Evergreen-Slate Canopy (`#001e2b`) + Stepped Slate Cards (`#062a3a`)**: Dark mode defaults onto a calm, low-glare deep evergreen-slate ground (`#001e2b`) with recessed navigation rails and JSON code wells (`#001620`), elevated canopy cards (`#062a3a`), and crisp `1px` evergreen hairlines (`#133b4d`). Light mode transitions naturally into crisp white documentation surfaces (`#ffffff`), soft evergreen-tinted cards (`#f5f9f7`), and deep evergreen-slate ink (`#001e2b`) while preserving the dark evergreen top operational chrome (`#001e2b`) and dark JSON wells.
2. **Spring-Leaf `#00ed64` Action Signal with Strict AAA Contrast**: Vibrant spring-leaf (`#00ed64`) serves as the unmistakable primary pill CTA and active pipeline beacon in Dark mode, **always** paired with `#001e2b` deep evergreen-slate ink (`10.89:1 AAA`). In Light mode, primary buttons and inline links automatically shift to accessible deep forest (`#00684a` with `#ffffff` ink, `6.82:1 AA`), reserving `#00ed64` solely for dark-ink highlight badges (`10.89:1 AAA`) and featured mint borders.
3. **Editorial `Instrument Serif` + Geometric `Inter` + Tabular `JetBrains Mono`**: Marketing headlines and studio overview titles pair expressive `Instrument Serif` display typography with geometric `Inter` controls and strict `JetBrains Mono` (`tabular-nums`) for JSON documents, `$vectorSearch` pipelines, shard latencies, and index telemetry.
4. **Disciplined `0.5rem` (`8px`) Container Radii + Signature Full-Pill Controls**: Cards, pipeline stage wells, shard tiles, and form inputs maintain clean `8px` (`var(--radius)`) to `12px` (`var(--radius-lg)`) geometry, while every primary CTA, secondary outline button, and status filter chip uses full pill geometry (`9999px`) so interactive actions separate immediately from structured data panels.

---

## 2. Complete Dual-Mode Color Token Matrix & Verified WCAG 2.2 Contrast

### A. Dark Mode Tokens (`:root, [data-theme="dark"], .dark` — Default)

| Semantic Token | Leafdb Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--lf-bg` | `#001e2b` | Deep evergreen-slate primary ground & hero canopy |
| `--app-bg` / `--lf-chrome` | `--lf-app-bg` | `#001620` | Recessed left navigation rail, top chrome bar, and JSON code well |
| — | `--lf-gutter` | `#032433` | Pipeline toolbar strip, table column headers, editor line rail |
| `--surface` / `--card` | `--lf-surface` | `#062a3a` | Canopy cards, aggregation stage wells, shard topology tiles |
| `--popover` / `--muted` | `--lf-surface-raised` | `#0a3548` | Floating node inspector drawers, command palette, active tab wells |
| `--secondary` | `--lf-surface-hover` | `#0d3e54` | Interactive document row hover and secondary outline hover |
| — | `--lf-surface-active` | `#124861` | Selected pipeline stage, active document tree node, focused command row |
| `--foreground` | `--lf-ink` | `#f2f8f5` | Primary frost-mint headlines & body text (`15.99:1 AAA` on bg) |
| — | `--lf-ink-secondary` | `#c4d7d0` | Secondary technical descriptions & documentation prose (`9.98:1 AAA`) |
| `--muted-foreground` | `--lf-muted` | `#8faab0` | Timestamps, latency ms, collection counts, shard metrics (`7.00:1 AAA` on bg) |
| — | `--lf-faint` | `#63828a` | Input placeholder copy and quiet JSON ruler ticks |
| `--primary` / `--accent` / `--ring` | `--lf-spring` | `#00ed64` | Signature spring-leaf primary pill CTA, active stage flow, focus ring |
| — | `--lf-spring-hover` | `#2df580` | Spring-leaf hover fill (`11.87:1 AAA` with `#001e2b`) |
| — | `--lf-spring-pressed` | `#00b545` | Spring-leaf pressed state (`6.30:1 AA` with `#001e2b`) |
| `--primary-foreground` / `--accent-foreground` | `--lf-spring-ink` | `#001e2b` | Deep evergreen-slate ink paired on `#00ed64` (`10.89:1 AAA` — NEVER white) |
| `--highlight` | `--lf-forest` | `#00684a` | Deep forest green badges, secondary tier markers, platform panels |
| `--highlight-foreground` | `--lf-forest-ink` | `#f2f8f5` | Frost-mint ink over `#00684a` forest badges (`6.34:1 AA`) |
| — | `--lf-forest-soft` | `#003b30` | Soft evergreen badge well paired with `#00ed64` ink (`7.97:1 AAA`) |
| `--chart-2` | `--lf-cyan` | `#38bdf8` | Vector search QPS, index coverage, replica sync (`7.00:1 AAA`) |
| `--chart-3` | `--lf-violet` | `#c084fc` | `$vectorSearch` pipeline stage & embedding category (`5.68:1 AA`) |
| — | `--lf-orange` | `#ff8a5b` | `$search` full-text stage & lookup category (`6.46:1 AA`) |
| `--warning` | `--lf-amber` | `#fbbf24` | Shard rebalancing & slow-query budget alert (`8.99:1 AAA`) |
| `--destructive` | `--lf-coral` | `#fb7185` | Degraded replica, JSON syntax error, drop confirm (`5.57:1 AA` on card; `#001e2b` ink `6.39:1`) |
| `--border` | `--lf-border` | `#133b4d` | Primary `1px` evergreen hairline dividing cards, stages, and shards |
| `--input` | `--lf-border-strong` | `#1f5166` | Form input borders, outlined pill rims, and floating drawer frames |

### B. Light Mode Tokens (`[data-theme="light"], .light`)

| Semantic Token | Leafdb Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--lf-bg` | `#ffffff` | Crisp white documentation & cloud studio canvas |
| `--app-bg` | `--lf-app-bg` | `#eff6f2` | Soft botanical mist left navigation rail & studio frame |
| `--surface` / `--card` | `--lf-surface` | `#f5f9f7` | Evergreen-tinted surface card, pricing panel, and topology tile |
| `--popover` | `--lf-surface-raised` | `#ffffff` | Elevated light command palette, drawer, and form input deck |
| `--secondary` | `--lf-surface-hover` | `#e6f2ec` | Interactive row hover & secondary outline pill fill |
| — | `--lf-chrome` / `--lf-code-bg` | `#001e2b` | Signature dark evergreen top chrome & JSON stage editor well |
| `--foreground` | `--lf-ink` | `#001e2b` | Deep evergreen-slate primary ink (`17.20:1 AAA` on white) |
| — | `--lf-ink-secondary` | `#2c434f` | Documentation prose & card subtext (`10.38:1 AAA` on white) |
| `--muted-foreground` | `--lf-muted` | `#4e6672` | Timestamps, collection sizes, secondary metadata (`6.06:1 AA`) |
| `--primary` / `--accent` / `--ring` | `--lf-spring` | `#00684a` | Accessible deep forest primary pill CTA, links, and focus rings |
| `--primary-foreground` / `--accent-foreground` | `--lf-spring-ink` | `#ffffff` | Crisp white ink over `#00684a` primary pills (`6.82:1 AA`) |
| `--highlight` | `--lf-forest` | `#00ed64` | Spring-leaf highlight pill & featured mint accent rim |
| `--highlight-foreground` | `--lf-forest-ink` | `#001e2b` | Deep evergreen-slate ink over `#00ed64` highlight pills (`10.89:1 AAA`) |
| — | `--lf-forest-soft` | `#e3fcef` | Soft mint background for featured pricing tier (`6.31:1 AA` with `#00684a`) |
| `--chart-2` | `--lf-cyan` | `#0369a1` | Index coverage & replica telemetry (`5.93:1 AA`) |
| `--chart-3` | `--lf-violet` | `#6d28d9` | `$vectorSearch` stage tag (`7.10:1 AAA`) |
| — | `--lf-orange` | `#c2410c` | `$search` stage tag (`5.18:1 AA`) |
| `--warning` | `--lf-amber` | `#b45309` | Rebalancing & threshold warning (`5.02:1 AA`) |
| `--destructive` | `--lf-coral` | `#be123c` | Degraded shard & destructive button (`6.29:1 AA` with `#ffffff`) |
| `--border` | `--lf-border` | `#d4e2dc` | Crisp `1px` sage hairline border |
| `--input` | `--lf-border-strong` | `#b3c9bf` | Form input outline & pill border |

### C. Verified WCAG 2.2 AA / AAA Contrast Table

| Mode | Foreground on Background | Contrast Ratio | WCAG 2.2 Tier |
| :--- | :--- | :--- | :--- |
| **Dark** | `#f2f8f5` on `#001e2b` (Frost-mint ink on evergreen ground) | **15.99 : 1** | AAA |
| **Dark** | `#f2f8f5` on `#062a3a` (Frost-mint ink on canopy card) | **13.94 : 1** | AAA |
| **Dark** | `#c4d7d0` on `#062a3a` (Secondary prose on canopy card) | **9.98 : 1** | AAA |
| **Dark** | `#8faab0` on `#001e2b` / `#062a3a` (Muted telemetry) | **7.00 : 1** / **6.10 : 1** | AAA / AA |
| **Dark** | `#001e2b` on `#00ed64` (Primary spring-leaf pill CTA) | **10.89 : 1** | AAA |
| **Dark** | `#001e2b` on `#2df580` (Spring-leaf hover pill) | **11.87 : 1** | AAA |
| **Dark** | `#00ed64` on `#001e2b` / `#062a3a` (Spring-leaf link / signal) | **10.89 : 1** / **9.50 : 1** | AAA |
| **Dark** | `#f2f8f5` on `#00684a` (Deep forest highlight badge) | **6.34 : 1** | AA |
| **Dark** | `#00ed64` on `#003b30` (Soft evergreen pill badge) | **7.97 : 1** | AAA |
| **Dark** | `#38bdf8` on `#062a3a` (Cyan index telemetry) | **7.00 : 1** | AAA |
| **Dark** | `#fbbf24` on `#062a3a` (Amber rebalance warning) | **8.99 : 1** | AAA |
| **Dark** | `#c084fc` on `#062a3a` (Violet `$vectorSearch` stage) | **5.68 : 1** | AA |
| **Dark** | `#ff8a5b` on `#062a3a` (Orange `$search` stage) | **6.46 : 1** | AA |
| **Dark** | `#fb7185` on `#062a3a` / `#001e2b` on `#fb7185` (Coral error) | **5.57 : 1** / **6.39 : 1** | AA |
| **Light** | `#001e2b` on `#ffffff` / `#f5f9f7` (Primary evergreen ink) | **17.20 : 1** / **16.20 : 1** | AAA |
| **Light** | `#2c434f` on `#ffffff` (Secondary documentation prose) | **10.38 : 1** | AAA |
| **Light** | `#4e6672` on `#ffffff` / `#f5f9f7` (Muted metadata) | **6.06 : 1** / **5.70 : 1** | AA |
| **Light** | `#ffffff` on `#00684a` (Primary forest pill CTA) | **6.82 : 1** | AA |
| **Light** | `#00684a` on `#ffffff` / `#f5f9f7` / `#e3fcef` (Forest links & mint tier) | **6.82 : 1** / **6.42 : 1** / **6.31 : 1** | AA |
| **Light** | `#001e2b` on `#00ed64` (Spring-leaf highlight pill on light) | **10.89 : 1** | AAA |
| **Light** | `#ffffff` on `#be123c` (Light destructive button) | **6.29 : 1** | AA |
| **BANNED** | `#ffffff` on `#00ed64` (White text on spring-leaf) | **1.58 : 1** | FAIL |

---

## 3. Typography Scale & Tracking Cadence

- **Editorial Display (`Instrument Serif`, weight `400`, normal & italic)**: Anchors hero statements, section display headlines, and featured architecture callouts with warm serif contrast against technical JSON blocks.
- **Interface & Documentation Sans (`Inter`, weight `400`, `500`, `600`)**: Drives studio navigation, card headings, form inputs, pricing comparison tables, and readable `1.55` documentation prose.
- **JSON & Telemetry Monospace (`JetBrains Mono`, weight `400`, `500`, `600`)**: Enforced via `.lf-mono` (`font-variant-numeric: tabular-nums`) on all aggregation stages, ObjectIds, query durations (`4.2 ms`), ops/sec figures, shard names, and `<kbd>` hints.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Class Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `Instrument Serif` | `40px` → `72px` | `400` | `-0.02em` / `1.06` | `lf-display text-[clamp(40px,5.2vw,72px)] font-normal tracking-[-0.02em] leading-[1.06] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `Instrument Serif` | `32px` → `52px` | `400` | `-0.015em` / `1.12` | `lf-display text-[clamp(32px,3.6vw,52px)] font-normal tracking-[-0.015em] leading-[1.12] text-[var(--foreground)]` |
| **Studio Heading (`h3`)** | `Inter` | `20px` → `28px` | `500` | `-0.015em` / `1.28` | `text-[20px] sm:text-[26px] font-medium tracking-[-0.015em] leading-[1.28] text-[var(--foreground)]` |
| **Card / Stage Title (`h4`)** | `Inter` | `15px` → `18px` | `600` | `-0.01em` / `1.35` | `text-[15px] sm:text-[17px] font-semibold tracking-[-0.01em] leading-[1.35] text-[var(--foreground)]` |
| **Lead Subtitle** | `Inter` | `16px` → `18px` | `400` | `0em` / `1.55` | `text-[16px] sm:text-[18px] leading-[1.55] text-[var(--lf-ink-secondary)]` |
| **Body / Docs Copy** | `Inter` | `14px` → `16px` | `400` | `0em` / `1.55` | `text-[14px] sm:text-[15px] leading-[1.55] text-[var(--lf-ink-secondary)]` |
| **Eyebrow / Category Tag** | `JetBrains Mono` | `10px` → `11px` | `600` | `+0.08em` / `1.25` | `lf-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]` |
| **Pill Action Label** | `Inter` | `13px` → `14px` | `600` | `0em` / `1.00` | `text-[13px] font-semibold leading-none` |
| **JSON / Pipeline Code** | `JetBrains Mono` | `12px` → `13px` | `400` | `0em` / `1.55` | `lf-mono text-[12px] leading-[1.55] text-[var(--lf-code-foreground)]` |
| **KPI Metric Figure** | `JetBrains Mono` | `24px` → `34px` | `600` | `-0.03em` / `1.10` | `lf-mono text-[24px] sm:text-[32px] font-semibold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |

---

## 4. Surfaces, Borders, Shadows & Card Archetypes

### Spacing & Grid Cadence
- **Base unit**: `4px` (`0.25rem`).
- **Studio Density**: `52px` evergreen-slate topbar, `240px` left collection/cluster rail, `16px` card inset (`p-4`), `16px` shard grid gutters (`gap-4`), and `42px` collection rows.
- **Marketing & Docs Cadence**: `max-w-[1280px] mx-auto px-5 lg:px-8` with `96px` vertical hero/section bands (`py-20 lg:py-24`) tightening to `64px` on pricing and catalog grids.

### Radii Scale (`--radius: 0.5rem` / `8px`)
- `4px` (`var(--radius-xs)`): Stage operator chips (`$match`, `$vectorSearch`), inline `<kbd>` hints.
- `6px` (`var(--radius-sm)`): Status badges, code tags, compact toolbar tabs.
- `8px` (`var(--radius)` / `var(--radius-md)`): Default cards, pipeline stage wells, JSON editors, text inputs, shard tiles.
- `12px` (`var(--radius-lg)`): Featured platform showcase cards, pricing tiers, floating inspector drawers, and `⌘K` command palettes.
- `9999px` (`var(--radius-pill)`): All primary CTAs, secondary outline buttons, tier switches, and status filter pills.

### Elevation & Card Archetypes
- **Canopy Card (`.lf-card`)**: `bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--lf-shadow-card)]` — crisp `1px` evergreen hairline with subtle top catchlight (`rgba(242, 248, 245, 0.05)` inset in Dark mode; whisper-soft evergreen tint shadow in Light mode).
- **JSON Pipeline Well**: `bg-[var(--lf-code-bg)] text-[var(--lf-code-foreground)] border border-[var(--lf-code-border)] rounded-[var(--radius)]` — consistent high-contrast deep evergreen-slate (`#001620` dark / `#001e2b` light) across both polarity modes.
- **Featured Pricing / Platform Tier**: Subtle `--lf-forest-wash` surface framed with `border-2 border-[var(--primary)]` and a deep forest (`--highlight`) `"Recommended"` pill badge.
- **Floating Inspector & Command Palette**: `bg-[var(--popover)] border border-[var(--input)] rounded-[var(--radius-lg)] shadow-[var(--lf-shadow-drawer)]`.

---

## 5. Do's and Don'ts

### Do
- Pair `#00ed64` spring-leaf buttons and pills exclusively with `#001e2b` dark ink (`10.89:1 AAA`).
- Use `#00684a` deep forest green for Light-mode primary buttons (`#ffffff` ink, `6.82:1 AA`), inline links, and Dark-mode featured badges.
- Pair `Instrument Serif` editorial headlines with crisp `Inter` UI copy and `JetBrains Mono` (`tabular-nums`) JSON/metrics.
- Maintain full-pill buttons (`rounded-full`) paired with `8px`–`12px` card containers.
- Reserve category accents (`--lf-violet`, `--lf-orange`, `--lf-cyan`) strictly for pipeline stage operators (`$vectorSearch`, `$search`, index metrics) and learning/docs tags.

### Don't
- Never place white text (`#ffffff` or `#f2f8f5`) onto `#00ed64` spring-leaf (`1.58:1` WCAG failure).
- Never use `#00ed64` as a large page backdrop or paragraph body ink on Light surfaces.
- Never hardcode `#001e2b`, `#062a3a`, `#00ed64`, `bg-black`, `bg-zinc-950`, or `bg-slate-950` in reusable TSX templates.
- Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop neon gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`).
- Never render document metrics, latencies, shard storage percentages, or ObjectIds in proportional fonts without `tabular-nums`.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Leafdb — Document Database** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#00684a` | `#00ed64` | Primary series & lead KPI trend |
| `--chart-2` | `#0369a1` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#6d28d9` | `#c084fc` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(0, 30, 43, 0.09)` | `rgba(242, 248, 245, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4e6672` | `#8faab0` | Tabular tick labels & legend captions |
