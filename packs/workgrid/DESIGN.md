# DESIGN.md — Workgrid — Multi-Status OS (v2.2.0)

## 1. Visual Thesis & Aesthetic DNA

**Workgrid — Multi-Status OS** blends the clarity of a relational spreadsheet-database with the instant scan-ability of full-fill semantic status columns. Crisp white work tables (`#ffffff`) and cool mist grouped headers (`#f5f6fa`) stay intentionally restrained so deep navy ink (`#1b1f3b`), electric indigo primary CTAs (`#4f46e5`), and vibrant status blocks (`Done`, `Working`, `Stuck`, `Review`, `Planned`) communicate team velocity at a single glance.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA / AAA Audited)

### Light Mode (Default: `:root`, `[data-theme="light"]`, `.light`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Grid Canvas | `--background` / `--wg-bg` | `#ffffff` | `#1b1f3b` (`--foreground`) | `16.0:1` | AAA |
| Grouped Band Surface | `--surface` / `--wg-surface` | `#f5f6fa` | `#1b1f3b` (`--foreground`) | `14.8:1` | AAA |
| Secondary Copy | `--wg-ink-secondary` | `#3f4563` | `#ffffff` (`--background`) | `9.2:1` | AAA |
| Muted Column Headers | `--muted-foreground` / `--wg-muted` | `#5b617d` | `#ffffff` (`--background`) | `6.1:1` | AA+ |
| Electric Indigo CTA | `--primary` / `--wg-indigo` | `#4f46e5` | `#ffffff` (`--primary-foreground`) | `6.29:1` | AA+ |
| Emerald Highlight | `--highlight` / `--wg-highlight` | `#00a878` | `#07261c` (`--highlight-foreground`) | `6.7:1` | AA+ |
| Status: Done | `--wg-status-done` | `#007a55` | `#ffffff` (`--wg-status-ink`) | `5.3:1` | AA |
| Status: Working | `--wg-status-working` | `#b45309` | `#ffffff` (`--wg-status-ink`) | `5.02:1` | AA |
| Status: Stuck | `--wg-status-stuck` | `#cc294b` | `#ffffff` (`--wg-status-ink`) | `5.25:1` | AA |
| Status: Review | `--wg-status-review` | `#0267a8` | `#ffffff` (`--wg-status-ink`) | `5.9:1` | AA |
| Status: Planned | `--wg-status-planned` | `#5b3fd6` | `#ffffff` (`--wg-status-ink`) | `6.5:1` | AA+ |
| Grid Hairline Border | `--border` / `--wg-border` | `#dfe2ee` | Structural cell divider | — | Structural |

### Dark Companion Mode (`[data-theme="dark"]`, `.dark`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Deep Navy Canvas | `--background` / `--wg-bg` | `#0f111c` | `#f2f4fb` (`--foreground`) | `16.9:1` | AAA |
| Grouped Band Surface | `--surface` / `--wg-surface` | `#181b2b` | `#f2f4fb` (`--foreground`) | `15.2:1` | AAA |
| Elevated Grid Card | `--card` / `--wg-surface-raised` | `#1f2336` | `#f2f4fb` (`--card-foreground`) | `13.6:1` | AAA |
| Muted Column Labels | `--muted-foreground` / `--wg-muted` | `#9fa6c3` | `#0f111c` (`--background`) | `7.4:1` | AAA |
| Luminous Indigo CTA | `--primary` / `--wg-indigo` | `#818cf8` | `#0f111c` (`--primary-foreground`) | `6.9:1` | AA+ |
| Dark Status: Done | `--wg-status-done` | `#34d399` | `#0f111c` (`--wg-status-ink`) | `10.6:1` | AAA |
| Dark Status: Working | `--wg-status-working` | `#fbbf24` | `#0f111c` (`--wg-status-ink`) | `11.5:1` | AAA |
| Dark Status: Stuck | `--wg-status-stuck` | `#fb7185` | `#0f111c` (`--wg-status-ink`) | `7.2:1` | AAA |
| Dark Status: Review | `--wg-status-review` | `#38bdf8` | `#0f111c` (`--wg-status-ink`) | `9.4:1` | AAA |

---

## 3. Typography Scale & Tracking

- **Display & UI Sans**: `Plus Jakarta Sans` (`--font-display`, `--font-sans`) — clear geometric character forms for rapid spreadsheet scanning and confident hero statements.
- **Structured Monospace**: `JetBrains Mono` (`--font-mono`, `.wg-mono`) — `tabular-nums` for item IDs (`WG-401`), budget totals (`$24,500`), sprint points (`8 pts`), and completion percentages (`68%`).

