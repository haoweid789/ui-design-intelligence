# DESIGN.md — Atelier — Luxury Gallery Visual Specification (v2.2.0)

Atelier is an architectural luxury commerce and editorial gallery design language built on radical withholding. The interface recedes behind object photography through pure white space (`#ffffff`), warm stone packshot plinths (`#f8f7f5`), razor-sharp `0px` geometry, dramatic `Cormorant Garamond` serif display titles, and crisp `11px` uppercase `Inter` catalog labels. Nothing decorative competes with the piece.

---

## 1. Empirical Palette Matrix (Light + Gallery Night Dark)

Every color role is verified mathematically against WCAG 2.2 AA/AAA thresholds across both themes.

| Role | CSS Token | Light Value | Dark Value | Light Contrast | Dark Contrast | Permitted Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Gallery Canvas** | `--background` / `--at-bg` | `#ffffff` | `#0a0a0a` | Base | Base | Primary storefront canvas, headers, editorial essays, footers |
| **Console Recess** | `--app-bg` / `--at-app-bg` | `#fcfbf9` | `#050505` | Base | Base | Private client console outer frame |
| **Packshot Plinth** | `--surface` / `--at-packshot` | `#f8f7f5` | `#141413` | Base | Base | `4:5` product packshot tiles, variant frames, plinth skeletons |
| **Elevated Plinth** | `--muted` / `--at-plinth-elevated` | `#f1efe9` | `#1c1b19` | Base | Base | Secondary chips, subtle table hover bands, dark popover plinth |
| **Primary Ink** | `--foreground` / `--at-ink` | `#0a0a0a` | `#f8f7f5` | `19.80:1` AAA (`#fff`) / `18.49:1` AAA (`#f8f7f5`) | `18.49:1` AAA (`#0a0a0a`) / `17.22:1` AAA (`#141413`) | All headings, catalog names, prices, navigation, body prose |
| **Extended Prose Ink** | `--at-ink-secondary` | `#383735` | `#d6d3cd` | `11.86:1` AAA | `13.68:1` AAA | Long-form craftsmanship monographs and care documentation |
| **Muted Metadata** | `--muted-foreground` / `--at-muted` | `#6e6c68` | `#a6a29a` | `5.24:1` AA (`#fff`) / `4.89:1` AA (`#f8f7f5`) | `7.78:1` AAA (`#0a0a0a`) / `7.25:1` AAA (`#141413`) | Material specs, edition subtitles, captions, disabled labels |
| **Primary CTA Fill** | `--primary` / `--accent` | `#0a0a0a` | `#f8f7f5` | `19.80:1` AAA (`#ffffff` label) | `18.49:1` AAA (`#0a0a0a` label) | Primary checkout, add-to-bag, submit, and active tab fill |
| **Editorial Highlight** | `--highlight` / `--at-highlight` | `#8a7967` | `#b8a692` | `4.19:1` AA Large/UI | `8.40:1` AAA | Large serif numerals, active borders, edition markers, icons, chart series 2 |
| **Bronze Text Link** | `--at-highlight-ink` | `#6d5e4e` | `#c8b7a4` | `6.25:1` AA (`#fff`) / `5.84:1` AA (`#f8f7f5`) | `10.12:1` AAA | Small `11px`–`14px` provenance callouts and bronze editorial links |
| **Hairline Border** | `--border` / `--at-border` | `#e6e3dd` | `rgba(248, 247, 245, 0.14)` | Structural | Structural | Drawer seams, footer rules, disclosure accordions, table dividers |
| **Input Underline** | `--at-underline` | `#0a0a0a` | `#f8f7f5` | `19.80:1` AAA | `18.49:1` AAA | `1px` bottom-bordered inputs, active nav rules, outline CTAs |
| **Availability Pine** | `--success` | `#2d5a3d` | `#7db892` | `7.95:1` AAA | `8.62:1` AAA | In-stock allocation confirmation and verified provenance badges |
| **Allocation Ochre** | `--warning` | `#8a5a18` | `#d9a760` | `5.90:1` AA | `9.09:1` AAA | Limited edition count and private waitlist notices |
| **Oxblood Crimson** | `--destructive` | `#9e2a2b` | `#e07a7b` | `7.45:1` AAA | `6.82:1` AA | Form validation errors, sold-out warnings, destructive confirmation |

### Tonal Alternation Principle
Alternate pure `#ffffff` gallery floors with warm `#f8f7f5` packshot plinths in Light Mode, and micro-step `#0a0a0a` → `#141413` → `#1c1b19` in Gallery Night Dark Mode. When presenting a flagship campaign chapter, an inverted dark monograph band (`#0a0a0a` background with `#f8f7f5` serif typography) creates natural chapter separation without decorative borders or dividers.

