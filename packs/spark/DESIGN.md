# DESIGN.md — Spark Build Framework Visual Specification (v2.2.0)

## 1. Visual Thesis & Architectural Identity

**Spark — Build Framework** fuses three developer-platform disciplines into one unmistakable design language:

1. **Dark Hairline-Ruled Cell Architecture**: Marketing and showcase surfaces sit on a deep `#101116` charcoal-obsidian canvas sliced into `#181a22` cells by razor-thin `1px` hairlines (`rgba(243, 244, 248, 0.10)`) with subtle violet intersection ticks (`.sp-tick-frame`). Sections read like an engineered compiler blueprint rather than disconnected consumer cards.
2. **Mint-Emerald Velocity + Electric-Violet Energy**: Color is rationed with precision. Mint Emerald (`#34d399` paired exclusively with `#071c14` forest ink at `9.22:1` AAA) carries primary calls to action, live HMR benchmark bars, and active build indicators; Electric Violet (`#8b5cf6` / `#a78bfa` AA text) energizes hairline glows, active plugin badges, hero atmospheric halos, and documentation links.
3. **Dual-Register Typography & Editorial Paper Docs**: `Plus Jakarta Sans` delivers crisp geometric authority for display headings and controls, `JetBrains Mono` (`tabular-nums`) anchors every CLI tab, config block, and millisecond latency figure, and `Georgia` serif (`.sp-serif-band`) elevates long-form technical guides, architecture essays, and release callouts—especially in Editorial Paper Light Mode (`#fafaf8` paper / `#ffffff` surfaces).

---

## 2. Complete Dual-Mode Color Matrix & Verified WCAG Contrast

### A. Dark Mode (`:root, [data-theme="dark"], .dark` — Default)

| Semantic Token | Spark Alias | Hex / RGBA | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--sp-bg` | `#101116` | Primary dark ruled-grid canvas, header, footer |
| `--app-bg` | `--sp-app-bg` | `#0b0c10` | Recessed docs sidebar rail, terminal code stage |
| `--surface` / `--card` | `--sp-surface` | `#181a22` | Feature cells, module graph tiles, benchmark panels |
| `--popover` | `--sp-surface-raised` | `#20232e` | `⌘K` command palette, dropdown sheets, hover elevation |
| `--secondary` | `--sp-surface-hover` | `#252836` | Secondary button hover, active filter chips |
| `--muted` | `--sp-surface-muted` | `#1d202a` | Inline code chips, tab tracks, loading skeletons |
| `--foreground` | `--sp-ink` | `#f3f4f8` | Headlines, active nav links, primary button text on dark |
| — | `--sp-ink-soft` | `#c5c9d6` | Body prose, testimonial quotes, docs paragraphs |
| `--muted-foreground` | `--sp-muted` | `#9499ad` | Descriptions, inactive tabs, TOC links, timestamps |
| — | `--sp-faint` | `#6b7085` | Terminal `$` prompts, code editor line gutters |
| `--primary` / `--accent` | `--sp-mint` | `#34d399` | Primary CTA fills, HMR pass bars, focus rings |
| `--primary-foreground` | `--sp-mint-ink` | `#071c14` | High-contrast AAA ink placed on `#34d399` fills |
| `--highlight` | `--sp-violet` | `#8b5cf6` | Cell hairline glow, hero halo, secondary benchmark series |
| — | `--sp-violet-text` | `#a78bfa` | AA-calibrated violet links and sponsor/plugin badges |
| `--chart-3` | `--sp-sky` | `#38bdf8` | SSR edge chunk metrics & streaming telemetry |
| `--warning` / `--chart-4` | `--sp-amber` | `#fbbf24` | Deprecation warnings, slow-transform threshold alerts |
| `--destructive` / `--chart-5` | `--sp-coral` | `#f87171` | Failed builds, syntax errors, destructive actions |
| `--border` | `--sp-hairline` | `rgba(243, 244, 248, 0.10)` | `1px` section rules, cell dividers, table lines |
| `--input` | `--sp-hairline-strong` | `rgba(243, 244, 248, 0.19)` | Outline buttons, search inputs, modal rims |

### B. Editorial Paper Light Mode (`[data-theme="light"], .light`)

