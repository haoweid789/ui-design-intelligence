# DESIGN.md — Aperture Generative Cinema Visual System (v2.2.0)

*Empirical craft grounding: midnight-indigo `#0a0c14` screening theater ground, `#131726` control decks, `#f5f7ff` crisp starlight ink, compressed geometric `Space Grotesk` film-title display headlines (`76px` desktop with `-0.035em` tracking and `1.02` leading), `Inter` body prose, `JetBrains Mono` parameter decks for seed/CFG/aspect controls, translucent frosted `.ap-pill` action capsules, and zero heavy drop shadows over photography. Theater Dark is the canonical default; Editorial Paper Light (`#fafafa` / `#ffffff` / `#11131a` / `#4f46e5`) is a full WCAG 2.2 AA calibrated dual-mode companion.*

---

## 1. Visual Thesis & Aesthetic Identity

**Aperture — Generative Cinema** brings together **film-festival editorial restraint** and **precision generative studio instrumentation**:
- **Invisible Chrome, Dominant Frames**: Generated stills and motion sequences carry the saturation and narrative drama. Interface chrome recedes into midnight indigo (`#0a0c14`) and nocturnal slate (`#131726`) framed solely by `1px` hairlines (`var(--border)`) and whisper-thin specular top rims (`var(--ap-specular)`).
- **Dual Chromatic Signature**: Soft periwinkle-indigo (`#818cf8` dark / `#4f46e5` light) anchors primary generation CTAs, active tabs, and keyboard focus rings (`#0a0c14` ink on dark `#818cf8` at `6.55:1` AA+; `#ffffff` ink on light `#4f46e5` at `6.29:1` AA+). Cinema rose (`#f472b6` dark / `#be185d` light) punctuates video diffusion passes, live timeline playheads, and active reel indicators.
- **Color-Coded Translucent Glass Pills**: Key studio actions sit inside `rounded-full` `.ap-pill` capsules (`backdrop-filter: blur(12px)`) where each action role owns a translucent hue wash and crisp `1px` tinted border—indigo for Generate, rose for Motion/Reel, emerald for Verified Export, amber for Queue Hold.
- **Dual-Mode Semantic Discipline**: Every component binds exclusively to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--ap-rose)`), guaranteeing zero contrast regressions when switching between Theater Dark and Editorial Paper Light.

---

## 2. Light & Dark Color Matrix with WCAG 2.2 AA/AAA Contrast Ratios

### A. Theater Dark Mode (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Semantic / Brand Token | Value | Role | Verified Pairing & WCAG Ratio |
| :--- | :--- | :--- | :--- |
| `--background` / `--ap-bg` | `#0a0c14` | Primary screening theater canvas | `#f5f7ff` (`18.25:1` AAA), `#9aa4c2` (`7.87:1` AAA), `#7c87a8` (`5.40:1` AA) |
| `--app-bg` / `--ap-app-bg` | `#0e111d` | Studio workspace deck surround | `#f5f7ff` (`17.58:1` AAA), `#9aa4c2` (`7.58:1` AAA) |
| `--surface` / `--card` / `--ap-surface` | `#131726` | Prompt deck, storyboard rail, shot cards | `#f5f7ff` (`16.66:1` AAA), `#9aa4c2` (`7.18:1` AAA), `#7c87a8` (`4.93:1` AA) |
| `--ap-surface-elevated` | `#1b2136` | Floating inspector trays, command dialog | `#f5f7ff` (`14.90:1` AAA), `#9aa4c2` (`6.42:1` AA) |
| `--ap-surface-glass` | `rgba(19, 23, 38, 0.76)` | Sticky frosted topbar & glass pill tray | `#f5f7ff` (`>= 14.2:1` AAA over `#0a0c14`), `#9aa4c2` (`>= 6.1:1` AA) |
| `--foreground` / `--ap-ink` | `#f5f7ff` | Hero display headlines, active labels | Over `#0a0c14` (`18.25:1` AAA), over `#131726` (`16.66:1` AAA) |
| `--muted-foreground` / `--ap-ink-muted` | `#9aa4c2` | Secondary copy, inactive tabs, captions | Over `#0a0c14` (`7.87:1` AAA), over `#131726` (`7.18:1` AAA) |
| `--ap-ink-faint` | `#7c87a8` | Timecode markers, parameter hints | Over `#0a0c14` (`5.40:1` AA), over `#131726` (`4.93:1` AA) |
| `--primary` / `--accent` / `--ap-indigo` | `#818cf8` | Primary CTA fill, active focus ring, Series 1 | `#0a0c14` ink on `#818cf8` (`6.55:1` AA+); `#818cf8` text on `#131726` (`5.98:1` AA) |
| `--ap-rose` / `--chart-2` | `#f472b6` | Cinema highlight, playhead, video pass, Series 2 | `#0a0c14` ink on `#f472b6` (`7.37:1` AAA); `#f472b6` text on `#131726` (`6.73:1` AA+) |
| `--ap-emerald` / `--chart-3` | `#34d399` | Rendered status, audio lock, Series 3 | `#34d399` text on `#131726` (`9.27:1` AAA) |
| `--ap-amber` / `--chart-4` | `#fbbf24` | Queued shot, seed hold warning, Series 4 | `#fbbf24` text on `#131726` (`10.68:1` AAA) |
| `--ap-sky` / `--chart-5` | `#38bdf8` | Camera motion pass, upscale GPU load, Series 5 | `#38bdf8` text on `#131726` (`8.32:1` AAA) |
| `--destructive` / `--ap-danger` | `#fb7185` | Failed render alert, purge action | `#0a0c14` ink on `#fb7185` (`7.25:1` AAA); `#fb7185` on `#131726` (`6.62:1` AA+) |
| `--border` / `--ap-border` | `rgba(245, 247, 255, 0.11)` | Universal `1px` nocturnal hairline | Structural framing |
| `--input` / `--ap-border-strong` | `rgba(245, 247, 255, 0.22)` | Hover rim, active field border | Interactive containment |

