# Advisory — Consulting Hub — Design System Specification (v2.2.0)

## 1. Visual Thesis

**Advisory — Consulting Hub** communicates institutional authority through radical structural restraint: razor-sharp `0px` corners, monumental light-weight serif display typography (`Cormorant Garamond` weight `300`), calm alternation between pure white (`#ffffff`) and warm architectural stone (`#f5f5f3`), dark charcoal navigation chrome (`#111315`), and a single decisive deep-teal accent (`#0d7a73`). Hierarchy is achieved through scale contrast, 1px hairline dividers, and generous editorial whitespace rather than blurred shadows or decorative gradients.

---

## 2. Color System & Verified WCAG 2.2 AA/AAA Matrix

### Light Mode (Default)

| Token | Hex | Role | Paired Surface | Contrast Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--av-bg`) | `#ffffff` | Primary editorial canvas | — | — | Base |
| `--surface` (`--av-surface`) | `#f5f5f3` | Alternating warm-stone band & summary well | — | — | Band |
| `--av-charcoal` | `#111315` | Institutional top chrome & footer ground | `#ffffff` ink | `18.62:1` | AAA |
| `--foreground` (`--av-ink`) | `#111315` | Primary display & body ink | `#ffffff` / `#f5f5f3` | `18.62:1` / `17.06:1` | AAA |
| `--av-ink-secondary` | `#374151` | Executive abstracts & analytical prose | `#ffffff` | `10.31:1` | AAA |
| `--muted-foreground` (`--av-muted`) | `#4b5563` | Eyebrows, dates, citations, captions | `#ffffff` / `#f5f5f3` | `7.56:1` / `6.92:1` | AAA / AA+ |
| `--primary` (`--av-teal`) | `#0d7a73` | Primary CTA fill, inline links, 2px rules | `#ffffff` ink / `#ffffff` bg | `5.19:1` / `5.19:1` | AA |
| `--av-teal` on stone | `#0d7a73` | Inline link on warm-stone surface | `#f5f5f3` | `4.75:1` | AA |
| `--av-teal-hover` | `#095e58` | Primary CTA hover & active state | `#ffffff` ink | `7.63:1` | AAA |
| `--highlight` (`--av-charcoal-soft`) | `#1f2937` | Secondary charcoal band & featured retainer | `#ffffff` ink | `14.68:1` | AAA |
| `--success` | `#0f766e` | Positive margin delta & peer-reviewed badge | `#ffffff` | `5.47:1` | AA |
| `--warning` | `#9a3412` | Macro volatility watch & embargo alert | `#ffffff` | `7.31:1` | AAA |
| `--destructive` | `#b91c1c` | Contraction alert & form validation error | `#ffffff` | `6.47:1` | AA+ |
| `--border` | `#ddddda` | Standard 1px architectural stone hairline | `#ffffff` | — | Structural |
| `--border-strong` | `#b8b8b2` | Input outline, table divider, drawer edge | `#ffffff` | — | UI 3:1+ |

### Dark Charcoal Mode (`[data-theme="dark"]` / `.dark`)

| Token | Hex | Role | Paired Surface | Contrast Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` | `#0e1012` | Obsidian-charcoal primary canvas | — | — | Base |
| `--surface` | `#181b1f` | Elevated slate band & report card ground | — | — | Band |
| `--foreground` | `#f3f4f6` | Alabaster primary display & prose ink | `#0e1012` / `#181b1f` | `17.32:1` / `15.70:1` | AAA |
| `--av-ink-secondary` | `#d1d5db` | Secondary editorial prose | `#0e1012` | `12.94:1` | AAA |
| `--muted-foreground` | `#9ca3af` | Citations, labels, table metadata | `#0e1012` | `7.51:1` | AAA |
| `--primary` (`--av-teal`) | `#2dd4bf` | Luminous teal CTA fill & active rule | `#0e1012` ink | `10.24:1` | AAA |
| `--av-teal` on surface | `#2dd4bf` | Inline link & active indicator on `#181b1f` | `#181b1f` | `9.28:1` | AAA |
| `--warning` | `#fbbf24` | Macro volatility warning | `#0e1012` | `11.42:1` | AAA |
| `--destructive` | `#f87171` | Contraction & validation error | `#0e1012` | `6.89:1` | AA+ |
| `--border` | `#2a2f37` | Dark 1px architectural hairline | `#0e1012` | — | Structural |

---

## 3. Typography Ladder & Tracking

Three disciplined type voices govern all consultancy pages:

1. **Display (`Cormorant Garamond`, weights `300`, `400`, `500`, `600`)**: Oversized, airy weight-300 editorial titles and pull quotes. Never bold above `600`; scale and negative tracking deliver authority.
2. **Body & Chrome (`Inter`, weights `300`, `400`, `500`, `600`)**: Crisp institutional navigation, analytical prose, filter controls, and table headers.
3. **Tabular & Indices (`JetBrains Mono`, weights `400`, `500`, `600`)**: Always paired with `font-variant-numeric: tabular-nums` for basis points (`+148 bps`), publication IDs (`ADV-2026-Q4`), footnote superscripts (`[01]`), and formatted currency (`$4.82B`).

