# DESIGN.md — Monograph — Plain-Text DB (v2.2.0)

## 1. Visual Philosophy

**Monograph** treats a serverless database platform like an authoritative plain-text engineering reference manual. Instead of oversized gradients, pill chips, or decorative cards, Monograph derives unmistakable character from typographic restraint: a unified `IBM Plex Mono` voice, crisp `0px` orthogonal boxes sharing `1px` borders, Unicode ASCII box-drawing topology diagrams, dotted horizontal rules, and four disciplined signal hues on flat white (`#ffffff`) and stone-paper (`#f5f5f4`) pages.

Every pixel serves diagnostic clarity. Readers scan primary/replica routing, branch schema diffs, online lock checks, and monthly resource calculators at a single uniform rhythm without visual noise.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 Audit

### Light Mode (Default Plain-Text Sheet)

| Token | Hex | Role | Contrast vs. Paired Ground | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--mg-bg`) | `#ffffff` | Primary manual page ground | — | Base |
| `--surface` (`--mg-surface`) | `#f5f5f4` | Code blocks, table headers, total bars | — | Surface |
| `--foreground` (`--mg-ink`) | `#111111` | Titles, diagrams, body prose | `18.88:1` on `#ffffff` / `17.34:1` on `#f5f5f4` | AAA |
| `--mg-ink-secondary` | `#2e2e2c` | Dense manual paragraphs and table cells | `13.60:1` on `#ffffff` | AAA |
| `--muted-foreground` (`--mg-muted`) | `#52524e` | Timestamps, commit SHAs, line numbers | `7.77:1` on `#ffffff` / `7.14:1` on `#f5f5f4` | AAA |
| `--primary` (`--mg-orange`) | `#c2410c` | Primary CTA fill, 2px left title bar, focus ring | `5.18:1` with `#ffffff` ink | AA |
| `--mg-orange-hover` | `#9a3412` | Hovered/pressed primary CTA fill | `7.25:1` with `#ffffff` ink | AAA |
| `--mg-link` | `#0b5cad` | Manual reference links & selected options | `6.65:1` on `#ffffff` | AA+ |
| `--mg-announcement` | `#facc15` | Top release banner strip (with `#111111` ink) | `13.52:1` with `#111111` ink | AAA |
| `--success` (`--mg-emerald`) | `#15692b` | Zero-lock DDL pass, healthy replicas, prices | `6.78:1` on `#ffffff` | AA+ |
| `--warning` (`--mg-amber`) | `#9a5800` | Lag advisories and queued branch reviews | `5.37:1` on `#ffffff` | AA |
| `--destructive` (`--mg-crimson`) | `#b91c1c` | Blocked destructive drops and lock conflicts | `6.47:1` on `#ffffff` | AA |
| `--mg-rule` | `#404040` | `1px` orthogonal perimeter box lines | `10.36:1` on `#ffffff` | AAA (UI) |
| `--border` (`--mg-border`) | `#d4d4d0` | Interior row hairlines | — | Subtle |

### Dark Mode (`[data-theme="dark"]` / `.dark` Terminal Sheet)

| Token | Hex | Role | Contrast vs. Paired Ground | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--mg-bg`) | `#101010` | Dark terminal page canvas | — | Base |
| `--surface` (`--mg-surface`) | `#191919` | Code buffers, topology trays, metric boxes | — | Surface |
| `--foreground` (`--mg-ink`) | `#f0f0ee` | Primary terminal text and box-drawing art | `16.76:1` on `#101010` / `15.10:1` on `#191919` | AAA |
| `--muted-foreground` (`--mg-muted`) | `#a3a39e` | Secondary metadata and timestamps | `7.46:1` on `#101010` | AAA |
| `--primary` (`--mg-orange`) | `#fb923c` | Primary CTA fill (`#101010` ink), active bar | `8.88:1` with `#101010` ink | AAA |
| `--mg-link` | `#60a5fa` | Clickable manual references on dark canvas | `7.61:1` on `#101010` | AAA |
| `--success` (`--mg-emerald`) | `#4ade80` | Online DDL & synced node indicators | `11.46:1` on `#101010` | AAA |
| `--warning` (`--mg-amber`) | `#facc15` | Replication lag warning | `12.56:1` on `#101010` | AAA |
| `--destructive` (`--mg-crimson`) | `#f87171` | Blocked DDL drop indicator | `7.02:1` on `#101010` | AAA |

---

## 3. Typography System

Monograph commits to a single unified typeface: **`IBM Plex Mono`** (`400`, `500`, `600`, `700`).

| Role | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Manual Page Title | `18px–22px` (`1.125–1.375rem`) | `700` | `1.35` | `-0.02em` | Preceded by a `2px` burnt-orange vertical bar (`.mg-title-bar`) |
| Section Heading | `15px–16px` (`0.9375–1rem`) | `700` | `1.5` | `0` | Bold inline heading with `1px` `--mg-hairline` bottom underline |
| Navigation & Tab Label | `14px–15px` | `600` | `1.4` | `0` | Separated by `|` pipe characters or joined `1px` tab cells |
| Body Manual Prose | `14px–15px` | `400` | `1.55` | `0` | Default readable measure (`68ch–80ch`) |
| Metric / Engine Value | `14px–24px` | `600` | `1.2` | `-0.02em` | Always `font-variant-numeric: tabular-nums` |
| ASCII Topology Diagram | `12.5px–14px` | `500` | `1.25` | `0` | Tight line-height so vertical Unicode box strokes connect seamlessly |
| Metadata & Line Numbers | `12px` | `500` | `1.4` | `0.02em` | Commit hashes, lock timers, region codes, keycaps |

