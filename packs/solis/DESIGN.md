# DESIGN.md — Solis — Biometric Wellness Design System (v2.2.0)

## 1. Visual Thesis & Calm Editorial Health Identity

**Solis — Biometric Wellness** is a serene, tactile design language crafted for personal biometric tracking, nocturnal sleep architecture, HRV recovery telemetry, and editorial longevity platforms. Rather than treating human health like an austere dark cockpit or a sterile hospital chart, Solis behaves like a printed botanical field journal brought gently to life.

- **Three Calm Surface Worlds (Light Mode Default)**:
  1. **Warm Parchment World (`#f7f1e8` canvas, `#efe6db` secondary band)**: The resting ground of every page and dashboard shell. Crisp white cards (`#ffffff`) lift subtly off the paper via whisper-soft espresso-tinted shadows and `#dfd6c9` hairlines.
  2. **Botanical Forest World (`#224228` highlight band)**: Deep organic green surfaces that frame milestone readiness insights, guided recovery protocols, and editorial hero breaks with warm cream (`#f5efe6`) serif headlines and high-contrast inverted pill actions.
  3. **Espresso Bookend World (`#1b1815` dark editorial band & site footer)**: Anchors clinical evidence digests, press quotes, and global navigation footers so cream floating cards read like printed clippings against warm wood-charcoal.
- **Espresso-Night Dark Mode (`[data-theme="dark"]`, `.dark`)**: Designed for late-evening wind-down checks without blue-light harshness. Replaces parchment with warm espresso-night (`#141210` / `#191613`), elevates cards to `#1e1b18`, softens text to warm cream-ivory (`#f5efe6`), and shifts action cobalt upward to `#5c9dff` (`#141210` ink) for effortless readability in dim bedrooms.
- **Color Discipline**: Earth tones — botanical forest (`#224228`), sage (`#7c8e6c`), ochre (`#bc924c`), and clay (`#6b443d`) — carry biometric rings, sleep stages, editorial bands, and trend charts. **Action cobalt (`#2a72de`)** appears exclusively on decisive primary conversion CTAs, focus rings, and active arc sweeps so the eye always knows where to act without visual noise.
- **Typographic Tension**: High-contrast, regular-weight `Instrument Serif` (`400`, tight negative tracking) gives display headings human warmth and editorial calm; neutral `Inter` (`15px`–`16px`) handles all reading prose and controls; tabular `JetBrains Mono` locks readiness scores, HRV milliseconds, and sleep windows into crisp columns.

---

## 2. Empirical Palette Matrix & WCAG 2.2 Contrast Verification

