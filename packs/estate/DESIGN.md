# DESIGN.md — Estate — Real Estate & Property Design System (v2.2.0)

## 1. Visual Thesis & Empirical Marketplace Identity

**Estate — Real Estate & Property** delivers a bright, high-trust residential property marketplace aesthetic grounded in an eight-page multi-site real-estate audit (four pages across a national residential portal and four pages across a modern property brokerage platform).

- **Light Mode (`:root`, `[data-theme="light"]`, `.light` — Default)**: Crisp pure white (`#ffffff`) listing canvases paired with warm alabaster (`#f7f7f7` / `#f2f2f2`) filter pills and secondary surfaces, deep charcoal ink (`#222222`), slate-charcoal body copy (`#53535f` / `#6c6c6c`), and crisp `#dddddd` hairlines. Focal search modules and affordability summaries anchor onto twilight navy (`#1e2340`) paired with electric mint-teal CTAs (`#00deb6` with `#1e2340` ink), soft mint verification chips (`#a9ede1`), inline teal neighborhood links (`#11828d`), and coral wishlist hearts (`#ff385c`).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Because legacy property portals frequently ignore dark color schemes, Estate provides an engineered twilight dark theme pairing midnight slate canvases (`#0f1219` / `#0b0e14`) with elevated `#181d29` listing cards, `#202736` popovers, porcelain `#f8fafc` typography, `#94a3b8` muted specs, and luminous `#00deb6` mint / `#ff385c` coral focal highlights.
- **Rounded Architectural Clarity**: Audited surfaces balance soft `12px` (`0.75rem`) listing cards, `8px` (`0.5rem`) action buttons, `20px` (`1.25rem`) twilight hero hubs, and `9999px` pill search bars lifted by restrained ambient shadows (`--es-shadow-card`, `--es-shadow-pill`) rather than heavy glossy glassmorphism.
- **Financial Precision**: `Inter` governs scannable headlines and architectural narratives (`32px`–`48px` display scale with `0px` horizontal overflow down to `390px`), while `JetBrains Mono` with `tabular-nums` locks prices, leases, square footage, bed/bath counts, and mortgage amortization figures into clean columns.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--es-bg` | `#ffffff` | Primary listing canvas & page backdrop | `--foreground` `#222222` (**15.9:1 AAA**) |
| `--app-bg` / `--surface` | `--es-surface` | `#f7f7f7` | Pill search containers, filter strips, footer summaries | `--foreground` `#222222` (**14.8:1 AAA**) |
| `--secondary` / `--muted` | `--es-surface-muted` | `#f2f2f2` | Recessed badges, inactive toggles, metric strips | `--foreground` `#222222` (**14.1:1 AAA**) |
| `--card` / `--popover` | `--es-bg` | `#ffffff` | Elevated property cards, command dialogs, drawers | `--card-foreground` `#222222` (**15.9:1 AAA**) |
| `--es-navy-hero` | `--highlight` | `#1e2340` | Twilight hero search hub, active mode pill, mortgage readout card | `--es-hero-foreground` `#ffffff` (**14.5:1 AAA**), `--primary` `#00deb6` (**10.6:1 AAA**) |
| `--foreground` | `--es-ink` | `#222222` | Property titles, headings, bold price figures | On `#ffffff` (**15.9:1 AAA**) |
| `--es-body-secondary` | `--es-body-secondary` | `#53535f` | Editorial descriptions, neighborhood notes | On `#ffffff` (**7.6:1 AAA**) |
| `--muted-foreground` | `--es-muted` | `#6c6c6c` | Street addresses, sq-ft specs, bed/bath captions | On `#ffffff` (**5.25:1 AA**), on `#f7f7f7` (**4.9:1 AA**) |
| `--primary` / `--accent` | `--es-mint` | `#00deb6` | Primary search & CTA buttons, focus rings, P&I bar | `--primary-foreground` `#1e2340` (**10.6:1 AAA** — NEVER white ink) |
| `--es-mint-soft` | `--es-mint-soft` | `#a9ede1` | AI home-search chips & verified listing badges | Pair with `#1e2340` ink (**11.8:1 AAA**) |
| `--es-teal-link` | `--es-teal-link` | `#11828d` | Inline neighborhood, school, & mortgage guide links | On `#ffffff` (**4.67:1 AA**) |
| `--es-coral` | `--es-coral` | `#ff385c` | Filled wishlist hearts, Tax+HOA breakdown bar, hot tags | Icon/graphic accent (`3.6:1` non-text UI); use `--saved-foreground` `#da1249` for text |
| `--destructive` | `--es-danger` | `#da1249` | Validation errors, map load alerts, danger zone | `--destructive-foreground` `#ffffff` (**5.3:1 AA**) |
| `--warning` | — | `#b45309` | Pending inspection / price-drop status text | On `#ffffff` (**5.0:1 AA**) and `--warning-wash` (**4.55:1 AA**) |
| `--success` | — | `#0f766e` | Verified / available listing badge ink | On `#ffffff` (**5.4:1 AA**) and `--success-wash` (**4.7:1 AA**) |
| `--border` / `--input` | `--es-border` | `#dddddd` | Crisp `1px` borders on cards, pills, and inputs | Transitions to `var(--focus-ring)` `#00deb6` on focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#0f1219` | Twilight dark portal canvas | `--foreground` `#f8fafc` (**17.9:1 AAA**) |
| `--app-bg` | `#0b0e14` | Recessed dark workspace backdrop | `--foreground` `#f8fafc` (**18.7:1 AAA**) |
| `--surface` / `--card` | `#181d29` | Elevated dark listing cards & filter strips | `--foreground` `#f8fafc` (**16.1:1 AAA**) |
| `--popover` / `--secondary` | `#202736` | Command palette, dropdowns, inactive controls | `--foreground` `#f8fafc` (**14.2:1 AAA**) |
| `--es-navy-hero` | `#1e2340` | Twilight affordability banner & hero search card | `--es-hero-foreground` `#f8fafc` (**14.0:1 AAA**), `--primary` `#00deb6` (**10.6:1 AAA**) |
| `--foreground` | `#f8fafc` | Primary porcelain titles & bold pricing | On `#0f1219` (**17.9:1 AAA**) |
| `--muted-foreground` | `#94a3b8` | Addresses, specs, axis ticks, secondary labels | On `#0f1219` (**7.6:1 AAA**), on `#181d29` (**6.8:1 AA**) |
| `--primary` / `--accent` | `#00deb6` | Mint CTAs, active tabs, keyboard focus rings | `--primary-foreground` `#0f1219` (**12.4:1 AAA**) |
| `--es-teal-link` | `#2dd4bf` | Inline dark-mode links & helper actions | On `#0f1219` (**11.2:1 AAA**) |
| `--destructive` | `#fb7185` | Validation errors & destructive alerts | `--destructive-foreground` `#0f1219` (**7.2:1 AAA**) |
| `--warning` | `#fbbf24` | Pending status & price-change warnings | On `#181d29` (**10.9:1 AAA**) |
| `--border` | `rgba(248, 250, 252, 0.14)` | Subtle dark structural hairlines | Clean card separation without harsh contrast |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Real-Estate Series Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#00deb6` | `#00deb6` | Principal & Interest (P&I) share / neighborhood valuation index |
| `--chart-2` | `#ff385c` | `#ff385c` | Property tax & HOA estimate / saved-home demand velocity |
| `--chart-3` | `#1e2340` | `#93c5fd` | Metro benchmark median price / inventory supply |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Average days on market (DOM) / pending escrows |
| `--chart-5` | `#da1249` | `#fb7185` | Price reductions / expired listings |

