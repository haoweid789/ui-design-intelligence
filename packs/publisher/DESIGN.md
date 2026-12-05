# DESIGN.md — Publisher — Independent Press

## 1. Visual Philosophy & Band Cadence

**Publisher — Independent Press** pairs editorial magazine confidence with zero-friction creator studio utility. Visual hierarchy comes from scale, tight typographic tracking, and decisive full-width band polarity rather than decorative gradients or heavy shadows.

- **Band Alternation**: Sections step rhythmically across **Pure White (`#ffffff`)**, **Cool Editorial Slate (`#f3f5f8`)**, and **Deep Obsidian (`#15171a`)** (plus deep navy `#0f172a` for technical feature frames). Surface contrast replaces superfluous horizontal rules.
- **Monochrome Chrome, Surgical Color**: Navigation, buttons, and structural frames remain crisp monochrome (`#15171a` light / `#f4f6f8` dark). Color enters purposefully: accessible growth green (`#15803d` on light, `#30cf43` on dark) communicates 0%-fee creator revenue, paid subscriber momentum, and live delivery status.
- **Tactile 6px Controls**: Compact `6px` (`0.375rem`) buttons communicate immediate editorial precision without soft pill bloat.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 AA/AAA Verification

### Light Mode (Default Editorial Press)

| Role | Token | Hex | Paired Foreground / Background | Contrast Ratio | WCAG Level |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Page Canvas | `--pb-bg` / `--background` | `#ffffff` | `--pb-ink` (`#15171a`) | **18.0:1** | AAA |
| Slate Band | `--pb-surface` / `--surface` | `#f3f5f8` | `--pb-ink` (`#15171a`) | **16.5:1** | AAA |
| Obsidian Band | `--pb-band-dark` | `#15171a` | `#ffffff` | **18.0:1** | AAA |
| Primary Button | `--pb-primary` / `--primary` | `#15171a` | `--pb-primary-ink` (`#ffffff`) | **18.0:1** | AAA |
| Body Secondary | `--pb-ink-secondary` | `#333b46` | `--pb-bg` (`#ffffff`) | **11.4:1** | AAA |
| Muted Metadata | `--pb-muted` / `--muted-foreground` | `#525d6b` | `--pb-bg` (`#ffffff`) | **6.6:1** | AA+ |
| Growth Badge Fill | `--pb-growth` / `--success` | `#15803d` | `#ffffff` | **5.14:1** | AA |
| Growth Wash Pill | `--pb-growth-wash` | `#dcfce7` | `--pb-growth-wash-ink` (`#14532d`) | **8.7:1** | AAA |
| Dark-Band Highlight | `--pb-highlight` / `--highlight` | `#30cf43` | `--pb-highlight-ink` (`#15171a`) | **9.0:1** | AAA |
| Editorial Indigo | `--pb-indigo` | `#3b49df` | `#ffffff` | **6.2:1** | AA |
| Scheduled Warning | `--pb-amber` / `--warning` | `#b45309` | `#ffffff` | **5.02:1** | AA |
| Bounce Error | `--pb-crimson` / `--destructive` | `#be123c` | `#ffffff` | **6.1:1** | AA |
| Hairline Border | `--pb-border` / `--border` | `#e2e6ec` | Subtle structural divider | — | Structural |

### Dark Studio Mode (`[data-theme="dark"]`, `.dark`)

| Role | Token | Hex | Paired Foreground / Background | Contrast Ratio | WCAG Level |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Studio Canvas | `--pb-bg` / `--background` | `#111316` | `--pb-ink` (`#f4f6f8`) | **17.4:1** | AAA |
| Elevated Card | `--pb-surface` / `--card` | `#1a1d22` | `--pb-ink` (`#f4f6f8`) | **15.5:1** | AAA |
| Inverted CTA | `--pb-primary` / `--primary` | `#f4f6f8` | `--pb-primary-ink` (`#111316`) | **17.4:1** | AAA |
| Secondary Copy | `--pb-ink-secondary` | `#d4dae3` | `--pb-bg` (`#111316`) | **13.3:1** | AAA |
| Muted Captions | `--pb-muted` | `#9ca6b4` | `--pb-surface` (`#1a1d22`) | **6.8:1** | AA+ |
| Growth Telemetry | `--pb-growth` / `--highlight` | `#30cf43` | `--pb-bg` (`#111316`) | **9.6:1** | AAA |
| Dark Hairline | `--pb-border` | `#272c34` | Structural divider | — | Structural |

---

## 3. Typography & Tracking Scale

