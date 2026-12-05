# DESIGN.md — Haven — Hospitality & Stays Design System (v2.2.0)

## 1. Visual Thesis & Hospitality Marketplace Identity

**Haven — Hospitality & Stays** is a warm, photography-led consumer marketplace system designed for vacation homes, curated retreats, and local guide experiences. Rather than competing with architectural and destination photography through heavy dark chrome or oversized SaaS display typography, Haven steps back onto a pure white floor with crisp warm-grey utility layers, restrained single-tier shadows, soft `14px` stay cards, generous pill search geometry, and a single disciplined coral-rose conversion accent.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light` — Default)**: Pure white `#ffffff` canvas paired with warm light-grey `#f7f7f7` filter bands and `#f2f2f2` circular controls, `#ebebeb` / `#dddddd` structural hairlines, charcoal `#222222` primary ink, `#3f3f3f` long-form review copy, `#6a6a6a` secondary metadata, a single `#e63956` coral-rose primary accent (hover `#cc2945`) with `#ffffff` ink, and deep dusk `#1f2937` highlights for selected dates, active pills, and host spotlight bands.
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Engineered evening travel palette pairing `#0f1115` deep obsidian-slate canvas (`#0b0d11` app floor) with `#181b22` stay cards, `#222631` popovers, warm porcelain `#f5f5f7` ink, `#9ca3af` muted metadata, `rgba(245, 245, 247, 0.14)` hairlines, and luminous `#ff5470` coral-rose CTAs (`#0f1115` ink for `6.08:1` AA contrast).
- **Photography-First Restraint**: Most viewports remain 90% clean canvas + charcoal ink + photography, punctuated by one or two coral-rose conversion moments (the global search orb, the Reserve button, or a saved wishlist heart). Star ratings stay in neutral charcoal ink (`#222222` / `#f5f5f7`) rather than yellow so photography carries the color narrative.
- **Soft Human Geometry**: Stay cards clip photos cleanly at `14px` (`0.875rem`), primary rectangular CTAs and inputs round to `8px` (`0.5rem`), featured showcase panels round to `20px` (`1.25rem`), and the signature global search bar, search orb, wishlist circles, and status chips round to full pills (`9999px`).

---

