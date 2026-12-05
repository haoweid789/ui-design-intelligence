# DESIGN.md — Ledger: Fintech Studio Visual System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Ledger — Fintech Studio** pairs **editorial architectural discipline** with **high-trust chromatic twilight precision** engineered for payments infrastructure, billing consoles, treasury platforms, and developer API portals.

- **Light-First Clarity, Deep-Navy Dark Parity**: Marketing canvases stay crisp pure white (`#ffffff`) alternated with cool subdued slate (`#f8fafd`, `#f6f9fc`), structured by subtle `1px` architectural rails (`#e3e8ee` solid hairlines and `rgba(6, 27, 49, 0.10)` dashed guides). Toggling `.dark` or `[data-theme="dark"]` shifts seamlessly onto deep maritime navy (`#061b31` canvas, `#0a2540` cards, `#0f3459` elevated cells, `#7a73ff` luminous indigo).
- **Zero Pure Black**: Every headline, figure, and shadow replaces sterile `#000000` with deep navy ink (`#061b31` / `#0a2540`) and twilight blue-tinted shadows (`rgba(50, 50, 93, 0.25)`), eliminating harsh visual glare.
- **Weight-300 Editorial Authority + Tabular Precision**: Display headlines use light `font-weight: 300` `Inter` with tight negative tracking (`-0.025em`) and dual-tone clause contrast (`var(--foreground)` → `var(--muted-foreground)`), anchored against monospaced `JetBrains Mono` (`tabular-nums`) for every dollar figure, rate, charge ID, and SDK payload.
- **Single-Voltage Action Focus**: Only one saturated primary CTA (`#533afd` light / `#7a73ff` dark) commands attention per section, complemented by sweeping `<canvas>` silk-ribbon accents and the 13-band shutter accent bar (`--ld-card-accent-bar`).

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA Contrast Pairings

### Light Mode (`:root, [data-theme="light"], .light`)

| Semantic Token | Brand Alias | Value | Surface / UI Role | Verified Foreground & Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--ld-bg` | `#ffffff` | Primary marketing canvas & app shell backdrop | `--foreground` (`#061b31`, **17.3:1 AAA**), `--muted-foreground` (`#50617a`, **6.2:1 AA**) |
| `--surface` | `--ld-surface-subdued` | `#f8fafd` | Subdued alternating sections, dashboard sidebar & pricing rate cells | `--foreground` (**16.5:1 AAA**), `--muted-foreground` (**5.9:1 AA**) |
| `--muted` | `--ld-surface` | `#f6f9fc` | Soft table headers, icon pills & skeleton base | `--foreground` (**16.3:1 AAA**), `--muted-foreground` (**5.8:1 AA**) |
| `--card` | `--ld-bg` | `#ffffff` | Floating bento flow cards, KPI cards & Standard pricing | `--card-foreground` (`#061b31`, **17.3:1 AAA**) |
| `--foreground` | `--ld-ink` | `#061b31` | Primary deep-navy headings, figures & high-emphasis labels | On `#ffffff` (**17.3:1 AAA**) |
| `--muted-foreground` | `--ld-muted` | `#50617a` | Supporting headline clauses, body copy & table headers | On `#ffffff` (**6.2:1 AA**), on `#f8fafd` (**5.9:1 AA**) |
| `--primary` | `--ld-accent` | `#533afd` | Single-voltage primary CTA fill, active nav indicator & `--chart-1` | `--primary-foreground` (`#ffffff`, **5.7:1 AA**) |
| `--accent` | `--ld-cyan` | `#00d4ff` | Enterprise dark-card CTA, dark code copy action & `--chart-2` | `--accent-foreground` (`#061b31`, **10.9:1 AAA**) — NEVER pair with white text |
| `--success` | `--ld-emerald` | `#00b894` | Settled status dots, live API indicator & `--chart-3` | `#061b31` solid (**7.9:1 AAA**) or `#007a62` text on tinted chip |
| `--warning` | `--ld-amber` | `#ff7a59` | Pending payout badges, ribbon warm stop & `--chart-4` | `#061b31` solid (**7.2:1 AAA**) |
| `--destructive` | `--ld-ruby` | `#ea2261` | Card declines, webhook errors, danger zone & `--chart-5` | `--destructive-foreground` (`#ffffff`, **4.6:1 AA**) |
| `--border` | `--ld-border` | `#e3e8ee` | Crisp `1px` card, input & table hairlines | Decorative / structural separator |
| `--ld-border-dashed` | — | `rgba(6, 27, 49, 0.10)` | 4-column architectural dashed grid guides | Decorative vertical & horizontal rails |
| `--ld-dark` | — | `#0a2540` | Split Custom enterprise pricing card & dark toast container | `--ld-navy-ink` (`#ffffff`, **15.3:1 AAA**), `--ld-navy-muted` (`#b4c2d4`, **8.6:1 AAA**) |
| `--ld-navy-cell` | — | `#0f3459` | Stacked capability sub-cells inside Custom enterprise card | `--ld-navy-ink` (`#ffffff`, **12.4:1 AAA**) |
| `--ld-code-bg` | — | `#1a1f36` | Dark indigo developer SDK code panel (`SdkCodeTabs`) | `--ld-code-foreground` (`#c9d7ff`, **11.8:1 AAA**), `--accent` (`#00d4ff`, **9.7:1 AAA**) |
| `--ld-card-accent-bar` | — | `linear-gradient(90deg, #abd1ff 0%, #8978ff 19.09%, #ff90a1 67.78%, #ff9940 95.67%)` | `4px` 13-band shutter top accent bar on highlighted cards | Decorative top bar only |

