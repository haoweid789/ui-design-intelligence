# Kinetic — Motion Web Studio — Design Specification (v2.2.0)

## 1. Visual Thesis & Studio Discipline

Kinetic is a motion-first dark visual web builder and interactive canvas design system. Its default canvas (`#08090c`) behaves like a calibrated production artboard: deep obsidian space surrounds elevated charcoal inspector panes (`#12151e`) etched with `1px` structural hairlines (`#23293a`) and specular top lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.12)`).

A single decisive chromatic pair drives focus: **Electric Studio Blue (`#0066ff`)** marks publish actions, active artboard selections, and primary pills, while **Ice Cyan (`#38bdf8`)** renders spring physics trajectories, responsive column guides, and keyboard focus rings.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA/AAA Verified)

### Dark Mode (Default Obsidian Studio)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#08090c` | Primary studio canvas and hero stage | Base surface |
| `--app-bg` | `#050609` | Deepest artboard surround & code deck | `#f5f7fa` ink: **19.3:1 (AAA)** |
| `--surface` / `--card` | `#12151e` | Elevated inspector panes, timeline bar, cards | `#f5f7fa` ink: **16.8:1 (AAA)** |
| `--popover` | `#191e2b` | Command palette, dropdowns, diff drawers | `#f5f7fa` ink: **15.1:1 (AAA)** |
| `--foreground` | `#f5f7fa` | Display headings, active labels, values | On `#08090c`: **18.7:1 (AAA)** |
| `--kn-ink-secondary` | `#cbd2e0` | Body descriptions and release notes | On `#12151e`: **11.5:1 (AAA)** |
| `--muted-foreground` | `#94a0b8` | Coordinate ticks, ms timings, field labels | On `#12151e`: **6.6:1 (AA+)** |
| `--primary` (`--kn-blue`) | `#0066ff` | Primary studio action pills & selection frame | With `#ffffff` ink: **4.83:1 (AA)** |
| `--kn-blue-hover` | `#0052cc` | Hovered/pressed electric-blue pill | With `#ffffff` ink: **7.10:1 (AAA)** |
| `--highlight` (`--kn-cyan`) | `#38bdf8` | Spring curves, guide overlays, focus rings | With `#08090c` ink: **9.50:1 (AAA)** |
| `--success` | `#34d399` | Production Live deploy & 60fps badge | On `#12151e`: **9.6:1 (AAA)** |
| `--warning` | `#fbbf24` | Staging preview & shift warning badge | On `#12151e`: **10.9:1 (AAA)** |
| `--destructive` | `#fb7185` | Failed build & rollback alert | On `#12151e`: **6.6:1 (AA+)** |

### Light Mode (Daylight Studio Companion)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#f7f8fa` | Clean daylight studio canvas | Base surface |
| `--surface` / `--card` | `#ffffff` | Crisp white inspector cards & stage frame | `#0c0e14` ink: **19.2:1 (AAA)** |
| `--foreground` | `#0c0e14` | Primary carbon display and body ink | On `#f7f8fa`: **18.1:1 (AAA)** |
| `--muted-foreground` | `#525b70` | Secondary labels and axis readouts | On `#ffffff`: **6.7:1 (AA+)** |
| `--primary` (`--kn-blue`) | `#0052cc` | Daylight studio blue primary CTA | With `#ffffff` ink: **7.10:1 (AAA)** |
| `--highlight` | `#0369a1` | Daylight deep sky curve & focus ring | With `#ffffff` ink: **5.93:1 (AA)** |
| `--border` | `#d9e0ec` | Crisp 1px cool-slate inspector border | Subtle non-text boundary |

---

## 3. Typography System

- **Display (`Space Grotesk`, 500 / 600 / 700)**: Poster-grade geometric headlines with aggressive negative tracking (`-0.04em` on hero titles, `-0.025em` on section titles) and compact `1.02` line-height.
- **Interface Sans (`Inter`, 400 / 500 / 600 / 700)**: Neutral, high-clarity inspector controls, release notes, pricing perks, and navigation labels.
- **Telemetry Mono (`JetBrains Mono`, 400 / 500 / 600)**: Mandatory with `font-variant-numeric: tabular-nums` on every viewport pixel count (`1440px`), stiffness/damping readout (`280 / 24`), timing keyframe (`0ms`–`400ms`), and deployment SHA (`kn-9f2a4c`).