---

## 4. Surfaces, Borders & Strict `0px` Geometry

- **Zero Radius Everywhere**: Every container, button, input, tab, badge, table cell, and modal uses `border-radius: 0px`.
- **Elevation Through Line Weight (Zero Blurred Drop Shadows)**:
  - **Level 0 (Plain Sheet)**: Text directly on `--background` separated by `.mg-dotted-rule`.
  - **Level 1 (Ruled Box)**: `.mg-box` with `1px solid var(--mg-rule)` and crisp specular top hairline (`inset 0 1px 0`).
  - **Level 2 (Double Frame)**: `.mg-box-double` (`1px` outer + `2px` inner gap + `1px` inner border) reserved for deploy confirmation totals and pricing summary bars.
  - **Level 3 (Active Focus / Popover)**: `1px solid var(--mg-rule-strong)` with hard `4px 4px 0` offset shadow (`.mg-shadow-drawer`) and zero blur.

---

## 5. Hero Card & Visual Centerpiece Architecture

The flagship **Monograph Hero Workbench Card** pairs the left plain-text manual abstract & table of contents (`01 Topology`, `02 Branching`, `03 Revisions`, `04 Sizing`) with an interactive right-hand **ASCII Cluster Topology Box**:

- **Framing**: `1px solid var(--mg-rule)` outer frame with top header strip showing cluster identifier (`northstar-prod-us`), shard mode tabs (`Primary + 2 Replicas` / `Sharded 3x`), and live connection indicator with blinking block cursor (`▋`).
- **Interactive Box-Drawing Canvas**: Clean monospace ASCII architecture (`[QUERY-ROUTER]` routing writes to `[PRIMARY: us-east-1a]` and reads to `[REPLICA-1: us-east-1b]` + `[REPLICA-2: eu-central-1a]`). Clicking any node focuses its telemetry strip (QPS, replication lag ms, buffer hit %, active connections) and exposes a **Simulate Failover** button that promotes Replica-1 live without zero-downtime interruption.
- **Zero Collisions**: Every status label (`ONLINE`, `0.8 ms lag`, `48,240 QPS`) sits in its own bordered grid cell or opaque `0px` tag with `tabular-nums` alignment—never floating text colliding over connector strokes.

---

## 6. Card Archetypes

1. **Manual Spec Table Card**: Shared-edge `1px` grid without outer gaps; column headers in `--muted-foreground` and right-aligned `tabular-nums` values.
2. **Branch DDL Diff Card**: Split branch header (`main` <- `feat/billing-index`), line-numbered `+` / `-` statements on `--mg-panel-inset`, lock-safety badge, and one burnt-orange `Deploy Request` button.
3. **Double-Framed Estimator Total Bar**: `.mg-box-double` pairing live monthly compute total in `--success` green with single burnt-orange `Provision Cluster` CTA.
4. **Dashed Manual Footer Box**: `.mg-box-dashed` with underlined bold section headers and piped bottom utility row.

---

## 7. Do / Don't

| Do | Don't |
| :--- | :--- |
| Keep every corner strictly `0px` (`rounded-none`). | Never add `rounded-lg`, `rounded-xl`, `rounded-2xl`, or pill buttons. |
| Differentiate sections with `2px` burnt-orange left title bars, `1px` underlined headings, and dotted rules. | Never use giant display sans headlines or blurred glass cards. |
| Use burnt orange (`#c2410c` light / `#fb923c` dark) on ONE primary action per toolbar or band. | Never color body prose or multiple competing buttons orange. |
| Format every QPS figure, latency ms, row count, and dollar total with `tabular-nums` and `.toLocaleString("en-US")`. | Never allow proportional shifting numbers or unformatted strings like `48240`. |
| Express topology with interactive ASCII box-drawing geometry and crisp bordered metrics. | Never draw cartoon server racks or hardware clipart with flat `<svg>` polygons. |

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Monograph — Plain-Text DB** strict 0px sharp corners (`--duration-fast: 110ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-none bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-none border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-none bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-none border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-none border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-none border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-none border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-none border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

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
| `--chart-1` | `#c2410c` | `#fb923c` | Primary series & lead KPI trend |
| `--chart-2` | `#0b5cad` | `#60a5fa` | Secondary comparison series |
| `--chart-3` | `#15692b` | `#4ade80` | Positive / throughput / cohort series |
| `--chart-4` | `#9a5800` | `#facc15` | Warning / threshold / delta series |
| `--chart-5` | `#3f3f46` | `#a1a1aa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 17, 17, 0.14)` | `rgba(240, 240, 238, 0.14)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#52524e` | `#a3a39e` | Tabular tick labels & legend captions |