Every contrast ratio below is mathematically verified against WCAG 2.2 relative luminance rules.

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Token | Hex / RGBA | Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--sl-bg` | `#f7f1e8` | Warm cream parchment resting canvas | `--foreground` `#2f241f` (**13.43:1 AAA**) |
| `--app-bg` | `--sl-parchment` | `#efe6db` | Secondary parchment band & workspace backdrop | `--foreground` `#2f241f` (**12.21:1 AAA**) |
| `--surface` / `--card` | `--sl-card` | `#ffffff` | Elevated biometric cards, modals, command dialogs | `--card-foreground` `#2f241f` (**15.08:1 AAA**) |
| `--secondary` / `--muted` | `--sl-surface-muted` | `#ede4d8` | Recessed pills, inactive tabs, loading skeletons | `--foreground` `#2f241f` (**12.01:1 AAA**) |
| `--foreground` | `--sl-ink` | `#2f241f` | Espresso primary headings, titles, key metrics | On `#f7f1e8` (**13.43:1 AAA**), on `#ffffff` (**15.08:1 AAA**) |
| `--sl-ink-soft` | `--sl-ink-soft` | `#4a413b` | Editorial body paragraphs & sleep commentary | On `#f7f1e8` (**8.86:1 AAA**), on `#ffffff` (**9.95:1 AAA**) |
| `--muted-foreground` | `--sl-stone` | `#5d554d` | Timestamps, axis labels, secondary captions | On `#f7f1e8` (**6.51:1 AA**), on `#ffffff` (**7.31:1 AAA**) |
| `--primary` / `--accent` | `--sl-cobalt` | `#2a72de` | Single decisive action cobalt CTA & focus ring | `--primary-foreground` `#ffffff` (**4.61:1 AA**) |
| `--sl-cobalt-link` | `--sl-cobalt-link` | `#1f57b0` | Inline text links on parchment surfaces | On `#f7f1e8` (**6.19:1 AA**), on `#ffffff` (**6.95:1 AA**) |
| `--highlight` / `--success` | `--sl-forest` | `#224228` | Botanical highlight band & optimal recovery ink | `#ffffff` on `#224228` (**11.18:1 AAA**); `#224228` on `#f7f1e8` (**9.96:1 AAA**) |
| `--sl-ochre` | `--sl-ochre` | `#bc924c` | Activity ring stroke, REM segment, circadian badge | Non-text graphic accent; `#2f241f` ink on `#bc924c` (**5.28:1 AA**) |
| `--warning` | `--sl-ochre-ink` | `#7c5514` | Light-mode attention badge & caution text | On `#f7f1e8` (**5.91:1 AA**), on `#ffffff` (**6.63:1 AA**) |
| `--strain-ink` | `--sl-clay` | `#6b443d` | Strain metric badges, clay feature bands | `#ffffff` on `#6b443d` (**8.34:1 AAA**); on `#f7f1e8` (**7.42:1 AAA**) |
| `--destructive` | `--sl-danger` | `#c93722` | Fever alerts, sensor errors, form validation | `--destructive-foreground` `#ffffff` (**5.18:1 AA**); on `#f7f1e8` (**4.61:1 AA**) |
| `--sl-dark-band` | `--sl-dark-band` | `#1b1815` | Espresso editorial digest band & global footer | `--sl-dark-band-ink` `#f5efe6` (**15.46:1 AAA**), muted `#b2a99f` (**7.63:1 AAA**) |
| `--border` | `--sl-border` | `#dfd6c9` | Warm `1px` card, divider, and table hairlines | Shifts to `--sl-border-strong` (`#c8bdb0`) on hover |

### Espresso-Night Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#141210` | Warm espresso-night primary canvas | `--foreground` `#f5efe6` (**16.35:1 AAA**) |
| `--app-bg` | `#191613` | Recessed night workspace & sidebar surface | `--foreground` `#f5efe6` (**15.62:1 AAA**) |
| `--surface` / `--card` | `#1e1b18` | Elevated warm charcoal-espresso biometric card | `--foreground` `#f5efe6` (**15.00:1 AAA**) |
| `--popover` / `--muted` | `#27231f` | Command palette, active option fill, recessed chip | `--foreground` `#f5efe6` (**13.64:1 AAA**) |
| `--muted-foreground` | `#aca398` | Warm taupe-stone metadata, dates, chart labels | On `#141210` (**7.52:1 AAA**), on `#1e1b18` (**6.89:1 AA**) |
| `--primary` / `--accent` | `#5c9dff` | Luminous night cobalt CTA & keyboard focus ring | `--primary-foreground` `#141210` (**6.87:1 AA**) |
| `--highlight` | `#2f5a38` | Dark botanical highlight band | `--highlight-foreground` `#f5efe6` (**7.41:1 AAA**) |
| `--success` | `#8fc99a` | Optimal readiness & recovery status text | On `#141210` (**9.78:1 AAA**), on `#1e1b18` (**8.97:1 AAA**) |
| `--warning` | `#e0b56a` | Attention badge text & activity arc accent | On `#141210` (**9.78:1 AAA**), on `#1e1b18` (**8.97:1 AAA**) |
| `--sl-clay` | `#c9887b` | Dark mode rose-clay strain indicator | On `#141210` (**6.49:1 AA**), on `#1e1b18` (**5.95:1 AA**) |
| `--destructive` | `#f47a69` | Alert text, fever spike, validation error | On `#141210` (**6.97:1 AA**), on `#1e1b18` (**6.39:1 AA**) |
| `--border` | `rgba(245, 239, 230, 0.14)` | Subtle warm parchment divider on dark surfaces | Clean hairline without harsh glare |

---

## 3. Typography Scale & Copy-Paste Tailwind Recipes

Load `Instrument_Serif` (`400`, normal + italic), `Inter` (`400`, `500`, `600`), and `JetBrains_Mono` (`400`, `500`, `600`) via `next/font/google`.