### Dark Mode (`[data-theme="dark"], .dark`)

| Semantic Token | Dark Value | Surface / UI Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#061b31` | Deep maritime navy primary canvas | `--foreground` (`#f6f9fc`, **16.5:1 AAA**) |
| `--surface` / `--card` | `#0a2540` | Elevated sidebar, KPI cards & bento frames | `--foreground` (**14.7:1 AAA**), `--muted-foreground` (`#b4c2d4`, **8.6:1 AAA**) |
| `--popover` / `--secondary` / `--muted` | `#0f3459` | Command palettes, dropdowns & hover cells | `--foreground` (**11.9:1 AAA**) |
| `--ld-dark` / `--ld-navy-cell` | `#0f3459` / `#14406c` | Split Custom pricing contrast card in dark theme | `--ld-navy-ink` (`#f6f9fc`, **11.9:1 / 9.7:1 AAA**) |
| `--ld-code-bg` | `#0d1829` | Dark-theme SDK code surface | `--ld-code-foreground` (`#d6e2ff`, **13.5:1 AAA**) |
| `--primary` | `#7a73ff` | Luminous indigo CTA & `--chart-1` | `--primary-foreground` (`#ffffff`, **4.55:1 AA**) |
| `--accent` / `--focus-ring` | `#00d4ff` | Cyan highlights, enterprise CTA & keyboard ring | `--accent-foreground` (`#061b31`, **10.9:1 AAA**) |
| `--destructive` | `#ff5c8d` | High-contrast ruby error in dark surfaces | `#061b31` (**6.5:1 AA**) or `#ff5c8d` text on `#0a2540` (**5.9:1 AA**) |
| `--border` / `--input` | `rgba(255,255,255,0.14)` / `0.20` | Crisp hairline boundaries in dark mode | Structural separator |

> **Semantic Token Rule**: Never hardcode `#ffffff`, `#061b31`, `#e3e8ee`, `#0a2540`, or `#1a1f36` inside reusable TSX components or Tailwind classes. Always consume `var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--primary)`, `var(--accent)`, `var(--ld-dark)`, and `var(--ld-code-bg)` with zero redundant hex fallbacks inside `var(...)`.

---

## 3. Subpage Accent Modes

Marketing subpages preserve neutral surfaces (`var(--background)`, `var(--surface)`) while shifting ribbon stops and CTA radius by product vertical:

| Vertical | `<MeshHeroBackdrop variant>` | Ribbon Stops | CTA Accent | Primary Button Radius |
| :--- | :--- | :--- | :--- | :--- |
| **Core / Home** | `"home"` | `#7232f1 → #fb76fa → #ff9940 → #ffcf5e` | `#533afd` (`var(--primary)`) | `4px` (`rounded-[var(--radius-sm)]`) |
| **Payments** | `"payments"` | `#533afd → #8978ff → #00d4ff → #7ef9e0` | `#533afd` / `#8d63ff` | `9999px` (`rounded-full`) |
| **Billing** | `"billing"` | `#ff6b4a → #ff90a1 → #8978ff → #533afd` | `#533afd` (`var(--primary)`) | `4px` (`rounded-[var(--radius-sm)]`) |
| **Connect / Platforms** | `"connect"` | `#0073e6 → #00b4ff → #00e5c3 → #635bff` | `#0073e6` (`var(--ld-sky)`) | `9999px` (`rounded-full`) |

---

## 4. Full Typography Scale & Copy-Paste Tailwind Recipes

- **Sans / Display Family**: `var(--font-sans)` (`Inter`, `font-feature-settings: "ss01" 1, "cv05" 1`)
- **Mono Family**: `var(--font-mono)` (`JetBrains Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `34px` → `48px` → `52px` | `300` | `-0.025em` / `1.08` | `text-[clamp(34px,4.2vw,52px)] font-light tracking-[-0.025em] leading-[1.08] text-[var(--foreground)]` |
| **Hero Supporting Clause** | `34px` → `48px` → `52px` | `300` | `-0.025em` / `1.08` | `text-[var(--muted-foreground)]` (inline `<span>` inside Hero H1) |
| **Section H2** | `26px` → `36px` | `300` / `400` | `-0.025em` / `1.18` | `text-[clamp(26px,3vw,36px)] font-light tracking-[-0.025em] leading-[1.18] text-[var(--foreground)]` |
| **App Page H1** | `20px` → `24px` | `600` | `-0.02em` / `1.25` | `text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--foreground)]` |
| **Card / Pricing H3** | `18px` → `24px` | `500` | `-0.015em` / `1.3` | `text-[18px] sm:text-2xl font-medium tracking-tight text-[var(--foreground)]` |
| **Eyebrow Label** | `11px` → `12px` | `600` | `+0.08em` / `1.3` | `font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--primary)]` |
| **Body Lead** | `16px` → `18px` | `400` | `-0.005em` / `1.6` | `text-[16px] sm:text-[18px] leading-[1.6] text-[var(--muted-foreground)]` |
| **Body Compact** | `13px` → `14px` | `400` | `0em` / `1.55` | `text-sm leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Figure** | `22px` → `32px` | `600` | `-0.025em` / `1.15` | `ld-tabular font-mono text-[24px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--foreground)]` |
| **Pricing Rate** | `28px` → `34px` | `600` | `-0.02em` / `1.1` | `ld-tabular font-mono text-3xl font-semibold tracking-tight text-[var(--foreground)]` |
| **Table Cell / Charge ID** | `12px` → `13px` | `400` / `500` | `0em` / `1.4` | `ld-tabular font-mono text-xs text-[var(--foreground)]` |
| **Micro Metadata** | `11px` | `500` | `+0.06em` / `1.25` | `font-mono text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]` |

---

