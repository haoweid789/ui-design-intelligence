# DESIGN.md — Glacier Data Cloud Design System (v2.2.0)

## 1. Visual Thesis & Architectural Identity

**Glacier — Data Cloud** is engineered for enterprise data warehouse platforms, cloud analytics suites, and SQL compute governance consoles. It pairs the crisp editorial clarity of an enterprise brochure with the numerical precision of a production warehouse control plane across four structural pillars:

1. **Alternating Pure-White & Cool Ice-Grey Bands + Arctic Navy Closure**: Light mode alternates clean `#ffffff` canvases with `#f2f6fa` cool ice-grey chapter bands so distinct product stories and operational tables separate effortlessly without noisy divider clutter. Deep slate ink (`#0f1d2e` — never pure `#000000`) holds every headline and table cell, while deep arctic navy (`#071828`) closes every page footer and anchors SQL editing decks. Dark mode flips cleanly onto `#09111a` arctic night with `#111d2c` midnight-slate surfaces and `#edf4fb` frost-white ink.
2. **Heavy Geometric Two-Tone Display Headers (`Space Grotesk`)**: Display headings command immediate hierarchy through compressed vertical line-heights (`0.94`–`1.04`), weight `700`, and a signature two-tone split: primary statement in `var(--foreground)` followed by a decisive sky-blue (`var(--primary)`) emphasis clause.
3. **Decisive Sky-Blue Pill Actions + Soft Blue-Slate Elevation**: Primary actions stand apart from `8px` (`0.5rem`) rectangular data cards and warehouse tables via crisp uppercase pill geometry (`9999px`) in decisive sky blue (`#0284c7` light / `#38bdf8` dark) with subtle lift physics (`pill-hover-lift`). White cards seated on `#f2f6fa` ice-grey bands rise gently through a calibrated two-layer blue-slate shadow (`--gl-shadow-card`) paired with `#d7e3ee` hairlines.
4. **Tabular Compute Credit & Storage TB Telemetry (`JetBrains Mono`)**: Every warehouse size (`X-SMALL` through `X-LARGE`), compute burn (`cr/hr`), storage price (`$23.00 / TB`), partition pruning ratio (`94.8%`), and SQL execution time (`184 ms`) renders in `JetBrains Mono` with strict `tabular-nums` alignment and animated `.gl-meter-fill` utilization bars.

---

## 2. Complete Color Token Matrix & Verified WCAG 2.2 Contrast

### A. Light Mode Tokens (`:root, [data-theme="light"], .light` — Default)