| Role | Family | Size (px / rem) | Weight | Tracking / Leading | Copy-Paste Tailwind Class String |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Editorial Hero H1** | `Instrument Serif` | `48px` → `80px` (`3rem` → `5rem`) | `400` | `-0.035em` / `1.05` | `sl-display text-[48px] sm:text-[64px] lg:text-[80px] leading-[1.05] tracking-[-0.035em] text-[var(--foreground)]` |
| **Page Title H1** | `Instrument Serif` | `36px` → `56px` (`2.25rem` → `3.5rem`) | `400` | `-0.025em` / `1.10` | `sl-display text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] text-[var(--foreground)]` |
| **Section H2** | `Instrument Serif` | `28px` → `40px` (`1.75rem` → `2.5rem`) | `400` | `-0.02em` / `1.15` | `sl-display text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] text-[var(--foreground)]` |
| **Workspace Card Title** | `Instrument Serif` | `22px` → `26px` (`1.375rem` → `1.625rem`) | `400` | `-0.015em` / `1.20` | `sl-display text-[22px] sm:text-[26px] leading-[1.2] tracking-[-0.015em] text-[var(--foreground)]` |
| **Subheading / UI Title** | `Inter` | `18px` → `20px` (`1.125rem` → `1.25rem`) | `500`–`600` | `-0.015em` / `1.30` | `font-sans text-[18px] sm:text-[20px] font-medium tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `16px` → `18px` (`1rem` → `1.125rem`) | `400` | `-0.005em` / `1.55` | `font-sans text-[16px] sm:text-[18px] leading-[1.55] text-[var(--sl-ink-soft)]` |
| **Default UI Body** | `Inter` | `14px` → `15px` (`0.875rem` → `0.9375rem`) | `400` | `-0.005em` / `1.50` | `font-sans text-[14px] sm:text-[15px] leading-[1.5] text-[var(--sl-ink-soft)]` |
| **Pill Button Label** | `Inter` | `14px` → `15px` (`0.875rem` → `0.9375rem`) | `600` | `-0.01em` / `1.00` | `font-sans text-[14px] font-semibold tracking-[-0.01em] leading-none` |
| **Hero Biometric Score** | `JetBrains Mono` | `32px` → `42px` (`2rem` → `2.625rem`) | `600` | `-0.03em` / `1.00` | `font-mono text-[32px] sm:text-[40px] font-semibold tabular-nums tracking-[-0.03em] leading-none text-[var(--foreground)]` |
| **Metric Value / HRV** | `JetBrains Mono` | `18px` → `24px` (`1.125rem` → `1.5rem`) | `500`–`600` | `-0.02em` / `1.20` | `font-mono text-[18px] sm:text-[22px] font-semibold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Eyebrow / Stage Label** | `JetBrains Mono` | `11px` (`0.6875rem`) | `600` | `+0.09em` / `1.20` | `font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]` |

---

## 4. Surface, Border, Radius & Shadow Grammar

### Spacing Rhythm (8px Base Cadence)
- **Card padding**: `24px` (`p-6`, `1.5rem`) default; `16px` (`p-4`) on compact metric tiles.
- **Grid gutters**: `16px`–`20px` (`gap-4` / `gap-5`) between cards; `48px`–`64px` (`py-12` / `py-16`) vertical silence between editorial landing chapters.
- **Containers**: Marketing `max-w-[1200px]`, biometric app workspace `max-w-[1400px]`, editorial reading prose `max-w-[65ch]`.

### Border Radius Scale (`--radius: 1rem`)
| Token | Value | Application |
| :--- | :--- | :--- |
| `--radius-sm` | `0.5rem` (`8px`) | Compact tags, keyboard hints (`⌘K`), hypnogram bar blocks |
| `--radius-md` | `0.75rem` (`12px`) | Form inputs, select menus, sidebar nav links, sleep insight callouts |
| `--radius` | `1rem` (`16px`) | Primary editorial cards (`.sl-card`), modals, command dialogs, tables |
| `--radius-lg` | `1.5rem` (`24px`) | Botanical forest bands (`.sl-forest-band`), featured hero media frames |
| `--radius-pill` | `9999px` | All buttons (`.sl-btn-primary`, `.sl-btn-stone`), stage filter chips, circular stat badges |