- **Primary Display & Body**: `Inter` with stylistic alternates (`font-feature-settings: "cv10" 1, "cv11" 1, "ss01" 1`).
- **Telemetry & IDs**: `JetBrains Mono` with mandatory `font-variant-numeric: tabular-nums`.
- **Editorial Pull Quotes**: `Georgia` serif reserved exclusively for creator quotes and manifestos.

| Role | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display | `clamp(38px, 5vw, 68px)` | `800` | `1.04` | `-0.03em` | Landing hero headline |
| Revenue Stat | `clamp(36px, 4vw, 56px)` | `700` | `1.05` | `-0.025em` | Live annual net forecast & closer counts |
| Band Heading | `clamp(28px, 3vw, 42px)` | `700` | `1.12` | `-0.025em` | Alternating white/slate/obsidian chapters |
| Card Title | `18px`–`22px` | `700` | `1.28` | `-0.015em` | Publication cards, plan tiers, composer header |
| Lead Prose | `18px`–`20px` | `400` | `1.55` | `0` | Hero lede and chapter descriptions |
| Body Copy | `15px` | `400` | `1.55` | `0` | Table rows, composer inputs, documentation |
| Micro Eyebrow | `12px` | `700` | `1.1` | `+0.09em` | Uppercase section kickers |
| Tabular Metric | `13px`–`24px` | `600`–`700` | `1.2` | `-0.01em` | MRR, LTV, open rate %, subscriber IDs |

---

## 4. Hero Card & Visual Centerpiece Architecture

The flagship landing centerpiece is the **Hero Revenue & Audience Telemetry Card** — a dark obsidian (`#15171a`) studio frame that anchors the right column (or straddles the white-to-slate transition on wide layouts):

1. **Specular Top Hairline Framing**: Apply `box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), 0 22px 48px rgba(15,23,42,0.22)` and `1px solid rgba(255,255,255,0.12)` with `16px` (`--radius-lg`) corners and `isolation: isolate`.
2. **Interactive Studio Sliders Inside the Frame**: Embed live Paid Member Count (`250`–`25,000`) and Monthly Subscription Price (`$5`–`$25`) sliders plus a Monthly/Annual billing toggle directly inside the hero frame. Every slider movement updates Net Annual Revenue (`0% fee`), Fee Savings vs a 10%-cut platform, and MRR instantaneously in `tabular-nums`.
3. **Collision-Free Precision SVG Trajectory**: Render a 12-month revenue comparison chart on a labeled coordinate grid (`$0` to max Y-axis, `Q1`–`Q4` X-axis). Every quarter callout badge sits inside an opaque rounded backdrop pill (`rx="4"`, dark obsidian fill, crisp border) offset cleanly above its vertex so labels never overlap curves or neighboring badges.
4. **Ambient Motion Discipline**: Subtle live pulse on the terminal active node pauses automatically when `[data-offscreen="true"]` and stops under `prefers-reduced-motion: reduce`.

---

## 5. Radius, Borders & Elevation Ladder

| Token | Value | Application |
| :--- | :--- | :--- |
| `--radius-xs` | `4px` (`0.25rem`) | Status badges, keyboard shortcut caps, SVG annotation pills |
| `--radius` / `--radius-sm` | `6px` (`0.375rem`) | Signature primary black buttons, inputs, segmented toggles |
| `--radius-md` | `8px` (`0.5rem`) | Issue cards, pricing plan cards, member table container, closer CTA |
| `--radius-lg` | `16px` (`1rem`) | Flagship dark studio hero frame and embedded preview windows |
| `--radius-pill` | `9999px` | Release announcement badge and compact tier dots |

---

## 6. Card Archetypes & Do / Don't Guide

- **Do** keep everyday buttons compact (`36px`–`40px` tall, `6px` radius) and monochrome (`#15171a` light / `#f4f6f8` dark).
- **Do** separate marketing sections via white -> slate -> obsidian band shifts rather than stacked drop-shadow boxes.
- **Do** format every currency and audience figure with `tabular-nums` and thousand separators (`$420,000`).
- **Don't** place `#30cf43` green text directly on white backgrounds; use `#15803d` (5.14:1 AA) or `#14532d` on `#dcfce7`.
- **Don't** mix oversized pill buttons (`rounded-full`) for primary form actions alongside `6px` controls.
- **Don't** use generic soft-purple gradients, blurred orbs, or light-only hardcoded colors inside components.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Publisher — Independent Press** full-pill actions paired with `var(--radius)` (`0.375rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#15803d` | `#30cf43` | Primary series & lead KPI trend |
| `--chart-2` | `#15171a` | `#f4f6f8` | Secondary comparison series |
| `--chart-3` | `#3b49df` | `#818cf8` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(21, 23, 26, 0.08)` | `rgba(244, 246, 248, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#525d6b` | `#9ca6b4` | Tabular tick labels & legend captions |