> **Zero Hardcoded Hex Rule**: Bind every React UI surface, foreground, border, icon accent, and chart series directly to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--es-navy-hero)`, `var(--es-coral)`) without `#hex` fallbacks inside `var(...)` so Light ↔ Dark switching is 100% seamless.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Portal Display H1** | `Inter` | `32px` → `40px` → `48px` | `600`–`700` | `-0.025em` / `1.12` | `font-sans text-[32px] sm:text-[40px] lg:text-[48px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `24px` → `32px` | `600` | `-0.02em` / `1.20` | `font-sans text-[24px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **App Workspace H1** | `Inter` | `20px` → `26px` | `600` | `-0.015em` / `1.25` | `font-sans text-[20px] sm:text-[26px] font-semibold tracking-[-0.015em] leading-[1.25] text-[var(--foreground)]` |
| **Listing Card Title** | `Inter` | `14px` → `18px` | `600` | `-0.01em` / `1.35` | `font-sans text-[15px] sm:text-[17px] font-semibold tracking-[-0.01em] leading-snug text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.55` | `text-[15px] sm:text-[16px] leading-[1.55] text-[var(--es-body-secondary)]` |
| **Body Compact / Meta** | `Inter` | `12px` → `14px` | `400` | `0em` / `1.50` | `text-[13px] leading-relaxed text-[var(--muted-foreground)]` |
| **Hero Monthly Readout** | `JetBrains Mono` | `28px` → `34px` | `700` | `-0.03em` / `1.10` | `font-mono text-[28px] sm:text-[34px] font-bold tabular-nums tracking-[-0.03em] text-[var(--primary)]` |
| **Listing Price** | `JetBrains Mono` | `15px` → `20px` | `700` | `-0.02em` / `1.20` | `font-mono text-[16px] sm:text-[19px] font-bold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Specs / Beds / APR** | `JetBrains Mono` | `11px` → `12px` | `500` | `0em` / `1.35` | `font-mono text-[11.5px] font-medium tabular-nums text-[var(--muted-foreground)]` |
| **Eyebrow / Status Pill** | `JetBrains Mono` | `10px` → `11px` | `600` | `+0.08em` / `1.20` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing / Portal Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Full-Width Map & Brokerage Console**: `mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8`
- **Listing Discovery Grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5` (each card `.es-listing-card`)
- **Split Map + Listings Workspace**: `grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-6`
- **Radius Policy (`--radius: 0.75rem`)**:
  - `8px` (`0.5rem`, `rounded-[var(--radius-btn)]`): Primary CTA buttons, down-payment presets, text inputs, command items.
  - `12px` (`0.75rem`, `rounded-[var(--radius)]`): Property listing cards, mortgage estimator card, data tables, modals, and drawers.
  - `20px` (`1.25rem`, `rounded-[var(--radius-hero)]`): Twilight `#1e2340` hero search containers and editorial spotlight banners.
  - `9999px` (`rounded-full`): Floating pill search bars (`.es-search-pill`), `All`/`Buy`/`Rent` mode switches, status badges, and heart icon buttons.
  - **Hard Cap**: Never use `rounded-3xl` on listing cards or application panels (blocked by `lint.json`).