| Semantic Token | Spark Alias | Hex / RGBA | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--sp-bg` | `#fafaf8` | Warm editorial paper page ground |
| `--app-bg` | `--sp-app-bg` | `#f2f2ee` | Recessed documentation sidebar and code header bar |
| `--surface` / `--card` | `--sp-surface` | `#ffffff` | Crisp paper cards, benchmark panels, module cells |
| `--secondary` | `--sp-surface-hover` | `#f1f2f5` | Hover rows, subtle toolbar controls |
| `--muted` | `--sp-surface-muted` | `#eceee9` | Callout blocks, inline code pills, skeletons |
| `--foreground` | `--sp-ink` | `#16181d` | Display headlines, editorial headings, primary text |
| — | `--sp-ink-soft` | `#3f4450` | Serif documentation reading prose |
| `--muted-foreground` | `--sp-muted` | `#585e6e` | Sidebar links, TOC items, captions, dates |
| `--accent` | `--sp-mint` | `#059669` | Active indicator rings, large accent strokes, graphical bars |
| `--primary` | `--sp-mint-hover` | `#047857` | AA-verified deep emerald for normal-text buttons & inline links |
| `--primary-foreground` | `--sp-mint-ink` | `#ffffff` | Crisp white label ink on `#047857` primary buttons |
| `--highlight` | `--sp-violet` | `#6d28d9` | Deep-violet docs links, active sidebar states, inline code accent |
| `--destructive` | `--sp-coral` | `#b91c1c` | Build fault banners and validation errors |
| `--border` | `--sp-hairline` | `rgba(22, 24, 29, 0.11)` | Crisp editorial paper hairline rules |
| `--input` | `--sp-hairline-strong` | `rgba(22, 24, 29, 0.20)` | Search inputs, selects, outline button borders |

### C. Verified WCAG 2.2 AA / AAA Contrast Table

| Theme | Foreground on Background | Ratio | Compliance |
| :--- | :--- | :--- | :--- |
| **Dark** | `#f3f4f8` on `#101116` (Primary ink on canvas) | **17.15 : 1** | AAA |
| **Dark** | `#f3f4f8` on `#181a22` (Primary ink on surface cell) | **15.79 : 1** | AAA |
| **Dark** | `#c5c9d6` on `#181a22` (Soft prose on surface) | **10.50 : 1** | AAA |
| **Dark** | `#9499ad` on `#181a22` (Muted metadata on surface) | **6.13 : 1** | AA |
| **Dark** | `#071c14` on `#34d399` (Primary mint CTA button) | **9.22 : 1** | AAA |
| **Dark** | `#34d399` on `#181a22` (Mint latency text & badge) | **9.03 : 1** | AAA |
| **Dark** | `#a78bfa` on `#181a22` (Violet link & badge text) | **6.38 : 1** | AA |
| **Dark** | `#1a0707` on `#f87171` (Error pill text) | **7.05 : 1** | AAA |
| **Light** | `#16181d` on `#fafaf8` (Primary ink on editorial paper) | **16.99 : 1** | AAA |
| **Light** | `#16181d` on `#ffffff` (Primary ink on white surface) | **17.76 : 1** | AAA |
| **Light** | `#585e6e` on `#fafaf8` (Muted metadata on paper) | **6.20 : 1** | AA |
| **Light** | `#ffffff` on `#047857` (Primary light emerald CTA) | **5.48 : 1** | AA |
| **Light** | `#047857` on `#fafaf8` (Emerald inline link on paper) | **5.25 : 1** | AA |
| **Light** | `#6d28d9` on `#fafaf8` (Deep violet docs link) | **6.80 : 1** | AA |
| **Light** | `#b91c1c` on `#ffffff` (Build error label) | **6.47 : 1** | AA |

---

## 3. Typography Scale & Utility Recipes

