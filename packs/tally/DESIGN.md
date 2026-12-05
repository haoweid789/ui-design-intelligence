# DESIGN.md — Tally — Corporate Spend Visual Specification (v2.2.0)

## 1. Aesthetic Thesis

**Tally — Corporate Spend** reads like an audited executive ledger: crisp white (`#ffffff`) pages, warm stone (`#f4f2f0`) grouping panels, near-black (`#0c0a08`) regular-weight grotesque typography, and razor-clean `#dfdddb` structural hairlines. Chromatic energy is intentionally rationed so finance teams can scan dense spend tables without visual fatigue.

A single electric acid-lime (`#d9f018` light / `#e4f222` dark) carries primary intent — issuance CTAs, featured pricing borders, and live policy utilization markers — always anchored by `#0c0a08` dark ink (`15.46:1` AAA light, `16.02:1` AAA dark). Every secondary action shifts cleanly to `#1a1919` charcoal pills with `#ffffff` ink (`17.54:1` AAA) or recessed warm stone controls.

---

## 2. Empirical Palette Matrix (Light & Dark + WCAG Verification)

### Light Mode (Default)

| Token | Hex / Value | Role | Contrast vs Paired Surface | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--tl-bg`) | `#ffffff` | Primary canvas, tables, pricing tiers, inputs | `19.76:1` vs `#0c0a08` | AAA |
| `--app-bg` (`--tl-app-bg`) | `#faf9f7` | Subtle stone-tinted workspace backdrop | `18.82:1` vs `#0c0a08` | AAA |
| `--surface` (`--tl-surface`) | `#f4f2f0` | Warm stone cards, feature tiles, CTA banners | `17.70:1` vs `#0c0a08` | AAA |
| `--foreground` (`--tl-ink`) | `#0c0a08` | Headlines, table values, active nav labels | `19.76:1` on `#ffffff` | AAA |
| `--muted-foreground` (`--tl-muted`) | `#686663` | Headline continuations, descriptions, captions | `5.72:1` on `#ffffff` / `5.13:1` on `#f4f2f0` | AA |
| `--primary` (`--tl-lime`) | `#d9f018` | Primary CTA fill, featured tier 3px border | `15.46:1` vs `#0c0a08` (`--primary-foreground`) | AAA |
| `--tl-lime-hover` | `#c8de12` | Hover state for primary acid-lime CTA | `13.09:1` vs `#0c0a08` | AAA |
| `--secondary` (`--tl-charcoal`) | `#1a1919` | Charcoal secondary pills, top bar, footer | `17.54:1` vs `#ffffff` (`--secondary-foreground`) | AAA |
| `--tl-on-charcoal-muted` | `#b5b3af` | Secondary footer links & legal copy on charcoal | `8.38:1` on `#1a1919` | AAA |
| `--tl-olive-ink` | `#596e00` | Accessible tinted ink/icon on light surfaces | `5.75:1` on `#ffffff` / `5.15:1` on `#f4f2f0` | AA |
| `--border` (`--tl-border`) | `#dfdddb` | Razor-clean 1px border for cards and tables | Tonal structural partition | UI |
| `--input` (`--tl-border-strong`) | `#d2cecb` | Form field outlines and comparison rules | Clear field boundary | UI |
| `--success` | `#146c43` | Approved policy, settled ACH, treasury yield | `6.45:1` on `#ffffff` | AA |
| `--warning` | `#9a5504` | Receipt missing, approaching monthly cap | `5.71:1` on `#ffffff` | AA |
| `--destructive` | `#b91c1c` | Flagged out-of-policy spend, frozen card alert | `6.47:1` on `#ffffff` | AA |

### Dark Mode (`[data-theme="dark"]`, `.dark`)

| Token | Hex / Value | Role | Contrast vs Paired Surface | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--tl-bg`) | `#0e0e0d` | Warm obsidian primary canvas | `17.56:1` vs `#f5f4f1` | AAA |
| `--app-bg` (`--tl-app-bg`) | `#131311` | Recessed app workspace canvas | `16.90:1` vs `#f5f4f1` | AAA |
| `--surface` (`--tl-surface`) | `#181816` | Dark stone cards, sidebars, filter bars | `16.17:1` vs `#f5f4f1` | AAA |
| `--foreground` (`--tl-ink`) | `#f5f4f1` | Warm alabaster primary ink | `17.56:1` on `#0e0e0d` | AAA |
| `--muted-foreground` (`--tl-muted`) | `#a8a5a0` | Supporting clauses, timestamps, captions | `7.87:1` on `#0e0e0d` / `7.24:1` on `#181816` | AAA |
| `--primary` (`--tl-lime`) | `#e4f222` | Luminous acid-lime primary CTA | `16.02:1` vs `#0c0a08` (`--primary-foreground`) | AAA |
| `--secondary` (`--tl-charcoal`) | `#262522` | Elevated charcoal secondary pill surface | `14.18:1` vs `#f5f4f1` | AAA |
| `--border` | `rgba(245, 244, 241, 0.13)` | Crisp dark structural border | Tonal separation | UI |
| `--success` | `#4ade80` | Approved policy & settled cashflow | `10.20:1` on `#181816` | AAA |
| `--warning` | `#fbbf24` | Pending review & threshold alert | `10.65:1` on `#181816` | AAA |
| `--destructive` | `#f87171` | Out-of-policy block & card freeze | `6.43:1` on `#181816` | AA |