| Semantic Token | Glacier Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--gl-bg` | `#ffffff` | Primary pure arctic-white canvas & marketing bands |
| `--surface` | `--gl-surface` | `#f2f6fa` | Cool ice-grey chapter bands, analytics cards, inactive tabs |
| `--app-bg` | `--gl-app-bg` | `#ebf1f7` | Slightly recessed left navigation rail & shell frame |
| `--muted` | `--gl-gutter` | `#e7eff6` | SQL line-number gutter, table column header strip, meter track |
| `--card` / `--popover` | `--gl-card` | `#ffffff` | Pure white elevated data cards, warehouse panels, & dialogs |
| — | `--gl-surface-raised` | `#f7fafd` | Subtle toolbar sub-band & segmented tab container |
| `--secondary` | `--gl-surface-hover` | `#e4edf5` | Interactive table row hover & secondary pill hover fill |
| — | `--gl-surface-active` | `#d6e6f4` | Selected warehouse row, active sidebar item, focused option |
| — | `--gl-navy` | `#071828` | Deep arctic navy footer, dark spotlight strip, & SQL well |
| — | `--gl-navy-surface` | `#0c243a` | Elevated sub-cards & input wells inside arctic navy bands |
| — | `--gl-navy-ink` | `#ffffff` | Pure white foreground ink inside arctic navy chrome (`17.94:1 AAA`) |
| — | `--gl-navy-muted` | `#a7bfd4` | Quiet footer links & metadata on `#071828` (`9.44:1 AAA`) |
| — | `--gl-code-bg` | `#071828` | Arctic navy SQL worksheet editor & profile well |
| `--foreground` | `--gl-ink` | `#0f1d2e` | Primary deep-slate headlines & body copy (zero pure `#000000`) |
| — | `--gl-ink-secondary` | `#2d435a` | Secondary descriptions, documentation prose, card copy |
| `--muted-foreground` | `--gl-muted` | `#4c637a` | Eyebrows, query timestamps, cluster metadata, captions |
| — | `--gl-faint` | `#587088` | Input placeholders & quiet SQL gutter labels |
| `--primary` / `--accent` / `--ring` | `--gl-sky` | `#0284c7` | Decisive sky-blue primary pill CTA, display accent, compute bars |
| — | `--gl-sky-deep` / `--gl-sky-ink` | `#0369a1` | Primary CTA hover fill (`5.93:1 AA` w/ white) & `<= 14px` text links |
| `--primary-foreground` | `--gl-sky-on` | `#ffffff` | White ink on bold `#0284c7` pills (`4.10:1` AA Large) & `#0369a1` hover (`5.93:1` AA) |
| `--highlight` | `--gl-highlight` | `#0ea5e9` | Luminous glacier cyan accent, chart series 2, meter highlights |
| `--highlight-foreground` / `--accent-foreground` | `--gl-highlight-on` | `#0f1d2e` | Deep slate ink on `#0ea5e9` cyan badges (`6.13:1 AA`) |
| `--success` | `--gl-emerald` | `#047857` | Running warehouse, cached result hit, healthy cluster (`5.48:1 AA`) |
| `--warning` | `--gl-amber` | `#b45309` | Credit cap warning (`>= 80%`), queued query wait (`5.02:1 AA`) |
| `--chart-4` | `--gl-violet` | `#6d28d9` | Auto-scaling cluster burst & scheduled task series (`7.10:1 AAA`) |
| `--destructive` | `--gl-crimson` | `#be123c` | Budget exceeded, SQL syntax failure, destructive confirm (`6.29:1 AA`) |
| `--destructive-foreground` | — | `#ffffff` | Crisp white ink on `#be123c` destructive pills (`6.29:1 AA`) |
| `--border` | `--gl-border` | `#d7e3ee` | Cool ice-slate `1px` structural border |
| `--input` | `--gl-border-strong` | `#b7cadc` | Form field borders, outline pill rims, sticky header rules |

### B. Dark Mode Tokens (`[data-theme="dark"], .dark`)