---

## 2. Typography Scale & Architectural Contrast

Atelier pairs three complementary typefaces with crisp optical contrast:
- **Display Serif (`--font-display`)**: `Cormorant Garamond, Georgia, serif` — sculpted high-contrast editorial headlines, seasonal titles, and campaign statements.
- **Architectural Sans (`--font-sans`)**: `Inter, ui-sans-serif, system-ui, sans-serif` — micro-uppercase navigation labels, product captions, buttons, and body copy.
- **Technical Mono (`--font-mono`)**: `JetBrains Mono, ui-monospace, monospace` — SKU references, numbered editions (`NO. 014/150`), millimeter dimensions, and tabular prices (`font-variant-numeric: tabular-nums`).

| Role | Family | Size (`px` / `rem`) | Weight | Line Height | Letter Spacing | Case & Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Campaign Hero (`H1`)** | `Cormorant Garamond` | `64px` / `4rem` (mobile `40px`) | `400` | `1.00` (`64px`) | `-0.025em` | Title/Sentence case; seasonal headline above primary visual |
| **Chapter Display (`H2`)** | `Cormorant Garamond` | `40px` / `2.5rem` (mobile `30px`) | `400` | `1.06` (`42.4px`) | `-0.02em` | Collection chapter titles, lookbook openers, monograph quotes |
| **Editorial Subhead (`H3`)** | `Cormorant Garamond` | `28px` / `1.75rem` | `400` | `1.14` (`32px`) | `-0.015em` | Drawer headers, featured edition names, modal headings |
| **Lead Essay** | `Inter` | `16px` / `1rem` | `400` | `1.60` (`25.6px`) | `-0.005em` | House manifesto, craftsmanship provenance, editorial leads |
| **Body Copy** | `Inter` | `14px` / `0.875rem` | `400` | `1.60` (`22.4px`) | `0em` | Product notes, care instructions, checkout summaries |
| **Section Eyebrow** | `Inter` | `12px` / `0.75rem` | `600` | `1.33` (`16px`) | `0.12em` | Uppercase; centered category titles, accordion headers, form labels |
| **Micro Nav / Catalog Label** | `Inter` | `11px` / `0.6875rem` | `500` | `1.45` (`16px`) | `0.12em` | Uppercase; top nav links, packshot item titles, CTA button copy, footer links |
| **Catalog Serial / Price** | `JetBrains Mono` | `12px` / `0.75rem` | `400` | `1.40` (`16.8px`) | `0.04em` | `tabular-nums`; prices (`$2,450`), SKU codes (`AT-26-041`), edition counts |
| **Fine Legal / Stamp** | `JetBrains Mono` | `10px` / `0.625rem` | `400` | `1.40` (`14px`) | `0.10em` | Uppercase; archival stamps, keyboard hints, table header codes |

---

## 3. Spacing Cadence, Grid Measures & Geometry

### Spacing Scale (`8px` Base + `2px`/`4px` Fine Steps)
- `2px` (`xxxs`) · `4px` (`xxs`) · `8px` (`xs`) · `12px` (`sm`) · `16px` (`md`) · `24px` (`lg`) · `32px` (`xl`) · `40px` (`xxl`) · `68px` (`gutter`) · `80px` (`header`) · `120px`–`160px` (`editorial block break`).

### Signature Grid Measures (`1440px` Max Container)
1. **Header Strip (`80px` height)**: Full width up to `1440px`, `32px` horizontal padding (`16px` mobile), three-column split: left navigation cluster (`12px` horizontal link padding), dead-center wordmark, right utility cluster (Search `⌘K`, Bag count). No drop shadow; crisp `1px` bottom hairline in `var(--border)` when scrolled.
2. **Centered Editorial Feature Column (`max-w-[653px]`)**: Single `4:5` portrait campaign plate (`~653×817px` proportion) with `Cormorant Garamond` title and `.at-hairline-link` action centered `24px` beneath. Also constrains contact, client-appointment, and authentication forms so empty gallery margins frame every field.
3. **Three-Across Packshot Grid (`max-w-[1160px]` to `1440px`)**: Three columns on desktop (`gap-x-8` to `gap-x-[68px]` wide gallery gutter, `gap-y-12`), stepping to two columns on tablet (`768px`–`1023px`) and single column on narrow mobile (`< 640px`).
4. **Zero-Radius Law (`0px`)**: `--radius: 0px`, `--radius-btn: 0px`, `--radius-pill: 0px`. Never introduce rounded buttons, rounded thumbnails, circular swatch dots, or soft pills. Even colorway swatches are crisp `12px × 12px` square chips (`rounded-none`).

---

## 4. Surface, Border & Shadow Grammar

