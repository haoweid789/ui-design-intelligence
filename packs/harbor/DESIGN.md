# DESIGN.md — Harbor — Container Platform (v2.2.0)

`Harbor` translates precision container engineering into an editorial developer system: a warm off-white paper canvas (`#faf9f7`) punctuated by crisp white inspector cards (`#ffffff`), warm oat utility bands (`#f3f1ec`), near-black charcoal terminal bands (`#141923` / `#0f172a`), and a single saturated engineering-blue accent (`#1d63ed`). Rather than leaning on heavy blur shadows or ornamental gradients, visual hierarchy is established through stacked contrast bands, hairline borders, tight-tracked `Space Grotesk` display type, and tabular `JetBrains Mono` telemetry.

---

## 1. Dual-Mode Color Matrix & WCAG 2.2 Contrast Audit

All primary and interactive text pairs meet or exceed **WCAG 2.2 AA** (`>= 4.5:1` body, `>= 3.0:1` large display/UI components). Pure `#000000` is prohibited across both modes.

### Light Mode (Default — `:root`, `[data-theme="light"]`, `.light`)

| Role | Semantic Token | Prefix Token | Hex / Value | Contrast Pair | Ratio | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Platform Ground** | `--background` | `--hb-bg` | `#faf9f7` | `#141923` on `#faf9f7` | `16.73:1` | AAA |
| **Oat Band / Rail** | `--app-bg` | `--hb-app-bg` | `#f3f1ec` | `#141923` on `#f3f1ec` | `15.59:1` | AAA |
| **CLI Code Well** | `--muted` | `--hb-panel` | `#f5f3ee` | `#141923` on `#f5f3ee` | `15.96:1` | AAA |
| **Inspector Surface** | `--surface` / `--card` | `--hb-surface` | `#ffffff` | `#141923` on `#ffffff` | `17.60:1` | AAA |
| **Charcoal Band** | — | `--hb-charcoal` | `#141923` | `#faf9f7` on `#141923` | `16.73:1` | AAA |
| **Slate Highlight** | `--highlight` | `--hb-highlight` | `#0f172a` | `#faf9f7` on `#0f172a` | `16.97:1` | AAA |
| **Primary Ink** | `--foreground` | `--hb-ink` | `#141923` | On `#faf9f7` / `#ffffff` | `16.73:1` / `17.60:1` | AAA |
| **Body Secondary Ink** | — | `--hb-ink-secondary` | `#3c4454` | On `#faf9f7` / `#ffffff` | `9.30:1` / `9.78:1` | AAA |
| **Muted Telemetry** | `--muted-foreground` | `--hb-muted` | `#525b6c` | On `#faf9f7` / `#ffffff` | `6.50:1` / `6.84:1` | AA |
| **Faint Caption Ink** | — | `--hb-faint` | `#616a7b` | On `#faf9f7` | `5.18:1` | AA |
| **Inverse Muted Ink** | — | `--hb-ink-inverse-muted` | `#cbd5e1` | On `#141923` | `11.86:1` | AAA |
| **Inverse Subtle Ink** | — | `--hb-ink-inverse-subtle` | `#94a3b8` | On `#141923` | `6.86:1` | AA |
| **Engineering Blue** | `--primary` / `--accent` | `--hb-blue` | `#1d63ed` | `#ffffff` on `#1d63ed` | `5.17:1` | AA |
| **Engineering Blue Link** | `--primary` | `--hb-blue` | `#1d63ed` | `#1d63ed` on `#faf9f7` | `4.92:1` | AA |
| **Primary Hover** | — | `--hb-blue-hover` | `#1752c9` | `#ffffff` on `#1752c9` | `6.80:1` | AA |
| **Blue Proof Inset Card** | — | `--hb-blue-deep` | `#144fc4` | `#ffffff` on `#144fc4` | `7.13:1` | AAA |
| **Dark Eyebrow Blue** | — | `--hb-blue-light` | `#93c5fd` | `#93c5fd` on `#141923` | `9.76:1` | AAA |
| **Running / Cached** | `--success` | `--hb-emerald` | `#047857` | On `#ffffff` / `#faf9f7` | `5.48:1` / `5.21:1` | AA |
| **Degraded / Rebuild** | `--warning` | `--hb-amber` | `#b45309` | On `#ffffff` / `#faf9f7` | `5.02:1` / `4.77:1` | AA |
| **Runtime Layer** | — | `--hb-violet` | `#6d28d9` | On `#ffffff` | `7.10:1` | AAA |
| **Exited / CVE Error** | `--destructive` | `--hb-crimson` | `#be123c` | `#ffffff` on `#be123c` | `6.29:1` | AA |
| **Hairline Border** | `--border` | `--hb-border` | `#d7d5cf` | Structural divider | — | UI |
| **Control Outline** | `--input` | `--hb-border-strong` | `#aba8a0` | Outlined inputs & buttons | — | UI |

