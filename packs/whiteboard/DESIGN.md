# DESIGN.md — Whiteboard — Infinite Canvas (v2.2.0)

Whiteboard turns visual collaboration into an airy, sunlit infinite canvas. Anchored on a crisp `#fbfbfa` dot-grid floor and deep `#050038` midnight-indigo ink, it uses signature `#ffd02f` sunlit studio yellow for emblem accents and sticky clusters alongside `#3b5bfd` studio cobalt connectors and floating `#ffffff` toolbars.

---

## 1. Color System & Verified WCAG 2.2 Contrast Matrix

### Light Mode (Default — Infinite Studio Canvas)

| Token | Hex / Value | Role | Paired Ink | Contrast | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--wb-bg`) | `#fbfbfa` | Warm off-white dot-grid floor | `#050038` (`--foreground`) | `19.07:1` | AAA |
| `--surface` (`--wb-surface`) | `#ffffff` | Floating tool docks & board cards | `#050038` (`--foreground`) | `19.75:1` | AAA |
| `--surface` vs Muted Ink | `#ffffff` | Timestamps, zoom level & metadata | `#4c516d` (`--muted-foreground`) | `7.76:1` | AAA |
| `--primary` (`--wb-cobalt`) | `#3b5bfd` | Primary action pills & flow connectors | `#ffffff` (`--primary-foreground`) | `5.12:1` | AA |
| `--highlight` (`--wb-yellow`) | `#ffd02f` | Sunlit studio yellow badge & sticky | `#050038` (`--highlight-foreground`) | `13.46:1` | AAA |
| `--wb-sticky-mint` | `#bff5e4` | Mint cluster sticky note | `#050038` (`--wb-sticky-ink`) | `16.36:1` | AAA |
| `--wb-sticky-coral` | `#ffd1cc` | Coral cluster sticky note | `#050038` (`--wb-sticky-ink`) | `14.33:1` | AAA |
| `--wb-sticky-sky` | `#cde6ff` | Sky cluster sticky note | `#050038` (`--wb-sticky-ink`) | `15.38:1` | AAA |

### Dark Mode (Late-Night Workshop Studio)

| Token | Hex / Value | Role | Paired Ink | Contrast | WCAG |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--wb-bg`) | `#11121d` | Deep midnight dot-grid floor | `#f5f6fc` (`--foreground`) | `17.26:1` | AAA |
| `--surface` (`--wb-surface`) | `#1a1c2b` | Floating dark toolbars & drawers | `#f5f6fc` (`--foreground`) | `15.64:1` | AAA |
| `--surface` vs Muted Ink | `#1a1c2b` | Axis labels, shortcut tags & counts | `#a8aec7` (`--muted-foreground`) | `7.67:1` | AAA |
| `--primary` (`--wb-cobalt`) | `#60a5fa` | Accessible dark-mode cobalt CTA | `#081226` (`--primary-foreground`) | `7.34:1` | AAA |
| `--highlight` (`--wb-yellow`) | `#ffd02f` | Persistent sunlit yellow highlight | `#050038` (`--highlight-foreground`) | `13.46:1` | AAA |

> **Hard Contrast Rule**: Never put `#ffffff` text on `#ffd02f` sunlit yellow (`1.47:1` fail) or any pastel sticky note. Every sticky note and yellow chip ALWAYS binds to `#050038` midnight-indigo ink (`>= 13.4:1` AAA).

---

## 2. Typography Scale & Tracking

- **Display & UI Sans (`--font-sans`)**: `Plus Jakarta Sans` — confident, slightly rounded geometric terminals that balance playful sticky notes with authoritative `56px–68px` workshop headlines.
- **Technical Monospace (`--font-mono`)**: `JetBrains Mono` — mandatory `font-variant-numeric: tabular-nums` for zoom ratios (`100%`), vote tallies (`+12`), grid coordinates (`X:240 Y:120`), and tool shortcuts.

