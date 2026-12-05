# DESIGN.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Visual Thesis & Spatial Rhythm

**Coffeehouse — Craft Retail** translates the tactile warmth of a specialty neighborhood roastery into a high-conversion digital flagship. Instead of clinical sterile white or generic dark SaaS chrome, the page breathes on warm oat-cream (`#f7f5f0`) and ceramic stone (`#eeebe4`), referencing unbleached filter paper, oak counters, and stoneware pitchers.

Every surface alternates with clear color-block cadence:
1. **Crisp Flagship Header** (`#ffffff` / `#fcfbf9` with a quiet layered drop shadow)
2. **Editorial Split Photographic Hero** (Warm oat-cream copy column paired with full-bleed studio beverage photography `/images/hero-pour.webp` and calibrated warm scrims)
3. **Pure-White Rounded Menu & Customizer Cards** (`#ffffff`, `12px` radius, `1px` `#ddd8ce` warm parchment border)
4. **Deep House-Green Feature & Rewards Ceremony Band** (`#1e3932` surface with `#ffffff` ink and `#cba258` roasted-gold star highlights)
5. **House-Green Bookend Footer** (`#1e3932` grounding the bottom of the storefront)

---

## 2. Four-Tier Earth-Green Color System & WCAG 2.2 AA Matrix

### Light Mode (Default Flagship)

| Token | Hex | Role | Contrast Audit |
| :--- | :--- | :--- | :--- |
| `--background` (`--cf-bg`) | `#f7f5f0` | Warm oat-cream page canvas | Base canvas |
| `--cf-ceramic` | `#eeebe4` | Filter rail & ceramic band divider | Subtle 1.09:1 step from canvas |
| `--surface` (`--card`) | `#ffffff` | Menu cards, customizer, modals | Crisp elevation over cream |
| `--foreground` (`--cf-house-green`) | `#1e3932` | Primary ink, dark feature bands, footer | **11.2:1 AAA** on `#f7f5f0` · **12.2:1 AAA** on `#ffffff` |
| `--cf-ink-secondary` | `#344d46` | Tasting notes & descriptions | **8.4:1 AAA** on `#ffffff` |
| `--muted-foreground` | `#526861` | Calories, pickup times, footnotes | **5.6:1 AA** on `#f7f5f0` · **6.1:1 AA** on `#ffffff` |
| `--accent` (`--cf-apron-green`) | `#006241` | Editorial section titles & active tabs | **6.74:1 AA+** on `#f7f5f0` · **7.35:1 AAA** on `#ffffff` |
| `--primary` (`--cf-brew-green`) | `#00754a` | Primary filled full-pill CTAs & FAB | **5.67:1 AA+** with `#ffffff` ink |
| `--cf-primary-hover` | `#005c3a` | Hovered / active primary pill fill | **7.9:1 AAA** with `#ffffff` ink |
| `--secondary` (`--cf-sage-light`) | `#d4e9e2` | Secondary botanical chips & valid tint | **9.6:1 AAA** with `#1e3932` ink |
| `--highlight` (`--cf-gold`) | `#cba258` | Loyalty star ceremony on House Green | **5.29:1 AA** on `#1e3932` · **5.29:1 AA** with `#1e3932` ink |
| `--cf-gold-ink-on-light` | `#7c5914` | Star tier text on light cream/white | **5.9:1 AA** on `#ffffff` |
| `--cf-gold-wash` | `#faf6ee` | Loyalty perk & subscription notice wash | Soft ceremonial background |
| `--warning` | `#9a6700` | Low-batch roast notice | **4.7:1 AA** on `#ffffff` |
| `--destructive` | `#b91c1c` | Validation error & item removal | **6.4:1 AA** on `#ffffff` |
| `--border` | `#ddd8ce` | Warm parchment 1px card border | Non-text UI hairline |

### Dark Mode Companion (`[data-theme="dark"]`, `.dark`)

| Token | Hex | Role | Contrast Audit |
| :--- | :--- | :--- | :--- |
| `--background` | `#111c19` | Deep roasted-pine canvas | Base dark canvas |
| `--surface` | `#182924` | Elevated dark botanical menu card | Clear surface separation |
| `--foreground` | `#f4f1ea` | Warm oat-ivory primary ink | **13.9:1 AAA** on `#111c19` |
| `--muted-foreground` | `#a4b9b1` | Calorie metadata & helper copy | **7.6:1 AAA** on `#111c19` |
| `--primary` | `#34d399` | High-luminance botanical mint CTA | **10.2:1 AAA** with `#0c1a16` ink |
| `--highlight` | `#dfc49d` | Warm pale roasted gold for star tiers | **9.5:1 AAA** on `#111c19` |
| `--border` | `#264038` | Dark pine card hairline | Non-text UI boundary |

**Gold Ceremony Rule:** Never use `#cba258` as a generic submit button or standard navigation highlight. Gold appears strictly on loyalty Star progress meters, tier badges (`Roasted Gold`, `Reserve Roaster`), and star redemption confirmations.

---

## 3. Typography Hierarchy