### Dark Mode (`[data-theme="dark"]`, `.dark`)

| Role | Semantic Token | Prefix Token | Hex / Value | Contrast Pair | Ratio | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Dark Canvas** | `--background` | `--hb-bg` | `#0d1117` | `#f1f5f9` on `#0d1117` | `17.27:1` | AAA |
| **Deep Rail / Terminal** | `--app-bg` | `--hb-app-bg` | `#090d12` | `#f1f5f9` on `#090d12` | `18.30:1` | AAA |
| **Dark Code Well** | `--muted` | `--hb-panel` | `#121821` | `#f1f5f9` on `#121821` | `16.32:1` | AAA |
| **Elevated Surface** | `--surface` / `--card` | `--hb-surface` | `#151b24` | `#f1f5f9` on `#151b24` | `15.79:1` | AAA |
| **Popover / Palette** | `--popover` | `--hb-surface-raised` | `#1b2330` | `#f1f5f9` on `#1b2330` | `14.27:1` | AAA |
| **Slate Highlight Band** | `--highlight` | `--hb-highlight` | `#1e293b` | `#f1f5f9` on `#1e293b` | `13.47:1` | AAA |
| **Primary Ink** | `--foreground` | `--hb-ink` | `#f1f5f9` | On `#0d1117` / `#151b24` | `17.27:1` / `15.79:1` | AAA |
| **Secondary Ink** | — | `--hb-ink-secondary` | `#cbd5e1` | On `#0d1117` / `#151b24` | `12.75:1` / `11.65:1` | AAA |
| **Muted Telemetry** | `--muted-foreground` | `--hb-muted` | `#94a3b8` | On `#0d1117` / `#151b24` | `7.38:1` / `6.75:1` | AAA / AA |
| **Dark Engineering Blue** | `--primary` / `--accent` | `--hb-blue` | `#3b82f6` | `#0d1117` on `#3b82f6` | `5.15:1` | AA |
| **Dark Blue Link** | `--primary` | `--hb-blue` | `#3b82f6` | `#3b82f6` on `#0d1117` / `#151b24` | `5.15:1` / `4.70:1` | AA |
| **Dark Blue Hover** | — | `--hb-blue-hover` | `#60a5fa` | `#0d1117` on `#60a5fa` | `7.44:1` | AAA |
| **Running / Cached** | `--success` | `--hb-emerald` | `#34d399` | On `#151b24` | `9.00:1` | AAA |
| **Degraded / Rebuild** | `--warning` | `--hb-amber` | `#fbbf24` | On `#151b24` | `10.36:1` | AAA |
| **Runtime Layer** | — | `--hb-violet` | `#a78bfa` | On `#151b24` | `6.36:1` | AA |
| **Exited / CVE Error** | `--destructive` | `--hb-crimson` | `#fb7185` | `#0d1117` on `#fb7185` | `7.03:1` | AAA |
| **Dark Hairline** | `--border` | `--hb-border` | `#263040` | Structural divider | — | UI |

> **Critical Dark-Mode Rule**: Never render `#ffffff` text on dark-mode `#3b82f6` (`3.68:1` fails AA). Always bind button labels to `var(--primary-foreground)` (`#0d1117`, `5.15:1 AA`).