## 2. Empirical Palette Matrix & Verified WCAG 2.2 Contrast Ratios

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Haven Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--hv-bg` | `#ffffff` | Primary marketplace canvas & footer floor | `--foreground` `#222222` (**15.91:1 AAA**) |
| `--app-bg` / `--surface` | `--hv-surface` | `#f7f7f7` | Filter bands, date-range lozenges, recessed panels | `--foreground` `#222222` (**14.85:1 AAA**) |
| `--secondary` / `--muted` | `--hv-surface-strong` | `#f2f2f2` | Circular utility buttons, hover states, soft chips | `--foreground` `#222222` (**14.21:1 AAA**) |
| `--card` / `--popover` | `--hv-bg` | `#ffffff` | Stay cards, reservation rail, search popovers | `--card-foreground` `#222222` (**15.91:1 AAA**) |
| `--foreground` | `--hv-ink` | `#222222` | Headlines, stay locations, prices, ink star ratings | On `#ffffff` (**15.91:1 AAA**) |
| `--hv-body-secondary` | `--hv-body-secondary` | `#3f3f3f` | Long-form stay descriptions, host bios, guest reviews | On `#ffffff` (**10.53:1 AAA**) |
| `--muted-foreground` | `--hv-muted` | `#6a6a6a` | Dates, bed counts, inactive nav tabs, fee footnotes | On `#ffffff` (**5.41:1 AA**), on `#f7f7f7` (**5.05:1 AA**) |
| `--primary` / `--accent` | `--hv-coral` | `#e63956` | Reserve CTAs (`48px`), global search orb, filled hearts | `--primary-foreground` `#ffffff` (**4.13:1 AA** Large/Bold & UI; hover `#cc2945` **5.29:1 AA** normal) |
| `--hv-coral-hover` | `--hv-coral-hover` | `#cc2945` | Hover & pointer-down state for coral CTAs | With `#ffffff` ink (**5.29:1 AA**) |
| `--hv-coral-text` | `--saved-foreground` | `#c42742` | Small inline accent links & saved status badge text | On `#ffffff` (**5.65:1 AA**) |
| `--highlight` | `--hv-dusk` | `#1f2937` | Deep dusk selected dates, active pills, host spotlight bands | `--highlight-foreground` `#ffffff` (**14.68:1 AAA**) |
| `--destructive` | `--hv-danger` | `#c13515` | Validation errors, booking conflicts, cancellation alerts | `--destructive-foreground` `#ffffff` (**5.54:1 AA**) |
| `--success` | `--hv-teal` | `#0f766e` | Instant Book verification & confirmed reservation text | On `#ffffff` (**5.47:1 AA**) |
| `--warning` | `--hv-amber` | `#b45309` | Limited seasonal dates & flexible check-in alerts | On `#ffffff` (**5.02:1 AA**) |
| `--border` / `--input` | `--hv-hairline` | `#dddddd` | Pill search dividers, form borders, reservation rail strokes | Focus transitions cleanly to `var(--focus-ring)` |
| `--hv-hairline-soft` | `--hv-hairline-soft` | `#ebebeb` | Editorial section dividers, header & footer separators | Subtle calm structure without visual clutter |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#0f1115` | Evening hospitality canvas | `--foreground` `#f5f5f7` (**17.35:1 AAA**) |
| `--app-bg` | `#0b0d11` | Recessed host console floor | `--foreground` `#f5f5f7` (**18.20:1 AAA**) |
| `--surface` / `--card` | `#181b22` | Elevated dark stay cards & filter bar | `--foreground` `#f5f5f7` (**15.83:1 AAA**) |
| `--popover` / `--secondary` | `#222631` | Command palette, date popovers, utility circles | `--foreground` `#f5f5f7` (**13.88:1 AAA**) |
| `--foreground` | `#f5f5f7` | Primary warm-white titles, prices, and ink stars | On `#0f1115` (**17.35:1 AAA**) |
| `--hv-body-secondary` | `#d1d5db` | Long-form descriptions & guest review excerpts | On `#181b22` (**11.69:1 AAA**) |
| `--muted-foreground` | `#9ca3af` | Dates, capacity specs, inactive tabs, axis ticks | On `#0f1115` (**7.44:1 AAA**), on `#181b22` (**6.79:1 AA**) |
| `--primary` / `--accent` | `#ff5470` | Dark-mode coral CTAs, search orb, focus rings | `--primary-foreground` `#0f1115` (**6.08:1 AA**) |
| `--hv-coral-text` | `#ff6b84` | Inline coral accents & saved pill labels | On `#0f1115` (**6.92:1 AA**), on `#181b22` (**6.31:1 AA**) |
| `--highlight` | `#f5f5f7` | Active dark-mode date circles & filter chips | `--highlight-foreground` `#0f1115` (**17.35:1 AAA**) |
| `--success` | `#2dd4bf` | Confirmed bookings & verified host badges | On `#181b22` (**9.26:1 AAA**) |
| `--warning` | `#fbbf24` | High-demand date warnings | On `#181b22` (**10.32:1 AAA**) |
| `--destructive` | `#fb7185` | Booking validation & cancellation alerts | `--destructive-foreground` `#0f1115` (**7.02:1 AAA**) |
| `--border` | `rgba(245, 245, 247, 0.14)` | Crisp dark structural hairlines | Clean elevation separation without glow |

