# Retro96 — Design System Specification (v2.2.0)

**Retro96 — 1996 Web Catalog** channels the structural clarity, printed-catalog authority, and immediate scannability of mid-1990s direct-order hardware portals—refined with modern WCAG 2.2 AA/AAA contrast ratios, responsive container architecture, and dual Light/CRT Dark color modes.

---

## 1. Visual Philosophy & Core Traits

1. **The Literal Page Frame**: Every viewport sits inside an `8px` solid `#000000` outer border (`.r9-page-frame`, scaling to `4px` on narrow viewports). Rather than an infinite scroll canvas, the page presents itself as a crisp, self-contained printed specification folio.
2. **Flat Pastel Product-Line Ribbons**: Each hardware family owns one flat, quantized pastel color block—sage (`#c8d3a8`), salmon (`#e09696`), sky (`#a9c4d6`), or peach (`#ebb084`)—topped by a pure white uppercase title bar separated by a `1px solid #000000` border. Zero gradients, zero soft shadows, zero blur.
3. **Strict `0px` Sharp Geometry**: Every card, table, form input, button, and modal uses `0px` corners. The only permitted circular element in the entire system is an optional editorial award seal (`Readers' Choice`).
4. **High-Contrast Direct-Order Signals**: Crimson (`#d61f2c`) is reserved strictly for primary direct-order callouts, `NEW` seals, and the top-right toll-free phone highlight (`1-800-555-0196`). Sticker yellow (`#fcc20f`) marks direct-order tabs and angled `NEW!` bursts. Classic hypertext blue (`#0000cc`) with crisp underlines identifies interactive text links.

---

## 2. Dual-Mode Color Matrix & WCAG Contrast Audit

### Light Mode (Default 1996 Catalog Paper)

| Token | Value | Role | Foreground / Pair | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--r9-canvas` / `--background` | `#ffffff` | Interior catalog stage | `#000000` (`--r9-ink`) | **21.0:1** | AAA |
| `--r9-surface` / `--surface` | `#e8ebd5` | Archival sage paper band | `#000000` (`--r9-ink`) | **17.4:1** | AAA |
| `--r9-panel` / `--muted` | `#f4f5ea` | Specification strip & table tint | `#3d3d3d` (`--r9-ink-muted`) | **9.8:1** | AAA |
| `--r9-frame` / `--border` | `#000000` | Outer frame, masthead, 1px rules | `#ffffff` masthead ink | **21.0:1** | AAA |
| `--r9-crimson` / `--primary` | `#d61f2c` | Primary CTA block, NEW seal | `#ffffff` (`--r9-on-crimson`) | **5.4:1** | AA |
| `--r9-link` / `--highlight` | `#0000cc` | Classic hypertext blue anchor | `#ffffff` canvas | **9.4:1** | AAA |
| `--r9-sticker-yellow` | `#fcc20f` | Direct-order tab & NEW! burst | `#000000` (`--r9-sticker-ink`) | **12.6:1** | AAA |
| `--r9-ribbon-sage` | `#c8d3a8` | Vesper Portable ribbon fill | `#000000` ink | **13.5:1** | AAA |
| `--r9-ribbon-salmon` | `#e09696` | Kestrel Workstation ribbon fill | `#000000` ink | **9.3:1** | AAA |
| `--r9-ribbon-sky` | `#a9c4d6` | Arbor Server ribbon fill | `#000000` ink | **11.5:1** | AAA |
| `--r9-ribbon-peach` | `#ebb084` | Northstar Tower ribbon fill | `#000000` ink | **11.5:1** | AAA |
| `--r9-success` | `#166534` | In-stock / factory-tested badge | `#ffffff` canvas | **7.1:1** | AAA |
| `--r9-warning` | `#9a5b00` | Lead-time / custom-build badge | `#ffffff` canvas | **5.5:1** | AA |

### CRT Dark Companion (`[data-theme="dark"]` / `.dark`)

| Token | Value | Role | Foreground / Pair | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--r9-canvas` / `--background` | `#141414` | Dark CRT viewport stage | `#f4f4f0` (`--r9-ink`) | **16.9:1** | AAA |
| `--r9-surface` / `--surface` | `#1f211c` | CRT warm-charcoal panel | `#f4f4f0` (`--r9-ink`) | **14.7:1** | AAA |
| `--r9-ink-muted` | `#b8b8ae` | CRT specification caption | `#141414` canvas | **9.6:1** | AAA |
| `--r9-crimson` / `--primary` | `#f87171` | CRT primary seal & CTA | `#141414` (`--r9-on-crimson`) | **7.6:1** | AAA |
| `--r9-link` / `--highlight` | `#8fb3ff` | CRT phosphor hypertext link | `#141414` canvas | **9.2:1** | AAA |
| `--r9-ribbon-sage` | `#2b3320` | Vesper Portable dark ribbon | `#f4f4f0` ink | **12.1:1** | AAA |
| `--r9-ribbon-salmon` | `#402121` | Kestrel Workstation dark ribbon | `#f4f4f0` ink | **11.4:1** | AAA |
| `--r9-ribbon-sky` | `#1e303d` | Arbor Server dark ribbon | `#f4f4f0` ink | **12.4:1** | AAA |
| `--r9-ribbon-peach` | `#422b1b` | Northstar Tower dark ribbon | `#f4f4f0` ink | **11.5:1** | AAA |

---

## 3. Typography Scale & Pairing

Retro96 pairs heavy geometric display titles with utilitarian sans controls, serif catalog paragraphs, and crisp monospace specifications:

| Role | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Eyebrow Banner** | `Space Grotesk` | `32px–40px` | `800` | `1.0` | `-0.02em` | All-caps section titles inside olive/salmon/sky blocks |
| **Portal H1** | `Space Grotesk` | `26px–34px` | `800` | `1.08` | `-0.02em` | Framed landing headline and configurator headers |
| **Ribbon Title** | `Space Grotesk` | `14px–16px` | `800` | `1.2` | `+0.03em` | White horizontal ribbon-card header strip (all-caps) |
| **UI Control / Nav** | `Inter` | `12px–13.5px` | `700` | `1.15` | `+0.02em` | Navigation tabs, buttons, select menus, form labels |
| **Catalog Body** | `Georgia, "Times New Roman", serif` | `14.5px–15px` | `400` | `1.5` | `0` | Product descriptions, editorial notes, direct-order copy |
| **Spec / Telemetry** | `JetBrains Mono` | `11.5px–14px` | `600` | `1.35` | `0` | SKU codes, MHz clock speeds, RAM/SCSI specs, `$2,499` totals (`tabular-nums`) |
| **Footnote / Legal** | `Inter` | `11.5px` | `500` | `1.4` | `0` | Footer warranty notices and catalog edition stamps |

---

## 4. Surfaces, Borders & Elevation Ladder

Retro96 rejects blurred drop shadows completely. Depth comes strictly from crisp structural edges:

| Level | Treatment | Usage |
| :--- | :--- | :--- |
| **0 — Stage** | Flat fill, `0px` radius | Catalog body canvas (`--r9-canvas`), paper strips (`--r9-panel`) |
| **1 — Hairline Rule** | `1px solid var(--border)` | Ribbon cards, SKU table gridlines, form inputs, tabbed headers |
| **2 — Hard Bevel** | `1px solid var(--border)` + `box-shadow: 2px 2px 0 #000000` | Direct-order stickers, primary action buttons, spec summary boxes, modal frames |
| **3 — Page Frame** | `8px solid var(--r9-frame)` (`4px` mobile) | Literal outer page border framing the entire document |

---

## 5. Hero Card & Visual Centerpiece Architecture

The flagship Retro96 landing hero never uses cartoon SVG drawings of monitors or desktop towers. Instead, it anchors the viewport with a **1996 Framed Enterprise Hardware Catalog Stage**:

- **Left Rail (Direct-Order Command Column)**: Solid black masthead banner, single high-impact crimson CTA panel (`--r9-crimson`, max one per page), quick-jump hypertext index, and live toll-free order badge (`1-800-555-0196`).
- **Right Stage (Color-Block Ribbon Directory & Benchmark Strip)**:
  - Stacked flat pastel product-line ribbons (`Kestrel Workstation` in salmon, `Northstar Tower` in peach, `Vesper Portable` in sage, `Arbor Server` in sky), each featuring a crisp white uppercase header bar, optional angled `NEW!` sticker, interactive quick-spec switcher (`166MHz` / `200MHz`), and live tabular pricing.
  - **Precision Benchmark SVG Card**: Framed in `1px solid var(--border)` with hard `2px 2px 0` offset shadow, labeled MHz/SPEC-style horizontal coordinate grid, crisp `0px` opaque numeric value boxes (`tabular-nums`), and zero text collisions across all container widths.

---

## 6. Card Archetypes

1. **Ribbon Product Card**: Stacked white title strip (`1px` bottom border) + flat pastel body (`sage`/`salmon`/`sky`/`peach`) + monospace spec strip + classic underlined hypertext CTA.
2. **Direct-Order Crimson Block**: Maximum one per page; high-contrast crimson surface (`#d61f2c` light / `#f87171` dark) paired with contrasting ink (`#ffffff` / `#141414`), `1px` black frame, and hard bevel CTA.
3. **Specification Datasheet Box**: Paper-tinted (`--r9-panel`) tabular key-value grid with `1px` vertical and horizontal cell borders, monospace values, and right-aligned pricing.
4. **Sticker / Award Seal**: Angled `-3deg` yellow `NEW!` burst sticker (`1px solid #000` + `2px 2px 0 #000`) or bold crimson certification seal.

---

## 7. Do's and Don'ts

### Do
- Keep the literal black outer page frame visible on catalog views (and expose a Settings toggle so users can inspect framed vs. borderless reading).
- Assign one dedicated pastel ribbon tint per hardware family and maintain that color consistently across landing cards, configurator headers, and catalog filter dots.
- Format every currency value, MHz frequency, and SKU count with `JetBrains Mono` and `font-variant-numeric: tabular-nums`.
- Render inline links in classic underlined hypertext blue (`--r9-link`) so navigation is unmistakable at a glance.

### Don't
- Never round corners on cards, buttons, tables, or inputs (`0px` is non-negotiable).
- Never add multi-stop neon gradients, backdrop blur glass cards, or diffused `shadow-xl` elevations.
- Never place more than one full crimson CTA block on a single screen—it must remain the unmistakable focal anchor.
- Never draw physical hardware (CRTs, towers, laptops) using primitive `<svg>` clipart polygons.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Retro96 — 1996 Web Catalog** strict 0px sharp corners (`--duration-fast: —`, `--disabled-opacity: 0.52`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-none bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-none border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-none bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-none border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-none border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-none border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-none border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-none border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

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
| `--chart-1` | `#d61f2c` | `#f87171` | Primary series & lead KPI trend |
| `--chart-2` | `#0000cc` | `#8fb3ff` | Secondary comparison series |
| `--chart-3` | `#166534` | `#4ade80` | Positive / throughput / cohort series |
| `--chart-4` | `#9a5b00` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#6a26a4` | `#c084fc` | Anomaly / error / cap series |
| `--chart-grid` | `#c9ccb8` | `#34382d` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#3d3d3d` | `#b8b8ae` | Tabular tick labels & legend captions |
