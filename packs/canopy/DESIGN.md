# DESIGN.md — Canopy Forest Technical System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Canopy — Forest Technical** fuses **Swiss architectural documentation grids** with **lush, finely grained emerald-mint atmospheric focal bands** tailored for AI developer tools, static analysis consoles, and code intelligence graphs.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Stark pure white (`#ffffff`) marketing canvases and cool technical paper (`#fafbf9`) application shells structured by `1px dashed` forest hairlines (`rgba(6, 35, 20, 0.16)`) and razor-sharp `0px–2px` geometry. Focal moments anchor onto deep forest ink (`#062314`), precision emerald (`#118d4f`), and luminous mint washes (`rgba(27, 228, 128, 0.22)`).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Deep forest ink (`#062314`) and nocturnal pine (`#041a0f`) canvases paired with elevated `#0a311d` cards, crisp `#f0fdf4` forest-white typography, and electric mint `#4dea9c` corner brackets and primary interactive accents.
- **Monospace Engineering Rigor**: Every KPI figure, repository ID, latency percentile, timestamp, eyebrow chip, and section `<h2>` uses `Geist Mono` with `tabular-nums` so dense telemetry aligns cleanly across columns.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--page` | `#ffffff` | Primary marketing & document canvas | `--foreground` `#062314` (16.7:1 AAA) |
| `--app-bg` | `--app-bg` | `#fafbf9` | AppShell outer workspace canvas | `--foreground` `#062314` (16.2:1 AAA) |
| `--surface` | `--surface` | `#f6fbf8` | Mint-tinted featured cards, KPI highlights, graph stage | `--foreground` `#062314` (15.9:1 AAA), `--accent` `#118d4f` (4.3:1 large / icon; use `#062314` for body) |
| `--card` | `--page` | `#ffffff` | Default cards, sidebars, modals, table shells | `--card-foreground` `#062314` (16.7:1 AAA) |
| `--foreground` | `--ink` | `#062314` | Primary text, solid primary CTAs, dark hero lines | On `#ffffff` (16.7:1 AAA); pairs with `#ffffff` / `#4dea9c` text when used as fill |
| `--muted-foreground` | `--ink-40` | `rgba(6, 35, 20, 0.58)` | Metadata, table headers, secondary captions | On `#ffffff` (5.9:1 AA), on `#f6fbf8` (5.6:1 AA) |
| `--primary` | `--ink` | `#062314` | Primary action buttons, active filter tabs | `--primary-foreground` `#ffffff` (16.7:1 AAA) |
| `--accent` | `--green` | `#118d4f` | Corner brackets, focus rings, `PROVED` badges, active links | `--accent-foreground` `#ffffff` (4.52:1 AA) |
| `--highlight` | `--highlight` | `#4dea9c` | Hero atmospheric stop & dark-surface bright accent | Pair strictly with `#062314` ink (10.4:1 AAA); never white text |
| `--accent-wash` | `--accent-wash` | `rgba(27, 228, 128, 0.22)` | Active sidebar row, positive delta pill, active H2 wash | `--foreground` `#062314` (13.4:1 AAA) or `--accent` `#118d4f` (large/bold badge) |
| `--destructive` | `--witness` | `#b3402a` | Validation errors, blast-radius alerts, danger buttons | `--destructive-foreground` `#ffffff` (5.6:1 AA) |
| `--warning` | `--amber` | `#b45309` | Syncing badges, non-blocking deprecation notices | On `#ffffff` (5.0:1 AA) and `--warning-wash` (4.6:1 AA) |
| `--border` | — | `rgba(6, 35, 20, 0.16)` | Structural `1px dashed` `.dashed-box` grid borders | Decorative hairlines & container framing |
| `--input` | `--ink-20` | `rgba(6, 35, 20, 0.20)` | Form control default dashed border | Transitions to solid `var(--accent)` on focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#062314` | Forest Technical dark page canvas | `--foreground` `#f0fdf4` (15.8:1 AAA) |
| `--app-bg` | `#041a0f` | Nocturnal pine AppShell workspace canvas | `--foreground` `#f0fdf4` (16.9:1 AAA) |
| `--surface` / `--card` | `#0a311d` | Elevated cards, sidebars, graph stage, drawers | `--foreground` `#f0fdf4` (13.9:1 AAA) |
| `--secondary` / `--muted` | `#0d4327` | Subtle chips, hover washes, secondary controls | `--foreground` `#f0fdf4` (11.2:1 AAA) |
| `--foreground` | `#f0fdf4` | High-legibility forest-white body & heading ink | On `#062314` (15.8:1 AAA) |
| `--muted-foreground` | `rgba(240, 253, 244, 0.70)` | Secondary metadata, breadcrumbs, axis ticks | On `#062314` (9.6:1 AAA), on `#0a311d` (8.4:1 AAA) |
| `--primary` / `--accent` | `#4dea9c` | Primary CTA fill, corner brackets, focus rings | `--primary-foreground` `#062314` (10.4:1 AAA) |
| `--destructive` | `#f87171` | Witness error alerts & destructive actions | `--destructive-foreground` `#062314` (6.5:1 AA) |
| `--warning` | `#fbbf24` | Syncing & warning indicators | On `#062314` (10.8:1 AAA) |
| `--border` | `rgba(77, 234, 156, 0.22)` | Dashed structural hairlines in dark mode | Decorative hairlines & container framing |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Hex | Dark Hex | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#118d4f` | `#4dea9c` | Primary series / AST cluster / verified throughput |
| `--chart-2` | `#0284c7` | `#38bdf8` | Secondary series / Core runtime cluster |
| `--chart-3` | `#d97706` | `#fbbf24` | Tertiary series / UI surface cluster / latency |
| `--chart-4` | `#475569` | `#94a3b8` | Neutral baseline / Worker queue cluster |
| `--chart-5` | `#b3402a` | `#f87171` | Witness error rate / blast-radius anomalies |