| Role | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display | `clamp(2.25rem, 4.5vw, 3.75rem)` | `800` | `1.06` | `-0.03em` | Marketing headlines & workshop openers |
| Section Heading | `clamp(1.65rem, 2.8vw, 2.35rem)` | `700` | `1.16` | `-0.025em` | Feature bands & pricing header |
| Board Cluster Title | `1.125rem` (`18px`) | `700` | `1.3` | `-0.015em` | Cluster frame headers & template names |
| Sticky Note Copy | `0.875rem` (`14px`) | `600` | `1.45` | `0` | Handwritten-pace concise idea notes |
| Toolbar Label | `0.8125rem` (`13px`) | `600` | `1.3` | `0` | Dock actions, zoom switcher, filter chips |
| Mono Telemetry | `0.75rem` (`12px`) | `500` | `1.3` | `0` | Vote counts, zoom %, shortcut badges |

---

## 3. Surfaces, Dot Grid & Floating Elevation

- **20px Dot-Grid Matrix (`.wb-dot-grid`)**: `radial-gradient(circle, var(--wb-dot-color) 1.25px, transparent 1.25px)` over `20px 20px` tile gives instant spatial feedback during zoom and pan without heavy checkerboard lines.
- **Corner Radius Ladder**:
  - `0.5rem` (`8px`, `--radius-sm`): Dock tool slots, search inputs, zoom buttons.
  - `0.75rem` (`12px`, `--radius`): Sticky notes, floating toolbars, template cards.
  - `1rem` (`16px`, `--radius-lg`): Infinite canvas stage frame and drawers.
  - `9999px` (`--radius-pill`): Primary buttons, `+1` vote dots, collaborator presence tags.
- **Elevation Hierarchy**: Flat `1px solid var(--border)` on directory cards; crisp layered lift (`--wb-shadow-dock`) on floating toolbars and hero canvas stages; soft paper lift (`--wb-shadow-sticky`) beneath every sticky note.

---

## 4. Hero Card & Visual Centerpiece Architecture

Every Whiteboard landing page leads with a live **Interactive Collaborative Stage Card** (never a flat decorative graphic):

1. **Dot-Grid Framed Stage**: Specular top-lit `16px` stage container (`--wb-shadow-stage`) with a live floating tool dock (`Select`, `Sticky`, `Connector`, `Frame`), zoom readout (`100%`), and collaborator presence tags (`Maya`, `Devon`).
2. **Interactive Sticky Clusters & Cobalt Connectors**: Visitors click tools or cast live `+1` dot votes on sticky notes right inside the hero card, immediately incrementing tallies and refreshing the SVG cobalt Bezier connectors.
3. **Zero-Collision Precision SVG Connectors**: Curved `#3b5bfd` connector paths include rounded opaque pill midpoint labels (`rx="6"`, white fill, `#e0e2eb` hairline) positioned strictly away from sticky cards so text never overlaps connector strokes or adjacent labels.

---

## 5. Card Archetypes

- **Sticky Note Card**: Tactile `12px` card in `Yellow`, `Mint`, `Coral`, or `Sky` with `#050038` ink, inline note text, color swatch bar, and interactive `+1` vote pill.
- **Floating Tool Dock**: Horizontal or vertical elevated white rail housing icon-led canvas tools with active `#3b5bfd` indicator and keyboard shortcut hints.
- **Workshop Template Card**: Clean white card previewing a miniature color-coded cluster schematic, category tag, participant estimate, and `"Preview board"` drawer trigger.

---

## 6. Do & Don't

### Do
- Pair `#ffd02f` sunlit yellow and every pastel sticky note with `#050038` midnight-indigo ink (`>= 13.4:1` AAA).
- Keep buttons, filter tabs, and collaborator tags pill-shaped (`9999px`) for friendly studio tactility.
- Format participant totals, vote tallies, and pricing with `tabular-nums` and `.toLocaleString("en-US")`.

### Don't
- Don't place white labels on `#ffd02f` yellow or pastel mint/coral/sky sticky cards.
- Don't use `rounded-3xl` panels or neon purple-to-pink vibecode gradients.
- Don't let collaborator presence animations run when offscreen or when `prefers-reduced-motion: reduce` is active.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Whiteboard — Infinite Canvas** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#3b5bfd` | `#60a5fa` | Primary series & lead KPI trend |
| `--chart-2` | `#0f766e` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#d97706` | `#ffd02f` | Positive / throughput / cohort series |
| `--chart-4` | `#be123c` | `#fb7185` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#c4b5fd` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(5, 0, 56, 0.08)` | `rgba(245, 246, 252, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4c516d` | `#a8aec7` | Tabular tick labels & legend captions |