> **CRITICAL CONTRAST RULE**: Acid-lime (`#d9f018` / `#e4f222`) has ~`1.28:1` luminance contrast against white. Never place `#ffffff` text on acid-lime, and never render acid-lime text directly over `#ffffff` or `#f4f2f0`. Always pair acid-lime fills with `#0c0a08`, and use `--tl-olive-ink` (`#596e00`) for tinted text or icons on light canvases.

---

## 3. Typography Scale & Two-Tone Hierarchy

**Primary Sans & Display**: `Inter` (`--font-sans`, `--font-display`) — kept predominantly at weight `400` (`500` reserved for compact control labels and table headers; never `700`–`900` marketing shout headlines).
**Financial Mono**: `JetBrains Mono` (`--font-mono`) with `font-variant-numeric: tabular-nums` for currency balances, card numbers, limits, APY rates, and transaction identifiers.

| Role | Size (px / rem) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `64px` (`4rem`) | `400` | `64px` (`1.0`) | `-0.02em` | Marketing hero headline (clamps `36px` mobile -> `64px` desktop) |
| **Section XL** | `48px` (`3rem`) | `400` | `50px` (`1.04`) | `-0.015em` | Primary section statements |
| **Section LG** | `40px` (`2.5rem`) | `400` | `42px` (`1.05`) | `-0.01em` | Product & treasury pillar titles |
| **Heading MD** | `28px` (`1.75rem`) | `400` | `32px` (`1.14`) | `-0.01em` | Two-tone intros, KPI totals, plan names |
| **Heading SM** | `24px` (`1.5rem`) | `400` | `28px` (`1.17`) | `0` | Card-group sub-headings, modal titles |
| **Card Title** | `20px` (`1.25rem`) | `400` | `26px` (`1.30`) | `0` | Stone feature card headers, CTA banner title |
| **Lead** | `18px` (`1.125rem`) | `400` | `24px` (`1.33`) | `0` | Hero supporting sentence |
| **Body** | `16px` (`1rem`) | `400` | `24px` (`1.50`) | `0` | Default body copy, primary buttons |
| **Body Tight** | `16px` (`1rem`) | `400` | `22px` (`1.375`) | `0` | Card descriptions, input text |
| **UI / Table SM** | `14px` (`0.875rem`) | `400` / `500` | `20px` (`1.43`) | `0` | Navigation links, ledger cells, pricing rows |
| **Mono Metric** | `13px` (`0.8125rem`) | `500` | `18px` (`1.38`) | `0` | Tabular amounts, card last-4, receipt codes |
| **Eyebrow** | `11px` (`0.6875rem`) | `500` | `16px` (`1.45`) | `+0.06em` | Uppercase section & table column headers |

### Signature Two-Tone Headline Formula

Instead of bolding words, split key headings into a full-ink primary clause and a muted continuation clause:

```tsx
<h1 className="text-[clamp(2.25rem,4.4vw,4rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[var(--foreground)]">
  Spend controls that enforce themselves.{" "}
  <span className="text-[var(--muted-foreground)]">
    Close the books before month-end starts.
  </span>
</h1>
```

---

## 4. Spacing Cadence, Surfaces & Border Grammar

- **Base Grid**: `8px` scale with `4px` and `12px` micro-steps (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `128px`).
- **Containers**: `1312px` centered marketing column (`64px` desktop side margins, `24px` tablet, `16px` mobile); `1440px` app workspace container.
- **Section Rhythm**: Separate marketing bands by `128px` desktop (`64px` mobile); pad stone CTA banners at `64px` desktop (`28px` mobile); pad pricing tiers at `40px 32px`.
- **Border Radius Ladder**:
  - `4px` (`0.25rem`): Keyboard shortcuts (`<kbd>`), inline compact tags.
  - `6px` (`0.375rem`, `--radius` / `--radius-btn`): Primary acid-lime buttons, inputs, sidebar nav rows.
  - `8px` (`0.5rem`, `--radius-md`): Large `52px` hero CTA, pricing tiers, tier tabs.
  - `12px` (`0.75rem`, `--radius-card`): Warm stone feature cards, metallic virtual card widget, CTA banners, email-capture wrapper.
  - `9999px` (`--radius-pill`): Charcoal secondary pills, filter tabs, status badges.