## 5. Layout, Architectural Grid, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1180px] px-5 lg:px-8` framed by `.ld-grid-frame` (`1px dashed var(--ld-border-dashed)` outer rails).
- **App / Console Container**: `mx-auto max-w-[1440px]` with `224px` fixed desktop sidebar (`LedgerAppShell`) and fluid main canvas.
- **4-Column Architectural Grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` where internal columns separate via `.ld-dashed-v` and bands separate via `.ld-dashed-b`.
- **Radius Scale**:
  - `--radius-sm` (`0.25rem` / `4px`): Core/Billing primary CTAs, SDK language tabs, inline code badges.
  - `--radius` / `--radius-md` (`0.5rem` / `8px`): Inputs, app sidebar items, SDK code container, toast notifications.
  - `--radius-lg` (`0.75rem` / `12px`): `.ld-twilight-card`, `<BentoFlowCard />`, `<SplitPricingCards />`, modals.
  - `9999px` (`rounded-full`): Status indicator pills, Payments/Connect vertical CTAs, Enterprise cyan CTA.
- **Chromatic Twilight Elevation**:
  - Card resting (`--ld-shadow-card`): `0 18px 36px -18px rgba(0, 0, 0, 0.1), 0 30px 45px -30px rgba(50, 50, 93, 0.25)`
  - Elevated / Split Pricing / Modals (`--ld-shadow-elevated`): `0 30px 60px -12px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3)`
  - Button subtle lift (`--ld-shadow-button`): `0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08)`
- **Z-Index Scale**:
  - `z-0`: `<MeshHeroBackdrop />` `<canvas>` silk ribbon & concentric radar rings
  - `z-10`: Section cards, foreground hero typography & bento diagrams
  - `z-20`: Sticky app topbar (`h-14`) & table sticky headers
  - `z-30`: Mobile sidebar backdrop scrim (`bg-[var(--ld-scrim)]`)
  - `z-40`: Slide-out mobile navigation drawer & floating checkout bar
  - `z-50`: Skip link, `⌘K` command palette, refund confirmation modals & toast stack

---

## 6. Copy-Paste Component Primitive Recipes

### Buttons
- **Single-Voltage Primary CTA (`4px`)**:
  `ld-arrow-cta inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] shadow-[var(--ld-shadow-button)] transition-opacity hover:opacity-95 cursor-pointer`
- **Payments / Connect Pill CTA**:
  `ld-arrow-cta inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] shadow-[var(--ld-shadow-button)] transition-opacity hover:opacity-95 cursor-pointer`
- **Quiet Secondary Arrow Link**:
  `ld-arrow-cta inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors cursor-pointer`
- **Enterprise Contrast Cyan CTA (on `var(--ld-dark)`)**:
  `ld-arrow-cta inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90 cursor-pointer`
- **Destructive Ruby Button**:
  `inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--destructive)] px-4 py-2 text-sm font-medium text-[var(--destructive-foreground)] transition-opacity hover:opacity-90 cursor-pointer`

### Cards & Surfaces
- **Twilight Bento Card**: `ld-twilight-card p-6` (`bg-[var(--card)] border-[var(--border)] shadow-[var(--ld-shadow-card)] rounded-[var(--radius-lg)]`)
- **Shutter-Crowned Pricing / Feature Card**: `relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--ld-shadow-elevated)]` + `<div className="ld-shutter-bar absolute inset-x-0 top-0 h-1" />`
- **Subdued Ledger Rail Card**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4`
- **SDK Developer Panel**: `overflow-hidden rounded-[var(--radius)] border border-[var(--ld-code-border)] bg-[var(--ld-code-bg)] text-[var(--ld-code-foreground)] shadow-[var(--ld-shadow-elevated)]`

### Inputs & Financial Status Badges
- **Standard Input**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none focus:shadow-[var(--ld-focus-ring)]`
- **Currency Amount Input**: Wrap input inside `flex items-center rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)]` with left currency prefix (`px-3 font-mono text-xs text-[var(--muted-foreground)] border-r border-[var(--border)]`) and right `ld-tabular font-mono` input.
- **Succeeded Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--chart-3)]`
- **Pending Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--chart-4)]`
- **Declined / Disputed Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--destructive)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--destructive)]`

---

## 7. Hard Anti-Vibecode Guardrails

- **NEVER** use pure `#000000` (`text-black`, `bg-black`) or generic dark-gray (`bg-zinc-950`, `bg-slate-950`) backgrounds; Ledger's ink and dark canvas are deep maritime navy (`#061b31` / `#0a2540` via `var(--background)` and `var(--foreground)`).
- **NEVER** apply `rounded-3xl` or generic rainbow Tailwind gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`); both are explicitly blocked by `lint.json`.
- **NEVER** place white text on `#00d4ff` (`var(--accent)`) or `#ff7a59` (`var(--warning)`); always pair cyan and amber fills with deep-navy `var(--accent-foreground)` (`#061b31`).
- **NEVER** render financial amounts, rates, percentages, or settlement IDs without `.ld-tabular` (`tabular-nums`).
- **NEVER** include third-party trademarks or borrowed brand metrics in pricing cards, trust strips, or sample ledgers.
