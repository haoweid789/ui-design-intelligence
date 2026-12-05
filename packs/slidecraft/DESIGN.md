# DESIGN.md — Slidecraft — AI Decks (v2.2.0)

Slidecraft structures presentation software as a calm journey from starry twilight-navy (`#0c1024`) through luminous sky horizons (`#38bdf8`) into crisp paper clarity (`#f7f9ff`). Every surface favors rounded `16px` slide frames, hairline top lighting, tight geometric headings, and zero visual clutter around the active story.

---

## 1. Color System & Verified WCAG 2.2 Contrast Matrix

### Dark Mode (Default — Twilight Studio)

| Token | Hex / Value | Role | Paired Ink | Contrast | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--sc-bg`) | `#0c1024` | Primary starry twilight canvas | `#f5f7ff` (`--foreground`) | `17.60:1` | AAA |
| `--app-bg` (`--sc-app-bg`) | `#090c1c` | Outline rail & docked stage tray | `#f5f7ff` (`--foreground`) | `18.30:1` | AAA |
| `--surface` (`--sc-surface`) | `#161c3a` | 16px rounded slide card & panels | `#f5f7ff` (`--foreground`) | `15.56:1` | AAA |
| `--surface` vs Muted Ink | `#161c3a` | Slide indices & speaker cues | `#a9b7d6` (`--muted-foreground`) | `8.27:1` | AAA |
| `--primary` (`--sc-sky`) | `#38bdf8` | Primary CTA pills & active indicators | `#081521` (`--primary-foreground`) | `8.60:1` | AAA |
| `--highlight` (`--sc-lavender`) | `#a78bfa` | AI outline badges & accent tags | `#0c1024` (`--highlight-foreground`) | `6.92:1` | AA+ |
| `--success` | `#4ade80` | Published deck state on `--surface` | `#161c3a` | `9.55:1` | AAA |
| `--warning` | `#fbbf24` | Draft review state on `--surface` | `#161c3a` | `9.97:1` | AAA |
| `--destructive` | `#fb7185` | Delete & validation errors on `--surface` | `#161c3a` | `6.19:1` | AA |

### Light Mode (Sky-Paper Reading & Print Mode)

| Token | Hex / Value | Role | Paired Ink | Contrast | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--sc-bg`) | `#f7f9ff` | Bright sky-paper studio ground | `#11162b` (`--foreground`) | `17.00:1` | AAA |
| `--surface` (`--sc-surface`) | `#ffffff` | Crisp slide cards & pricing grid | `#11162b` (`--foreground`) | `17.90:1` | AAA |
| `--surface` vs Muted Ink | `#ffffff` | Captions, dates, deck notes | `#4d5878` (`--muted-foreground`) | `7.04:1` | AAA |
| `--primary` (`--sc-sky`) | `#0369a1` | Primary sky-cobalt CTA pill | `#ffffff` (`--primary-foreground`) | `5.93:1` | AA |
| `--highlight` (`--sc-lavender`) | `#6d28d9` | AI assist pill & featured badge | `#ffffff` (`--highlight-foreground`) | `7.10:1` | AAA |

> **Hard Contrast Rule**: Never put `#ffffff` text on `#38bdf8` sky pills (`2.1:1` fail). Always bind text inside primary sky pills to `var(--primary-foreground)` (`#081521` in Dark, `#ffffff` on `#0369a1` in Light).

---

## 2. Typography Scale & Tracking

- **Display & UI Sans (`--font-sans`)**: `Plus Jakarta Sans` — clean rounded geometric terminals that stay warm at `56px` headlines and crisp at `13px` toolbar labels.
- **Technical Monospace (`--font-mono`)**: `JetBrains Mono` — mandatory `font-variant-numeric: tabular-nums` for slide counters (`02 / 05`), aspect readouts (`16:9`), viewer dwell timings (`2m 14s`), and pricing numbers.

