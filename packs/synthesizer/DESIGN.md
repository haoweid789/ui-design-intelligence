# DESIGN.md — Synthesizer (`uikit-synthesizer` v2.2.0)

## 1. Visual Thesis

**Synthesizer — AI Voice Lab** pairs the quiet restraint of an editorial print magazine with the acoustic precision of a mastering suite. Instead of bright neon chrome or heavy multi-stop gradients, visual authority comes from deep obsidian studio decks (`#0c0c0e` canvas, `#16161a` console panels), crisp `1px` specular top hairlines (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), unbolded `Instrument Serif` display titles, inverted ivory pill CTAs (`18.63:1 AAA`), and a single calibrated acoustic sky highlight (`#38bdf8`) reserved for active playheads, live waveform energy, and focus outlines.

Atmospheric color enters strictly as low-opacity radial studio halos (soft sky, lavender, mint, and peach washes behind hero stages) — never as button fills or text colors.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 AA/AAA Audit

### Dark Cinematic Obsidian (Default: `:root`, `[data-theme="dark"]`, `.dark`)

| Role | CSS Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Studio Canvas | `--background` / `--sy-bg` | `#0c0c0e` | `--foreground` (`#f5f5f7`) | `18.63:1` | AAA |
| Transport Well | `--app-bg` / `--sy-app-bg` | `#08080a` | `--foreground` (`#f5f5f7`) | `19.44:1` | AAA |
| Console Deck | `--surface` / `--card` | `#16161a` | `--foreground` (`#f5f5f7`) | `16.46:1` | AAA |
| Raised Popover | `--popover` / `--sy-surface-raised` | `#1f1f25` | `--foreground` (`#f5f5f7`) | `14.52:1` | AAA |
| Secondary Body | `--sy-ink-secondary` | `#d2d2da` | `--surface` (`#16161a`) | `12.14:1` | AAA |
| Muted Telemetry | `--muted-foreground` / `--sy-muted` | `#9c9ca8` | `--surface` (`#16161a`) | `6.55:1` | AA+ |
| Primary Pill CTA | `--primary` (`#f5f5f7`) | `#f5f5f7` | `--primary-foreground` (`#0c0c0e`) | `18.63:1` | AAA |
| Sky Highlight Fill | `--highlight` (`#38bdf8`) | `#38bdf8` | `--highlight-foreground` (`#0c0c0e`) | `9.75:1` | AAA |
| Sky Telemetry Ink | `--highlight` (`#38bdf8`) | `#38bdf8` | `--surface` (`#16161a`) | `8.62:1` | AAA |
| Ready / PCM Lock | `--success` | `#34d399` | `--surface` (`#16161a`) | `9.41:1` | AAA |
| Queue / Headroom | `--warning` | `#fbbf24` | `--surface` (`#16161a`) | `10.92:1` | AAA |
| Synthesis Error | `--destructive` | `#fb7185` | `--surface` (`#16161a`) | `6.65:1` | AA+ |

### Warm Studio Paper (Light Companion: `[data-theme="light"]`, `.light`)

| Role | CSS Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Studio Paper | `--background` / `--sy-bg` | `#fafaf9` | `--foreground` (`#101014`) | `18.42:1` | AAA |
| Console Deck | `--surface` / `--card` | `#ffffff` | `--foreground` (`#101014`) | `19.04:1` | AAA |
| Secondary Body | `--sy-ink-secondary` | `#383842` | `--surface` (`#ffffff`) | `11.55:1` | AAA |
| Muted Telemetry | `--muted-foreground` / `--sy-muted` | `#555562` | `--surface` (`#ffffff`) | `7.36:1` | AAA |
| Primary Pill CTA | `--primary` (`#101014`) | `#101014` | `--primary-foreground` (`#ffffff`) | `19.04:1` | AAA |
| Sky Highlight | `--highlight` (`#0369a1`) | `#0369a1` | `--highlight-foreground` (`#ffffff`) | `5.93:1` | AA |
| Ready Emerald | `--success` | `#047857` | `--surface` (`#ffffff`) | `5.48:1` | AA |
| Synthesis Error | `--destructive` | `#be123c` | `--surface` (`#ffffff`) | `6.29:1` | AA |

---

## 3. Typography System

- **Display (`--font-display`)**: `Instrument Serif`, weight `400` strictly (never bolded — preserves editorial magazine authority).
- **Interface & Narration (`--font-sans`)**: `Plus Jakarta Sans`, weights `400`, `500`, `600`, `700`.
- **Telemetry & Timecodes (`--font-mono`)**: `JetBrains Mono`, weights `400`, `500`, `600` with `font-variant-numeric: tabular-nums`.

