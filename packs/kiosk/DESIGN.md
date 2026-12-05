# DESIGN.md — Kiosk — Commerce Platform System (v2.2.0)

## 1. Visual Thesis & Dual-Polarity Commerce Architecture

**Kiosk — Commerce Platform** is engineered from a four-page live commerce architecture audit (`/`, `/checkout`, `/pricing`, `/customer-accounts`) that pairs **obsidian-teal editorial storefronts** with **ultra-crisp white express checkout and merchant operations surfaces**:

- **Dark Obsidian-Teal Editorial Stage (Default — `:root`, `[data-theme="dark"]`, `.dark`)**: Deep obsidian-teal bands on `#02090a` (`--background`), `#010708` (`--app-bg`), `#061a1c` (`--surface`), `#041e18` (`--kk-surface-emerald`), and `#000a1e` (`--kk-surface-slate`) anchored by the signature `290.7deg` emerald gradient (`linear-gradient(290.7deg, #061a1c 58.79%, #0d3a2d 100%)`), luminous mint `#5fd5b6` conversion triggers, and `#95bf47` lime revenue uplift indicators.
- **Light Express Checkout & Merchant Admin (`[data-theme="light"]`, `.light`)**: Pure `#ffffff` checkout canvases, `#f8f9fa` admin shell backgrounds, and `#f4f4f5` studio trays framed by `rgba(2, 9, 10, 0.12)` hairlines, `#02090a` obsidian ink, and `#008060` high-contrast commerce emerald CTAs.
- **Editorial Lightness Meets Financial Precision**: Ultra-lightweight `300`-weight tight-tracked `Inter` display headlines (`96px` desktop / `56px` mobile, `-1.92px` tracking) create high-fashion retail authority above the fold, while `JetBrains Mono` with strict `tabular-nums` locks order IDs (`#KSK-4092`), SKU stock counts, and multi-currency subtotals into crisp vertical alignment.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Dark Stage Tokens (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--kk-bg` | `#02090a` | Primary editorial storefront & dark stage canvas | `--foreground` `#ffffff` (`20.1:1` AAA) |
| `--app-bg` | `--kk-app-bg` | `#010708` | Deep merchant console outer workspace canvas | `--foreground` `#ffffff` (`20.6:1` AAA) |
| `--surface` / `--card` | `--kk-surface` | `#061a1c` | Elevated toolbars, telemetry trays, & bento grids | `--foreground` `#ffffff` (`17.9:1` AAA), `--muted-foreground` `#99b3ad` (`8.0:1` AAA) |
| `--popover` / `--muted` | `--kk-surface-emerald` | `#041e18` | Popovers, express pay highlights, & secondary controls | `--foreground` `#ffffff` (`17.4:1` AAA) |
| `--kk-surface-slate` | `--kk-surface-slate` | `#000a1e` | Enterprise & multi-region currency routing panels | `--foreground` `#ffffff` (`19.8:1` AAA) |
| `--foreground` | `--kk-ink` | `#ffffff` | Display headings, product titles, primary table values | On `#02090a` (`20.1:1` AAA) & `#061a1c` (`17.9:1` AAA) |
| `--muted-foreground` | `--kk-muted` | `#99b3ad` | Supporting storefront copy, SKU counts, table headers | On `#02090a` (`9.0:1` AAA) & `#061a1c` (`8.0:1` AAA) |
| `--primary` / `--accent` | `--kk-mint` | `#5fd5b6` | Primary conversion CTAs, active tabs, focus rings | `--primary-foreground` `#02090a` (`11.2:1` AAA); on `#02090a` text (`11.2:1` AAA) |
| `--highlight` | `--kk-lime` | `#95bf47` | Conversion uplift tickers (`+15.4%`) & live GMV deltas | On `#02090a` (`9.4:1` AAA) & `#061a1c` (`8.4:1` AAA) |
| `--destructive` | `--kk-danger` | `#ef4444` | Payment declines, high-risk flags, validation alerts | `--destructive-foreground` `#02090a` (`5.3:1` AA); text on `#02090a` (`5.3:1` AA) |
| `--warning` | `--kk-amber` | `#f59e0b` | Unfulfilled queue badges & medium-risk order notices | On `#02090a` (`9.4:1` AAA) & `--warning-wash` (`7.8:1` AAA) |
| `--info` | `--kk-sky` | `#38bdf8` | Ready-to-ship carrier labels & multi-region notices | On `#02090a` (`9.4:1` AAA) |
| `--border` | `--kk-border` | `rgba(255, 255, 255, 0.14)` | Card hairlines & fulfillment table separators | Structural container framing |
| `--input` | — | `rgba(255, 255, 255, 0.18)` | Form control default outline | Focus transitions to `2px solid var(--ring)` |

### Light Express Checkout & Merchant Admin Tokens (`[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` / `--card` | `--kk-bg` | `#ffffff` | Express checkout card & customer account canvas | `--foreground` `#02090a` (`20.1:1` AAA) |
| `--app-bg` | `--kk-app-bg` | `#f8f9fa` | Light merchant console outer workspace canvas | `--foreground` `#02090a` (`19.0:1` AAA) |
| `--surface` / `--muted` | `--kk-surface` | `#f4f4f5` | Studio tray, order summary well, secondary controls | `--foreground` `#02090a` (`18.3:1` AAA), `--muted-foreground` `#52525b` (`7.0:1` AAA) |
| `--kk-surface-emerald` | `--kk-surface-emerald` | `#ecfdf5` | Express pay promo applied & positive confirmation tint | `--foreground` `#02090a` (`18.8:1` AAA) |
| `--foreground` | `--kk-ink` | `#02090a` | Primary checkout labels, totals, & headings | On `#ffffff` (`20.1:1` AAA) |
| `--muted-foreground` | `--kk-muted` | `#52525b` | Supporting checkout captions, SKU codes, table headers | On `#ffffff` (`7.7:1` AAA) & `#f4f4f5` (`7.0:1` AAA) |
| `--primary` / `--accent` | `--kk-emerald` | `#008060` | Light Express Pay CTAs, promo links, & focus rings | `--primary-foreground` `#ffffff` (`4.9:1` AA); text on `#ffffff` (`4.9:1` AA) |
| `--highlight` | `--kk-mint` | `#5fd5b6` | Mint highlight chip (pair strictly with `#02090a` ink) | With `#02090a` (`11.2:1` AAA) — NEVER white text |
| `--destructive` | `--kk-danger` | `#dc2626` | Card decline alerts, refund warnings, danger buttons | `--destructive-foreground` `#ffffff` (`4.8:1` AA) |
| `--warning` | — | `#b45309` | Unfulfilled queue status & stock warnings | On `#ffffff` (`5.0:1` AA) |
| `--info` | — | `#0369a1` | Ready-to-dispatch fulfillment badges | On `#ffffff` (`5.9:1` AA) |
| `--border` | `--kk-border` | `rgba(2, 9, 10, 0.12)` | Crisp checkout card hairlines & divider rules | Structural container framing |

### Empirically Audited Signature Gradients & Panel Tokens

- **Obsidian-Teal Bento Gradient (`--kk-teal-gradient`)**: `linear-gradient(290.7deg, #061a1c 58.79%, #0d3a2d 100%)` — powers `.kk-teal-card` alongside semantic `--kk-panel-ink` (`#ffffff`), `--kk-panel-muted` (`#99b3ad`), `--kk-panel-accent` (`#5fd5b6`), and `--kk-panel-border` (`rgba(255, 255, 255, 0.14)`).
- **Metallic Conversion Spectrum (`--kk-shimmer-spectrum`)**: `linear-gradient(135deg, rgb(113, 113, 122) 25%, rgb(95, 213, 182) 40%, rgb(43, 97, 168) 60%, rgb(113, 113, 122) 75%)` — subtle sweep accent on live checkout highlights.
- **Radial Ambient Glow (`--kk-radial-glow`)**: `radial-gradient(rgba(21, 112, 118, 0.4), rgb(6, 26, 28) 75%, rgb(6, 26, 28))` — atmospheric depth behind editorial POS terminals.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`weight: ["300", "400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, `--font-jetbrains-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `56px` → `72px` → `96px` | `300` | `-0.02em` (`-1.92px`) / `1.08` | `font-sans text-[44px] sm:text-[68px] lg:text-[96px] font-light tracking-[-0.02em] leading-[1.08] text-[var(--foreground)]` |
| **Pricing Display H1** | `Inter` | `40px` → `64px` | `300`–`400` | `-0.02em` (`-1.28px`) / `1.08` | `font-sans text-[38px] sm:text-[56px] lg:text-[64px] font-light tracking-[-0.02em] leading-[1.08] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `28px` → `44px` → `56px` | `300` | `-0.03em` (`-1.68px`) / `1.08` | `font-sans text-[28px] sm:text-[44px] lg:text-[56px] font-light tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Console Page H1** | `Inter` | `22px` → `28px` | `500` | `-0.02em` / `1.22` | `font-sans text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] leading-[1.22] text-[var(--foreground)]` |
| **Product / Card H3** | `Inter` | `16px` → `19px` | `600` | `-0.015em` / `1.30` | `text-[16px] sm:text-[18px] font-semibold tracking-[-0.015em] leading-snug text-[var(--foreground)]` |
| **Conversion Metric** | `Inter` | `28px` → `36px` | `300` | `-0.03em` / `1.10` | `text-[30px] sm:text-[36px] font-light tracking-[-0.03em] tabular-nums text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `15px` → `17px` | `400` | `0em` / `1.60` | `text-[15px] sm:text-[17px] leading-relaxed text-[var(--muted-foreground)]` |
| **Body Compact** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.50` | `text-xs sm:text-sm leading-relaxed text-[var(--muted-foreground)]` |
| **Orders, Prices & SKUs** | `JetBrains Mono` | `11px` → `14px` | `600` | `0em` / `1.40` | `font-mono text-xs sm:text-sm font-semibold tabular-nums text-[var(--foreground)]` |
| **Micro Eyebrow / Table TH** | `JetBrains Mono` | `10px` → `11px` | `500` | `+0.08em` / `1.25` | `font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Editorial Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Merchant Console Container**: `mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8`
- **Checkout Split Grid**: `grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4 sm:gap-5` pairing the Express Checkout panel with the `.kk-teal-card` uplift surface.
- **KPI Strip Grid**: `grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5`
- **Radius Grammar (`geometry: "rounded"`, default `--radius: 0.5rem`)**:
  - `4px` (`--radius-sm` / `rounded-[var(--radius-sm)]`): Status badges, keyboard `<kbd>` tags, inline steppers.
  - `8px` (`--radius: 0.5rem` / `rounded-[var(--radius)]`): Checkout text inputs, promo fields, secondary triggers, form controls.
  - `12px` (`--radius-card` / `rounded-[var(--radius-card)]`): Product cards, Express Checkout containers, `.kk-teal-card`, fulfillment queue shells.
  - `16px` (`--radius-panel` / `rounded-[var(--radius-panel)]`): Media trays, command palette frame, and modal dialogs.
  - `9999px` (`rounded-full`): Signature pill CTAs (`Start for free`, `Dispatch Labels`), active console nav pills, and filter pills.
  - **Blocked by `lint.json`**: Never use `rounded-2xl` or `rounded-3xl` utility classes.
- **Elevation Hierarchy**:
  1. **Base Canvas**: `bg-[var(--background)]` or `bg-[var(--app-bg)]`
  2. **Elevated Tray / Toolbar**: `bg-[var(--surface)] border border-[var(--border)]`
  3. **Primary Card / Checkout Box**: `bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-card)]`
  4. **Signature Editorial Conversion Card**: `.kk-teal-card` (`var(--kk-teal-gradient)` + `var(--kk-shadow-card)`)
  5. **Floating Overlays (`⌘K`, Modal, Drawer, Toast)**: `bg-[var(--popover)] border border-[var(--border)] shadow-2xl`
- **Z-Index Scale**:
  - `z-0` / `z-[1]`: Ambient radial glow (`--kk-radial-glow`) and subtle shimmer layers
  - `z-10`: Primary editorial sections and storefront cards
  - `z-20`: Sticky table headers & batch action footers
  - `z-30`: Sticky `<MerchantConsoleShell />` top navigation (`h-14`)
  - `z-40`: Announcement bars & mobile sticky Express Pay CTA dock
  - `z-50`: `<CommandPalette />`, modal dialogs, mobile navigation drawer, and toast stack
  - `z-[100]`: Keyboard skip-to-content link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons
- **Primary Conversion Pill**: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-92 active:scale-[0.985] transition-all cursor-pointer`
- **Express Checkout Action**: `flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2.5 text-xs font-semibold text-[var(--primary-foreground)] hover:opacity-95 active:scale-[0.985] transition-all cursor-pointer`
- **Secondary Surface Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors cursor-pointer`
- **Ghost Arrow Link**: `kk-arrow-cta inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--accent)] hover:opacity-90 cursor-pointer`
- **Destructive Refund / Cancel**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--destructive)] px-4 py-2 text-xs font-semibold text-[var(--destructive-foreground)] hover:opacity-92 transition-opacity cursor-pointer`