---

## 5. Elevation & Shadow Formulas

Tally relies on **tonal surface contrast** (`#f4f2f0` stone against `#ffffff` canvas + `1px solid #dfdddb`) rather than drop shadows:

| Level | Formula | Permitted Surfaces |
| :--- | :--- | :--- |
| **0 — Canvas** | `none` | Page background, full-bleed bands, ledger rows |
| **1 — Tonal Stone** | `border: 1px solid var(--border)` + `var(--surface)` fill | Feature cards, summary tiles, sidebar panels |
| **2 — Micro-Contact** | `var(--tl-shadow-card)`: `0 1px 2px rgba(12,10,8,0.04), 0 0 0 1px rgba(12,10,8,0.03)` | White ledger containers on `--app-bg`, floating controls |
| **3 — Sheet / Dialog** | `var(--tl-shadow-sheet)`: `0 14px 34px -10px rgba(12,10,8,0.12), 0 2px 6px rgba(12,10,8,0.05)` | `⌘K` Command Palette, approval detail sheets, modals |
| **4 — Metallic Card** | `var(--tl-shadow-virtual)`: `0 18px 34px -14px rgba(12,10,8,0.30), inset 0 1px 0 rgba(255,255,255,0.14)` | Interactive corporate virtual card widget |

---

## 6. Core Card & Control Archetypes

1. **Primary Acid-Lime CTA (`42px` / `52px` hero / `34px` nav)**: `bg-[var(--primary)] text-[var(--primary-foreground)] rounded-[var(--radius-btn)] font-medium`. Always single per band.
2. **Charcoal Secondary Pill (`36px`–`42px`)**: `bg-[var(--tl-charcoal)] text-[var(--tl-on-charcoal)] rounded-full px-5`. Pairs beside acid-lime actions ("View demo", "Freeze card", "Contact treasury").
3. **Warm Stone Feature Tile**: `bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-card)] p-6` with two-tone `20px` title, crisp top-right action arrow, and live product module.
4. **Featured Pricing Tier**: White `bg-[var(--card)]` with `border-[3px] border-[var(--primary)] rounded-[var(--radius-md)]` and an acid-lime top tier badge (`#0c0a08` ink) — never a neon-flooded card background.
5. **Metallic Virtual Card Widget**: `var(--tl-card-metallic)` brushed charcoal chassis (`1.586:1` ISO aspect ratio), crisp `1px` top specular edge (`var(--tl-card-edge)`), `JetBrains Mono` card suffix, acid-lime utilization bar, and instant freeze toggle.
6. **Expense Policy Ledger Card**: White `var(--card)` container with `1px solid var(--border)`, `var(--app-bg)` mono-eyebrow header row, right-aligned tabular currency cells, inline receipt status badges, and one-click policy approval pop.

---

## 7. Do / Don't Guardrails

### Do
- Ration `#d9f018` (`#e4f222` dark) strictly to the primary action on a surface, featured pricing borders, and live progress indicators.
- Keep `#0c0a08` dark ink on every acid-lime fill across both Light and Dark modes.
- Pair acid-lime actions with `#1a1919` charcoal pills or warm stone soft buttons.
- Maintain weight-`400` display statements with the two-tone ink/muted clause split.
- Enforce `font-mono tabular-nums` on every financial figure, APY, limit, and transaction ID.

### Don't
- Don't place white `#ffffff` text on acid-lime fills or render acid-lime text directly over `#ffffff`.
- Don't stack drop shadows onto warm stone cards (`shadow-2xl` is banned).
- Don't introduce extra brand hues (neon cyan, violet, or magenta gradients). Status hues belong exclusively to semantic approval badges and chart series.
- Don't bold marketing hero headings past `500` or mix decorative serifs into the grotesque ledger hierarchy.
- Don't use pure `#000000` (`bg-black`, `text-black`) — always use warm `#0c0a08` ink or `#1a1919` charcoal.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Tally — Corporate Spend** full-pill actions paired with `var(--radius)` (`0.375rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#1a1919` | `#e4f222` | Primary series & lead KPI trend |
| `--chart-2` | `#596e00` | `#f5f4f1` | Secondary comparison series |
| `--chart-3` | `#146c43` | `#4ade80` | Positive / throughput / cohort series |
| `--chart-4` | `#9a5504` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#b91c1c` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(12, 10, 8, 0.08)` | `rgba(245, 244, 241, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#686663` | `#a8a5a0` | Tabular tick labels & legend captions |