| Role | Size (Mobile → Desktop) | Family & Weight | Tracking / Line Height | Utility Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `40px` → `68px` | `Plus Jakarta Sans` `600` | `-0.035em` / `1.04` | `sp-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-semibold tracking-[-0.035em] leading-[1.04] text-[var(--foreground)]` |
| **Statement Heading (`h2`)** | `28px` → `48px` | `Plus Jakarta Sans` `500` | `-0.025em` / `1.10` | `sp-display text-[clamp(1.75rem,3.6vw,3rem)] font-medium tracking-[-0.025em] leading-[1.10] text-[var(--foreground)]` |
| **Docs Title (`h1` Docs)** | `28px` → `36px` | `Plus Jakarta Sans` `600` | `-0.02em` / `1.20` | `text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **Editorial Serif Band** | `20px` → `28px` | `Georgia` `400` | `-0.01em` / `1.45` | `sp-serif-band text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.45] text-[var(--foreground)]` |
| **Cell / Feature Title (`h3`)** | `18px` → `22px` | `Plus Jakarta Sans` `600` | `-0.015em` / `1.30` | `text-[18px] sm:text-[22px] font-semibold tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Lead Subtitle** | `16px` → `19px` | `Plus Jakarta Sans` `400` | `-0.005em` / `1.60` | `text-base sm:text-[19px] leading-[1.6] text-[var(--muted-foreground)]` |
| **Docs Reading Body** | `16px` | `Plus Jakarta Sans` `400` | `0em` / `1.72` | `text-[16px] leading-[1.72] text-[var(--sp-ink-soft)]` |
| **CLI / Code Snippet** | `13px` → `14px` | `JetBrains Mono` `400` | `0em` / `1.65` | `sp-mono text-[13px] sm:text-[14px] leading-[1.65] text-[var(--foreground)]` |
| **Benchmark Figure** | `22px` → `32px` | `JetBrains Mono` `600` | `-0.02em` / `1.15` | `sp-mono text-[22px] sm:text-[32px] font-semibold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Eyebrow / Section Tag** | `12px` | `JetBrains Mono` `500` | `+0.08em` / `1.35` | `sp-eyebrow` (`uppercase tracking-[0.08em] text-[var(--muted-foreground)]`) |

---

## 4. Surfaces, Borders, Radii & Elevation Ladder

### Radii Governance (`--radius: 0.5rem` / `8px`)
- `0px` (`rounded-none`): Full-width hairline-ruled section cells, feature matrix halves, table rows, CTA bands.
- `4px` (`rounded-[var(--radius-xs)]`): Inline code chips, `<kbd>` shortcut keys, HMR meter tracks, compact version badges.
- `6px` (`rounded-[var(--radius-sm)]`): Dense filter buttons, copy icon buttons, sidebar nav items.
- `8px` (`rounded-[var(--radius)]`): Primary/outline buttons, search bar trigger, code windows, module cards, callouts, pager cards, modals, command palette.
- `12px` (`rounded-[var(--radius-lg)]`): Featured hero code frame outer shell only.
- `9999px` (`rounded-full`): Release announcement pill (`v4.2 is live`), filter pills, status dots, contributor avatars.

### Elevation Scale
- **Level 0 — Ruled Canvas**: `bg-[var(--background)]` framed by `1px solid var(--border)` vertical side rails and optional top `.sp-hero-halo`.
- **Level 1 — Cell Surface**: `.sp-ruled-cell` (`bg-[var(--surface)] border border-[var(--border)] shadow-[var(--sp-inset-rim)]`).
- **Level 2 — Raised Interactive**: `bg-[var(--secondary)] border border-[var(--input)]` for active segmented controls and hovered buttons.
- **Level 3 — Floating Overlay**: `bg-[var(--popover)] border border-[var(--input)] shadow-[var(--sp-shadow-overlay)]` reserved exclusively for `<CommandPalette />`, slide-over drawers, and toast notifications.

---

## 5. Card & Container Archetypes

1. **Hairline-Ruled Feature Cell (`.sp-ruled-cell.sp-tick-frame`)**: Flush `0px` cell inside a 2-column `gap-px bg-[var(--border)]` ruled matrix; `32px–40px` padding, uppercase `.sp-eyebrow`, `Plus Jakarta Sans` `22px` title, muted explanation, and an embedded terminal or module preview stage.
2. **HMR Benchmark Arena (`templates/HmrBenchmarkPanel.tsx`)**: `rounded-[var(--radius)]` panel housing scenario tabs (`.sp-code-tab`), live replay button, `JetBrains Mono` millisecond bars (`.sp-hmr-bar` in mint-violet gradient for Spark vs muted slate for legacy bundlers), and speedup multiplier pill.
3. **Module Graph Card (`templates/ModuleGraphGrid.tsx`)**: `rounded-[var(--radius)]` bordered card on `var(--surface)` with `32px` icon tile, package name (`@spark/edge-ssr`), official/community `<StatusBadge />`, dashed divider (`border-dashed border-[var(--border)]`), tabular bundle size (`4.2 kB`) + install telemetry, and quick-copy CLI button.
4. **Editorial Serif Doc Band (`.sp-serif-band`)**: Full-bleed horizontal band divided by `1px solid var(--border)` top/bottom rules, combining `Georgia` serif architectural narrative on the left with a concise `JetBrains Mono` `spark.config.ts` snippet on the right.

---

## 6. Do & Don't Matrix

### Do
- Pair `#34d399` Mint Emerald backgrounds exclusively with `#071c14` (`var(--primary-foreground)`) dark ink in Dark mode.
- Frame marketing features in `1px solid var(--border)` hairline-ruled cells with generous breathing room and `.sp-tick-frame` crosshairs.
- Set every benchmark timing (`14 ms`), bundle size (`11.8 kB`), version tag (`v4.2.0`), and download count (`4.8M/wk`) in `JetBrains Mono` with `tabular-nums`.
- Use `.sp-serif-band` (`Georgia`) in documentation introductions, architecture philosophy sections, and editorial callouts.
- Preserve instant Light (`#fafaf8` paper) ↔ Dark (`#101116` ruled void) parity by referencing CSS custom properties everywhere.

### Don't
- Never place white text on `#34d399` Mint fills.
- Never apply `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `blur-3xl`, or generic `from-indigo-500` / `from-purple-500` vibecode gradients.
- Never hardcode `#101116` or `#181a22` hex literals in TSX class names or inline styles.
- Never fill every button with electric violet—keep primary CTAs Mint Emerald and secondary actions outlined hairline controls.
- Never mix third-party framework names or placeholder stock media URLs into documentation or showcase screens.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Spark — Build Framework** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#047857` | `#34d399` | Primary series & lead KPI trend |
| `--chart-2` | `#6d28d9` | `#8b5cf6` | Secondary comparison series |
| `--chart-3` | `#0369a1` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#b91c1c` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(22, 24, 29, 0.08)` | `rgba(243, 244, 248, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#585e6e` | `#9499ad` | Tabular tick labels & legend captions |