| Role | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display | `clamp(2.25rem, 4.4vw, 3.75rem)` | `700` | `1.06` | `-0.03em` | Marketing opening & closing statements |
| Section Heading | `clamp(1.75rem, 2.8vw, 2.5rem)` | `700` | `1.14` | `-0.025em` | Feature bands & pricing header |
| Slide Title | `1.75rem` (`28px`) | `700` | `1.2` | `-0.02em` | Live editable slide headline inside 16:9 frame |
| Card Title | `1.125rem` (`18px`) | `600` | `1.35` | `-0.015em` | Deck library items, outline headings |
| Body Copy | `0.9375rem` (`15px`) | `500` | `1.55` | `0` | Slide narrative prose and helper descriptions |
| Kicker Tag | `0.75rem` (`12px`) | `700` | `1.2` | `+0.08em` | Uppercase section & slide layout tags |
| Mono Telemetry | `0.75rem` (`12px`) | `500` | `1.3` | `0` | Tabular slide ratios, viewer counts, shortcuts |

---

## 3. Surfaces, Borders & Specular Elevation

- **Corner Radius Ladder**:
  - `1rem` (`16px`, `--radius`): Signature rounded deck cards, hero stage frame, and modals.
  - `0.75rem` (`12px`, `--radius-md`): Secondary inspector trays and nested slide panels.
  - `0.5rem` (`8px`, `--radius-sm`): Outline thumbnails, text inputs, and keycap hints.
  - `9999px` (`--radius-pill`): Primary pill CTAs, theme switcher pills, layout tabs, status badges.
- **Specular Hairline Depth**: Dark cards never rely on muddy drop shadows alone. Pair `1px solid var(--border)` with `inset 0 1px 0 rgba(255, 255, 255, 0.14)` (`--sc-shadow-card`) so the upper edge catches soft twilight sky light.

---

## 4. Hero Card & Visual Centerpiece Architecture

Every Slidecraft landing page opens with an interactive **Live Deck Stage Hero Card** beside the headline (never a static mockup or empty decorative halo):

1. **Specular Twilight Frame**: Elevated `16px` rounded container (`--sc-shadow-stage`) with `1px` top highlight, subtle radial sky glow (`--sc-sky-horizon`), and crisp stage chrome showing slide ratio (`16:9`), slide index (`01 / 05`), and live theme pill switches (`Twilight`, `Dawn`, `Nebula`, `Ice`).
2. **Real Interactive Controls**: Visitors switch deck themes right inside the hero card, stepping between gradient backdrops and updating live SVG completion telemetry in real time.
3. **Zero-Collision Telemetry Graphic**: Any SVG audience retention or slide-pacing curve inside the hero card uses labeled coordinate gridlines, tabular figures (`.toLocaleString("en-US")`), and opaque rounded pill label backdrops (`rx="6"`) positioned with clear margins so text never touches paths or neighboring labels.

---

## 5. Card Archetypes

- **Deck Stage Card**: `16:9` or `4:3` rounded `16px` presentation frame supporting 4 structural templates (`Hero`, `Split Metrics`, `Timeline`, `Quote`) with inline title editing.
- **Outline Item Card**: Compact `8px` thumbnail card displaying slide index (`01`), layout tag, truncated title, and active sky left rail (`3px` indicator).
- **Theme Swatch Card**: Compact pill or swatch button previewing one of four CSS-variable twilight/sky gradients (`Twilight`, `Dawn`, `Nebula`, `Ice`) with active checkmark.
- **Deck Analytics Row / Card**: Library deck entry with slide count, audience views, completion rate sparkline, status badge, and drawer trigger.

---

## 6. Do & Don't

### Do
- Keep primary CTAs pill-shaped (`9999px`) with `#081521` dark ink over `#38bdf8` sky in Dark mode.
- Let subtle sky gradients frame the stage while keeping dense forms, settings, and tables on solid `--surface`.
- Format all viewer totals, slide counts, and pricing metrics with `tabular-nums` and `.toLocaleString("en-US")`.

### Don't
- Don't place white labels on `#38bdf8` sky fills or light lavender badges.
- Don't apply `rounded-3xl` over-softened frames or neon purple-to-pink vibecode gradients.
- Don't leave the slide stage static—always wire theme switches, outline navigation, or layout controls.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Slidecraft — AI Decks** full-pill actions paired with `var(--radius)` (`1rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0369a1` | `#38bdf8` | Primary series & lead KPI trend |
| `--chart-2` | `#6d28d9` | `#a78bfa` | Secondary comparison series |
| `--chart-3` | `#15803d` | `#4ade80` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 22, 43, 0.08)` | `rgba(186, 206, 255, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4d5878` | `#a9b7d6` | Tabular tick labels & legend captions |