---

## 2. Typography Scale & Tracking Architecture

Harbor separates its voice across three complementary font families:
- **Display (`--font-display`: `Space Grotesk`)**: Geometric engineering headlines at weight `400` with tight negative tracking, plus airy weight `300` oversized metrics and lead statements. Headlines earn authority from proportion and tracking—not heavy bold bulk.
- **UI Sans (`--font-sans`: `Inter`)**: Neutral readability for paragraphs, tables, buttons, and sidebar navigation.
- **Technical Mono (`--font-mono`: `JetBrains Mono`)**: Mandatory `font-variant-numeric: tabular-nums` for OCI layer sizes, SHA256 digests, build durations, port maps, uppercase eyebrows, and CLI commands.

| Role | Font Family | Size | Weight | Line Height | Tracking | Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `Space Grotesk` | `clamp(40px, 5vw, 72px)` | `400` | `1.04` | `-0.03em` | Marketing & docs hero titles |
| **Stat Figure** | `Space Grotesk` | `clamp(48px, 6vw, 88px)` | `300` | `1.00` | `-0.045em` | Proof band pull/cache metrics |
| **Heading XL** | `Space Grotesk` | `clamp(32px, 3.6vw, 52px)` | `400` | `1.10` | `-0.03em` | Alternating band section titles |
| **Heading LG** | `Space Grotesk` | `clamp(28px, 3vw, 40px)` | `400` | `1.12` | `-0.025em` | Panel headers & pricing titles |
| **Heading MD** | `Space Grotesk` | `28px` | `400` | `1.16` | `-0.02em` | Pillar card & workbench titles |
| **Heading SM** | `Space Grotesk` | `20px` | `500` | `1.24` | `-0.015em` | Inspector card & dialog headers |
| **Lead** | `Space Grotesk` | `20px–24px` | `300` | `1.48` | `-0.01em` | Hero & band subheadings |
| **Body** | `Inter` | `16px` | `400` | `1.52` | `0` | Documentation & marketing copy |
| **Body SM / Table** | `Inter` | `14px` | `400` / `500` | `1.48` | `0` | Container tables, inputs, labels |
| **Button** | `Inter` | `14px` | `500` | `1.00` | `0` | Primary & outlined action buttons |
| **Code / CLI** | `JetBrains Mono` | `13px` | `400` | `1.65` | `0` | Install chips, Containerfile layers |
| **Mono Link** | `JetBrains Mono` | `12px` | `500` | `1.45` | `+0.06em` | Uppercase `INSPECT LAYERS →` links |
| **Eyebrow / Label** | `JetBrains Mono` | `11px` | `500` | `1.40` | `+0.06em` | Section tags, OS/arch tabs, dates |

---

## 3. Surfaces, Borders, Radii & Elevation

### Surface Hierarchy
1. **Level 0 — Ground (`var(--background)`)**: `#faf9f7` warm off-white canvas (Dark: `#0d1117`).
2. **Level 1 — Secondary Band & Rail (`var(--app-bg)`)**: `#f3f1ec` warm oat for alternating landing bands and the collapsible runtime sidebar (Dark: `#090d12`).
3. **Level 2 — Inspector Card (`var(--surface)`)**: `#ffffff` pure white cards separated by `1px solid var(--border)` (Dark: `#151b24`).
4. **Level 3 — Contrast Terminal / Band (`var(--hb-charcoal)` & `var(--highlight)`)**: `#141923` charcoal and `#0f172a` slate terminal blocks, dark hero bands, compute tables, and the rounded-top footer.
5. **Level 4 — Proof Band (`var(--primary)`)**: `#1d63ed` saturated engineering blue band with inset `#144fc4` (`--hb-blue-deep`) stat cards.