### Cards, Inputs & Badges
- **Standard Commerce Card**: `rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5 text-[var(--card-foreground)]`
- **Obsidian-Teal Bento Card**: `kk-teal-card p-5 flex flex-col justify-between space-y-5`
- **Checkout / Form Input**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-xs sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]`
- **Invalid Input Modifier**: `border-[var(--destructive)] bg-[var(--destructive-wash)] focus:ring-[var(--destructive)]`
- **Semantic Status Badge**: Use `<StatusBadge tone="success" | "warning" | "error" | "neutral" label="..." />` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** pair `#ffffff` text directly over `#5fd5b6` mint or `#95bf47` lime buttons; always use `#02090a` (`var(--primary-foreground)`).
- **NEVER** hardcode `#02090a`, `#061a1c`, `#ffffff`, or raw Tailwind color utilities (`bg-emerald-500/15`, `text-amber-400`, `bg-slate-900`, `bg-zinc-950`) in reusable components—use semantic `var(--...)` custom properties exclusively.
- **NEVER** use `rounded-2xl`, `rounded-3xl`, or generic purple/indigo gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`).
- **NEVER** omit `font-mono tabular-nums` on prices, order IDs, SKU inventories, percentages, or payment latencies.
- **NEVER** copy third-party trademarks or brand assets, borrowed merchant proof points, or stock placeholder URLs.
