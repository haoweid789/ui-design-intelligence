# Ratewise — Finance Compare Design System Specification (`DESIGN.md`)

## 1. Visual Architecture & Editorial Comparison Philosophy

**Ratewise — Finance Compare** blends authoritative personal-finance journalism with precision comparison tables. Pages open on one saturated deep spruce-green editorial band (`#074730` → `#0c6b48`) carrying crisp white headlines and pale-lime verification badges, then transition sharply onto a quiet pure-white (`#ffffff`) and calm mint-wash (`#eef6f2`) analytical canvas where dense APR/APY matrices do the work:

- **Spruce-and-Mint Ladder**: One deep spruce green (`#0c6b48`) drives every primary action, active tab, and editorial rating star, supported by a stepped mint wash ladder (`#f6faf8` → `#eef6f2` → `#dff1e8` → `#c3e4d4`) that creates visual breathing room around data-dense tables without heavy borders or drop shadows.
- **Crisp Rectilinear Geometry**: Action buttons sit at `4px` (`0.25rem`) and comparison product cards stay tightly framed at `8px` (`0.5rem`), giving personal finance figures a trustworthy, utilitarian gravitas.
- **Pale-Lime Editorial Emphasis**: Where green-on-green would disappear, a restrained pale-lime wash (`#e8f8c2`) paired with deep spruce ink (`#102820`, `13.5:1 AAA`) marks expert-tip panels and recommended comparison tags.

---

## 2. Dual-Mode Color Matrix & Verified WCAG 2.2 Contrast Ratios

### Light Mode Default (`:root`, `[data-theme="light"]`, `.light`)

| Token | Hex / Value | Role | Contrast Pair & Ratio |
| :--- | :--- | :--- | :--- |
| `--rw-bg` / `--background` | `#ffffff` | Pure white comparison canvas & nav | Baseline |
| `--rw-surface` / `--surface` | `#eef6f2` | Calm mint-wash section panel | Soft surface wash |
| `--rw-surface-mint-100` | `#dff1e8` | Award ribbon & active chip tint | Stepped mint wash |
| `--rw-lime-panel` | `#e8f8c2` | Editorial expert-tip callout fill | `13.50:1` AAA with `#102820` ink |
| `--rw-ink` / `--foreground` | `#102820` | Deep spruce headings & product titles | `15.53:1` AAA on `#ffffff` · `14.12:1` AAA on `#eef6f2` |
| `--rw-ink-secondary` | `#284239` | Body editorial copy & spec-cell text | `10.74:1` AAA on `#ffffff` |
| `--rw-muted` | `#3f584f` | Disclosure notes, axis labels & captions | `7.52:1` AAA on `#ffffff` · `6.84:1` AA+ on `#eef6f2` |
| `--rw-primary` | `#0c6b48` | Deep spruce CTA fill, active tabs, stars | `6.34:1` AA+ with `#ffffff` ink |
| `--rw-forest` | `#074730` | Hero band dark anchor & dark stat block | `10.89:1` AAA with `#ffffff` ink |
| `--rw-highlight` | `#10b981` | Yield bar fill & benchmark accent | `7.75:1` AAA with `#072217` dark ink |
| `--rw-link-blue` | `#0b5cad` | Supporting reference inline links | `6.81:1` AA+ on `#ffffff` |
| `--rw-amber` | `#a15407` | Intro-period & variable-rate notice | `5.68:1` AA on `#ffffff` |
| `--rw-crimson` | `#b91c1c` | Validation error & fee penalty alert | `6.47:1` AA on `#ffffff` |
| `--rw-border` | `#d6e5de` | `1px` comparison row divider hairline | Structural rule |

### Dark Mode Companion (`[data-theme="dark"]`, `.dark`)

| Token | Hex / Value | Role | Contrast Pair & Ratio |
| :--- | :--- | :--- | :--- |
| `--rw-bg` / `--background` | `#0b1411` | Deep spruce-black dark canvas | Baseline |
| `--rw-surface` / `--card` | `#13221d` | Dark spruce comparison card surface | Elevated tile |
| `--rw-ink` / `--foreground` | `#edf7f2` | Pale-mint primary headline ink | `16.72:1` AAA on `#0b1411` |
| `--rw-muted` | `#96b4a8` | Dark disclosures & column captions | `8.51:1` AAA on `#0b1411` |
| `--rw-primary` | `#34d399` | Dark emerald CTA fill (ALWAYS dark ink) | `10.64:1` AAA with `#0b1411` ink |
| `--rw-highlight` | `#a3e635` | Dark lime top-pick badge fill | `12.92:1` AAA with `#0b1411` ink |
| `--rw-border` | `#213930` | Dark spruce `1px` row hairline | Structural rule |

