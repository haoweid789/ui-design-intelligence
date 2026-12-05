# DESIGN.md — Workstation: Tech Retail Visual System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Workstation — Tech Retail** is an architectural hardware storefront and enterprise build-to-order platform built on **high-clarity binary contrast**:

- **Pure Gallery White Meets Deep Studio Obsidian**: Product browsing lives on crisp pure white (`#ffffff`) and subtle anodized-aluminum cool slate (`#f4f6f9`), interrupted deliberately by full-bleed dark studio contrast bands (`#0f172a`) for spatial computing, thermal engineering, and enterprise fleet commitments.
- **Single Electric Signal Blue**: Primary purchase actions, configurator confirmations, and directional chevrons concentrate visual energy into `#0064e0` (Light, 5.39:1 AA with white text) and `#2563eb` (Dark, 5.17:1 AA with white text; `#60a5fa` for dark-surface chevrons and links at 7.6:1 AAA).
- **Geometric Hardware Voice**: `Space Grotesk` provides crisp mechanical authority for hero displays and product model numbers; `Plus Jakarta Sans` handles clean retail copy and feature lists; `JetBrains Mono` enforces strict `tabular-nums` discipline across prices, wattages, acoustic `dBA` floors, and enterprise SKU codes.
- **0.5rem Anodized Precision**: Cards, configurator selectors, and spec tables hold a disciplined `0.5rem` (`8px`) corner radius paired with full pill (`9999px`) primary purchase CTAs and crisp `1px` anodized hairlines (`#dce3ec` light / `#263042` dark).

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA/AAA Contrast Pairings

### Light Mode (`:root, [data-theme="light"], .light`)

| Semantic Token | Brand Alias | Hex / Value | UI Role | Verified Foreground & Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--ws-bg` | `#ffffff` | Pure gallery canvas & sticky retail top bar | `--foreground` (`#10141a`, **18.6:1 AAA**), `--muted-foreground` (`#4a5568`, **7.5:1 AAA**) |
| `--surface` / `--card` | `--ws-surface` | `#f4f6f9` | Hardware plinth cards, configurator chassis, spec panels | `--foreground` (**17.1:1 AAA**), `--muted-foreground` (**6.9:1 AA**) |
| `--secondary` | `--ws-surface-muted` | `#e9eef5` | Spec badges, inactive toggles, table headers | `--foreground` (**15.7:1 AAA**) |
| `--foreground` | `--ws-ink` | `#10141a` | Primary headlines, SKU titles, numeric totals | On `#ffffff` (**18.6:1 AAA**) |
| `--muted-foreground` | `--ws-muted` | `#4a5568` | Supporting specs, lead times, descriptions | On `#ffffff` (**7.5:1 AAA**), on `#f4f6f9` (**6.9:1 AA**) |
| `--primary` | `--ws-signal` | `#0064e0` | Primary purchase CTA, active configurator ring, directional chevron | `--primary-foreground` (`#ffffff`, **5.39:1 AA**) |
| `--ws-signal-hover` | — | `#004fb3` | Hovered/pressed signal-blue CTA | `#ffffff` (**7.64:1 AAA**) |
| `--accent` | `--ws-dark-band` | `#0f172a` | Binary obsidian pill CTA & dark studio showcase band | `--accent-foreground` (`#ffffff`, **17.9:1 AAA**) |
| `--ws-dark-card` | — | `#17223a` | Hardware spec sub-card inside dark showcase band | `--ws-dark-ink` (`#f2f5fa`, **14.3:1 AAA**) |
| `--success` | `--ws-success` | `#0d7a5f` | In-stock readiness, burn-in passed, delivered orders | `#ffffff` (**5.2:1 AA**) |
| `--warning` | `--ws-warning` | `#b45309` | Extended lead-time notice, thermal ceiling warning | `#ffffff` (**5.0:1 AA**) |
| `--destructive` | `--ws-destructive` | `#c81e3a` | Canceled allocation, form validation error | `#ffffff` (**5.8:1 AA**) |
| `--border` | `--ws-border` | `#dce3ec` | Crisp `1px` anodized structural dividers | Structural hairline |

### Dark Mode (`[data-theme="dark"], .dark`)

| Semantic Token | Dark Value | UI Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#0b0e14` | Dark studio carbon viewport canvas | `--foreground` (`#f2f5fa`, **17.7:1 AAA**) |
| `--surface` / `--card` | `#151a24` | Dark anodized hardware plinth cards | `--foreground` (**15.6:1 AAA**), `--muted-foreground` (`#9aa7bc`, **6.6:1 AA**) |
| `--popover` | `#1c2331` | Command palette, dropdown menus, spec drawers | `--foreground` (**13.9:1 AAA**) |
| `--primary` | `#2563eb` | Dark-mode signal-blue filled button CTA | `--primary-foreground` (`#ffffff`, **5.17:1 AA**) |
| `--ws-chevron` / `--ring` | `#60a5fa` | Luminous directional chevrons, inline links, focus rings | On `#0b0e14` (**7.6:1 AAA**), on `#151a24` (**6.7:1 AA**) |
| `--accent` | `#f2f5fa` | Binary inverted white pill CTA on dark surfaces | `--accent-foreground` (`#0b0e14`, **17.7:1 AAA**) |
| `--success` | `#34d399` | Dark-mode ready status dot & text on dark card | On `#151a24` (**9.4:1 AAA**); use `#0b0e14` ink if filled |
| `--warning` | `#fbbf24` | Dark-mode thermal/queue badge text | On `#151a24` (**10.1:1 AAA**); use `#0b0e14` ink if filled |
| `--destructive` | `#f87171` | Dark-mode alert badge text | On `#151a24` (**6.4:1 AA**); use `#0b0e14` ink if filled |
| `--border` | `#263042` | Dark structural `1px` hairline | Structural separator |

