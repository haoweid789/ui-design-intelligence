# DESIGN.md — Bedrock — Carbon Infra (v2.2.0)

## 1. Visual Philosophy

**Bedrock** embodies architectural enterprise infrastructure engineering: flat `0px` orthogonal geometry aligned to a strict `8px` baseline grid, high-contrast `#ffffff` and `#f4f4f4` layered operational tiles, inverted `#161616` dark carbon plan-diff panels, calm weight-300 `Inter` display headlines, crisp `IBM Plex Mono` resource addresses, and a single decisive engineering blue (`#0f62fe`) marking primary actions and keyboard focus.

Every component prioritizes verifiable operational state over decorative styling—making `+ add`, `~ change`, and `- destroy` declarative infrastructure plans immediately scannable across desktop consoles and narrow split-drawer viewports.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 Audit

### Light Mode (Default Layered Grid)

| Token | Hex | Role | Contrast vs. Paired Ground | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--bd-bg`) | `#ffffff` | Primary architectural page canvas | — | Base |
| `--surface` (`--bd-surface`) | `#f4f4f4` | Alternate section bands, inputs, table headers | — | Surface |
| `--bd-carbon` | `#161616` | Inverted carbon diff panels & footer ground | — | Carbon |
| `--foreground` (`--bd-ink`) | `#161616` | Primary headlines, copy, and tile ink | `18.14:1` on `#ffffff` / `16.49:1` on `#f4f4f4` | AAA |
| `--bd-ink-secondary` | `#393939` | Secondary prose and descriptions | `11.46:1` on `#ffffff` | AAA |
| `--muted-foreground` (`--bd-muted`) | `#525252` | Resource addresses, timestamps, labels | `7.77:1` on `#ffffff` / `7.06:1` on `#f4f4f4` | AAA |
| `--primary` (`--bd-blue`) | `#0f62fe` | Primary CTA fill, links, active underlines | `4.82:1` with `#ffffff` ink | AA |
| `--bd-blue-hover` | `#0353e9` | Hovered primary CTA fill | `5.66:1` with `#ffffff` ink | AA |
| `--bd-add` (`--success`) | `#198038` | Declarative plan `+ add` resource indicator | `5.09:1` on `#ffffff` | AA |
| `--bd-change` (`--warning`) | `#8e6a00` | Declarative plan `~ change` & drift indicator | `5.05:1` on `#ffffff` | AA |
| `--bd-destroy` (`--destructive`) | `#da1e28` | Declarative plan `- destroy` & policy block | `5.28:1` on `#ffffff` | AA |
| `--border` (`--bd-border`) | `#e0e0e0` | `1px` orthogonal structural tile hairlines | — | Subtle |

### Dark Mode (`[data-theme="dark"]` / `.dark` Carbon Grid)

| Token | Hex | Role | Contrast vs. Paired Ground | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--bd-bg`) | `#161616` | Dark carbon operational canvas | — | Base |
| `--surface` (`--bd-surface`) | `#262626` | Elevated carbon grid tiles & input wells | — | Surface |
| `--foreground` (`--bd-ink`) | `#f4f4f4` | Primary carbon display and body ink | `16.49:1` on `#161616` / `13.45:1` on `#262626` | AAA |
| `--muted-foreground` (`--bd-muted`) | `#c6c6c6` | Secondary metadata and addresses | `10.67:1` on `#161616` | AAA |
| `--primary` (`--bd-blue`) | `#4589ff` | Dark primary CTA fill (paired with `#161616` ink) | `5.39:1` with `#161616` ink | AA |
| `--bd-link` | `#78a9ff` | Clickable links and focus borders on carbon | `6.80:1` on `#262626` / `8.33:1` on `#161616` | AA+ / AAA |
| `--bd-add` (`--success`) | `#42be65` | Dark-mode `+ add` converged emerald | `7.98:1` on `#161616` | AAA |
| `--bd-change` (`--warning`) | `#f1c21b` | Dark-mode `~ change` drift gold | `11.17:1` on `#161616` | AAA |
| `--bd-destroy` (`--destructive`) | `#ff8389` | Dark-mode `- destroy` coral-red | `7.55:1` on `#161616` | AAA |

---

## 3. Typography System

Bedrock pairs architectural **`Inter`** (`300`, `400`, `500`, `600`, `700`) with **`IBM Plex Mono`** (`400`, `500`, `600`, `700`):

| Role | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Display XL | `Inter` | `clamp(32px, 4vw, 56px)` | `300` | `1.16` | `-0.02em` | Hero statements with calm enterprise authority |
| Section Headline | `Inter` | `24px–32px` | `300`–`400` | `1.24` | `-0.015em` | Band titles and pricing headers |
| Card / Tile Title | `Inter` | `16px–20px` | `500`–`600` | `1.3` | `0` | Feature tiles, inspector headers |
| Body Copy | `Inter` | `14px–16px` | `400` | `1.5` | `+0.01em` | Precision enterprise UI body prose |
| Controls & Tabs | `Inter` | `13px–14px` | `500`–`600` | `1.29` | `+0.01em` | `0px` buttons, `48px` top nav, bottom-ruled tabs |
| Resource Diffs & Metrics | `IBM Plex Mono` | `12px–13.5px` | `400`–`600` | `1.45` | `0` | Plan diffs (`+4 / ~2 / -0`), addresses, JSON state, `tabular-nums` |