### B. Editorial Paper Light Mode (`[data-theme="light"]`, `.light`)

| Semantic / Brand Token | Value | Role | Verified Pairing & WCAG Ratio |
| :--- | :--- | :--- | :--- |
| `--background` / `--ap-bg` | `#fafafa` | Editorial paper canvas | `#11131a` (`17.77:1` AAA), `#4e566e` (`6.99:1` AA+), `#606982` (`5.24:1` AA) |
| `--app-bg` / `--ap-app-bg` | `#f2f4f8` | Light studio workspace deck surround | `#11131a` (`16.85:1` AAA), `#4e566e` (`6.62:1` AA+) |
| `--surface` / `--card` / `--ap-surface` | `#ffffff` | Crisp white prompt decks & shot cards | `#11131a` (`18.55:1` AAA), `#4e566e` (`7.29:1` AAA) |
| `--ap-surface-glass` | `rgba(255, 255, 255, 0.86)` | Light frosted navigation & pill bar | `#11131a` (`>= 15.6:1` AAA), `#4e566e` (`>= 6.3:1` AA) |
| `--primary` / `--accent` / `--ap-indigo` | `#4f46e5` | Light primary CTA, focus ring, Series 1 | `#ffffff` ink on `#4f46e5` (`6.29:1` AA+); `#4f46e5` on `#fafafa` (`6.02:1` AA) |
| `--ap-rose` / `--chart-2` | `#be185d` | Light cinema playhead & video badge, Series 2 | `#ffffff` on `#be185d` (`6.04:1` AA+); `#be185d` on `#fafafa` (`5.78:1` AA) |
| `--ap-emerald` / `--chart-3` | `#047857` | Light rendered/ready badge, Series 3 | `#047857` on `#ffffff` (`5.48:1` AA) |
| `--ap-amber` / `--chart-4` | `#b45309` | Light queued & warning badge, Series 4 | `#b45309` on `#ffffff` (`5.02:1` AA) |
| `--ap-sky` / `--chart-5` | `#0369a1` | Light motion pass & GPU telemetry, Series 5 | `#0369a1` on `#ffffff` (`5.93:1` AA) |
| `--destructive` / `--ap-danger` | `#be123c` | Light failed render alert & purge | `#ffffff` on `#be123c` (`6.29:1` AA+) |
| `--border` / `--ap-border` | `rgba(17, 19, 26, 0.11)` | Crisp `1px` editorial paper hairline | Structural framing |

