# DESIGN.md — Searchly Search API Visual System (v2.2.0)

## 1. Visual Thesis & Architectural Identity

**Searchly — Search API** is engineered for hosted instant search, hybrid vector retrieval, and relevance tuning platforms where sub-10ms responsiveness is the product's defining proof point. Its visual grammar combines midnight-navy authority with crisp light-mode reading cadence across four core principles:

1. **Midnight-Navy Stage + Stepped Navy Panels + Cloud-White Companion**: Default Dark surfaces anchor on deep midnight navy (`#0a1026`) with recessed `#070c1e` navigation rails and JSON decks, while interactive playgrounds, hit cards, and pricing stages step cleanly to `#131c3d` framed by `1px` indigo-navy borders (`#1e2c5c`). Marketing pages alternate midnight stages with cloud-white (`#f7f9fc`) and pure white (`#ffffff`) comparison sections, and full Light mode (`[data-theme="light"]`, `.light`) flips cleanly to `#f7f9fc` / `#ffffff` / `#0f172a` / `#1d4ed8`.
2. **Tightly Tracked `Space Grotesk` Authority + Neutral `Inter` Prose**: Display headings are set in bold `Space Grotesk` (`700`) with progressive negative tracking (`-0.04em` at `72px–76px`, `-0.025em` at `42px–52px`, relaxing near `0em` below `24px`), giving headlines dense technical clarity. Body paragraphs and result snippets step back into `Inter` (`16px / 1.5`) in soft ice-slate (`#cbd5f5` dark; `#334155` light) so content breathes comfortably below bold headers.
3. **Disciplined Electric Blue + Cyan Sub-10ms Telemetry**: Electric blue (`#2563eb` with `#ffffff` ink at `5.17:1 AA` in dark mode; `#1d4ed8` with `#ffffff` ink at `6.70:1 AA+` in light mode) is spent strictly on filled primary CTAs, active retrieval mode tabs, and featured panel rims. Luminous cyan (`#38bdf8` dark, `8.79:1 AAA`; `#0369a1` light, `5.93:1 AA`) belongs exclusively to sub-10ms latency gauges, live search indicators, active facet chips, and keyboard focus rings.
4. **Light & Outline Depth Over Heavy Drop Shadows**: On midnight navy, structural separation comes from `1px` borders (`#1e2c5c`), electric-blue panel frames (`#3b82f6`), and restrained radial stage glows (`--sr-stage-glow`, `--sr-featured-halo`) rather than heavy black shadows.

---

## 2. Complete Dual-Mode Color Matrix & Verified WCAG 2.2 Ratios

### A. Midnight-Navy Dark Mode (`:root, [data-theme="dark"], .dark` — Default)

| Semantic Token | Searchly Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--sr-bg` | `#0a1026` | Midnight-navy primary canvas, header, hero & footer stage |
| `--app-bg` | `--sr-app-bg` | `#070c1e` | Recessed sidebar rail and JSON payload code deck |
| `--surface` / `--card` | `--sr-surface` | `#131c3d` | Elevated navy hit panels, pricing cards & ranking tuners |
| `--popover` / `--secondary` | `--sr-surface-raised` | `#1a2652` | Command palette dialog, inspector sheets & active toolbars |
| — | `--sr-surface-hover` | `#213066` | Interactive hit row hover & outlined button hover wash |
| — | `--sr-surface-active` | `#273978` | Selected hit row, active nav item & focused palette option |
| `--muted` | `--sr-panel-inset` | `#0e1633` | Recessed search-pill track, facet sidebar well & table headers |
| `--foreground` | `--sr-ink` | `#f1f5ff` | Crisp ice-white headlines, hit titles & active labels |
| — | `--sr-ink-secondary` | `#cbd5f5` | Body paragraphs, hit snippets & documentation prose |
| `--muted-foreground` | `--sr-muted` | `#94a3c8` | Facet counts, latency labels, endpoints & timestamps |
| — | `--sr-faint` | `#6e7fa8` | Input placeholder hints & quiet axis guides |
| `--primary` | `--sr-primary` | `#2563eb` | Single filled electric-blue primary CTA (`5.17:1 AA` w/ white) |
| — | `--sr-primary-hover` | `#1d4ed8` | Hover/active state for electric-blue CTA (`6.70:1 AA+`) |
| `--primary-foreground` | `--sr-primary-ink` | `#ffffff` | Crisp white CTA label ink |
| `--accent` | `--sr-accent` | `#3b82f6` | Score meter fills, featured panel rim & Chart Series 1 |
| — | `--sr-blue-link` | `#60a5fa` | Accessible inline links on `#131c3d` navy panels (`6.55:1 AA`) |
| `--highlight` / `--ring` | `--sr-highlight` | `#38bdf8` | Cyan sub-10ms latency gauges, live chips & `:focus-visible` ring |
| `--highlight-foreground` | `--sr-highlight-ink` | `#0a1026` | Midnight-navy ink over solid cyan pills (`8.79:1 AAA`) |
| `--success` | `--sr-emerald` | `#34d399` | Indexed shard health & sub-5ms cache hit status (`8.66:1 AAA`) |
| `--warning` | `--sr-amber` | `#fbbf24` | Reindexing queue, shard balance & SLA budget warning (`9.97:1 AAA`) |
| `--chart-5` | `--sr-violet` | `#a78bfa` | Hybrid neural vector reranking signal (`6.12:1 AA`) |
| `--destructive` | `--sr-crimson` | `#fb7185` | Query timeout, key revoke & purge alert (`6.19:1 AA`) |
| `--destructive-foreground` | — | `#0a1026` | Midnight ink on destructive fills (`6.99:1 AA+`) |
| — | `--sr-lime` | `#d9f99d` | Recommended developer tier perk list on navy (`14.26:1 AAA`) |
| `--border` | `--sr-border` | `#1e2c5c` | Universal `1px` midnight-navy panel hairline |
| `--input` | `--sr-border-strong` | `#2e4285` | `.sr-search-pill` rim, inputs & elevated drawer borders |