---

## 4. Surfaces, Borders & Strict `0px` Geometry

- **Zero Radius Everywhere**: `border-radius: 0px` across every button, grid tile, input, badge, modal, and dropdown.
- **Layered Elevation Without Soft Drop Shadows**:
  - **Level 0 (Canvas)**: `#ffffff` (Light) or `#161616` (Dark).
  - **Level 1 (Layered Tile)**: `#f4f4f4` (Light) or `#262626` (Dark) bounded by `1px solid var(--border)` and subtle top specular hairline (`inset 0 1px 0`).
  - **Level 2 (Inverted Carbon Workbench)**: `#161616` panel with `1px solid #393939` frame, anchoring declarative state diffs and CLI execution traces.
  - **Level 3 (Active Focus Rule)**: `2px` `--primary` bottom border on focused inputs and active horizontal tabs.

---

## 5. Hero Card & Visual Centerpiece Architecture

The flagship **Bedrock Hero Workbench Card** pairs the left weight-300 `Inter` architectural headline + structured carbon KPI grid with a right-hand dark `#161616` **Declarative Plan Diff Workbench**:

- **Framing**: Dark `#161616` carbon viewport with `inset 0 1px 0 rgba(255,255,255,0.12)` top hairline, workspace run header (`run-9418 · kestrel-prod-net`), and pulsing `0px` status square (`bd-status-pulse`, paused offscreen).
- **Live Plan Summary Strip**: Crisp `+4 add` (`#42be65`), `~2 change` (`#f1c21b`), `-0 destroy` (`#ff8389`) counters paired with proportional animated horizontal plan bars (`.bd-plan-bar`) and an SVG resource-convergence chart using opaque `0px` label pills (zero text collisions).
- **Interactive Controls**: Toggle resource address visibility, click **Run Drift Check** (mutates live drift count & highlights changed attributes), or click **Approve Plan** (transitions pending `+4 / ~2` changes into converged `0 pending` state with live audit confirmation).

---

## 6. Card Archetypes

1. **Structured Carbon Grid Tile (`.bd-tile`)**: `1px solid var(--border)` flat tile on `#ffffff` or `#f4f4f4` alternating rhythm, zero drop shadow, crisp `8px` aligned internal spacing.
2. **Dark Carbon Plan Diff Panel (`.bd-carbon-panel`)**: `#161616` terminal-grade plan viewer displaying `+`, `~`, `-` prefixed resource lines in `IBM Plex Mono`.
3. **Bottom-Ruled Input & Filter Strip**: Flat `#f4f4f4` field fill with `1px solid var(--bd-border-strong)` bottom border upgrading to `2px solid var(--primary)` on focus.
4. **Inverted Carbon Footer Band**: Full-bleed `#161616` enterprise footer with `#f4f4f4` headings and `#c6c6c6` navigation columns.

---

## 7. Do / Don't

| Do | Don't |
| :--- | :--- |
| Maintain strict `0px` sharp corners on every button, tile, input, and badge. | Never round buttons (`rounded-lg`/`rounded-xl`) or use pill CTAs. |
| Set display headings in calm light weight `300` `Inter` and resource addresses in `IBM Plex Mono`. | Never default to heavy `700` display bloat or decorative display serifs. |
| Reserve `#0f62fe` engineering blue for primary CTAs, links, and active `2px` bottom rules. | Never flood card backgrounds or secondary labels with competing accent hues. |
| Use dark `#161616` carbon panels for plan diffs, CLI commands, and footers. | Never apply soft neon glass blurs or multi-stop purple gradients. |
| Format every managed resource count, cost delta, and latency with `tabular-nums` and `.toLocaleString("en-US")`. | Never allow unformatted numeric strings or overlapping SVG axis text. |

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Bedrock — Carbon Infra** strict 0px sharp corners (`--duration-fast: 110ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0f62fe` | `#4589ff` | Primary series & lead KPI trend |
| `--chart-2` | `#198038` | `#42be65` | Secondary comparison series |
| `--chart-3` | `#8e6a00` | `#f1c21b` | Positive / throughput / cohort series |
| `--chart-4` | `#da1e28` | `#ff8389` | Warning / threshold / delta series |
| `--chart-5` | `#525252` | `#a8a8a8` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(22, 22, 22, 0.12)` | `rgba(244, 244, 244, 0.12)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#525252` | `#c6c6c6` | Tabular tick labels & legend captions |
