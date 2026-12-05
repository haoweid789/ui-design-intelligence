# DESIGN.md — Arcade — Creator Commerce Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Arcade — Creator Commerce** pairs **print-inspired warm paper neo-brutalism** with **high-saturation pop-art commerce signals** engineered for independent creator storefronts, digital download marketplaces, and transparent payout ledgers.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Crisp pure white (`#ffffff`) editorial storefront bands alternated with warm archival paper (`#f4f4f0`) product cards, toolbars, and workspaces, locked together by unapologetic `2px solid #000000` ink borders and hard zero-blur `4px 4px 0 #000000` offset shadows. High-energy focal accents pop in bubblegum pink (`#ff90e8`), sunshine yellow (`#ffc900`), acid highlighter (`#f1f333`), mint teal (`#23a094`), and crimson alert (`#dc341e`)—always paired with solid `#000000` ink on bright fills for effortless AAA contrast.
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Deep warm charcoal (`#141413`) storefront canvases and `#0e0e0d` workspace shells with elevated `#1f1f1d` dark-paper cards, `#f4f4f0` paper-white ink and `2px` borders, and unmistakable `#ff90e8` bubblegum-pink hard offset shadows (`4px 4px 0 #ff90e8`). Pop swatches (`#ff90e8`, `#ffc900`, `#f1f333`, `#34d399`) retain their `#000000` foreground ink so buttons and payout headers pop identically across themes.
- **Tactile Print + Monospace Precision**: Giant lightweight `Inter` display headlines (`400` weight, `-0.4px` tracking, OpenType `"ss04", "ss11"` stylistic alternates) and oversized `192px` weight `500` creator earnings counters contrast sharply with `Space Mono` `tabular-nums` prices, sales tallies, creator `@handles`, and 90%/10% fee breakdowns.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

All ratios below are mathematically verified against WCAG 2.2 relative luminance thresholds (`>= 4.5:1` AA body, `>= 7.0:1` AAA body, `>= 3.0:1` large display/UI).

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role & Approved Usage | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--ar-bg` | `#ffffff` | Primary storefront hero, ledger table body, & marketing canvas | `--foreground` `#000000` (`21.00:1` AAA) |
| `--app-bg` | `--ar-surface` | `#f4f4f0` | Warm paper outer application shell backdrop | `--foreground` `#000000` (`19.05:1` AAA) |
| `--surface` / `--card` | `--ar-surface` | `#f4f4f0` | Product cards, filter toolbars, sidebars, & footer panels | `--card-foreground` `#000000` (`19.05:1` AAA) |
| `--popover` | `--ar-bg` | `#ffffff` | `⌘K` command palette, modals, & slide-over panels | `--popover-foreground` `#000000` (`21.00:1` AAA) |
| `--foreground` | `--ar-ink` | `#000000` | Display headings, product titles, primary borders, & body copy | On `#ffffff` (`21.00:1` AAA), on `#f4f4f0` (`19.05:1` AAA) |
| `--muted-foreground` | `--ar-muted` | `#4a4a47` | Creator `@handles`, sales counts, table headers, & helper copy | On `#ffffff` (`8.89:1` AAA), on `#f4f4f0` (`8.06:1` AAA) |
| `--primary` / `--accent` | `--ar-pink` | `#ff90e8` | Primary CTA fills, active category pills, & featured headers | `--primary-foreground` `#000000` (`10.41:1` AAA) |
| `--highlight` / `--warning` | `--ar-yellow` | `#ffc900` | Payout balance header, cart badge, pending tags, & hover fills | `--highlight-foreground` `#000000` (`13.61:1` AAA) |
| `--ar-acid` | `--ar-acid` | `#f1f333` | Promotional drops, audio product swatches, & announcement strips | `#000000` ink (`17.61:1` AAA) |
| `--success` | `--ar-mint` | `#23a094` | `In Bag` button confirmation, `Paid Out` status badges | `--success-foreground` `#000000` (`6.53:1` AA; never white ink) |
| `--destructive` | `--ar-crimson` | `#dc341e` | Payout holds, refund badges, danger CTAs, & validation errors | `--destructive-foreground` `#ffffff` (`4.61:1` AA) |
| `--border` / `--input` | `--ar-ink` | `#000000` | Signature `2px solid` structural outlines & form input frames | High-contrast graphic boundary (`21.00:1` against `#ffffff`) |
| `--ar-shadow-ink` | `--ar-shadow-ink` | `#000000` | Zero-blur hard offset shadows (`4px 4px 0`, `2px 2px 0`) | Crisp physical cardstock depth |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role & Approved Usage | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#141413` | Charcoal ink dark storefront canvas | `--foreground` `#f4f4f0` (`16.72:1` AAA) |
| `--app-bg` | `#0e0e0d` | Deep carbon workspace backdrop | `--foreground` `#f4f4f0` (`17.80:1` AAA) |
| `--surface` / `--card` | `#1f1f1d` | Elevated dark-paper product cards, toolbars, & ledger footer | `--foreground` `#f4f4f0` (`14.97:1` AAA) |
| `--popover` / `--secondary` | `#242422` | Command palette, modals, & secondary dark surfaces | `--foreground` `#f4f4f0` (`13.86:1` AAA) |
| `--foreground` | `#f4f4f0` | Warm paper-white headings, copy, & `2px` card outlines | On `#141413` (`16.72:1` AAA) |
| `--muted-foreground` | `#b5b5ae` | Creator `@handles`, sales counts, & secondary metadata | On `#141413` (`8.94:1` AAA), on `#1f1f1d` (`8.01:1` AAA) |
| `--primary` / `--accent` | `#ff90e8` | Primary CTA fills & active navigation pills | `--primary-foreground` `#000000` (`10.41:1` AAA) |
| `--highlight` / `--warning` | `#ffc900` | Payout summary header, bag counter, & hover highlights | `--highlight-foreground` `#000000` (`13.61:1` AAA) |
| `--success` | `#34d399` | Dark-mode `In Bag` & `Paid Out` badges | `--success-foreground` `#000000` (`10.92:1` AAA) |
| `--destructive` | `#f87171` | Dark-mode payout holds, refund badges, & error states | `--destructive-foreground` `#000000` (`7.59:1` AAA) |
| `--border` / `--input` | `#f4f4f0` | Crisp `2px solid` paper-white structural borders | High-contrast graphic boundary (`14.97:1` against `#1f1f1d`) |
| `--ar-shadow-ink` | `#ff90e8` | Signature dark-mode bubblegum-pink hard offset shadow | Visually separates stacked dark cards cleanly |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Creator-Commerce Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#ff90e8` | `#ff90e8` | Gross storefront revenue / primary sparkline area |
| `--chart-2` | `#ffc900` | `#ffc900` | Net creator payouts (90% after platform fee) |
| `--chart-3` | `#23a094` | `#34d399` | Direct conversion rate & recurring memberships |
| `--chart-4` | `#f1f333` | `#f1f333` | Affiliate & referral channel volume |
| `--chart-5` | `#dc341e` | `#f87171` | Refunds, chargebacks, & held disbursements |