### B. Cloud-White Light Mode (`[data-theme="light"], .light`)

| Semantic Token | Searchly Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--sr-bg` | `#f7f9fc` | Crisp cloud-white light canvas ground |
| `--app-bg` | `--sr-app-bg` | `#eef2f8` | Recessed light sidebar rail & comparison backdrop |
| `--surface` / `--card` / `--popover` | `--sr-surface` | `#ffffff` | Pure white hit cards, comparison tables & form fields |
| — | `--sr-surface-raised` | `#f8fafd` | Toolbar strips & table column headers |
| `--secondary` | `--sr-surface-hover` | `#edf2fa` | Light interactive row & outline button hover |
| — | `--sr-surface-active` | `#e2eaf7` | Active navigation item & selected hit well |
| `--muted` | `--sr-panel-inset` | `#f1f5fb` | Recessed light search-pill track & facet well |
| `--foreground` | `--sr-ink` | `#0f172a` | Deep slate-navy headings & primary labels |
| — | `--sr-ink-secondary` | `#334155` | Secondary snippets & technical prose |
| `--muted-foreground` | `--sr-muted` | `#475569` | Facet counts, latency figures & metadata labels |
| `--primary` / `--accent` / `--ring` | `--sr-primary` | `#1d4ed8` | Light electric-blue CTA, active tabs & links (`6.70:1 AA+`) |
| `--primary-foreground` | `--sr-primary-ink` | `#ffffff` | Crisp white CTA ink over `#1d4ed8` |
| `--highlight` | `--sr-highlight` | `#0369a1` | Light sky-cyan telemetry highlight (`5.93:1 AA` on white) |
| `--highlight-foreground` | `--sr-highlight-ink` | `#ffffff` | White ink over `#0369a1` telemetry pills (`5.93:1 AA`) |
| `--success` | `--sr-emerald` | `#047857` | Light indexed status (`5.48:1 AA`) |
| `--warning` | `--sr-amber` | `#b45309` | Light reindexing / SLA warning (`5.02:1 AA`) |
| `--chart-5` | `--sr-violet` | `#6d28d9` | Light neural vector badge (`7.10:1 AAA`) |
| `--destructive` | `--sr-crimson` | `#be123c` | Light timeout & destructive alert (`6.29:1 AA` w/ white) |
| `--border` | `--sr-border` | `#d8e0ef` | Crisp cool-slate `1px` structural hairline |
| `--input` | `--sr-border-strong` | `#b9c7e0` | Form inputs, `.sr-search-pill` & secondary outlines |

### C. Verified WCAG 2.2 AA / AAA Contrast Table