| Scale Token | Family | Size | Weight | Line Height | Tracking | Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-hero` | `Instrument Serif` | `clamp(2.5rem, 5vw, 4.25rem)` | `400` | `1.04` | `-0.025em` | Hero lead headline |
| `display-section` | `Instrument Serif` | `clamp(1.875rem, 3.2vw, 2.75rem)` | `400` | `1.10` | `-0.02em` | Section headers, studio titles |
| `title-card` | `Plus Jakarta Sans` | `1.125rem` (`18px`) | `600` | `1.32` | `-0.015em` | Deck headers, persona cards |
| `body-base` | `Plus Jakarta Sans` | `0.9375rem` (`15px`) | `400` | `1.55` | `0` | Narration prompts, descriptions |
| `label-caps` | `JetBrains Mono` | `0.6875rem` (`11px`) | `600` | `1.30` | `0.08em` | Eyebrows, sample rate tags |
| `metric-mono` | `JetBrains Mono` | `0.8125rem` (`13px`) | `500` | `1.25` | `0` | `118 ms`, `48.0 kHz`, `00:14.8` |

---

## 4. Hero Card & Visual Centerpiece Architecture

Every Synthesizer landing route anchors its visual centerpiece inside a **Flagship Acoustic Hero Deck** (`.sy-deck`), never a hollow right column or primitive cartoon SVG:

1. **Specular Top-Edge Lighting**: Apply `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 16px 40px rgba(0, 0, 0, 0.48)` on Dark decks so the console reads like anodized studio aluminum catching overhead booth light.
2. **Interactive Voice Sample Tabs**: Top strip switches live between 4 studio personas (`Clara · Narrator`, `Orion · Broadcast`, `Maren · Studio`, `Kenji · Multilingual`), updating prompt copy, harmonic seed, and estimated TTFB latency immediately.
3. **Editable Narration Prompt Box**: Embedded recessed textarea (`--sy-panel-inset`, `0.5rem` radius) with live character count and language badge.
4. **Procedural `<canvas>` Audio Waveform**: Full-width `devicePixelRatio`-scaled canvas rendering 48–64 rounded harmonic amplitude bars colored by playhead progression (`--highlight` sky for played harmonics, `--sy-border-strong` for upcoming bars) with calibrated dB grid ticks.
5. **Transport & Telemetry Footer**: Inverted ivory pill Play/Pause control (`#f5f5f7` / `#0c0c0e`), elapsed/total tabular timecode (`00:04.2 / 00:08.4`), live `TTFB ms` readout, and `48.0 kHz` sample-rate pill.

---

## 5. Surfaces, Geometry & Elevation

- **Primary Deck Radius (`--radius`)**: `0.75rem` (`12px`) for studio panels, persona cards, and pricing tiers.
- **Control & Input Radius (`--radius-sm`)**: `0.5rem` (`8px`) for script textareas, select menus, and parameter boxes.
- **Flagship Stage Frame (`--radius-lg`)**: `1rem` (`16px`) for hero console deck and modal dialog.
- **Action Pill Radius (`--radius-pill`)**: `9999px` for primary CTA pills, transport buttons, voice sample chips, and slider thumbs.
- **Surface Ladder**: `--app-bg` (`#08080a`) → `--background` (`#0c0c0e`) → `--sy-panel-inset` (`#111115`) → `--surface` (`#16161a`) → `--sy-surface-raised` (`#1f1f25`) → `--sy-surface-hover` (`#26262e`).

---

## 6. Do / Don't Discipline

- **DO** pair unbolded `Instrument Serif` (`400`) headlines with crisp `Plus Jakarta Sans` controls and tabular `JetBrains Mono` telemetry.
- **DO** keep primary CTAs monochrome inverted pills (`#f5f5f7` on Dark, `#101014` on Light) and reserve `#38bdf8` sky for active playhead progress, waveform peaks, and keyboard focus rings.
- **DO** pause `<canvas>` animation via `IntersectionObserver` when scrolled offscreen and freeze into balanced static harmonic bars when `prefers-reduced-motion: reduce` is active.
- **DON'T** fill buttons with rainbow or purple-pink gradients, bold `Instrument Serif` above `400`, or draw microphones/headphones using primitive SVG clipart.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Synthesizer — AI Voice Lab** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.46`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-2` | `#101014` | `#f5f5f7` | Secondary comparison series |
| `--chart-3` | `#047857` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#c4b5fd` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(16, 16, 20, 0.08)` | `rgba(245, 245, 247, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#555562` | `#9c9ca8` | Tabular tick labels & legend captions |
