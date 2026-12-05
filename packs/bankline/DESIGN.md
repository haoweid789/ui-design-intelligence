# Bankline — Design System Specification (v2.2.0)

Bankline is a high-trust institutional consumer banking design system organized around disciplined visual restraint, tabular numerical clarity, and an intentional two-color action grammar.

---

## 1. Visual Identity & Two-Color Action Philosophy

1. **Trust Blue (`#0b5ed7`) — Navigation, Identity & Operational Actions**: Carries header sign-in, transfer execution, active persona tabs (`Personal | Business | Wealth`), inline links, and full-bleed hero/callout bands. When a banking page requires visual rhythm, it uses a flat full-bleed trust-blue band rather than decorative gradients.
2. **Account-Opening Forest Green (`#0f7b4c`) — Commercially Consequential Commits**: Reserved strictly for "Open an account", "Apply for checking", and deposit-commitment actions (plus positive yield/posted-credit confirmation badges). Separating commit green from navigation blue tells the customer immediately that clicking initiates a formal banking relationship.
3. **Quiet Institutional Surfaces**: Pure `#ffffff` page canvases alternate with cool `#f3f6fa` account rails and `#ffffff` cards bordered by crisp `1px solid #d0dbe8` hairlines. Shadows stay flat and single-layered (`0 2px 6px rgba(15, 28, 46, 0.08)`).
4. **Regulator-Conscious Density**: Disclosure blocks (`.bk-disclosure`), fee breakdowns, and deposit-protection callouts are first-class architectural surfaces rather than buried footnotes.

---

## 2. Color System & WCAG 2.2 AA/AAA Contrast Matrix

### Light Mode (Default — `:root, [data-theme="light"], .light`)

| Role | Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Page Canvas | `--background` / `--bk-bg` | `#ffffff` | `--foreground` (`#0f1c2e`) | `17.13:1` | AAA |
| Account Rail / Surface | `--surface` / `--bk-surface` | `#f3f6fa` | `--foreground` (`#0f1c2e`) | `15.80:1` | AAA |
| Primary Ink | `--foreground` / `--bk-ink` | `#0f1c2e` | `#ffffff` | `17.13:1` | AAA |
| Secondary Ink | `--bk-ink-secondary` | `#334155` | `#ffffff` | `10.35:1` | AAA |
| Muted / Disclosure Ink | `--muted-foreground` | `#4b5a6f` | `#ffffff` / `#f3f6fa` | `7.02:1` / `6.48:1` | AAA / AA |
| Trust Blue Primary CTA | `--primary` / `--bk-primary` | `#0b5ed7` | `#ffffff` (`--primary-foreground`) | `5.84:1` | AA |
| Deep Link / Primary Hover | `--bk-primary-hover` | `#084bb0` | `#ffffff` | `7.94:1` | AAA |
| Account-Opening Green CTA | `--highlight` / `--bk-highlight` | `#0f7b4c` | `#ffffff` (`--highlight-foreground`) | `5.31:1` | AA |
| Open-Green Hover | `--bk-highlight-hover` | `#0b603b` | `#ffffff` | `7.63:1` | AAA |
| Pending / Limit Warning | `--warning` / `--bk-warning` | `#a15100` | `#ffffff` | `5.69:1` | AA |
| Validation / Alert Error | `--destructive` / `--bk-crimson` | `#b91c3a` | `#ffffff` | `6.38:1` | AA |
| Hairline Border | `--border` / `--bk-border` | `#d0dbe8` | `#ffffff` | Non-text UI divider | Structural |

### Dark Mode Companion (`[data-theme="dark"], .dark`)

| Role | Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Dark Canvas | `--background` / `--bk-bg` | `#0b111c` | `--foreground` (`#f1f5f9`) | `17.25:1` | AAA |
| Dark Account Card | `--surface` / `--card` | `#131c2e` | `--foreground` (`#f1f5f9`) | `15.54:1` | AAA |
| Dark Muted Ink | `--muted-foreground` | `#94a3b8` | `#131c2e` | `6.64:1` | AA |
| Dark Trust Blue Primary | `--primary` | `#60a5fa` | `#0b111c` (`--primary-foreground`) | `7.43:1` | AAA |
| Dark Open-Account Green | `--highlight` | `#34d399` | `#0b111c` (`--highlight-foreground`) | `9.83:1` | AAA |
| Dark Inline Blue Link | `--bk-blue-link` | `#60a5fa` | `#131c2e` | `6.70:1` | AA |
| Dark Alert Crimson | `--destructive` | `#fb7185` | `#131c2e` | `6.33:1` | AA |
| Dark Warning Amber | `--warning` | `#fbbf24` | `#131c2e` | `10.20:1` | AAA |

> **Critical Dark-Mode Ink Rule**: Dark-mode primary `#60a5fa` and open-green `#34d399` MUST ALWAYS pair with dark midnight `#0b111c` button text (`var(--primary-foreground)` / `var(--highlight-foreground)`) — never white text — to achieve `7.43:1` and `9.83:1` AAA legibility.

---

## 3. Typography System

Bankline relies on **weight contrast within a single sans-serif family (`Inter`)** for all marketing, navigation, card, and disclosure text, paired with **`JetBrains Mono`** exclusively for monetary balances, APY rates, routing codes, masked suffixes, and transaction IDs.