| Role | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Plus Jakarta Sans` | `clamp(34px, 4.4vw, 56px)` | `700–800` | `1.12` | `-0.025em` | Seasonal flagship headline |
| **Band Title (H1)** | `Plus Jakarta Sans` | `clamp(26px, 2.8vw, 36px)` | `700` | `1.2` | `-0.02em` | Section headers (`#006241` or `#ffffff` on dark) |
| **Card Title (H2)** | `Plus Jakarta Sans` | `20px–22px` | `700` | `1.3` | `-0.015em` | Beverage names & tier headers |
| **Body Lead** | `Plus Jakarta Sans` | `17px–18px` | `400–500` | `1.58` | `-0.01em` | Hero lead copy & tasting notes |
| **Body Default** | `Plus Jakarta Sans` | `15px` | `400` | `1.55` | `-0.01em` | Menu descriptions & policies |
| **Pill Button** | `Plus Jakarta Sans` | `14px–15px` | `600` | `1.2` | `-0.01em` | All `50px` pill CTAs and size tabs |
| **Tabular Telemetry** | `JetBrains Mono` | `12px–14px` | `500–600` | `1.3` | `0em` | Prices (`$5.85`), calories (`210 kcal`), Stars (`340 ★`), order IDs |

---

## 4. Hero Card & Visual Centerpiece Architecture

Retail coffeehouse experiences rely on tangible warmth and photographic craft:
- **Editorial Split Hero (`1.08fr / 0.92fr` desktop)**: Left column delivers the seasonal roast badge, tight-tracked `Plus Jakarta Sans` headline, primary Brew Green pill CTA + outlined secondary action, and a live tabular Loyalty Star Progress Ribbon. Right column embeds the verified local editorial photograph `/images/hero-pour.webp` inside a `16px` (`var(--radius-lg)`) rounded frame with locked `aspect-ratio: 4 / 3` (`CLS === 0`), `object-fit: cover`, `fetchPriority="high"`, subtle bottom warm-espresso gradient scrim (`linear-gradient(180deg, transparent 52%, rgba(18, 34, 29, 0.82) 100%)`), and an opaque frosted bottom tasting strip (`Alder St. Pour-Over · 210 kcal · +12 ★`) with zero text collision.
- **Anti-Cartoon Mandate**: Never approximate stoneware pitchers, latte foam, pastries, or café interiors with SVG polygons or clipart icons. All physical products use real studio photography; vector elements are strictly reserved for `@phosphor-icons/react` UI icons and calibrated loyalty rings/sparklines.

---

## 5. Card Archetypes & Elevation

1. **Menu Item Card (`.cf-card`)**: `#ffffff` background, `1px solid #ddd8ce`, `12px` radius, whisper-soft shadow (`0 0 0.5px rgba(30,57,50,0.14), 0 2px 6px rgba(30,57,50,0.07)`), subtle `-2px` hover lift, tabular price + optional calorie pill.
2. **Customizer Workbench Card**: Two-column modifier control frame with pill selectors (`Tall / Grande / Venti`, milk base pills, `- / +` shot counter) and a live sticky pickup summary rail.
3. **House-Green Rewards Ceremony Card (`.cf-house-band`)**: Solid `#1e3932` surface with `#ffffff` headings, `rgba(255,255,255,0.78)` captions, roasted-gold `#cba258` star icons, and inverted white pill CTAs (`#ffffff` fill, `#006241` ink).
4. **Floating Brew Order Button (`.cf-fab`)**: Optional `56px` circular `#00754a` action button carrying `--cf-shadow-fab` and `scale(0.95)` active compression.

---

## 6. Do / Don't

| Do | Don't |
| :--- | :--- |
| Pair warm oat-cream `#f7f5f0` with pure white `#ffffff` menu cards and `#1e3932` House Green bands. | Use pure `#000000` backgrounds or cold blue-grey SaaS cards. |
| Use `9999px` full-pill CTAs with `scale(0.95)` tactile press feedback. | Mix sharp `0px` buttons with `rounded-3xl` bloated cards. |
| Embed verified local `.webp` coffeehouse photography with locked aspect ratios and contrast scrims. | Draw cartoon coffee cups or steam curls with `<svg>` paths. |
| Reserve roasted gold `#cba258` strictly for loyalty Stars and tier ceremony. | Paint ordinary checkout or navigation links in gold. |
| Keep every price, calorie badge, and star count in `JetBrains Mono` with `tabular-nums`. | Allow shifting proportional widths when toggling cup sizes or shot counts. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Coffeehouse — Craft Retail** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#00754a` | `#34d399` | Primary series & lead KPI trend |
| `--chart-2` | `#cba258` | `#dfc49d` | Secondary comparison series |
| `--chart-3` | `#1e3932` | `#6ee7b7` | Positive / throughput / cohort series |
| `--chart-4` | `#0e7490` | `#38bdf8` | Warning / threshold / delta series |
| `--chart-5` | `#b45309` | `#fbbf24` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(30, 57, 50, 0.1)` | `rgba(244, 241, 234, 0.1)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#526861` | `#a4b9b1` | Tabular tick labels & legend captions |