---

## 3. Typography Scale, Weights & Tracking

Load `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx`.

| Role | Font Family | Mobile -> Desktop Size | Weight | Tracking / Line Height | Utility Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cinema Hero H1** | `Space Grotesk` | `40px` -> `56px` -> `76px` | `600` | `-0.035em` / `1.02` | `font-[var(--font-display)] text-[clamp(40px,5.6vw,76px)] font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--foreground)]` |
| **Festival Section H2** | `Space Grotesk` | `28px` -> `44px` | `500` | `-0.025em` / `1.08` | `font-[var(--font-display)] text-[28px] sm:text-[44px] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--foreground)]` |
| **Studio View H1** | `Space Grotesk` | `22px` -> `30px` | `600` | `-0.02em` / `1.18` | `font-[var(--font-display)] text-[22px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-[1.18] text-[var(--foreground)]` |
| **Card / Shot Title H3** | `Inter` | `15px` -> `18px` | `600` | `-0.015em` / `1.3` | `text-[15px] sm:text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Editorial Lead** | `Inter` | `15px` -> `18px` | `400` | `-0.005em` / `1.55` | `max-w-[56ch] text-[15px] sm:text-[18px] leading-[1.55] text-[var(--muted-foreground)]` |
| **Studio Body** | `Inter` | `13.5px` -> `15px` | `400` | `0em` / `1.5` | `text-[13.5px] sm:text-[15px] leading-[1.5] text-[var(--foreground)]` |
| **Compact Caption** | `Inter` | `12px` -> `13px` | `400` | `0em` / `1.45` | `text-xs sm:text-[13px] leading-[1.45] text-[var(--muted-foreground)]` |
| **Prompt & Seed Deck** | `JetBrains Mono` | `13px` -> `14px` | `400` | `0em` / `1.55` | `font-mono text-[13px] sm:text-[14px] leading-[1.55] text-[var(--foreground)] tabular-nums` |
| **Timecode / Metric KPI** | `JetBrains Mono` | `22px` -> `28px` | `600` | `-0.03em` / `1.15` | `font-mono text-[24px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--foreground)]` |
| **Micro Slate Eyebrow** | `JetBrains Mono` | `10.5px` -> `11px` | `500` | `+0.09em` / `1.2` | `font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]` |

---

## 4. Surfaces, Borders, Radii & Elevation Philosophy

- **Cinema Depth Without Drop-Shadow Clutter**: In cinema UI, depth comes from tonal canvas stepping (`#0a0c14` -> `#0e111d` -> `#131726` -> `#1b2136`), translucent backdrop blur (`.ap-glass`), and `1px` specular catchlights (`var(--ap-specular)`). Contact-sheet frames and storyboard clips stay completely flat (`Level 0`).
- **Elevation Levels**:
  - **Level 0 (Screening Ground & Media Frames)**: `bg-[var(--background)]` with zero shadow; images fill edge-to-edge inside `rounded-[8px]` containers.
  - **Level 1 (Control Deck Surface)**: `bg-[var(--card)] border border-[var(--border)] shadow-[var(--ap-specular)]`.
  - **Level 2 (Frosted Studio Glass)**: `.ap-glass` (`backdrop-filter: blur(16px) saturate(135%)` + `var(--ap-glass-shadow)`), reserved for floating nav headers, hero pill trays, and command dialogs.
  - **Level 3 (Active Focal Rim)**: `Level 1` + `1px` tinted border (`color-mix(in srgb, var(--primary) 42%, transparent)` or `--ap-rose`) + subtle `--ap-pill-glow` or `--ap-rose-glow` on active rendering shots and featured pricing tiers.
- **Border Radius Scale (`geometry: "rounded"`, default `--radius: 0.5rem`)**:
  - `4px` (`rounded-[4px]`): Timeline clips, keyframe pips, tight contact-sheet inner cells.
  - `6px` (`rounded-[6px]`): Inline prompt flag chips (`--cfg 7.5`, `--ar 21:9`), status badges, `.ap-kbd` keycaps.
  - `8px` (`rounded-[8px]` / `var(--radius)`): Default studio cards, aspect tiles, inputs, and rectangular controls.
  - `12px` (`rounded-[12px]`): Prompt deck composer shell, inspector drawers, and modal dialogs.
  - `9999px` (`rounded-full`): Strictly for translucent `.ap-pill` action buttons, mode toggles, and status indicator dots—never on media cards or large containers.