| Mode | Foreground on Background | Ratio | WCAG 2.2 Tier |
| :--- | :--- | :---: | :---: |
| **Dark** | `#f1f5ff` on `#0a1026` (Ice-white ink on midnight canvas) | **17.26 : 1** | AAA |
| **Dark** | `#f1f5ff` on `#131c3d` (Ice-white ink on elevated panel) | **15.26 : 1** | AAA |
| **Dark** | `#cbd5f5` on `#131c3d` (Secondary snippet & doc prose) | **11.40 : 1** | AAA |
| **Dark** | `#94a3c8` on `#0a1026` / `#131c3d` (Muted telemetry ink) | **7.47 : 1** / **6.61 : 1** | AAA / AA |
| **Dark** | `#ffffff` on `#2563eb` (Electric-blue primary CTA) | **5.17 : 1** | AA |
| **Dark** | `#ffffff` on `#1d4ed8` (Electric-blue CTA hover) | **6.70 : 1** | AA+ |
| **Dark** | `#60a5fa` on `#131c3d` (Inline blue links on navy panels) | **6.55 : 1** | AA |
| **Dark** | `#38bdf8` on `#0a1026` / `#131c3d` (Cyan latency telemetry) | **8.79 : 1** / **7.77 : 1** | AAA |
| **Dark** | `#0a1026` on `#38bdf8` (Midnight ink on cyan pill) | **8.79 : 1** | AAA |
| **Dark** | `#34d399` on `#131c3d` (Indexed healthy status) | **8.66 : 1** | AAA |
| **Dark** | `#fbbf24` on `#131c3d` (Reindexing / warning status) | **9.97 : 1** | AAA |
| **Dark** | `#fb7185` on `#131c3d` (Query error text) | **6.19 : 1** | AA |
| **Dark** | `#a78bfa` on `#131c3d` (Hybrid neural vector signal) | **6.12 : 1** | AA |
| **Light** | `#0f172a` on `#f7f9fc` / `#ffffff` (Slate-navy primary ink) | **16.93 : 1** / **17.85 : 1** | AAA |
| **Light** | `#334155` on `#ffffff` (Light secondary prose) | **10.35 : 1** | AAA |
| **Light** | `#475569` on `#f7f9fc` / `#ffffff` (Light muted telemetry) | **7.18 : 1** / **7.58 : 1** | AAA |
| **Light** | `#ffffff` on `#1d4ed8` (Light primary CTA) | **6.70 : 1** | AA+ |
| **Light** | `#1d4ed8` on `#f7f9fc` / `#ffffff` (Light inline blue link) | **6.35 : 1** / **6.70 : 1** | AA |
| **Light** | `#0369a1` on `#ffffff` / `#f7f9fc` (Light sky-cyan gauge) | **5.93 : 1** / **5.63 : 1** | AA |
| **Light** | `#047857` / `#b45309` / `#be123c` on `#ffffff` (Status inks) | **5.48** / **5.02** / **6.29 : 1** | AA |

---

## 3. Typography Scale & Progressive Tracking Cadence

- **Display & UI Headings (`Space Grotesk`)**: Bold (`700`) for primary impact and `600` for card/CTA labels; optional light `300` for quiet full-bleed closing bands. Tracking tightens progressively as font size increases (`-0.04em` at hero display, `-0.03em` at page hero, `-0.02em` at section titles, `0em` below `24px`). Uppercase kickers and badge eyebrows expand to `+0.09em–+0.12em`.
- **Body & Snippets (`Inter`)**: Calm `16px / 1.5` for marketing prose and `13px–14px / 1.5` inside search console hits and settings forms.
- **Telemetry & Code (`JetBrains Mono`)**: Mandatory `.sr-mono` (`font-variant-numeric: tabular-nums`) on millisecond gauges, scores (`0.962`), QPS counters, facet totals, JSON responses, API keys, and `<kbd>` hints.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Class Recipe |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Hero Display (`h1`)** | `Space Grotesk` | `40px` → `76px` | `700` | `-0.04em` / `1.05` | `sr-display text-[clamp(40px,5.2vw,76px)] font-bold tracking-[-0.04em] leading-[1.05] text-[var(--foreground)]` |
| **Page Hero (`h1` subpage)** | `Space Grotesk` | `34px` → `56px` | `700` | `-0.03em` / `1.15` | `font-bold tracking-[-0.03em] leading-[1.15] text-[clamp(34px,4vw,56px)] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `Space Grotesk` | `28px` → `42px` | `700` | `-0.02em` / `1.22` | `font-bold tracking-[-0.02em] leading-[1.22] text-[clamp(28px,3vw,42px)] text-[var(--foreground)]` |
| **Quiet Stage Headline** | `Space Grotesk` | `28px` → `42px` | `300` | `0em` / `1.32` | `font-light leading-[1.32] text-[clamp(28px,3vw,42px)] text-[var(--foreground)]` |
| **Panel / Card Title (`h3`)** | `Space Grotesk` | `18px` → `22px` | `600` | `-0.015em` / `1.30` | `text-[18px] sm:text-[21px] font-semibold tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Lead Subtitle** | `Inter` | `17px` → `19px` | `400` | `0em` / `1.52` | `text-[17px] sm:text-[19px] leading-[1.52] text-[var(--sr-ink-secondary)]` |
| **Body & Hit Snippets** | `Inter` | `14px` → `16px` | `400` | `0em` / `1.50` | `text-[14px] sm:text-[16px] leading-[1.5] text-[var(--sr-ink-secondary)]` |
| **CTA Button Label** | `Space Grotesk` | `13px` → `15px` | `600` | `+0.015em` / `1.20` | `text-[13px] sm:text-[15px] font-semibold tracking-[0.015em]` |
| **Mono Eyebrow / Kicker** | `JetBrains Mono` | `10px` → `12px` | `600` | `+0.10em` / `1.40` | `sr-mono text-[11px] font-semibold uppercase tracking-[0.10em] text-[var(--highlight)]` |
| **KPI / Latency Figure** | `JetBrains Mono` | `24px` → `34px` | `600` | `-0.03em` / `1.10` | `sr-mono text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[var(--foreground)]` |

