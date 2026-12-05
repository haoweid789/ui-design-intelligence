# Showcase — Masonry Gallery — Design Specification (v2.2.0)

## 1. Visual Thesis & Gallery-First Restraint

Showcase is a gallery-first visual discovery and designer portfolio design system. Interface chrome recedes into pure white (`#ffffff`), warm stone-ivory (`#f8f7f4`), and delicate lilac-grey hairlines (`#e6e4ec`) so creative work—3D studio sculpture, editorial typography, brand systems, and motion stills—supplies 100% of the chromatic richness.

Primary actions wear glossy near-black pills (`#0d0c22` in Light mode, inverted `#f5f5f9` in Dark Exhibition mode), while rose-crimson (`#d92b6b` Light / `#f472b6` Dark) is spent with surgical restraint on search submit circles, liked heart bounces, save indicators, and a single italicized editorial keyword in the hero headline.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA/AAA Verified)

### Light Mode (Default Gallery Wall)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | Primary gallery wall canvas | Base surface |
| `--surface` / `--app-bg` | `#f8f7f4` | Warm stone filter rail, search well, stat bands | `#0d0c22` ink: **18.2:1 (AAA)** |
| `--muted` | `#eeedf2` | Lilac-neutral thumbnail base frame & `PRO` badge fill | `#3d3a4e` ink: **9.1:1 (AAA)** |
| `--foreground` | `#0d0c22` | Headlines, shot authors, primary nav links | On `#ffffff`: **19.5:1 (AAA)** |
| `--sh-ink-secondary` | `#3d3a4e` | Curator descriptions, bios, modal prose | On `#ffffff`: **10.7:1 (AAA)** |
| `--muted-foreground` | `#5f5b70` | Like/view counts, timestamps, subtle labels | On `#ffffff`: **6.5:1 (AA+)** |
| `--primary` | `#0d0c22` | Glossy near-black pill CTAs (`Post a Brief`, `Hire`) | With `#ffffff` ink: **19.5:1 (AAA)** |
| `--accent` (`--sh-rose`) | `#d92b6b` | Search submit circle, active heart/save, editorial word | With `#ffffff` ink: **4.66:1 (AA)** |
| `--sh-rose-hover` | `#be1f5a` | Pressed/hovered rose action | With `#ffffff` ink: **5.68:1 (AA)** |
| `--sh-plum-surface` | `#3a3546` | `PRO+` badge fill & active search scope label | With `#ffffff` ink: **11.9:1 (AAA)** |
| `--border` | `#e6e4ec` | 1px gallery hairline dividers, chip borders | Subtle non-text boundary |
| `--success` | `#047857` | `Available Now` designer hiring status | On `#ffffff`: **5.48:1 (AA)** |
| `--warning` | `#b45309` | `Booking Q2` limited-slot status | On `#ffffff`: **5.02:1 (AA)** |
| `--destructive` | `#b91c1c` | Form validation & archive warnings | On `#ffffff`: **6.47:1 (AA)** |

### Dark Mode (Exhibition Dark Wall)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#0d0d12` | Deep obsidian exhibition wall | Base surface |
| `--surface` / `--card` | `#171720` | Elevated filter trays, cards, search wells | `#f5f5f9` ink: **15.8:1 (AAA)** |
| `--popover` | `#1f1f2b` | Shot inspector modal, select menus, palette | `#f5f5f9` ink: **14.2:1 (AAA)** |
| `--foreground` | `#f5f5f9` | Primary ivory headline & shot metadata ink | On `#0d0d12`: **17.8:1 (AAA)** |
| `--muted-foreground` | `#9b99ad` | Counters, tags, and secondary captions | On `#0d0d12`: **6.9:1 (AA+)** |
| `--primary` | `#f5f5f9` | Inverted ivory primary pill CTA | With `#0d0d12` ink: **17.8:1 (AAA)** |
| `--accent` (`--sh-rose`) | `#f472b6` | Luminous rose heart/save & search submit | With `#0d0d12` ink: **7.89:1 (AAA)** |
| `--border` | `#292938` | Crisp dark hairline borders | Subtle surface separation |

---

## 3. Typography System

Showcase unites two expressive typographic voices plus a tabular swatch monospace:

- **Display Flourish (`Instrument Serif`, 400 normal & italic)**: Used for monumental exhibition hero titles (`clamp(42px, 5vw, 68px)`, line-height `1.04`, tracking `-0.02em`) and italicized accented phrases in rose-crimson (`#d92b6b`). Never use `Instrument Serif` below `24px`.
- **UI & Editorial Sans (`Plus Jakarta Sans`, 400 / 500 / 600 / 700 / 800)**: Drives navigation, pill buttons, category tabs, search inputs, shot author lines, and talent bios. Tight weight discipline separates micro roles (`12px / 500` chips vs `13px / 700` pills vs `10px / 800` uppercase `PRO` badges).
- **Technical Monospace (`JetBrains Mono`, 400 / 500 / 600)**: Mandatory for all hex color swatch codes (`#D92B6B`), aspect ratios (`4:3`), like/view counters (`1,482`), and pricing rates (`$145/hr`) with `font-variant-numeric: tabular-nums`.