| Semantic Token | Glacier Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--gl-bg` | `#09111a` | Deep arctic-night primary canvas |
| `--app-bg` | `--gl-app-bg` | `#060d15` | Recessed dark navigation rail & shell backdrop |
| — | `--gl-gutter` | `#0d1724` | Dark SQL gutter, column headers, and credit meter track |
| `--surface` / `--card` | `--gl-surface` | `#111d2c` | Midnight-slate elevated warehouse cards & workspace panes |
| `--popover` / `--muted` | `--gl-surface-raised` | `#162538` | Floating command palette, detail inspector, skeleton bars |
| `--secondary` | `--gl-surface-hover` | `#1b2e45` | Row hover wash & outlined pill hover fill |
| — | `--gl-surface-active` | `#213854` | Selected warehouse row, active nav rail item, active option |
| — | `--gl-navy` / `--gl-code-bg` | `#050b12` | Deepest arctic footer & dark SQL worksheet deck |
| `--foreground` | `--gl-ink` | `#edf4fb` | Frost-white primary ink (`17.11:1 AAA` on canvas, `15.32:1` on surface) |
| — | `--gl-ink-secondary` | `#c2d4e6` | Secondary documentation prose & row details (`11.21:1 AAA`) |
| `--muted-foreground` | `--gl-muted` | `#8ea7bf` | Eyebrows, timestamps, telemetry metadata (`6.82:1 AA`) |
| `--primary` / `--accent` / `--ring` | `--gl-sky` | `#38bdf8` | Luminous glacier sky-blue CTA, highlight clause, & focus ring |
| — | `--gl-sky-hover` | `#7dd3fc` | Hover state for dark primary sky-blue pills (`11.38:1 AAA`) |
| `--primary-foreground` / `--accent-foreground` | `--gl-sky-on` | `#09111a` | Deep arctic ink paired on `#38bdf8` fills (`8.86:1 AAA`) |
| `--highlight` | `--gl-highlight` | `#0ea5e9` | Cyan series highlight & active meter edge (`#09111a` ink `6.66:1 AA`) |
| `--success` | `--gl-emerald` | `#34d399` | Running warehouse & result-cache hit (`8.84:1 AAA`) |
| `--warning` | `--gl-amber` | `#fbbf24` | Credit cap warning & auto-scale wait (`10.18:1 AAA`) |
| `--chart-4` | `--gl-violet` | `#a78bfa` | Auto-scaling & streaming pipeline series (`6.24:1 AA`) |
| `--destructive` | `--gl-crimson` | `#fb7185` | Failed query & cap alert ink (`6.31:1 AA`, `#09111a` fill `7.05:1 AAA`) |
| `--border` | `--gl-border` | `#1f3247` | Cool dark `1px` structural hairline |
| `--input` | `--gl-border-strong` | `#2d4662` | Dark form input borders & modal outlines |

### C. Verified WCAG 2.2 AA / AAA Contrast Table

| Mode | Foreground on Background | Contrast Ratio | WCAG 2.2 Tier |
| :--- | :--- | :--- | :--- |
| **Light** | `#0f1d2e` on `#ffffff` (Deep slate ink on pure white) | **17.00 : 1** | AAA |
| **Light** | `#0f1d2e` on `#f2f6fa` (Deep slate ink on cool ice-grey) | **15.65 : 1** | AAA |
| **Light** | `#2d435a` on `#ffffff` / `#f2f6fa` (Secondary prose) | **10.18 : 1** / **9.38 : 1** | AAA |
| **Light** | `#4c637a` on `#ffffff` / `#f2f6fa` (Muted telemetry) | **6.23 : 1** / **5.73 : 1** | AA |
| **Light** | `#ffffff` on `#0284c7` (Bold sky-blue display pill / UI) | **4.10 : 1** | AA Large / UI (`>= 3:1`) |
| **Light** | `#ffffff` on `#0369a1` (Sky-deep pill hover & small button) | **5.93 : 1** | AA Normal |
| **Light** | `#0369a1` on `#ffffff` / `#f2f6fa` (Small blue links & tags) | **5.93 : 1** / **5.46 : 1** | AA Normal |
| **Light** | `#0f1d2e` on `#0ea5e9` (Glacier highlight badge) | **6.13 : 1** | AA Normal |
| **Light** | `#ffffff` on `#071828` (Arctic navy footer & SQL well) | **17.94 : 1** | AAA |
| **Light** | `#a7bfd4` on `#071828` (Muted arctic footer links) | **9.44 : 1** | AAA |
| **Light** | `#047857` on `#ffffff` / `#f2f6fa` (Running / healthy) | **5.48 : 1** / **5.05 : 1** | AA |
| **Light** | `#b45309` on `#ffffff` / `#f2f6fa` (Credit cap warning) | **5.02 : 1** / **4.62 : 1** | AA |
| **Light** | `#be123c` on `#ffffff` / `#f2f6fa` (Error / exceeded) | **6.29 : 1** / **5.79 : 1** | AA |
| **Dark** | `#edf4fb` on `#09111a` / `#111d2c` (Frost ink on dark) | **17.11 : 1** / **15.32 : 1** | AAA |
| **Dark** | `#8ea7bf` on `#09111a` / `#111d2c` (Dark muted telemetry) | **7.62 : 1** / **6.82 : 1** | AAA / AA |
| **Dark** | `#09111a` on `#38bdf8` (Dark sky-blue primary CTA) | **8.86 : 1** | AAA |
| **Dark** | `#38bdf8` on `#09111a` / `#111d2c` (Dark blue links) | **8.86 : 1** / **7.93 : 1** | AAA |
| **Dark** | `#34d399` on `#111d2c` (Dark running status) | **8.84 : 1** | AAA |
| **Dark** | `#fbbf24` on `#111d2c` (Dark credit warning) | **10.18 : 1** | AAA |
| **Dark** | `#09111a` on `#fb7185` (Dark destructive button) | **7.05 : 1** | AAA |