> **Zero Hardcoded Hex Rule**: Never write raw `#hex` utilities (`bg-[#ffc900]`, `text-[#000000]`, `border-[#000000]`) inside reusable React components. Always bind to semantic tokens (`bg-[var(--highlight)]`, `text-[var(--highlight-foreground)]`, `border-[var(--border)]`, `shadow-[var(--ar-shadow-card)]`) so Light and Dark modes stay 100% synchronized.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-inter`) and `Space_Mono` (`--font-space-mono`) via `next/font/google`, and attach `.ar-root` to enable OpenType stylistic alternates `"ss04" 1, "ss11" 1`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Giant Earnings Counter** | `Inter` | `64px` → `128px` → `192px` | `500` | `-0.4px` / `0.95` | `text-[64px] sm:text-[128px] lg:text-[192px] font-medium tracking-[-0.4px] leading-[0.95] tabular-nums text-[var(--foreground)]` |
| **Hero Display H1** | `Inter` | `42px` → `68px` → `96px` | `400` | `-0.4px` / `1.04` | `text-[42px] sm:text-[68px] lg:text-[96px] font-normal tracking-[-0.4px] leading-[1.04] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `32px` → `52px` → `72px` | `400` | `-0.4px` / `1.08` | `text-[32px] sm:text-[52px] lg:text-[72px] font-normal tracking-[-0.4px] leading-[1.08] text-[var(--foreground)]` |
| **Dashboard Page H1** | `Inter` | `24px` → `32px` | `700` | `-0.02em` / `1.20` | `text-[24px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **Product Card Title** | `Inter` | `14px` → `16px` | `700` | `-0.01em` / `1.35` | `text-sm sm:text-base font-bold tracking-[-0.01em] leading-snug text-[var(--card-foreground)]` |
| **Body Lead** | `Inter` | `16px` → `20px` | `400` | `-0.01em` / `1.55` | `text-base sm:text-xl font-normal tracking-[-0.01em] leading-relaxed text-[var(--foreground)]` |
| **Body Compact** | `Inter` | `13px` → `14px` | `500` | `0em` / `1.50` | `text-xs sm:text-sm font-medium leading-normal text-[var(--muted-foreground)]` |
| **KPI / Net Balance** | `Space Mono` | `24px` → `32px` | `700` | `-0.03em` / `1.15` | `font-mono text-2xl sm:text-[32px] font-bold tracking-[-0.03em] tabular-nums` |
| **Price Tag & Ledger Cell** | `Space Mono` | `12px` → `14px` | `700` | `0em` / `1.35` | `font-mono text-xs sm:text-sm font-bold tabular-nums` |
| **Creator Handle / Meta** | `Space Mono` | `10.5px` → `11px` | `700` | `+0.06em` / `1.25` | `font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Creator Workspace Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Section Vertical Bands**: Alternating full-bleed bands separated by crisp `border-b-2 border-[var(--border)]` dividers (`py-16 lg:py-24`) switching between `bg-[var(--background)]`, `bg-[var(--surface)]`, `bg-[var(--accent)]`, and `bg-[var(--highlight)]`.
- **Storefront Product Grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5`.
- **Radius Policy (`--radius: 0.25rem` / `geometry: "sharp"`)**:
  - `0px` (`rounded-none`): Full-bleed ticker marquee bands, topbars, and split-screen hero halves.
  - `4px` (`rounded-[var(--radius)]`): Primary CTAs, inputs, status badges, price chips, and search bars.
  - `6px` (`rounded-[var(--radius-card)]`): Product cards, payout ledgers, command palettes, modals, and dashed empty states.
  - `16px` (`rounded-[var(--radius-showcase)]`): Reserved exclusively for hero editorial showcase frames.
  - `24px 24px 24px 4px` (`.ar-bubble`): Signature asymmetric creator quote & testimonial speech bubbles.
  - `9999px` (`rounded-full`): Strictly reserved for category filter pills (`All`, `Icons`, `Templates`, `Audio`), timeframe pills (`7d`, `30d`, `All`), and swatch category tags.
- **Offset-Shadow Elevation Hierarchy (Zero Blur)**:
  1. **Flat Band**: `bg-[var(--background)] border-b-2 border-[var(--border)]` (no shadow)
  2. **Pill / Control (`--ar-shadow-pill`)**: `border-2 border-[var(--border)] shadow-[var(--ar-shadow-pill)]` (`2px 2px 0`)
  3. **Card / Ledger / Modal (`--ar-shadow-card`)**: `border-2 border-[var(--border)] shadow-[var(--ar-shadow-card)]` (`4px 4px 0`)
  4. **Hovered Interactive Card (`--ar-shadow-card-hover`)**: `-translate-x-0.5 -translate-y-0.5 shadow-[var(--ar-shadow-card-hover)]` (`6px 6px 0`)
- **Z-Index Scale**:
  - `z-10`: Section foreground content & product grids
  - `z-20`: Sticky catalog filter toolbars & ledger headers
  - `z-30`: Sticky `<CreatorStoreShell>` topbar (`h-14`)
  - `z-40`: Announcement marquee bar & floating checkout bag summary
  - `z-50`: Modal dialogs, `<CommandPalette />`, slide-over drawers, & toast stack
  - `z-[100]`: Keyboard skip-to-content link on `:focus`

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons (Tactile `2px` Border + Offset Press)
- **Primary Pink CTA**: `ar-btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold cursor-pointer`
- **Highlight Yellow CTA**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--highlight)] text-[var(--highlight-foreground)] px-4 py-2 text-xs font-bold shadow-[var(--ar-shadow-pill)] hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px] transition-transform cursor-pointer`
- **Paper Secondary CTA**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] px-4 py-2 text-xs font-bold shadow-[var(--ar-shadow-pill)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)] transition-colors cursor-pointer`
- **Destructive Crimson CTA**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--destructive)] text-[var(--destructive-foreground)] px-4 py-2 text-xs font-bold shadow-[var(--ar-shadow-pill)] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer`