| Elevation Tier | Treatment | Assigned Surfaces |
| :--- | :--- | :--- |
| **Tier 0 — Gallery Floor** | Flat `var(--background)`, zero shadow, zero border | Main page canvas, editorial essays, campaign margins |
| **Tier 1 — Tonal Plinth** | Flat `var(--at-packshot)` (`#f8f7f5` / `#141413`), zero border, zero shadow | `4:5` packshot product tiles, variant swatches, skeleton loaders |
| **Tier 2 — Architectural Hairline** | `1px solid var(--border)` or `1px solid var(--at-underline)` bottom rule | Sticky header seam, underline form fields, accordion rows, data tables, footer |
| **Tier 3 — Silk Overlay** | `var(--popover)` + `1px solid var(--border)` + `--at-shadow-drawer` or `--at-shadow-plinth` | Slide-over shopping bag drawer (`-12px 0 36px rgba(10,10,10,0.10)`) and `⌘K` catalog palette (`0 12px 30px rgba(10,10,10,0.08)`) |

---

## 5. Card & Control Archetypes

1. **Packshot Tile (`LookbookPackshotGrid`)**:
   Zero internal padding on media (`4:5` aspect ratio over `var(--at-packshot)`), zero outer border, zero shadow. Beneath the plinth (`16px` top margin): optional micro-uppercase collection tag in `var(--at-highlight-ink)`, silhouette title (`11px` uppercase `Inter`), square colorway swatches (`12px × 12px`), and `JetBrains Mono` tabular price (`$1,850`).
2. **Primary Architectural CTA (`.at-btn-primary`)**:
   Solid `var(--primary)` fill (`#0a0a0a` light / `#f8f7f5` dark), `var(--primary-foreground)` label in `11px` uppercase `0.12em` tracking, `0px` corners, `12px 24px` padding (`min-h-[44px]` touch target).
3. **Outline Polarity CTA (`.at-btn-outline`)**:
   Transparent fill, `1px solid var(--at-underline)`, `0px` corners. On hover, inverts cleanly to solid `var(--primary)` fill with `var(--primary-foreground)` ink.
4. **Underline-Only Form Field (`.at-input-underline`)**:
   Zero background fill, zero left/right/top borders, `1px solid var(--at-border-strong)` bottom hairline strengthening to `var(--at-underline)` on focus; bold `11px` uppercase label `4px` above; `40px` vertical stack spacing between successive fields.
5. **Disclosure Accordion Row (`.at-accordion-body`)**:
   Full-width row bounded by `1px solid var(--border)`, `11px` uppercase heading on left, `Plus`/`Minus` icon (`14px`) on right, animating smoothly via CSS `grid-template-rows: 0fr -> 1fr`.

---

## 6. Do & Don't Guardrails

### Do
- Keep every corner strictly `0px` (`rounded-none`) across buttons, packshot tiles, inputs, badges, drawers, and color swatches.
- Let `4:5` photography on `#f8f7f5` (light) / `#141413` (dark) plinths carry color and form while chrome stays monochrome.
- Contrast large `Cormorant Garamond` serif display titles against `11px` uppercase `0.12em`-tracked `Inter` labels.
- Use underline-only inputs (`.at-input-underline`) and `1px` hairlines for forms, filters, and disclosure sections.
- Reserve `#8a7967` (`--highlight`) for large accents, icons, borders, and active indicators, and `#6d5e4e` (`--at-highlight-ink`) for small bronze copy.

### Don't
- Do not add `rounded-sm` through `rounded-full` anywhere—pills and curved cards violate Atelier's sharp geometry contract.
- Do not put borders or drop shadows around packshot product tiles; tonal contrast against `#ffffff` / `#0a0a0a` separates the tile.
- Do not apply decorative multi-stop gradients or glowing neon accents.
- Do not crowd sections—maintain `80px`–`120px` vertical editorial breaks between campaign chapters.
- Do not mix third-party trademarks or borrowed brand names into copy, fixtures, or demo data.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Atelier — Luxury Gallery** strict 0px sharp corners (`--duration-fast: 180ms`, `--disabled-opacity: 0.42`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0a0a0a` | `#f8f7f5` | Primary series & lead KPI trend |
| `--chart-2` | `#8a7967` | `#b8a692` | Secondary comparison series |
| `--chart-3` | `#4b5563` | `#9ca3af` | Positive / throughput / cohort series |
| `--chart-4` | `#2d5a3d` | `#7db892` | Warning / threshold / delta series |
| `--chart-5` | `#9e2a2b` | `#e07a7b` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(10, 10, 10, 0.10)` | `rgba(248, 247, 245, 0.12)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#6e6c68` | `#a6a29a` | Tabular tick labels & legend captions |