---

## 3. Typography Scale & Tracking Cadence

- **Geometric Display (`Space Grotesk`, weights `500`, `600`, `700`)**: Carries marketing hero headlines, section titles, KPI numbers in landing stat cards, and pricing headlines. Compressed line-heights (`0.94`–`1.06`) make two-line headers read as a unified architectural block separated by the two-tone ink/sky split.
- **Operational Sans (`Inter`, weights `400`, `500`, `600`, `700`)**: Carries all sentence-case body prose, navigation items, card descriptions, checklists, form fields, and footer links.
- **Telemetry Monospace (`JetBrains Mono`, weights `400`, `500`, `600`)**: Enforces `.gl-mono` (`font-variant-numeric: tabular-nums`) on SQL statements, warehouse credits/hr, storage TB pricing, query latencies, partition pruning percentages, and `<kbd>` hints.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Class Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `Space Grotesk` | `40px` → `72px` | `700` | `-0.03em` / `0.94` | `gl-display text-[clamp(40px,5.4vw,72px)] font-bold tracking-[-0.03em] leading-[0.94] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `Space Grotesk` | `30px` → `48px` | `700` | `-0.025em` / `1.00` | `gl-display text-[clamp(30px,3.6vw,48px)] font-bold tracking-[-0.025em] leading-[1.00] text-[var(--foreground)]` |
| **Card / Tier Title (`h3`)** | `Space Grotesk` | `18px` → `22px` | `700` | `-0.02em` / `1.18` | `gl-display text-[18px] sm:text-[22px] font-bold tracking-[-0.02em] leading-[1.18] text-[var(--foreground)]` |
| **Lead Copy** | `Inter` | `16px` → `18px` | `400` / `500` | `0em` / `1.55` | `text-[16px] sm:text-[18px] leading-[1.55] text-[var(--gl-ink-secondary)]` |
| **Operational Body** | `Inter` | `14px` → `15px` | `400` | `0em` / `1.55` | `text-[14px] leading-[1.55] text-[var(--muted-foreground)]` |
| **Uppercase Eyebrow** | `Space Grotesk` | `12px` → `13px` | `700` | `+0.08em` / `1.20` | `gl-display text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--gl-sky-ink)]` |
| **Pill CTA Label** | `Space Grotesk` | `12px` → `14px` | `700` | `+0.04em` / `1.00` | `gl-display text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.04em] leading-none` |
| **SQL / Telemetry Mono** | `JetBrains Mono` | `11px` → `12px` | `400` / `500` | `0em` / `1.55` | `gl-mono text-[12px] tabular-nums leading-[1.55] text-[var(--foreground)]` |
| **Compute KPI Figure** | `JetBrains Mono` | `26px` → `36px` | `600` | `-0.03em` / `1.08` | `gl-mono text-[26px] sm:text-[34px] font-semibold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |

---

## 4. Surfaces, Borders, Shadows & Card Archetypes