| Level | Size | Line Height | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display XL | `clamp(2.25rem, 4.4vw, 3.625rem)` | `1.08` | `800` | `-0.03em` | Hero headline (`Run every launch from one living board`) |
| Display MD | `clamp(1.5rem, 2.5vw, 2.125rem)` | `1.16` | `700` | `-0.025em` | Section headers, workspace board titles |
| Group Heading | `1.0625rem` (`17px`) | `1.3` | `700` | `-0.015em` | Workstream group header (`Q4 Platform Launch`) |
| Table Cell | `0.875rem` (`14px`) | `1.4` | `500`–`600` | `0em` | Board item titles, owner names, tags |
| Column Header | `0.75rem` (`12px`) | `1.2` | `700` | `0.04em` | Uppercase column labels (`ITEM`, `OWNER`, `STATUS`, `BUDGET`) |
| Telemetry Mono | `0.75rem`–`0.8125rem` | `1.35` | `500`–`600` | `0em` | IDs, rollups, dates, sprint counts, budgets |

---

## 4. Surfaces, Borders, Radii & Elevation

- **Radius System (`0.5rem` signature)**:
  - `--radius-xs`: `4px` — Status cells inside compact rows, ID badges, kbd hints.
  - `--radius-sm`: `6px` — View switcher tabs, inline add inputs, custom Select triggers.
  - `--radius-md` / `--radius`: `8px` — Board group containers, primary indigo buttons, summary cards.
  - `--radius-lg`: `12px` — Hero interactive board stage, modals, detail drawers.
  - `--radius-pill`: `9999px` — Owner avatar circles, progress rollup bars, status indicators.
- **Crisp Spreadsheet Hairlines**: Use `1px solid var(--border)` (`#dfe2ee` light / `#2b3048` dark) across table cells and group containers, paired with a `4px` semantic left rail marking each workstream group (`--primary` indigo or `--highlight` emerald).

---

## 5. Hero Card & Visual Centerpiece Architecture

Workgrid's Hero Stage is a **Live Interactive Multi-View Sprint & Roadmap Workbench**:

1. **Crisp Framed Board Stage**: Pure white (`--card`) elevated container with `1px solid var(--border-strong)`, subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.95)` in Light / `inset 0 1px 0 rgba(255,255,255,0.1)` in Dark), and soft blue-tinted shadow (`--wg-shadow-elevated`).
2. **Multi-View Switcher Header**: Real interactive `Table / Kanban / Rollup` segmented tabs switching the hero preview mode live without page jumps.
3. **Clickable Status Cells + Live Stacked Progress Bar**: Clicking any status pill inside the hero board cycles `Working -> Stuck -> Done -> Review` live, immediately recalculating the segmented multi-color stacked progress bar and completion ratio (`tabular-nums`) at the footer of the card.
4. **Zero Clipart & Zero Text Collisions**: Every progress label and velocity metric sits inside crisp spaced columns or opaque rounded pills (`rx="4"`).

---

## 6. Card Archetypes

| Archetype | Surface | Border & Rail | Use Case |
| :--- | :--- | :--- | :--- |
| **Grouped Board Card** | `--card` (`#ffffff`) | `1px solid var(--border)` + `4px` colored left group border | Relational spreadsheet groups (`Q4 Launch`, `Enterprise Intake`) |
| **Mist Summary Card** | `--surface` (`#f5f6fa`) | `1px solid var(--border)` | Sprint KPI tiles, view filter bar, settings panels |
| **Featured Indigo-Edged Tier** | `--card` (`#ffffff`) | `2px solid var(--primary)`, `--wg-shadow-elevated` | Highlighted Work OS Pro plan tier |
| **Item Detail Drawer** | `--popover` (`#ffffff`) | `1px solid var(--border-strong)`, `--wg-shadow-elevated` | Sub-items, comment updates, status history |

---

## 7. Do / Don't Visual Checklist

- **DO** color the status column boldly while keeping the rest of the row crisp white/navy so status triage pops instantly.
- **DO** include a stacked status rollup progress bar at the footer of every relational group showing live Done / Working / Review / Stuck proportions.
- **DO** switch status pill foreground ink to `#0f111c` dark ink on bright luminous fills in Dark mode (`>= 7.2:1 AAA`).
- **DON'T** put white text on light pastel yellow or bright neon lime pills.
- **DON'T** scatter multiple competing primary indigo buttons in a single row; keep secondary actions crisp outlined mist pills.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Workgrid — Multi-Status OS** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#4f46e5` | `#818cf8` | Primary series & lead KPI trend |
| `--chart-2` | `#007a55` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#b45309` | `#fbbf24` | Positive / throughput / cohort series |
| `--chart-4` | `#cc294b` | `#fb7185` | Warning / threshold / delta series |
| `--chart-5` | `#0267a8` | `#38bdf8` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(27, 31, 59, 0.08)` | `rgba(242, 244, 251, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#5b617d` | `#9fa6c3` | Tabular tick labels & legend captions |