> **Zero Hardcoded Hex Rule**: Bind every JSX component exclusively to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`) so Light and Dark modes flip with 100% accuracy.

---

## 3. Typography Scale & Ratios

Load `Plus Jakarta Sans` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (px / rem) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Rating Display (Peak Trust)** | `JetBrains Mono` | `56px` → `64px` (`3.5rem`–`4rem`) | `700` | `-0.03em` / `1.08` | `font-mono text-[56px] sm:text-[64px] font-bold tabular-nums tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Marketplace H1** | `Plus Jakarta Sans` | `24px` → `28px` (`1.5rem`–`1.75rem`) | `700` | `-0.02em` / `1.30` | `font-sans text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] leading-[1.3] text-[var(--foreground)]` |
| **Listing Detail H1** | `Plus Jakarta Sans` | `22px` → `26px` (`1.375rem`–`1.625rem`) | `600` | `-0.02em` / `1.22` | `font-sans text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.22] text-[var(--foreground)]` |
| **Section H2** | `Plus Jakarta Sans` | `20px` → `22px` (`1.25rem`–`1.375rem`) | `600` | `-0.015em` / `1.25` | `font-sans text-[20px] sm:text-[22px] font-semibold tracking-[-0.015em] leading-[1.25] text-[var(--foreground)]` |
| **Stay Card Location Title** | `Plus Jakarta Sans` | `15px` → `16px` (`0.9375rem`–`1rem`) | `600` | `-0.01em` / `1.30` | `font-sans text-[15px] font-semibold tracking-[-0.01em] leading-snug text-[var(--foreground)]` |
| **Body Narrative (Detail)** | `Plus Jakarta Sans` | `15px` → `16px` (`0.9375rem`–`1rem`) | `400` | `0em` / `1.50` | `text-[15px] sm:text-[16px] leading-[1.5] text-[var(--hv-body-secondary)]` |
| **Card Metadata / Dates** | `Plus Jakarta Sans` | `13px` → `14px` (`0.8125rem`–`0.875rem`) | `400` | `0em` / `1.43` | `text-[13px] sm:text-[14px] leading-[1.43] text-[var(--muted-foreground)]` |
| **Nightly Rate & Totals** | `JetBrains Mono` | `14px` → `18px` (`0.875rem`–`1.125rem`) | `700` | `-0.02em` / `1.25` | `font-mono text-[14px] sm:text-[18px] font-bold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Search Segment Label** | `Plus Jakarta Sans` | `11px` → `12px` (`0.6875rem`–`0.75rem`) | `600` | `0em` / `1.25` | `text-[11px] font-semibold text-[var(--foreground)]` |
| **Badge / Eyebrow Tag** | `JetBrains Mono` | `10px` → `11px` (`0.625rem`–`0.6875rem`) | `600` | `+0.06em` / `1.20` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]` |

- **Sentence-Case Voice**: Keep all headlines, card titles, and CTA buttons in warm sentence case; restrict uppercase strictly to micro-badges (`NEW`) and section eyebrows (`POPULAR DESTINATIONS`).
- **Tabular Numeric Alignment**: Enforce `font-mono tabular-nums` on every nightly rate (`$248`), fee breakdown (`$65 cleaning`), total-with-taxes toggle (`$906 total`), rating (`4.94`), and guest stepper (`2 guests`).

---

## 4. Surface, Border, Spacing & Shadow Grammar

### Spacing Cadence (4px Base Grid)
- **Micro & Card Inner Steps**: `2px` (`xxs`), `4px` (`xs`), `8px` (`sm`), `12px` (`md` — gap between 14px photo plate and metadata stack).
- **Grid Gutters & Padding**: `16px` (`base` — grid gap between stay cards on mobile/tablet, compact panel padding), `24px` (`lg` — sticky reservation rail & host profile card padding, desktop grid gap), `32px` (`xl` — desktop container gutters), `64px` (`section` — vertical separation between marketplace bands).
- **Container Max Widths**: `1280px` centered for marketplace discovery and footer; `1080px` centered for stay detail editorial reading and reservation rail; `1440px` for split-map or host pricing consoles.

### Border & Radius Hierarchy
- `8px` (`0.5rem`, `--radius-btn`): Primary rectangular buttons (`Reserve`, `Continue`), form inputs, secondary outline controls, command rows.
- `14px` (`0.875rem`, `--radius`): Canonical **stay cards**, photo plates, reservation summary rails, host cards, popovers, and modal frames.
- `20px` (`1.25rem`, `--radius-lg`): Large retreat spotlight banners and deep-dusk host callout bands.
- `9999px` (`--radius-pill`): Global pill search bar (`.hv-search-pill`), coral search orb, wishlist heart circle, category toggle chips, date-picker selected day circles, and `"Guest favorite"` badges.

### Restrained Elevation Formulas
Haven keeps 95% of surfaces flat on the white canvas, deploying subtle shadows strictly where depth clarifies interactivity:
1. **Flat Baseline**: Canvas, category ribbon, editorial detail bands, footer (`box-shadow: none`, separated by `1px solid var(--hv-hairline-soft)`).
2. **Pill Rest (`--hv-shadow-pill`)**: `0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.08)` — applied to the global pill search bar and `⌘K` button.
3. **Card / Rail Elevation (`--hv-shadow-card`)**: `0 0 0 1px rgba(0, 0, 0, 0.02), 0 4px 14px rgba(0, 0, 0, 0.08)` — applied to sticky reservation summary rails and hovered cards.
4. **Popover / Float (`--hv-shadow-float`)**: `0 0 0 1px rgba(0, 0, 0, 0.03), 0 8px 24px rgba(0, 0, 0, 0.12)` — applied to `"Guest favorite"` photo pills, open search popovers, command palette, and active search bar focus.