---

## 4. Surfaces, Borders, Radii & Card Archetypes

### Spacing & Grid Cadence
- **Base scale**: `4px` (`0.25rem`) stepping through `8px`, `12px`, `16px`, `24px` (card padding and button sides), `40px` (split band gutters), and `112px` (`7rem`) vertical rhythm on full alternating marketing bands.
- **Containers**: Marketing pages center inside `max-w-[1328px] mx-auto px-5 lg:px-8`; console workbenches span `max-w-[1440px]` with a `64px` top bar and `244px` collapsible left rail.

### Radii Scale (`geometry: "rounded"`, `--radius: 0.5rem`)
- `4px` (`var(--radius-xs)`): Form text inputs, numeric weight inputs, inline `<mark>` highlights, and `<kbd>` chips.
- `6px` (`var(--radius-sm)`): Category tabs, removable facet filter chips, status badges, and sidebar nav items.
- `8px` (`var(--radius)` / `var(--radius-md)`): Signature radius across primary CTAs, outlined buttons, hit cards, ranking stages, and pricing cards.
- `10px` (`var(--radius-lg)`): Command palette frames, playground containers, and media showcase tiles.
- `9999px` (`var(--radius-pill)`): Reserved strictly for `.sr-search-pill` instant search inputs, latency gauge bars, slider tracks, and status dots.

### Elevation & Card Archetypes
1. **Standard Search Panel (`.sr-panel`)**: `bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--sr-shadow-panel)]` — crisp navy surface with whisper-light top catchlight.
2. **Featured Electric-Blue Stage (`.sr-panel-featured`)**: `bg-[var(--surface)] border border-[var(--sr-panel-border)] rounded-[var(--radius)] shadow-[var(--sr-featured-halo)]` — reserved exclusively for the primary hero `<InstantSearchPlayground />` and the recommended pricing tier.
3. **Instant Search Pill (`.sr-search-pill`)**: `rounded-full border-2 border-[var(--input)] bg-[var(--sr-panel-inset)]` shifting to `border-[var(--accent)]` and `var(--sr-blue-glow)` on `:focus-within`.
4. **Comparison Table Sheet**: Flat `1px solid var(--border)` frame with `var(--sr-surface-raised)` header strip, `14px–16px` horizontal padding, and right-aligned `.sr-mono` numeric columns.

---

## 5. Do's and Don'ts

### Do
- Anchor dark pages on `#0a1026` midnight navy with `#131c3d` panels and `#1e2c5c` hairline borders.
- Keep one filled electric-blue CTA (`.sr-btn-primary`, `#2563eb` dark / `#1d4ed8` light) per section or toolbar, paired with `.sr-btn-outline` or `.sr-btn-contrast`.
- Pair bold tightly tracked `Space Grotesk` headings with calm `Inter` body copy and `JetBrains Mono` tabular figures.
- Highlight sub-10ms latency gauges, live edge telemetry, and focus rings in `#38bdf8` (dark) / `#0369a1` (light).
- Keep all buttons and cards disciplined at `8px` (`0.5rem`), reserving full pills strictly for `.sr-search-pill` and meter tracks.

### Don't
- Never use pure `#000000` (`bg-black`, `text-black`), generic `bg-slate-900`, or `bg-zinc-950` shells in place of midnight navy `#0a1026`.
- Never place two filled electric-blue CTAs side by side in the same hero or toolbar.
- Never turn primary buttons into pills or apply puffy `rounded-2xl` / `rounded-3xl` / `shadow-2xl` styling.
- Never set long paragraphs or hit snippets in `Space Grotesk`—keep prose in `Inter`.
- Never hardcode `#hex` values in reusable TSX templates or omit `tabular-nums` on millisecond latencies and relevance scores.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Searchly — Search API** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#1d4ed8` | `#3b82f6` | Primary series & lead KPI trend |
| `--chart-2` | `#0369a1` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#047857` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#a78bfa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(15, 23, 42, 0.08)` | `rgba(241, 245, 255, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#475569` | `#94a3c8` | Tabular tick labels & legend captions |