| Role | Font Family | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display XL (Hero Lead) | `Cormorant Garamond` | `clamp(42px, 5.4vw, 80px)` | `300` | `1.06` | `-0.015em` |
| Display LG (Band Headline) | `Cormorant Garamond` | `clamp(32px, 3.6vw, 52px)` | `300` | `1.12` | `-0.012em` |
| Display MD (Card Keynote) | `Cormorant Garamond` | `clamp(24px, 2.2vw, 32px)` | `400` | `1.18` | `-0.01em` |
| Heading SM (Panel Title) | `Inter` | `18px` | `600` | `1.35` | `-0.01em` |
| Lead Abstract | `Inter` | `18px` | `300` | `1.60` | `0em` |
| Body Prose | `Inter` | `15px–16px` | `400` | `1.60` | `0em` |
| Eyebrow / Practice Tag | `Inter` | `11px–12px` | `600` | `1.30` | `0.11em` (uppercase) |
| KPI / Basis-Point Figure | `JetBrains Mono` | `24px–32px` | `500` | `1.10` | `-0.02em` (`tabular-nums`) |
| Citation / Footnote Index | `JetBrains Mono` | `11px–12px` | `500` | `1.35` | `0.04em` |

---

## 4. Strict `0px` Geometry, Surfaces & Elevation

- **Corner Radius Rule**: Every container, button, form field, dropdown menu, badge, and drawer uses `border-radius: 0px`. The sole exception allowed by `lint.json` (`maxCornerRadiusRem: 0.125`) is a micro status indicator dot if strictly required; square `4px × 4px` or `6px × 6px` markers are preferred to maintain razor-sharp purity.
- **Band Alternation**: Alternate `#ffffff` and `#f5f5f3` sections separated by `1px solid var(--border)` so pages scan like a bound quarterly monograph.
- **Zero-Blur Elevation**: Do not float cards on heavy soft shadows. Use `1px solid var(--border)`, `var(--av-shadow-card)` (`0 1px 0`), and a `2px` teal top or bottom hairline accent on hover or selection. Reserve `var(--av-shadow-drawer)` solely for the lateral slide-over abstract drawer.

---

## 5. Hero Card & Visual Centerpiece Architecture

Advisory's flagship hero combines architectural studio photography with precision editorial framing:

- **Mandatory Studio Media**: Embed `/images/hero-boardroom.webp` (travertine executive boardroom with skylight structural beams) inside a locked-aspect hero frame (`aspect-ratio: 16 / 9` on wide containers, `min-height: 440px` on compact drawers, `CLS === 0`, `fetchPriority="high"`, `object-fit: cover`).
- **Calibrated Contrast Scrim**: Layer `var(--av-scrim)` (`linear-gradient(102deg, rgba(17, 19, 21, 0.90) 0%, rgba(17, 19, 21, 0.72) 48%, rgba(17, 19, 21, 0.28) 100%)`) over the photography so the left editorial column guarantees `> 12:1` AAA contrast for white `Cormorant Garamond` headlines while preserving architectural skylight depth on the right.
- **Specular Architectural Framing**: Frame the hero photograph and overlaid briefing metric strip with crisp `1px solid rgba(255, 255, 255, 0.16)` inner hairlines and a `2px` `#0d7a73` (or `#2dd4bf` on dark scrim) left/top rule.
- **Anti-Clipart Mandate**: Never substitute architectural rooms, skyline graphics, or executive spaces with cartoon `<svg>` polygons.

---

## 6. Card Archetypes & Do / Don't

### Approved Archetypes
1. **Editorial Report Card**: Pure white `#ffffff` (or `#181b1f` dark), `1px solid var(--border)`, `24px` padding, uppercase teal eyebrow + publication ID, weight-400 `Cormorant Garamond` title, 2-line `Inter` abstract, hairline footer with citation count & `Read abstract ->`.
2. **Macro KPI Cell**: Hairline-divided horizontal strip (`border-right: 1px solid var(--border)`), mono figure (`tabular-nums`), basis-point delta badge, optional footnote index (`[01]`).
3. **Polarity-Flipped Engagement Card**: Charcoal `#111315` surface with white `Cormorant Garamond` title and `#2dd4bf` teal accent rule for the featured `Boardroom Retainer` tier.

### Do / Don't

| Do | Don't |
| :--- | :--- |
| Keep every button, input, and card strictly `0px` sharp. | Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, or pill CTAs. |
| Pair weight-300 `Cormorant Garamond` display with `Inter` body. | Never set dense data tables in decorative serif fonts. |
| Use `/images/hero-boardroom.webp` behind `var(--av-scrim)`. | Never draw buildings or rooms with flat `<svg>` shapes. |
| Format every currency and figure with `.toLocaleString("en-US")` & `tabular-nums`. | Never render raw unformatted digits like `$1284900`. |
| Spend `#0d7a73` deep teal on one decisive CTA per band. | Never flood every card border and secondary button with teal fills. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Advisory — Consulting Hub** strict 0px sharp corners (`--duration-fast: 160ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0d7a73` | `#2dd4bf` | Primary series & lead KPI trend |
| `--chart-2` | `#1f2937` | `#e5e7eb` | Secondary comparison series |
| `--chart-3` | `#9a3412` | `#fbbf24` | Positive / throughput / cohort series |
| `--chart-4` | `#1d4ed8` | `#60a5fa` | Warning / threshold / delta series |
| `--chart-5` | `#6b7280` | `#9ca3af` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 19, 21, 0.10)` | `rgba(243, 244, 246, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4b5563` | `#9ca3af` | Tabular tick labels & legend captions |