- **Elevation Hierarchy**:
  1. **Base Portal Canvas**: `bg-[var(--background)]` (flat, zero shadow)
  2. **Recessed Surface / Filter Strip**: `bg-[var(--surface)] border border-[var(--border)]`
  3. **Floating Pill Search Bar (`.es-search-pill`)**: `shadow-[var(--es-shadow-pill)]` (`0 3px 12px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)`)
  4. **Property Card & Estimator (`.es-listing-card`)**: `shadow-[var(--es-shadow-card)]` (`0 0 0 1px rgba(0,0,0,0.02), 0 8px 24px rgba(0,0,0,0.10)`)
  5. **Twilight Search Hub**: `bg-[var(--es-navy-hero)] text-[var(--es-hero-foreground)] rounded-[var(--radius-hero)] shadow-[var(--es-shadow-card)]`
- **Z-Index Scale**:
  - `z-0`: Twilight hero backdrop & architectural cover photography
  - `z-10`: Foreground listing grids, card photo badges, & interactive controls
  - `z-20`: Sticky filter bar & split-map pin popovers
  - `z-30`: Sticky portal header (`h-14`)
  - `z-40`: Slide-over property detail drawers & sticky viewing request footer
  - `z-50`: Modal dialogs, mobile drawer, `⌘K` neighborhood command palette, & toast notifications
  - `z-[100]`: Skip-to-content keyboard link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons
- **Primary Mint CTA**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-94 active:scale-[0.985] transition-all cursor-pointer`
- **Twilight Navy Secondary**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--es-navy-hero)] px-4 py-2.5 text-sm font-semibold text-[var(--es-hero-foreground)] hover:opacity-92 transition-opacity cursor-pointer`
- **Outline Surface Control**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors cursor-pointer`
- **Pill Mode Tab (Active / Inactive)**:
  - Active: `rounded-full bg-[var(--highlight)] px-3.5 py-1.5 text-xs font-semibold text-[var(--background)]`
  - Inactive: `rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]`
- **Destructive Action**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--destructive)] px-4 py-2 text-xs font-semibold text-[var(--destructive-foreground)] hover:opacity-90 cursor-pointer`

### Cards, Inputs & Badges
- **Property Listing Card**: `es-listing-card overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)]`
- **Twilight Affordability Banner**: `rounded-[var(--radius)] bg-[var(--es-navy-hero)] text-[var(--es-hero-foreground)] p-4 sm:p-5`
- **Floating Search Pill**: `es-search-pill flex flex-wrap items-center gap-2 px-4 py-2 text-xs text-[var(--foreground)]`
- **Text / Number / Select Field**: `w-full rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none`
- **Validation Error Field**: `border-[var(--destructive)] bg-[var(--destructive-wash)]` paired with `font-mono text-[11px] text-[var(--destructive)]`
- **Status Pills**: Use `StatusBadge` (`success`, `warning`, `error`, `saved`, `neutral`) from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** render white text directly over `#00deb6` mint fills—always pair mint with `var(--primary-foreground)` (`#1e2340` light / `#0f1219` dark).
- **NEVER** use `rounded-3xl`, `shadow-2xl`, `bg-zinc-950`, `bg-neutral-950`, or purple/indigo/fuchsia gradients (`lint.json` fails immediately).
- **NEVER** render prices, monthly estimates, APR rates, or square footage without `font-mono tabular-nums`.
- **NEVER** hardcode light `#ffffff` or `#222222` utilities inside shared shells, cards, modals, or charts—always bind to semantic CSS custom properties.
- **NEVER** include third-party real-estate, hospitality, or SaaS trademarks anywhere in templates, copy, or image prompts.