---

## 3. Typography Scale & Tracking Rules

- **Display (`--font-display`)**: `Space Grotesk` (`500`, `600`, `700`), negative tracking `-0.025em` to `-0.03em`.
- **Body / UI (`--font-sans`)**: `Plus Jakarta Sans` (`400`, `500`, `600`, `700`), clean retail readability.
- **Specs & Telemetry (`--font-mono`)**: `JetBrains Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums`.

| Role | Size (Mobile -> Desktop) | Weight | Tracking / Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `34px -> 54px` | `600` | `-0.03em` / `1.04` | Flagship workstation headline over studio scrim |
| **Section H2** | `24px -> 36px` | `600` | `-0.025em` / `1.14` | Binary band lead headings |
| **Card / Device H3** | `18px -> 22px` | `600` | `-0.02em` / `1.22` | Product model title & configurator heading |
| **Eyebrow Tag** | `11px` | `600` | `+0.08em` / `1.25` | Monospace uppercase category indicator |
| **Body Lead** | `15px -> 17px` | `400` | `-0.005em` / `1.55` | Hardware engineering value proposition |
| **Price Display** | `26px -> 36px` | `600` | `-0.025em` / `1.10` | Tabular total configuration price |
| **Spec / SKU Cell** | `12px -> 13px` | `500` | `0em` / `1.40` | Wattage, dBA, lead time, and fleet order IDs |

---

## 4. Hero Card & Visual Centerpiece Architecture

Workstation is a flagship **Studio Photography Hardware Storefront** archetype:

- **Full-Bleed Studio Render Stage**: The hero embeds `/images/hero-rig.webp` (anodized aluminum micro-perforated workstation tower beside an edge-to-edge 6K studio display on an architectural concrete bench) via `<img>` with `fetchPriority="high"`, `object-fit: cover`, and locked `aspect-ratio: 16 / 7.8` on desktop (`CLS === 0`).
- **Calibrated Directional Scrim**: A directional left-to-right dark gradient scrim (`--ws-scrim-hero`) guarantees >= 7:1 contrast behind left-aligned hero headlines, specs, and dual CTAs while leaving the sunlit anodized workstation tower and display crisp and unobstructed on the right.
- **Specular Hardware Spec Rail**: Below or docked inside the hero frame, a frosted/opaque spec strip with subtle top-edge specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)`) displays live chassis acoustics (`22.4 dBA`), silicon cores (`Up to 64-Core`), and direct chevron quick-links (`Configure Tower >`, `Enterprise Fleet >`, `Spatial Visor >`).

---

## 5. Card Archetypes & Elevation Rules

1. **Product Gallery Plinth (`.ws-device-card`)**: `#f4f6f9` light / `#151a24` dark surface, `1px solid var(--border)`, `0.5rem` radius, subtle resting shadow (`--ws-shadow-card`), lifting `-3px` with signal-blue hairline highlight on hover.
2. **Interactive Configurator Option Card**: Crisp `var(--background)` surface inside a `var(--surface)` configurator shell; active state switches border to `var(--primary)`, applies `--ws-signal-wash`, and renders a bold signal-blue checkmark.
3. **Dark Contrast Spec Tile**: `#17223a` surface on `#0f172a` band with `1px solid var(--ws-dark-border)` and right-aligned monospace values.
4. **Fleet Order Row & Spec Drawer**: High-density tabular ledger rows with semantic `StatusBadge` pills and slide-over specification sheet showing full bill of materials.

---

## 6. Do / Don't Discipline

| Do | Don't |
| :--- | :--- |
| Alternate crisp white galleries with deep `#0f172a` studio bands | Wash every section in muddled mid-gray gradients |
| Use `/images/hero-rig.webp` with directional scrims | Draw towers, screens, or headsets with flat clipart `<svg>` boxes |
| Pair `#0064e0` / `#2563eb` buttons with `#ffffff` ink (>= 5.1:1 AA) | Put pale gray or dark ink on signal-blue buttons |
| Format every currency and wattage with `tabular-nums` & commas | Display unformatted `$5280` strings that jitter during config changes |
| Slide `CaretRight` chevrons `+4px` on hover via GPU `transform` | Animate `margin-left` or `width` causing layout thrash |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Workstation — Tech Retail** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0064e0` | `#3b82f6` | Primary series & lead KPI trend |
| `--chart-2` | `#0f172a` | `#60a5fa` | Secondary comparison series |
| `--chart-3` | `#0d7a5f` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#c81e3a` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(16, 20, 26, 0.08)` | `rgba(242, 245, 250, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4a5568` | `#9aa7bc` | Tabular tick labels & legend captions |