---

## 3. Typography Scale & Weight-Contrast Hierarchy

| Role | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Space Grotesk` | `clamp(32px, 4.2vw, 50px)` | `700` | `1.12` | `-0.025em` | Editorial spruce hero headline |
| **Section Heading** | `Space Grotesk` | `clamp(22px, 2.8vw, 32px)` | `700` | `1.18` | `-0.02em` | Matrix & guide section openers |
| **Card Title** | `Space Grotesk` | `17px`–`20px` | `700` | `1.28` | `-0.015em` | Institution name & calculator heading |
| **Editorial Body** | `Inter` | `15px`–`16px` | `400` | `1.55` | `0` | Guide paragraphs & methodology copy |
| **UI Control Label** | `Inter` | `13px`–`14px` | `700` | `1.2` | `0.02em` | Crisp 4px buttons, tabs, table headers |
| **Headline Rate** | `JetBrains Mono` | `24px`–`32px` | `700` | `1.1` | `-0.02em` | `5.15% APY`, `6.08% APR`, `+$2,575` |
| **Spec / Disclosure** | `JetBrains Mono` | `11px`–`12.5px` | `500`–`600` | `1.35` | `0.04em` | Min deposit, effective APR, fee breakdown |

---

## 4. Hero Card & Visual Centerpiece Architecture

Ratewise's hero pairs a deep spruce editorial banner (`#074730` → `#0c6b48`) with a crisp pure-white **Interactive Savings & Mortgage Rate Hero Selector Card** framed in layered hairlines (`border: 1px solid var(--rw-border-strong)`, `box-shadow: var(--rw-shadow-hero-card)`):

1. **Product Category Switcher**: Tabs for `High-Yield Savings`, `12-Month CD`, `30-Yr Mortgage`, and `Cash-Back Cards` immediately swap benchmark rates, active top-pick institution, and projection formula.
2. **Interactive Deposit / Loan Slider & Live Output**: Dragging the amount slider recalculates projected 12-month compound earnings (or estimated monthly P&I mortgage payment) formatted with `.toLocaleString("en-US")` and `.rw-mono`.
3. **Precision APY/APR Benchmark SVG Chart**: Renders a labeled horizontal coordinate grid (`var(--chart-grid)`), Top-Pick vs National Average spread bars/curve, and **opaque rounded SVG label pills (`rx="4"`)** with generous spacing so numeric rates never collide with bars or gridlines.

---

## 5. Card Archetypes & Hairline Separation

| Archetype | Radius | Border / Surface | Purpose |
| :--- | :--- | :--- | :--- |
| **Hero Rate Selector Card** | `0.5rem` | `#ffffff` + `1px solid var(--rw-border-strong)` + layered shadow | Interactive hero benchmark selector |
| **Comparison Matrix Card** | `0.5rem` | `#ffffff` + `1px solid var(--rw-border-strong)` + inner `1px` row hairlines | Institution APR/APY comparison table |
| **Mint Section Panel (`.rw-mint-band`)** | `0.75rem` | `#eef6f2` wash, flat shadowless separation | Category cards, methodology & disclosures |
| **Expert-Tip Lime Callout (`.rw-lime-callout`)** | `0.5rem` | `#e8f8c2` fill + `#074730` nested dark stat block | Editorial analyst takeaways & multipliers |

---

## 6. Do's and Don'ts

### Do
- Open editorial views with one spruce hero band (`#074730` → `#0c6b48`) then drop cleanly to `#ffffff` and `#eef6f2` bands.
- Keep filled CTA buttons crisp and rectilinear (`4px` radius, `font-weight: 700`).
- Use `#0c6b48` for actions and active indicators, and `#0b5cad` exclusively for inline reference citations.
- Display every APY, APR, minimum deposit, and compound earnings total in `.rw-mono` (`tabular-nums`) with `.toLocaleString("en-US")`.

### Don't
- Don't put white text on `#e8f8c2` pale-lime or dark-mode `#34d399` emerald fills—always pair bright fills with dark spruce ink (`#102820` / `#0b1411`).
- Don't draw cartoon piggy banks, coin stacks, or houses in SVG; use precision charts with opaque `rx="4"` pill labels or verified studio photography.
- Don't use puffy `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or purple/pink gradients.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Ratewise — Finance Compare** full-pill actions paired with `var(--radius)` (`0.25rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0c6b48` | `#34d399` | Primary series & lead KPI trend |
| `--chart-2` | `#10b981` | `#a3e635` | Secondary comparison series |
| `--chart-3` | `#0b5cad` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#a15407` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#c084fc` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(16, 40, 32, 0.09)` | `rgba(237, 247, 242, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#3f584f` | `#96b4a8` | Tabular tick labels & legend captions |