| Role | Family | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display | Space Grotesk | `clamp(40px, 4.8vw, 68px)` | 700 | `1.02` | `-0.04em` |
| Section Display | Space Grotesk | `34px` | 700 | `1.08` | `-0.03em` |
| Panel Heading | Space Grotesk | `20px` | 600 | `1.20` | `-0.02em` |
| Body Copy | Inter | `15px` | 400 | `1.55` | `-0.01em` |
| Inspector Control | Inter | `13px` | 500–600 | `1.25` | `0` |
| Keyframe / Breakpoint Mono | JetBrains Mono | `11.5px–12px` | 500–600 | `1.20` | `0` |

---

## 4. Hero Card & Visual Centerpiece Architecture

Kinetic's hero places an interactive **Blue-Beam Spring & Breakpoint Workbench** beside the editorial headline:

1. **Specular Frame & Ambient Beam**: Elevated `#12151e` card framed by `1px solid var(--border)` and `inset 0 1px 0 rgba(255, 255, 255, 0.14)`, crowned by a subtle electric-blue ambient sweep (`.kn-beam-sweep`) that pauses automatically when scrolled offscreen (`data-offscreen="true"`).
2. **Interactive Spring Physics Selector**: Top tab bar switches live between `Snappy (320 / 28)`, `Elastic (240 / 16)`, and `Silk (180 / 26)` presets, updating both the precision SVG spring trajectory plot AND the embedded live preview card below.
3. **Collision-Free Precision SVG Plot**: Labeled `0ms` / `200ms` / `400ms` coordinate grid with crisp cyan curve (`#38bdf8`), electric-blue control anchors (`#0066ff`), and opaque dark rounded coordinate pills (`rx="6"`) spaced generously so labels never overlap curves or sibling text.
4. **Live Playable Spring Tile**: One-click `Replay Spring` trigger visibly animates the nested component preview with real tabular telemetry (`60 fps · 0.00 CLS`).

---

## 5. Surfaces, Geometry & Elevation

- **Radius Scale**:
  - `4px` (`--radius-xs`): Keyboard hints, commit badges, micro tags.
  - `8px` (`--radius-sm`): Sliders, custom select triggers, timeline rail tracks.
  - `12px` (`--radius-md` / `--radius`): Inspector panes, deploy cards, artboard stage.
  - `16px` (`--radius-lg`): Hero workbench, command palette, featured pricing card.
  - `9999px` (`--radius-pill`): Studio CTAs (`Publish`, `Play Transition`), breakpoint toggles, status pills.
- **Elevation Hierarchy**:
  - **Level 0 (`#08090c`)**: Primary studio canvas.
  - **Level 1 (`#12151e` + specular hairline)**: Standard inspector cards & breakpoint containers.
  - **Level 2 (`--kn-shadow-beam`)**: Active selected frame or featured pricing card with subtle `#0066ff` focus halo.
  - **Level 3 (`--kn-shadow-modal`)**: Global `⌘K` palette and deploy diff drawer over `var(--backdrop)`.

---

## 6. Card Archetypes & Do / Don't Matrix

### Core Archetypes
1. **Responsive Stage Viewport**: Artboard wrapper with interactive Desktop/Tablet/Mobile width chrome, optional cyan 12-column layout guides, and spring-animated live component preview.
2. **Keyframe Timeline Strip**: Horizontal time ruler (`0ms`–`600ms`) with clickable diamond keyframes (`.kn-diamond-pop`), property track rows (`Transform`, `Opacity`, `Radius`), and live playhead scrubber.
3. **Publish Ledger Row**: Tabular deployment card with environment `StatusBadge`, branch/commit mono hash, latency sparkline, and diff drawer button.

### Do / Don't

| Do | Don't |
| :--- | :--- |
| Separate Dark panes via `#08090c -> #12151e -> #191e2b` lift plus specular top hairlines. | Don't muddy dark UI with heavy opaque grey borders or drop shadows without top highlights. |
| Restrict chromatic accents to electric blue (`#0066ff`) and ice cyan (`#38bdf8`). | Don't layer generic neon purple/pink multi-stop gradients across cards or hero backgrounds. |
| Place opaque rounded pills (`rx="6"`) behind all SVG coordinate labels. | Don't draw bare text directly across SVG curves or let neighboring metrics collide. |
| Pair every breakpoint switch and slider tweak with immediate visual stage updates. | Don't render inert decorative sliders or mock spinners in the canvas workbench. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Kinetic — Motion Web Studio** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0052cc` | `#0066ff` | Primary series & lead KPI trend |
| `--chart-2` | `#0369a1` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#047857` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#a78bfa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(12, 14, 20, 0.08)` | `rgba(245, 247, 250, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#525b70` | `#94a0b8` | Tabular tick labels & legend captions |