| Role | Family | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display | Instrument Serif | `clamp(42px, 5vw, 68px)` | 400 | `1.04` | `-0.02em` |
| Section Display | Instrument Serif | `36px` | 400 | `1.10` | `-0.015em` |
| Page Heading | Plus Jakarta Sans | `24px` | 700 | `1.22` | `-0.02em` |
| Card / Shot Title | Plus Jakarta Sans | `16px` | 700 | `1.30` | `-0.01em` |
| Body Copy | Plus Jakarta Sans | `15px` | 400 | `1.55` | `0` |
| Navigation & Pill CTA | Plus Jakarta Sans | `14px` | 600–700 | `1.00` | `0` |
| Shot Author Line | Plus Jakarta Sans | `13px` | 600 | `1.25` | `0` |
| Swatch / Metric Mono | JetBrains Mono | `12px` | 500 | `1.20` | `0` |
| `PRO` / `PRO+` Badge | Plus Jakarta Sans | `10px` | 800 | `1.00` | `0.06em` |

---

## 4. Hero Card & Visual Centerpiece Architecture

Showcase's hero adopts an asymmetric 2-column gallery exhibition layout (`1.05fr` editorial pitch + interactive search/discipline selector on the left; `0.95fr` locked-aspect studio media frame on the right):

1. **Bespoke Studio Media Plinth**: Embeds verified local studio 3D artwork (`/images/hero-sculpture.webp`) inside a `16px`-rounded frame (`aspect-ratio: 4 / 3`, `object-fit: cover`, `fetchPriority="high"`, `CLS === 0`) framed by a subtle `1px solid var(--border)` and soft top specular highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.7)`).
2. **Floating Author Credit & Live Swatch Capsule**: Anchored bottom-right over a calibrated contrast scrim (`rgba(13, 12, 34, 0.04)` to `0.36`), displaying a crisp white pill (`--sh-shadow-capsule`) with creator avatar, studio credit (`Sora Atelier`), and 5 extracted interactive color dots that copy hex codes directly from the hero.
3. **Interactive Audience & Discipline Switcher**: Above the hero headline, a pill segmented control switches between `Explore Work` and `Hire Studios`, dynamically updating hero bullet cues and live spotlight filter presets.

---

## 5. Surfaces, Geometry & Elevation

- **Radius Vocabulary**:
  - `4px` (`--radius-xs`): Compact `PRO` and `PRO+` status badges.
  - `8px` (`--radius-sm`): Custom select triggers, extracted color swatches, mini portfolio previews.
  - `12px` (`--radius-md` / `--radius`): Masonry shot thumbnails and studio cards.
  - `16px` (`--radius-lg`): Hero exhibition frame, shot inspector modal, pricing tier cards.
  - `9999px` (`--radius-pill`): Primary black pills, rose search submit, keyword filter chips, circular icon buttons, avatars.
- **Elevation Ladder**:
  - **Level 0 (Flat)**: Shot thumbnails at rest, category chips, filter bar. Zero drop shadows at rest so the grid stays visually airy.
  - **Level 1 (`--sh-shadow-card`)**: Subtle ambient shadow on story cards, pricing tiers, and hovered gallery surfaces.
  - **Level 2 (`--sh-shadow-capsule`)**: Floating hero credit pill and hover action overlays.
  - **Level 3 (`--sh-shadow-modal`)**: Shot inspector dialog and `⌘K` command palette over `var(--backdrop)` scrim.

---

## 6. Card Archetypes & Do / Don't Matrix

### Core Archetypes
1. **Masonry Shot Card**: Borderless `12px` rounded media tile (`4:3` or `4:5` aspect) with hover gradient scrim revealing shot title, Heart button (`.sh-heart-bounce`), and Save pill; single-line metadata row underneath (`Avatar · Studio · Badge · Likes · Views`). Optional 5-dot extracted swatch strip toggled via Settings.
2. **Talent Dossier Card**: Clean bordered card on `#ffffff` containing creator portrait, availability `StatusBadge`, discipline chips, tabular rate/response metrics, and a 3-thumbnail mini portfolio strip.
3. **Shot Inspector Modal**: Split or stacked `16px`-rounded dialog pairing full-bleed artwork with creator brief CTA, interactive appreciation toggle, and a 5-swatch clickable hex palette bar.

### Do / Don't

| Do | Don't |
| :--- | :--- |
| Keep page backgrounds pure `#ffffff` so gallery thumbnails own all saturation. | Don't wash gallery backgrounds in heavy gradients or dark grey boxes in Light mode. |
| Use glossy near-black pills (`#0d0c22`) for primary actions and keep rose `#d92b6b` scarce. | Don't make every button bright pink or apply generic multi-stop neon gradients. |
| Embed verified `.webp` studio photography/3D renders with locked `aspect-ratio` for physical artwork. | Don't draw physical sculptures, furniture, or interiors using clipart `<svg>` polygons. |
| Keep shot metadata strictly to one compact row below thumbnails. | Don't stack multi-paragraph descriptions beneath every masonry thumbnail. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Showcase — Masonry Gallery** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#d92b6b` | `#f472b6` | Primary series & lead KPI trend |
| `--chart-2` | `#0d0c22` | `#e4e4f0` | Secondary comparison series |
| `--chart-3` | `#2563eb` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#047857` | `#34d399` | Warning / threshold / delta series |
| `--chart-5` | `#d97706` | `#fbbf24` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(13, 12, 34, 0.08)` | `rgba(245, 245, 249, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#5f5b70` | `#9b99ad` | Tabular tick labels & legend captions |