---

## 5. Six Canonical Hospitality Card Archetypes

1. **Photo-First Stay Card (`templates/StayListingCard.tsx`)**:
   `aspect-[4/3]` or `aspect-square` photo clipped to `14px` (`--radius`), pagination gallery dots, floating `"Guest favorite"` white/dark-card pill top-left, copy + coral heart circle top-right over `var(--hv-overlay-scrim)`, and 4 tight metadata lines below (Location + ink star rating, Stay title + host, Dates + guests/beds, Nightly or total-with-taxes price).
2. **Global Pill Search Bar (`templates/PillSearchBar.tsx`)**:
   Full-pill white/card bar (`--hv-shadow-pill`) divided by vertical `1px` hairlines into `Where` / `When` / `Who` segments and terminated by the circular coral-rose search orb (`44px`–`48px` touch target).
3. **Sticky Reservation Summary Rail**:
   `14px` rounded card (`p-6 border border-[var(--border)] bg-[var(--card)] shadow-[var(--hv-shadow-card)]`) pairing bold nightly rate (`font-mono text-xl tabular-nums`), check-in/out + guest selector box (`8px` radius), full-width coral `Reserve` CTA (`h-12`), `"You won't be charged yet"` note, and itemized fee stack (`3 nights`, `Cleaning fee`, `Local hospitality taxes`, bold `Total`).
4. **Peak Trust Rating Display Card**:
   Centered `64px` bold `tabular-nums` rating figure (`4.94`) flanked by subtle laurel SVG paths, `"Guest favorite"` summary caption, and a 6-column sub-score hairline bar (Cleanliness, Accuracy, Check-in, Communication, Location, Value).
5. **Host Identity & Verification Card**:
   `14px` card (`p-6 bg-[var(--surface)] border border-[var(--hv-hairline-soft)]`) displaying circular host avatar (`64px`), verified shield badge (`ShieldCheck`), review count, hosting tenure, response time (`< 1 hr`), and secondary outlined `"Message host"` button.
6. **Deep Dusk Spotlight Band**:
   Polarity-flipped `20px` rounded card (`bg-[var(--hv-dusk)] text-[var(--hv-dusk-foreground)] p-6 sm:p-8`) breaking up long white marketplace scrolls for Host Onboarding, Seasonal Retreat Collections, or Featured Membership Tiers, paired with either a coral CTA or crisp white secondary pill.

---

## 6. Do / Don't Guardrails

### Do
- Keep 90% of the marketplace viewport calm white canvas (`#ffffff` / `#0f1115`) and warm charcoal ink (`#222222` / `#f5f5f7`), letting photography and a single coral-rose accent carry conversion.
- Pair the global pill search bar and category ribbon with a live `"Display total with taxes"` toggle so travelers inspect transparent all-in stay pricing in one click.
- Use `font-mono tabular-nums` on every nightly price, tax breakdown, guest counter, and rating figure.
- Maintain `>= 44px` touch targets on the search orb, primary Reserve CTA, and mobile filter triggers.

### Don't
- **NEVER** render yellow/gold star ratings on stay cards—keep star icons crisp charcoal ink (`var(--foreground)`).
- **NEVER** apply `rounded-3xl`, `shadow-2xl`, `bg-zinc-950`, `bg-neutral-950`, or purple/indigo/fuchsia gradients (`lint.json` enforces zero tolerance).
- **NEVER** stack heavy borders or thick drop shadows around every stay card in a browse grid—the photo plate carries the boundary cleanly at `14px`.
- **NEVER** place hardcoded `#hex` values in TSX templates or omit dark mode parity (`[data-theme="dark"]` / `.dark`).
- **NEVER** include third-party travel, hospitality, mobility, or tech trademarks anywhere in templates, copy, or assets.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Haven — Hospitality & Stays** full-pill actions paired with `var(--radius)` (`0.875rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#e63956` | `#ff5470` | Primary series & lead KPI trend |
| `--chart-2` | `#1f2937` | `#93c5fd` | Secondary comparison series |
| `--chart-3` | `#0f766e` | `#2dd4bf` | Positive / throughput / cohort series |
| `--chart-4` | `#d97706` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#7c3aed` | `#c4b5fd` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(34, 34, 34, 0.08)` | `rgba(245, 245, 247, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#6a6a6a` | `#9ca3af` | Tabular tick labels & legend captions |