### Whisper-Soft Layered Shadow Formulas
Solis avoids heavy single-layer drop shadows in favor of warm, low-alpha layered lighting tinted with espresso (`rgba(47, 36, 31, ...)`):
- **Level 0 — Parchment Flat**: Zero shadow; separation via `--background` → `--app-bg` tonal shifts and `1px solid var(--border)`.
- **Level 1 — Resting Editorial Card (`--sl-shadow-card`)**:
  `0 0 0.5px rgba(47, 36, 31, 0.14), 0 1px 2px rgba(47, 36, 31, 0.08), 0 8px 24px rgba(47, 36, 31, 0.06)`
- **Level 2 — Floating Search Pill (`--sl-shadow-pill`)**:
  `0 1px 3px rgba(47, 36, 31, 0.09), 0 2px 8px rgba(47, 36, 31, 0.06)`
- **Level 3 — Dialog & Floating Action (`--sl-shadow-float`)**:
  `0 0 6px rgba(47, 36, 31, 0.16), 0 10px 24px rgba(47, 36, 31, 0.12)`

---

## 5. Card Archetypes & Copy-Paste Primitive Recipes

1. **Biometric Score Ring Card (`templates/BiometricScoreRing.tsx`)**: White `--card` surface (`rounded-[var(--radius)] p-6`), `Instrument Serif` pillar title, SVG radial arc with breathing halo, tabular mono score (`0`–`100`), status pill, and contributor chips (`HRV`, `RHR`, `Temp`).
2. **Sleep Architecture Panel (`templates/SleepStagesPanel.tsx`)**: Editorial white card combining nocturnal window metadata, segmented interactive hypnogram bar (Deep / REM / Light / Awake), stage filter pills, and dynamically updated clinical interpretation strip.
3. **Botanical Highlight Feature Band (`.sl-forest-band`)**: Full-bleed or container-rounded `#224228` card holding `#f5efe6` display serif copy, soft botanical caption, and a cream pill CTA (`bg-[var(--sl-bg)] text-[var(--sl-ink)]`).
4. **Parchment Journal Entry Card**: Recessed `--app-bg` surface with `1px solid var(--border)`, timestamp in `JetBrains Mono`, habit tag pills (`Magnesium`, `Evening Walk`, `Sauna`), and concise serif or sans note.

### Button Primitive Recipes
- **Primary Action Cobalt Pill (1 per primary view)**:
  `sl-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold`
- **Secondary Espresso Stone Pill**:
  `sl-btn-stone inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold`
- **Outline Parchment Pill**:
  `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--sl-border-strong)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)] active:scale-95`

---

## 6. Design Guardrails (Do / Don't)

### Do
- Keep warm cream parchment (`--background: #f7f1e8`) as the resting Light Mode canvas and reserve crisp `#ffffff` for elevated reading cards.
- Reserve action cobalt (`#2a72de` / `#5c9dff`) strictly for primary CTA pills, focus rings, and active score arc strokes.
- Pair `Instrument Serif` (weight `400`, never bold) at display sizes (`22px`–`80px`) with `Inter` for all body prose and `JetBrains Mono` (`tabular-nums`) for numbers.
- Let empty parchment margins create editorial breathing room between biometric sections.
- Apply `active:scale-95` tactile compression to pill buttons for calm physical responsiveness.

### Don't
- Don't replace the warm cream canvas with cold pure white (`#ffffff`) or cool slate-gray backgrounds (`bg-slate-950`).
- Don't apply earth ochre or forest olive to primary conversion buttons — reserve them for rings, feature bands, badges, and data visualizations.
- Don't set dense multi-paragraph body copy or table cells in `Instrument Serif`.
- Don't use `rounded-3xl`, `shadow-2xl`, or neon multi-stop gradients anywhere in the interface.
- Don't crowd biometric widgets with 1px inner boxes around every metric; let whitespace and typographic hierarchy separate values cleanly.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Solis — Biometric Wellness** full-pill actions paired with `var(--radius)` (`1rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#2a72de` | `#5c9dff` | Primary series & lead KPI trend |
| `--chart-2` | `#224228` | `#8fc99a` | Secondary comparison series |
| `--chart-3` | `#bc924c` | `#e0b56a` | Positive / throughput / cohort series |
| `--chart-4` | `#6b443d` | `#c9887b` | Warning / threshold / delta series |
| `--chart-5` | `#7c8e6c` | `#9cb289` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(47, 36, 31, 0.09)` | `rgba(245, 239, 230, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#5d554d` | `#aca398` | Tabular tick labels & legend captions |