> **Zero Hardcoded Hex Rule**: Always bind React UI surfaces, typography, borders, and controls to semantic variables (`bg-[var(--background)]`, `bg-[var(--card)]`, `text-[var(--foreground)]`, `border-[var(--border)]`) so toggling `.dark` or `data-theme="dark"` never leaves orphaned white boxes or unreadable dark ink.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Geist` (`--font-sans`), `Geist Mono` (`--font-mono`), and `Bricolage Grotesque` (`--font-display`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Geist Mono` | `26px` → `38px` → `46px` | `450` | `-0.02em` / `1.30` | `font-mono text-[26px] sm:text-[38px] lg:text-[46px] font-[450] tracking-[-0.02em] leading-[1.3]` |
| **Display Editorial** | `Bricolage Grotesque` | `32px` → `48px` | `600` | `-0.03em` / `1.12` | `font-display text-[32px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-[1.12] text-[var(--foreground)]` |
| **Section H2** | `Geist Mono` | `30px` → `42px` | `500` | `-0.025em` / `1.20` | `font-mono text-[30px] sm:text-[42px] font-medium tracking-[-0.025em] leading-[1.2] text-[var(--foreground)]` |
| **App Page H1** | `Geist Mono` | `22px` → `28px` | `500` | `-0.02em` / `1.25` | `font-mono text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] leading-[1.25] text-[var(--foreground)]` |
| **Card / Panel H3** | `Geist` | `16px` → `19px` | `500` | `-0.01em` / `1.35` | `text-[17px] font-medium tracking-[-0.01em] leading-snug text-[var(--foreground)]` |
| **Eyebrow Chip** | `Geist Mono` | `11px` → `12px` | `500` | `0.02em` / `1.30` | `inline-block bg-[var(--ink-05)] px-2.5 py-1 font-mono text-xs text-[var(--muted-foreground)]` |
| **Body Lead** | `Geist` | `15px` → `16px` | `400` | `0em` / `1.65` | `text-[15.5px] leading-relaxed text-[var(--ink-75)]` |
| **Body Compact** | `Geist` | `13.5px` → `14.5px` | `400` | `0em` / `1.55` | `text-[14px] leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Metric** | `Geist Mono` | `24px` → `34px` | `500` | `-0.04em` / `1.15` | `font-mono text-[28px] sm:text-[32px] font-medium tabular-nums tracking-[-0.04em] text-[var(--foreground)]` |
| **Table Cell / ID** | `Geist Mono` | `12px` | `450` | `0em` / `1.40` | `font-mono text-xs tabular-nums text-[var(--foreground)]` |
| **Micro Uppercase** | `Geist Mono` | `10px` → `11px` | `500` | `+0.10em` / `1.20` | `font-mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1156px] px-5 lg:px-8`
- **App / Header Container**: `mx-auto max-w-[1440px] px-5 lg:px-8`
- **Section Vertical Rhythm**: `py-20 lg:py-28`, separated by `<div className="mx-auto max-w-[1156px] px-5 lg:px-8"><div className="dashed-border-t" /></div>`.
- **Asymmetric Bento Top Grid (`.fgrid`)**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-[356px_1fr_1fr] lg:grid-rows-[340px_150px] gap-3` where card 1 spans 2 rows (`md:row-span-2`) and card 4 spans 2 columns (`md:col-span-2`).
- **Bento Bottom 3-Up Row (`.fgrid3`)**: `grid-cols-1 lg:grid-cols-3 lg:auto-rows-[340px] gap-3 mt-3`.
- **5×2 Trust / Integration Matrix with `+` Crosshairs**: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-dashed border-[var(--border)]`, each cell `relative border-r border-b border-dashed border-[var(--border)]` with `<span aria-hidden="true" className="absolute -bottom-[7px] -right-[4px] font-mono text-[10px] text-[var(--accent)] opacity-60">+</span>`.
- **Radius Policy (`--radius: 0.125rem`)**:
  - `0px` (`rounded-none`): Grid panels, wireframe stages, table wrappers, sidebars, section bands.
  - `2px` (`rounded-[var(--radius)]`): Buttons, inputs, badges, hero lines, code chips, checkboxes.
  - `4px` (`rounded-[4px]`): Hard upper cap reserved exclusively for floating modal/palette frames.
  - `9999px` (`rounded-full`): Permitted ONLY on `6px–8px` status indicator dots.
- **Elevation Hierarchy (Shadow-Free Static Surfaces)**:
  1. **Base Canvas**: `bg-[var(--background)]` or `bg-[var(--app-bg)]`
  2. **Structural Card**: `dashed-box bg-[var(--card)]`
  3. **Featured / Active Focal Card**: `corner-brackets-green border border-[var(--border)] bg-[var(--surface)]`
  4. **Wireframe / Diagram Stage**: `corner-brackets-ink bg-[var(--card)]`
  5. **Floating Overlay (Modal / `⌘K` / Drawer / Toast)**: `corner-brackets-green border border-[var(--border)] bg-[var(--popover)] shadow-2xl`
- **Z-Index Scale**:
  - `z-0` / `z-[1]`: Hero blurred atmospheric gradient (`.hero-bg-layer`) and inline grain overlay (`.hero-grain-fallback`)
  - `z-10`: Primary section foreground content
  - `z-20`: Sticky AppShell topbar (`h-14`)
  - `z-30`: Sticky/fixed marketing header (`h-20`)
  - `z-40`: Announcement strip & floating bottom Ask AI command bar
  - `z-50`: Modal dialogs, mobile drawer, `⌘K` command palette & toast notifications
  - `z-[100]`: Keyboard skip-to-content link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons (Sharp `rounded-[var(--radius)]`)
- **Primary**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`
- **Accent Solid**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`
- **Hero Light (on `.hero-bg-layer`)**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-[#ffffff] px-5 py-2.5 text-[14.5px] font-medium text-[#062314] shadow-sm hover:bg-[#eef4f0] transition-colors cursor-pointer`
- **Hero Frosted Ghost (on `.hero-bg-layer`)**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-white/25 px-5 py-2.5 text-[14.5px] font-medium text-white backdrop-blur-sm hover:bg-white/35 transition-colors cursor-pointer`
- **Ghost Surface**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--ink-05)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--accent-wash)] transition-colors cursor-pointer`
- **Dashed Outline**: `inline-flex items-center gap-2 dashed-box rounded-[var(--radius)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer`
- **Destructive Witness**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--destructive)] px-4 py-2 text-sm font-medium text-[var(--destructive-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`

### Cards & Surface Framing
- **Dashed Card**: `dashed-box bg-[var(--card)] p-6 text-[var(--card-foreground)]`
- **Featured Active Panel**: `corner-brackets-green border border-[var(--border)] bg-[var(--surface)] p-6`
- **Wireframe / Code Stage**: `corner-brackets-ink border border-[var(--border)] bg-[var(--card)] p-4`
- **Inline Code Chip**: `rounded-[var(--radius)] bg-[var(--ink-05)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--foreground)]`
- **Terminal / CLI Block**: `border border-[var(--border)] bg-[#062314] p-4 font-mono text-xs leading-relaxed text-[#f0fdf4]`

### Inputs & Badges
- **Input Field**: `w-full rounded-[var(--radius)] border border-dashed border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-solid focus:border-[var(--accent)] focus:outline-none`
- **Error Input Modifier**: `border-solid border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Badges**: Use `StatusBadge` (`proved`, `triaged`, `blast`, `syncing`, `neutral`) and `MetricCard` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or `rounded-full` on rectangular cards, buttons, badges, or inputs.
- **NEVER** use heavy drop shadows (`shadow-lg`, `shadow-xl`) on static page cards; reserve elevation for dashed borders, surface tints, and L-shaped corner brackets.
- **NEVER** place white text over `#1be480` or `#4dea9c`; always pair luminous mint fills with `#062314` dark forest ink.
- **NEVER** omit `font-mono tabular-nums` on KPIs, latencies, counts, IDs, or timestamps.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, copy, or visual fixtures.