### Cards, Speech Bubbles & Surfaces
- **Product / Storefront Card**: `ar-card ar-card-interactive overflow-hidden`
- **Creator Quote Bubble**: `ar-bubble bg-[var(--popover)] text-[var(--popover-foreground)] p-5`
- **Dashed Empty Panel**: `rounded-[var(--radius-card)] border-2 border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center`
- **Pop Swatch Price Tag**: `rounded-[var(--radius)] border border-[var(--accent-foreground)] bg-[var(--ar-pop-chip-bg)] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[var(--ar-pop-chip-fg)]`

### Inputs & Status Badges
- **Input Field**: `w-full rounded-[var(--radius)] border-2 border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]`
- **Error Input Modifier**: `border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Badges**: Use `StatusBadge` (`success`, `warning`, `error`, `neutral`) from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** apply blurred drop shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`) or heavy glass blur (`backdrop-blur-xl`) to neo-brutalist cards, modals, or buttons.
- **NEVER** apply `rounded-xl`, `rounded-2xl`, or `rounded-3xl` to cards, forms, or buttons (enforced by `lint.json`).
- **NEVER** render white text over `#ff90e8`, `#ffc900`, `#f1f333`, or `#23a094`—always use `#000000` ink (`var(--primary-foreground)` / `var(--highlight-foreground)` / `var(--success-foreground)`).
- **NEVER** omit `font-mono tabular-nums` on prices, ratings, unit sales, platform fees, or creator payout balances.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, UI copy, or sample fixtures.