- **Container & Spacing Cadence**:
  - Marketing screening bands: `mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8` with `64px`–`88px` vertical band separation.
  - Studio workspace shell: `max-w-[1440px]` fluid grid (`220px` collapsible left rail + fluid center screening stage + `320px` right parameter deck).
  - Contact-sheet image grids: `2px`–`6px` tight gutters so frames read like a physical film contact sheet.

---

## 5. Five Core Card Archetypes

1. **Cinematic Hero Frame**: Full-bleed `21:9` or `16:9` still/video frame backed by `--ap-radial-stage` top wash, `Space Grotesk` display title, and a centered frosted `.ap-glass` capsule tray holding 3 color-coded `.ap-pill` actions.
2. **Prompt Parameter Deck (`PromptParameterDeck`)**: `rounded-[12px]` control card on `--card` with a `JetBrains Mono` prompt textarea, segmented aspect-ratio chips (`21:9`, `16:9`, `4:3`, `1:1`, `9:16`), numeric CFG slider, seed lock/shuffle row, and high-contrast `#818cf8` primary `Generate Shot` button.
3. **Storyboard Shot Card (`.ap-tile`)**: `rounded-[8px]` aspect-true thumbnail with top-left monospace shot code (`SH-014`), top-right `<StatusBadge />`, bottom timecode + seed readout, and crisp `-2px` hover lift (`aspect-tile-lift`).
4. **Render Metric Deck (`RenderMetricTile`)**: Compact `rounded-[8px]` telemetry tile pairing an uppercase mono eyebrow, `24px` `tabular-nums` metric, semantic delta pill, and optional `<Sparkline />`.
5. **Editorial Showreel Feature Card**: Asymmetric 2-column magazine card pairing a large `16:9` focal frame (`58%`) with two stacked `4:3` companion stills (`42%`), minimal captions below, zero heavy borders.

---

## 6. Do's and Don'ts

### Do
- Pair `#818cf8` dark primary fills with `#0a0c14` dark ink (`6.55:1` AA+) and `#4f46e5` light primary fills with `#ffffff` ink (`6.29:1` AA+).
- Set all seeds, CFG numbers, aspect ratios, timecodes (`00:08:14`), frame rates (`24 fps`), and GPU credit totals in `JetBrains Mono` with `tabular-nums`.
- Use translucent color-coded `.ap-pill` buttons (`indigo`, `rose`, `emerald`, `amber`) for studio action trays so each creative mode is scannable at a glance.
- Keep contact-sheet frame gutters tight (`2px`–`8px`) and maintain `8px` (`var(--radius)`) corners on media tiles.
- Rely on `1px` hairlines (`var(--border)`) and `--ap-specular` catchlights rather than diffuse gray box shadows.

### Don't
- Never hardcode `#hex` colors, `text-white`, or `bg-black` in TSX templates—always read CSS custom properties from `tokens.css`.
- Never place generic multi-hue gradient fills (`from-indigo-500`, `from-purple-500`, `to-pink-500`) on buttons, banners, or cards.
- Never inflate card corners to `rounded-3xl` or wrap media frames in `bg-slate-900`.
- Never put white text directly over `#818cf8` in dark mode (fails body AA contrast at `2.86:1`)—always use `var(--primary-foreground)` (`#0a0c14`).
- Never let decorative interface color compete with the user's generated photography or video frames.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Aperture — Generative Cinema** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.5`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#4f46e5` | `#818cf8` | Primary series & lead KPI trend |
| `--chart-2` | `#be185d` | `#f472b6` | Secondary comparison series |
| `--chart-3` | `#047857` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#0369a1` | `#38bdf8` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 19, 26, 0.08)` | `rgba(245, 247, 255, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4e566e` | `#9aa4c2` | Tabular tick labels & legend captions |