### Radius Scale
| Token | Value | Use |
| :--- | :--- | :--- |
| `--radius-xs` | `3px` (`0.1875rem`) | Keyboard shortcut `<kbd>` badges and active OS tabs |
| `--radius-sm` | `4px` (`0.25rem`) | Primary/outline buttons, status badges, CLI command chips, code blocks |
| `--radius` / `--radius-md` | `8px` (`0.5rem`) | Inspector cards, terminals, floating nav bar, command palette |
| `--radius-lg` | `12px` (`0.75rem`) | Stat cards, quote tiles, compute size rows |
| `--hb-radius-panel` | `20px` (`1.25rem`) | Dark showcase panels on oat bands |
| `--hb-radius-band` | `40px` (`2.5rem`) | Top corners of stacked charcoal, oat, blue bands, and footer (`.hb-band-*`) |

### Elevation Tiers
| Tier | Token | Light Value | Dark Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Flat** | `--hb-shadow-card` | `0 1px 2px rgba(20, 25, 35, 0.05)` | `0 1px 0 rgba(241, 245, 249, 0.04) inset, 0 8px 24px rgba(0,0,0,0.42)` | Cards, layer tables, inputs |
| **Floating Nav** | `--hb-shadow-nav` | `0 4px 16px rgba(20, 25, 35, 0.08)` | `0 4px 18px rgba(0, 0, 0, 0.48)` | Sticky top navigation bar |
| **Overlay / Drawer** | `--hb-shadow-panel` | `0 16px 40px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.06)` | `0 22px 54px rgba(0, 0, 0, 0.65), 0 0 0 1px #263040` | `⌘K` palette, layer detail & log drawers |

---

## 4. Card & Control Archetypes

- **Seamless Pillar Strip**: Three equal-width `var(--app-bg)` cards joined edge-to-edge along `1px solid var(--border)` rules, pairing a compact layer diagram or terminal chip on top with a `Space Grotesk` title and uppercase `JetBrains Mono` action link.
- **Layer-Size Inspector Card (`ImageLayerInspector`)**: Crisp `var(--surface)` card opening with image tag/arch tabs, horizontal build cache hit-rate bar, and tabular layer rows with animated `.hb-layer-bar` width gauges and copyable SHA256 chips.
- **Compose Service Row (`ComposeStackPanel`)**: Structured operational row pairing `<StatusBadge />` pulse dot, service name, monospace port map (`0.0.0.0:8080->8080/tcp`), tabular CPU/RAM metrics, and compact `4px`-radius Start/Stop/Logs triggers.
- **Dark Compute Size Row**: `var(--hb-charcoal-row)` (`#252f42`) horizontal row inside charcoal bands displaying machine profiles (`Micro`, `Small`, `Medium`, `Large`, `XL`) in `tabular-nums` vCPU/RAM/cache-SSD columns.
- **Button Pair**: One `.hb-btn-primary` (`#1d63ed` fill, `36px` height, `4px` radius) paired beside one `.hb-btn-outline` (or `.hb-btn-outline-dark` on charcoal) of identical height. Never use oversized soft pill bloat for developer toolbars.

---

## 5. Do / Don't Discipline

### Do
- Ground light layouts in `#faf9f7` warm off-white and separate sections through alternating oat, charcoal, and engineering-blue bands.
- Keep ONE engineering-blue filled button per action group, paired with an outlined secondary action of equal height.
- Render all image sizes, layer hashes, port maps, cache percentages, and timestamps in `JetBrains Mono` with `tabular-nums`.
- Use `#0d1117` (`var(--primary-foreground)`) on dark-mode `#3b82f6` primary controls to guarantee `5.15:1 AA` legibility.

### Don't
- Don't use pure `#000000` or generic `bg-zinc-950` / `bg-slate-950` backgrounds.
- Don't apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or neon purple/pink gradients anywhere in JSX.
- Don't hardcode `#hex` values in templates where Light ↔ Dark CSS variables belong.
- Don't bury CLI commands inside non-copyable static paragraphs; always provide a copy button with `cmd-copy-confirm` feedback.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Harbor — Container Platform** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#1d63ed` | `#3b82f6` | Primary series & lead KPI trend |
| `--chart-2` | `#047857` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#6d28d9` | `#a78bfa` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(20, 25, 35, 0.09)` | `rgba(241, 245, 249, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#525b6c` | `#94a3b8` | Tabular tick labels & legend captions |
