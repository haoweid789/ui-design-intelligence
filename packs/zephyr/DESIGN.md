# DESIGN.md — Zephyr — Inference Cloud Visual Specification (v2.2.0)

**Zephyr — Inference Cloud** is a dark-first technical blueprint and GPU infrastructure design system crafted for high-throughput LLM inference gateways, bare-metal tensor cluster consoles, developer CLI portals, and transparent API benchmark surfaces. It combines a stark `#0a0a0c` monochrome blueprint ground, stepped `#141418` hardware instrument panels, razor `2px` (`0.125rem`) architectural corners, `1px` hairline grid dividers, calibrated Signal Orange (`#f97316`) action voltage with `#0a0a0c` AAA ink, Violet (`#a78bfa`) KV-cache telemetry highlights, and disciplined three-font contrast (`Space Grotesk` + `Inter` + `IBM Plex Mono`).

---

## 1. Dual-Mode Color Matrix & Verified WCAG 2.2 Contrast

Dark Mode (`:root`, `[data-theme="dark"]`, `.dark`) is the default control-room polarity. Light Mode (`[data-theme="light"]`, `.light`) renders as a high-legibility technical blueprint drafting sheet (`#f7f7f9` ground, `#ffffff` panels) without sacrificing signal hierarchy.

### Dark Mode (Default)

| Role | Token | Value | Contrast Pairing | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| **Blueprint Canvas** | `--zp-bg` / `--background` | `#0a0a0c` | Base ground | — |
| **Console Rail Ground** | `--zp-app-bg` / `--app-bg` | `#060608` | Recessed shell frame | — |
| **Instrument Surface** | `--zp-surface` / `--surface` / `--card` | `#141418` | Stepped hardware panel | — |
| **Raised Popover** | `--zp-surface-raised` / `--popover` | `#1c1c22` | Command palette & menus | — |
| **Hover Control Fill** | `--zp-surface-hover` / `--secondary` | `#23232b` | Secondary controls & row hover | — |
| **Primary Ink** | `--zp-ink` / `--foreground` | `#f4f4f6` | `18.01:1` on `#0a0a0c` · `16.73:1` on `#141418` | **AAA** |
| **Secondary Prose** | `--zp-ink-secondary` | `#c6c6d0` | `11.67:1` on `#0a0a0c` | **AAA** |
| **Muted Metadata** | `--zp-muted` / `--muted-foreground` | `#8f8f9e` | `6.21:1` on `#0a0a0c` · `5.77:1` on `#141418` | **AA** |
| **Signal Orange CTA** | `--zp-orange` / `--primary` / `--accent` | `#f97316` | `7.06:1` on `#0a0a0c` · `6.55:1` on `#141418` | **AAA / AA** |
| **On Signal Orange** | `--zp-orange-ink` / `--primary-foreground` | `#0a0a0c` | `7.06:1` on `#f97316` (MANDATORY dark ink) | **AAA** |
| **Violet Highlight** | `--zp-violet` / `--highlight` | `#a78bfa` | `7.27:1` on `#0a0a0c` · `6.75:1` on `#141418` | **AAA / AA** |
| **On Violet Fill** | `--zp-violet-ink` | `#0a0a0c` | `7.27:1` on `#a78bfa` | **AAA** |
| **Nominal Emerald** | `--zp-emerald` / `--success` | `#34d399` | `9.56:1` on `#141418` | **AAA** |
| **Thermal Amber** | `--zp-amber` / `--warning` | `#fbbf24` | `11.01:1` on `#141418` | **AAA** |
| **Fault Coral** | `--zp-coral` / `--destructive` | `#f87171` | `7.15:1` on `#0a0a0c` · `6.64:1` on `#141418` | **AAA / AA** |
| **Interconnect Sky** | `--zp-sky` | `#38bdf8` | `8.58:1` on `#141418` | **AAA** |
| **Grid Hairline** | `--zp-border` / `--border` | `rgba(244, 244, 246, 0.11)` | `1px` panel & row rules | UI Divider |

### Light Mode (Blueprint Drafting Sheet — `[data-theme="light"]`, `.light`)