| Register | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display Airy | `Inter` | `clamp(2rem, 3.6vw, 2.75rem)` | `300` | `1.18` | `-0.02em` | Calm, open hero display on full-bleed trust-blue or crisp white bands |
| Callout Display Bold | `Inter` | `2rem` (`32px`) | `700` | `1.12` | `-0.02em` | High-impact APY callouts and cash bonus headlines |
| Section Heading (H2) | `Inter` | `1.625rem` (`26px`) | `600` | `1.25` | `-0.015em` | Section headers (`Manage everyday balances`, `Compare account tiers`) |
| Card Title (H3) | `Inter` | `1.125rem` (`18px`) | `600` | `1.35` | `-0.01em` | Account card titles (`Total Checking`, `Premier Savings`) |
| Body Default | `Inter` | `0.9375rem` (`15px`) | `400` | `1.55` | `0` | Account terms, onboarding instructions, FAQ answers |
| Button Label | `Inter` | `0.875rem` (`14px`) | `600` | `1.15` | `0.015em` | Primary blue, open-green, and outlined controls |
| Eyebrow / Table Header | `Inter` | `0.75rem` (`12px`) | `700` | `1.33` | `0.06em` | Uppercase section eyebrows, deposit-protection seals, ledger columns |
| Disclosure Copy | `Inter` | `0.75rem` (`12px`) | `400` | `1.45` | `0` | Mandatory regulatory paragraphs, APY qualifications, fee notes |
| Balance & Ledger Mono | `JetBrains Mono` | `0.8125rem–2rem` | `500`–`600` | `1.15` | `-0.01em` | All currency amounts, APY %, routing codes (`tabular-nums` mandatory) |

---

## 4. Geometry, Spacing & Elevation

- **Baseline Unit**: `8px` (`0.5rem`) with `4px` (`0.25rem`) micro steps for badges and input underlines.
- **Border Radius Scale**:
  - `0px` (`--radius-none`): Full-bleed trust-blue bands, persona tabs, underline text inputs, ruled disclosure blocks.
  - `4px` (`--radius-xs`): Account-opening green buttons, secondary outline buttons, status badges.
  - `5px` (`--radius-sm`): Trust-blue primary CTA buttons and active nav indicators.
  - `6px` (`--radius` / `--radius-md`): Signature Bankline account cards, transfer panels, and product comparison tiles.
  - `8px` (`--radius-lg`): Receipt inspector drawers, modal dialogs, and command palette.
  - `9999px` (`--radius-pill`): Circular icon badges and slim progress tracks only.
- **Elevation Tiers**:
  - **Level 0**: Flat page canvas and full-bleed trust-blue bands (`box-shadow: none`).
  - **Level 1**: Standard cards with `1px solid var(--border)` and subtle `var(--bk-shadow-card)`.
  - **Level 2**: Featured tier / active account deck with `2px solid var(--primary)` and `var(--bk-shadow-elevated)`.
  - **Level 3**: Receipt inspector drawers and `⌘K` palette (`var(--bk-shadow-drawer)`).

---

## 5. Hero Card & Visual Centerpiece Architecture

Bankline's Hero Centerpiece is an **Interactive Household Balance & APY Estimator Card** sitting beside the institutional hero message inside a crisp trust-blue or structured light hero band:

- **Specular Hairline Framing**: Clean `1px solid var(--border)` border with `inset 0 1px 0 rgba(255,255,255,0.12)` in dark mode or crisp institutional layered hairline shadow in light mode.
- **Real Interactive Controls**: Switchable checking / high-yield savings / rewards card tabs, live balance privacy mask toggle (`•••• 4812`), and interactive savings deposit slider recalculating annual APY interest (`4.35% APY`) in real time with `tabular-nums` formatting (`$1,522.50 / yr`).
- **Precision SVG Cashflow Telemetry**: Calibrated coordinate grid lines, explicit `$` axis units, smooth polyline + subtle fill wash, and opaque rounded endpoint label pills (`rx="4"`) preventing any label-on-line collision.

---

## 6. Card Archetypes & Do / Don't

### Card Archetypes
1. **Account Balance Card (`.bk-card`)**: Account name + masked suffix, large tabular balance, available vs pending split, and direct `Transfer` / `Statements` actions.
2. **Featured Product Tier Card (`.bk-card-featured`)**: `2px solid var(--primary)` rim, concise benefit checklist, fee-waiver disclosure line, and `.bk-btn-open` green commit CTA.
3. **Underline Transfer & Sign-In Card**: Clean white card housing bottom-bordered `.bk-input-underline` fields, inline validation rules, and trust-blue submit button.
4. **Ruled Disclosure Block (`.bk-disclosure`)**: Top and bottom `1px` borders, muted `12px` legal text, deep-blue (`--bk-blue-link`) inline citations, and boxed deposit-protection seal.

### Do / Don't
- **DO** separate Trust Blue (navigation/transfer) from Forest Green (open-account commitment).
- **DO** render every currency amount with `.toLocaleString("en-US", { minimumFractionDigits: 2 })` and `tabular-nums`.
- **DO** use `Inter 300` for calm large hero headlines (`>= 28px`) and `Inter 600` for product cards.
- **DON'T** use puffy `rounded-2xl` / `rounded-3xl` cards or pill CTAs — modest `4px–8px` radii define Bankline's institutional authority.
- **DON'T** introduce decorative neon gradients, mesh backdrops, or cartoon SVG illustrations of banks or coins.
- **DON'T** put bright saturated `#0b5ed7` links inside dense `.bk-disclosure` copy; use deeper `#084bb0` (`--bk-blue-link`) so disclosures remain calm and readable.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Bankline — Consumer Bank** full-pill actions paired with `var(--radius)` (`0.375rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0b5ed7` | `#60a5fa` | Primary series & lead KPI trend |
| `--chart-2` | `#0f7b4c` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#0e7490` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#a15100` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#64748b` | `#94a3b8` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(15, 28, 46, 0.08)` | `rgba(241, 245, 249, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4b5a6f` | `#94a3b8` | Tabular tick labels & legend captions |