### Spacing & Container Rhythm
- **Base unit**: `4px` (`0.25rem`).
- **Marketing & Docs Container**: `max-w-[1240px] mx-auto px-5 lg:px-8` with `72px`–`96px` vertical band padding (`py-18 lg:py-24`) alternating `#ffffff` and `#f2f6fa` chapters.
- **Workspace Density**: `52px` top chrome bar, `244px` ice-grey navigation rail, `16px` card padding (`p-4`), `12px`–`16px` grid gaps, and crisp `44px` warehouse cost table rows.

### Border Radius Scale (`--radius: 0.5rem` / `8px`)
- `2px` (`var(--radius-xs)`): Inline `<kbd>` keycaps, active tab indicator ticks, content type tags (`EBOOK`, `SQL`, `GUIDE`).
- `4px` (`var(--radius-sm)`): Storage price tiles, warehouse size chips (`MEDIUM`), status badges.
- `8px` (`var(--radius)` / `var(--radius-md)`): Standard data cards, warehouse panels, SQL editing decks, form inputs, and tables.
- `12px` (`var(--radius-lg)`): Product spotlight cards, closing CTA banners, floating command palette, and case study cards.
- `9999px` (`var(--radius-pill)`): Primary sky-blue pill buttons, outlined secondary pills, filter tabs, and segmented toggles.

### Elevation & Card Archetypes
- **Elevated Data Card (`.gl-card`)**: `bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--gl-shadow-card)]` — crisp white card lifted softly above `#f2f6fa` ice-grey bands using blue-slate two-layer shadows.
- **Cool Ice-Grey Band (`.gl-band-ice`)**: `bg-[var(--surface)] border-y border-[var(--gl-border-subtle)]` — separates marketing capabilities, customer benchmarks, and workspace drawers cleanly.
- **Arctic Navy Deck (`.gl-navy-band`)**: `bg-[var(--gl-navy)] text-[var(--gl-navy-ink)]` — anchors the closing page footer, high-contrast feature ribbon, and SQL editing deck.
- **Compute Meter Track (`.gl-meter-track`)**: `h-2 rounded-full bg-[var(--gl-gutter)] overflow-hidden` housing `.gl-meter-fill` tinted by utilization threshold (`var(--primary)` nominal, `var(--warning)` `>= 80%`, `var(--destructive)` `>= 95%`).

---

## 5. Do's and Don'ts

### Do
- Alternate `#ffffff` pure-white and `#f2f6fa` cool ice-grey chapter bands on marketing and pricing pages, closing every page with `#071828` arctic navy.
- Split hero and major section `Space Grotesk` headings into two tones (`var(--foreground)` line 1 + `var(--primary)` line 2).
- Use `var(--gl-sky-ink)` (`#0369a1` light / `#38bdf8` dark) for small blue inline links, eyebrows, and table identifiers so contrast always exceeds `5.4:1 AA`.
- Pair dark-mode `#38bdf8` buttons strictly with `#09111a` (`var(--primary-foreground)`, `8.86:1 AAA`).
- Format every credit burn, storage TB figure, query latency, partition ratio, and cost estimate with `.gl-mono` (`tabular-nums`).

### Don't
- Never use pure `#000000` (`bg-black`, `text-black`) or generic `bg-zinc-950` / `bg-slate-950` shells.
- Never place white ink on dark-mode `#38bdf8` fills (`2.14:1` WCAG failure).
- Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop neon gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`).
- Never hardcode `#ffffff`, `#f2f6fa`, `#0f1d2e`, or `#0284c7` directly inside reusable TSX templates—consume CSS variables exclusively.
- Never represent warehouse or query states by color alone without explicit text labels and `@phosphor-icons/react` symbols.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Glacier — Data Cloud** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0284c7` | `#38bdf8` | Primary series & lead KPI trend |
| `--chart-2` | `#047857` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#0ea5e9` | `#7dd3fc` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(15, 29, 46, 0.09)` | `rgba(237, 244, 251, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4c637a` | `#8ea7bf` | Tabular tick labels & legend captions |