| Role | Token | Value | Contrast Pairing | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| **Blueprint Sheet** | `--zp-bg` / `--background` | `#f7f7f9` | Drafting sheet ground | — |
| **Console Rail Ground** | `--zp-app-bg` / `--app-bg` | `#ededf2` | Recessed daylight frame | — |
| **Card & Table Panel** | `--zp-surface` / `--surface` / `--card` | `#ffffff` | Crisp elevated panel | — |
| **Raised Popover** | `--zp-surface-raised` / `--popover` | `#f2f2f6` | Secondary chips & keycaps | — |
| **Primary Carbon Ink** | `--zp-ink` / `--foreground` | `#0e0e11` | `18.01:1` on `#f7f7f9` · `19.27:1` on `#ffffff` | **AAA** |
| **Secondary Prose** | `--zp-ink-secondary` | `#3c3c46` | `10.19:1` on `#f7f7f9` | **AAA** |
| **Muted Metadata** | `--zp-muted` / `--muted-foreground` | `#575766` | `6.63:1` on `#f7f7f9` · `7.09:1` on `#ffffff` | **AA / AAA** |
| **Burnt Orange CTA** | `--zp-orange` / `--primary` / `--accent` | `#c2410c` | `4.84:1` on `#f7f7f9` · `5.18:1` on `#ffffff` | **AA** |
| **On Burnt Orange** | `--zp-orange-ink` / `--primary-foreground` | `#ffffff` | `5.18:1` on `#c2410c` | **AA** |
| **Deep Violet Highlight** | `--zp-violet` / `--highlight` | `#6d28d9` | `6.64:1` on `#f7f7f9` · `7.10:1` on `#ffffff` | **AA / AAA** |
| **Nominal Emerald** | `--zp-emerald` / `--success` | `#15803d` | `5.02:1` on `#ffffff` | **AA** |
| **Thermal Amber** | `--zp-amber` / `--warning` | `#b45309` | `5.02:1` on `#ffffff` | **AA** |
| **Fault Crimson** | `--zp-coral` / `--destructive` | `#b91c1c` | `6.47:1` on `#ffffff` | **AA** |
| **Interconnect Sky** | `--zp-sky` | `#0369a1` | `5.93:1` on `#ffffff` | **AA** |
| **Drafting Hairline** | `--zp-border` / `--border` | `rgba(14, 14, 17, 0.12)` | `1px` crisp panel rule | UI Divider |

### Color Rationing Law
- Keep **85%+** of every screen strictly neutral monochrome (`--background`, `--surface`, `--foreground`, `--muted-foreground`, `--border`).
- Reserve **Signal Orange (`--primary`)** for primary deployment CTAs, active tab underlines, keyboard focus rings, and peak throughput bars.
- Reserve **Violet (`--highlight`)** for secondary telemetry traces (KV-cache hit ratios, interconnect fabric metrics, and the leading edge of `.zp-meter-fill` throughput calibration bars).

---

## 2. Typography Scale, Tracking & Three-Voice Pairing

Zephyr separates narrative authority, dense interface prose, and hardware telemetry across three distinct typefaces:

| Role | Family | Size (Mobile -> Desktop) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Space Grotesk` | `40px` -> `64px` (`clamp(2.5rem, 5.5vw, 4rem)`) | `600` | `1.06` | `-0.035em` | Sentence-case flagship headlines |
| **Section Display** | `Space Grotesk` | `28px` -> `40px` | `600` | `1.12` | `-0.025em` | Band titles, benchmark headers |
| **Panel Heading** | `Space Grotesk` | `20px` -> `24px` | `600` | `1.22` | `-0.02em` | Console view titles, cluster bays |
| **KPI Hero Number** | `IBM Plex Mono` | `28px` -> `36px` | `600` | `1.05` | `-0.03em` | Aggregate `tok/s`, p50 `TTFT`, active GPUs (`tabular-nums`) |
| **Lead Body** | `Inter` | `16px` -> `18px` | `400` | `1.55` | `-0.01em` | Hero lead, architecture summaries |
| **UI Body / Table** | `Inter` | `14px` (`0.875rem`) | `400`–`500` | `1.45` | `0` | Form labels, table descriptions, nav items |
| **Code / CLI / Slug** | `IBM Plex Mono` | `12px`–`13px` | `400`–`500` | `1.50` | `0` | Model slugs, `curl` commands, latency values (`tabular-nums`) |
| **Eyebrow / Table TH** | `IBM Plex Mono` | `11px` (`0.6875rem`) | `500` | `1.30` | `+0.12em` | Uppercase indices (`[01] INFERENCE`, `OUTPUT TOK/S`) |
| **Micro Status / Keycap** | `IBM Plex Mono` | `10px` (`0.625rem`) | `600` | `1.20` | `+0.08em` | Status badges (`ACTIVE`, `DRAINING`), `⌘K`, `ESC` |

### Typography Discipline Rules
1. Keep `Space Grotesk` headlines **sentence-case** with negative tracking (`-0.02em` to `-0.035em`). Reserve uppercase exclusively for `IBM Plex Mono` eyebrows, table headers, button labels, and status badges with positive tracking (`+0.06em` to `+0.12em`).
2. Apply `font-variant-numeric: tabular-nums` (`.zp-mono`) to every single `tok/s`, `ms`, `GB`, `°C`, `$`, percentage, and timestamp so streaming ticks never cause horizontal jitter.
3. Never set multi-sentence prose paragraphs in `IBM Plex Mono`—long explanations stay in `Inter` at `14px–16px`.

---

## 3. Surfaces, Hairlines, Geometry & Elevation

| Surface Tier | Token | Corner Radius | Border Treatment | Shadow |
| :--- | :--- | :--- | :--- | :--- |
| **Full-Bleed Band** | `--background` + `.zp-blueprint-grid` | `0px` (`--radius-none`) | `1px solid var(--border)` top/bottom seams | None |
| **Console Frame** | `--app-bg` | `0px` | `1px solid var(--border)` rail separators | None |
| **Instrument Panel** | `--surface` / `.zp-panel` | `2px` (`0.125rem`) | `1px solid var(--border)` | `0 1px 0 rgba(244,244,246,0.04) inset` |
| **Focused / Featured Bay** | `--surface` + `.zp-crosshair` | `2px` (`0.125rem`) | `1px solid var(--zp-border-strong)` + orange/violet corner crosshairs | Inset catchlight only |
| **Interactive Controls** | `--primary` / `--secondary` | `2px` (`0.125rem`) | `1px solid var(--zp-border-strong)` on secondary | None |
| **Floating Palette / Modal** | `--popover` | `4px` (`0.25rem`, max cap) | `1px solid var(--zp-border-strong)` | `--zp-shadow-overlay` |

### Spacing Scale (4px Base Unit)
- `4px` (`xxs`) — GPU cell grid gaps and inline unit spacing.
- `8px` (`xs`) — Compact filter toolbars, keycap spacing, dense cell insets.
- `12px` (`sm`) — Benchmark table row vertical padding, header bars.
- `16px` (`md`) — Standard instrument panel inset, form control spacing.
- `24px` (`lg`) — Dashboard module padding, 2-up/3-up panel gutters.
- `32px` (`xl`) — Blueprint drafting grid cell size (`32px × 32px`), major split gutters.
- `80px` (`section`) — Vertical rhythm separating marketing and reference bands.

---

## 4. Signature Card & Console Archetypes

1. **Telemetry Metric Tile**: `.zp-panel` (`2px` corners, `16px` padding). Top row pairs uppercase `IBM Plex Mono` metric key + `<StatusBadge>`; center renders `32px` `IBM Plex Mono` `tabular-nums` value + delta; bottom renders either `<Sparkline>` or `.zp-meter-track` + `.zp-meter-fill`.
2. **GPU Rack Matrix Panel (`GpuClusterMatrix`)**: 16-slot orthogonal silicon array (`4×4` desktop, `2×8` mobile) showing per-node VRAM utilization, temperature, precision (`FP8`/`BF16`/`FP4`), and live status. Clicking or Arrow-keying any cell snaps the right-hand inspector bay via `.zp-cell-snap`.
3. **API Benchmark Matrix (`ThroughputBenchmarkTable`)**: Hairline-bordered table with segmented precision filter tabs (`.zp-tab`), sortable `tok/s`, `TTFT p50`, `ITL p99`, and `$/1M` columns, violet-amber `.zp-meter-fill` visualizers, and one-click slug copy.
4. **CLI Invocation Card**: `bg-[var(--app-bg)] border border-[var(--border)] rounded-[var(--radius)]`. Top bar displays protocol tabs (`CURL`, `CLI`, `PYTHON`, `TYPESCRIPT`) + copy action (`COPIED` confirmation for `1.8s`); body renders crisp `IBM Plex Mono` snippet with semantic `--highlight` flags and `--primary` endpoint paths.
5. **Crosshair Focal Panel (`.zp-crosshair`)**: Anchors featured pricing tiers, active GPU inspect panes, or flagship hero benchmarks using `12px` signal-orange (top-left) and violet (bottom-right) architectural ticks—zero decorative blur halos.

---

## 5. Do's and Don'ts

### Do
- Pair `#0a0a0c` ink on dark `#f97316` Signal Orange (`7.06:1` AAA) and `#ffffff` ink on daylight `#c2410c` Burnt Orange (`5.18:1` AA).
- Use `2px` (`0.125rem`) sharp corners everywhere (`0px` on meter tracks and full-bleed bands; `4px` absolute ceiling on modals).
- Communicate hierarchy through stepped monochrome surfaces (`#060608` -> `#0a0a0c` -> `#141418` -> `#1c1c22`), `1px` blueprint hairlines, and `IBM Plex Mono` tabular precision.
- Use `.zp-meter-fill` violet-to-orange calibration bars strictly inside quantitative throughput/utilization gauges.

### Don't
- Never put white text on `#f97316` in Dark Mode (`2.80:1` contrast failure).
- Never use soft rounded cards (`rounded-md` through `rounded-3xl`), pill buttons (`rounded-full`), or heavy drop shadows (`shadow-xl`, `shadow-2xl`, `blur-3xl`).
- Never introduce generic neon-purple or indigo hero backdrops, stock placeholder image URLs, or uncalibrated unaligned numbers.
- Never hardcode `#hex` classes inside reusable React templates—always route through `var(--...)` custom properties.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Zephyr — Inference Cloud** strict 0.125rem sharp corners (`--duration-fast: 140ms`, `--disabled-opacity: 0.44`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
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
| `--chart-1` | `#c2410c` | `#f97316` | Primary series & lead KPI trend |
| `--chart-2` | `#6d28d9` | `#a78bfa` | Secondary comparison series |
| `--chart-3` | `#0369a1` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#15803d` | `#34d399` | Warning / threshold / delta series |
| `--chart-5` | `#b91c1c` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(14, 14, 17, 0.09)` | `rgba(244, 244, 246, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#575766` | `#8f8f9e` | Tabular tick labels & legend captions |
