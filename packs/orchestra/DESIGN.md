# DESIGN.md — Orchestra Agent Graph Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Orchestra — Agent Graph** reads like a quiet, high-voltage control room engineered for teams building, debugging, and governing multi-agent graphs. Rather than wrapping developer infrastructure in soft consumer bubbles or noisy neon blurs, Orchestra balances atmospheric restraint with razor-sharp telemetry clarity across four foundational pillars:

1. **Void Slate-Black Surface Ladder & Ice-Paper Polarity**: Dark mode anchors on void slate-black (`#090d12`) and steps upward cleanly through recessed gutters (`#0c121a`), elevated orchestration decks (`#111822`), raised inspector drawers (`#172130`), and interactive hover steps (`#1e2b3d`). Marketing pages and daylight operators switch seamlessly into crisp ice-paper Light mode (`#f7fafc` ground, `#ffffff` decks, `#0f172a` slate ink).
2. **Ultra-Light Display Paired With Monospaced Controls**: Hero and section headlines use `Inter` at ultra-light weights (`200` and `300`) with tight `-0.03em` negative tracking so large headings feel drawn with an architectural drafting pen. Every button, nav link, section eyebrow, trace span ID, latency measurement, and tool scope speaks in `JetBrains Mono` (`tabular-nums`).
3. **Ice-Blue Primary + Emerald Live-Step Dual Signal**: Ice blue (`#38bdf8` dark; `#0284c7` accent / `#0369a1` primary text light) drives primary actions, active focus rings, and LLM spans. Emerald (`#10b981` dark; `#047857` light) marks live executing agent steps, bound sandboxes, and passing guardrail evals.
4. **Hairline Separation & `0.375rem` Control-Room Geometry**: Decks, waterfall rows, and connector tiles are divided by `1px solid var(--border)` (`rgba(237, 242, 247, 0.10)` dark) and crisp `6px` (`0.375rem`) corners—zero blurry card halos or oversized pill containers.

---

## 2. Complete Color Token Matrix & Verified WCAG 2.2 Contrast

### A. Dark Mode Tokens (`:root, [data-theme="dark"], .dark` — Default)

| Semantic Token | Orchestra Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--oc-bg` | `#090d12` | Foundational void slate-black page canvas |
| `--app-bg` | `--oc-app-bg` | `#06090d` | Recessed left navigation rail & outer frame |
| — | `--oc-gutter` | `#0c121a` | Trace waterfall ruler, tree gutter, and log stream well |
| `--surface` / `--card` | `--oc-surface` | `#111822` | Elevated orchestration decks, trace panels, connector cards |
| `--popover` / `--muted` | `--oc-surface-raised` | `#172130` | Inspector drawers, command palette, selected trace row well |
| `--secondary` | `--oc-surface-hover` | `#1e2b3d` | Interactive row hover, outline button hover, keycap wells |
| — | `--oc-surface-active` | `#25364d` | Active tab chip, selected palette option, active environment pill |
| `--foreground` | `--oc-ink` | `#edf2f7` | Luminous ice-white display headlines, primary labels |
| — | `--oc-ink-secondary` | `#c3d4e6` | Secondary narrative paragraphs and JSON payload values |
| `--muted-foreground` | `--oc-muted` | `#8899ad` | Latency offsets, timestamps, token counts, nav metadata |
| — | `--oc-faint` | `#63748a` | Input placeholders and subtle ruler dividers |
| `--primary` / `--accent` / `--ring` | `--oc-ice` | `#38bdf8` | Primary CTA fill (`Run Graph`), LLM span bar, focus-visible ring |
| `--primary-foreground` / `--accent-foreground` | `--oc-ice-ink` | `#07131c` | Abyssal dark ink placed on `#38bdf8` buttons (`8.76:1 AAA`) |
| — | `--oc-ice-hover` | `#7dd3fc` | Hover highlight on ice-blue primary buttons |
| `--highlight` / `--success` | `--oc-emerald` | `#10b981` | Active executing node ring, bound tool badge, passing eval bar |
| — | `--oc-emerald-ink` | `#34d399` | High-luminance emerald label text on dark `#111822` decks |
| `--highlight-foreground` | `--oc-emerald-on` | `#041a12` | Dark ink over solid `#10b981` fills (`7.13:1 AAA`) |
| `--warning` | `--oc-amber` | `#f59e0b` | Retry backoff badge, latency threshold warning, guardrail wait |
| `--chart-3` | `--oc-violet` | `#a78bfa` | Planner intent-routing spans and synthesis reasoning nodes |
| `--destructive` | `--oc-rose` | `#f43f5e` | Failed tool invocation, guardrail block, destructive confirm |
| `--destructive-foreground` | — | `#090d12` | Dark ink on `#f43f5e` destructive buttons (`5.31:1 AA`) |
| `--border` | `--oc-border` | `rgba(237, 242, 247, 0.10)` | Signature `1px` hairline structural border |
| `--input` | `--oc-border-strong` | `rgba(237, 242, 247, 0.18)` | Form field outlines, active drawer rim, secondary button border |

### B. Light Mode Tokens (`[data-theme="light"], .light`)

| Semantic Token | Orchestra Token | Hex / Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--oc-bg` | `#f7fafc` | Crisp ice-paper daylight canvas |
| `--app-bg` | `--oc-app-bg` | `#edf2f7` | Daylight sidebar rail backdrop |
| — | `--oc-gutter` | `#f0f5fa` | Daylight trace ruler and log stream well |
| `--surface` / `--card` / `--popover` | `--oc-surface` | `#ffffff` | Daylight elevated orchestration decks and drawers |
| `--muted` | `--oc-surface-raised` | `#edf3f8` | Daylight selected span well, skeletons, keycaps |
| `--secondary` | `--oc-surface-hover` | `#e4ecf4` | Daylight row hover and secondary button surface |
| `--foreground` | `--oc-ink` | `#0f172a` | Deep slate primary headings and body copy |
| — | `--oc-ink-secondary` | `#334155` | Secondary prose and payload inspection text |
| `--muted-foreground` | `--oc-muted` | `#475569` | Timestamps, latency metadata, and muted labels |
| `--accent` / `--ring` | `--oc-ice` | `#0284c7` | Daylight graphical accent, edge connectors, span bars, focus ring (`4.10:1` UI AA) |
| `--primary` | `--oc-ice-strong` | `#0369a1` | Daylight AA primary button fill and inline link ink (`5.93:1` AA on white) |
| `--primary-foreground` / `--accent-foreground` | `--oc-ice-ink` | `#ffffff` | Crisp white ink placed over `#0369a1` primary CTAs |
| `--highlight` / `--success` | `--oc-emerald` | `#047857` | Daylight calibrated emerald active step and pass ink (`5.48:1` AA) |
| `--warning` | `--oc-amber` | `#b45309` | Daylight retry and latency warning ink (`5.02:1` AA) |
| `--chart-3` | `--oc-violet` | `#6d28d9` | Daylight planner reasoning span ink (`7.10:1` AAA) |
| `--destructive` | `--oc-rose` | `#be123c` | Daylight failed span and destructive alert ink (`6.29:1` AA) |
| `--border` | `--oc-border` | `rgba(15, 23, 42, 0.11)` | Daylight `1px` structural hairline |
| `--input` | `--oc-border-strong` | `rgba(15, 23, 42, 0.20)` | Daylight input border and drawer rim |

### C. Verified WCAG 2.2 AA / AAA Contrast Table

| Mode | Foreground on Background | Contrast Ratio | WCAG 2.2 Tier |
| :--- | :--- | :--- | :--- |
| **Dark** | `#edf2f7` on `#090d12` (Display & body on canvas) | **17.30 : 1** | AAA |
| **Dark** | `#edf2f7` on `#111822` (Primary text on deck) | **15.83 : 1** | AAA |
| **Dark** | `#c3d4e6` on `#111822` (Secondary prose / JSON) | **11.79 : 1** | AAA |
| **Dark** | `#8899ad` on `#111822` (Muted span metadata) | **6.12 : 1** | AA |
| **Dark** | `#07131c` on `#38bdf8` (Primary ice-blue CTA) | **8.76 : 1** | AAA |
| **Dark** | `#38bdf8` on `#090d12` (Ice-blue headline accent) | **9.09 : 1** | AAA |
| **Dark** | `#34d399` on `#111822` (Emerald status badge text) | **9.28 : 1** | AAA |
| **Dark** | `#041a12` on `#10b981` (Solid emerald pill) | **7.13 : 1** | AAA |
| **Dark** | `#090d12` on `#f43f5e` (Destructive action button) | **5.31 : 1** | AA |
| **Light** | `#0f172a` on `#f7fafc` (Display & body on canvas) | **17.03 : 1** | AAA |
| **Light** | `#0f172a` on `#ffffff` (Primary text on deck) | **17.85 : 1** | AAA |
| **Light** | `#475569` on `#ffffff` (Muted span metadata) | **7.58 : 1** | AAA |
| **Light** | `#ffffff` on `#0369a1` (Light primary CTA) | **5.93 : 1** | AA |
| **Light** | `#0284c7` on `#ffffff` (Graphical accent & focus ring) | **4.10 : 1** | AA (UI & Large) |
| **Light** | `#047857` on `#ffffff` (Light emerald status text) | **5.48 : 1** | AA |
| **Light** | `#ffffff` on `#be123c` (Light destructive button) | **6.29 : 1** | AA |

---

## 3. Typography Scale & Copy-Paste Recipes

- **Display & Narrative Sans**: `Inter` (`weight 200, 300, 400, 500, 600`), letting size and tight negative tracking carry display authority rather than heavy bold weights.
- **Control-Room Monospace**: `JetBrains Mono` (`weight 400, 500, 600`) with `font-variant-numeric: tabular-nums` enforced via `.oc-mono` on every button, nav item, eyebrow, span name, duration, token tally, and JSON payload.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Class Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `Inter` | `40px` → `72px` | `200` | `-0.03em` / `1.08` | `oc-display text-[clamp(40px,5.2vw,72px)] font-extralight tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `Inter` | `30px` → `52px` | `300` | `-0.025em` / `1.10` | `text-[clamp(30px,3.6vw,52px)] font-light tracking-[-0.025em] leading-[1.1] text-[var(--foreground)]` |
| **Deck / Panel Title (`h3`)** | `Inter` | `16px` → `22px` | `400` / `500` | `-0.015em` / `1.30` | `text-[18px] font-medium tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `16px` → `19px` | `300` / `400` | `0em` / `1.55` | `text-[16px] sm:text-[19px] font-light leading-[1.55] text-[var(--oc-ink-secondary)]` |
| **Body Paragraph** | `Inter` | `14px` → `16px` | `400` | `0em` / `1.60` | `text-[14px] sm:text-[16px] leading-[1.6] text-[var(--muted-foreground)]` |
| **Mono Eyebrow** | `JetBrains Mono` | `11px` | `500` | `+0.10em` / `1.20` | `oc-mono text-[11px] uppercase tracking-[0.1em] text-[var(--oc-ice-strong)]` |
| **Mono Control / Nav** | `JetBrains Mono` | `12px` → `13px` | `400` / `500` | `0em` / `1.20` | `oc-mono text-[12px] font-medium text-[var(--foreground)]` |
| **Trace Span & Payload** | `JetBrains Mono` | `11px` → `12px` | `400` | `0em` / `1.45` | `oc-mono text-[12px] tabular-nums leading-[1.45] text-[var(--foreground)]` |
| **KPI Stat Figure** | `Inter` / `Mono` | `28px` → `40px` | `300` / `500` | `-0.03em` / `1.10` | `oc-mono text-[28px] sm:text-[36px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |

---

## 4. Surfaces, Borders, Radii & Card Archetypes

### Spacing & Grid Cadence
- **Base unit**: `4px` (`0.25rem`). Section bands breathe generously at `80px`–`96px` vertical padding (`py-20 lg:py-24`) on marketing pages; dense orchestration workbenches tighten to `12px`–`16px` gutters (`p-3` / `p-4`, `gap-3`).
- **Containers**: Marketing `max-w-[1240px] mx-auto px-5 lg:px-8`; Orchestration workbench fluid `min-h-screen flex` (`240px` left rail, `48px` sticky context topbar, fluid trace/graph canvas, optional `340px` right inspector).
- **Connector Matrix Grid**: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3`.

### Radii Scale (`--radius: 0.375rem` / `6px`)
- `4px` (`var(--radius-xs)`): Span bars, status pills, `<kbd>` chips, workspace mark plate.
- `6px` (`var(--radius)`): Primary & outline buttons, form inputs, orchestration decks, trace panels.
- `8px` (`var(--radius-lg)`): Command palette dialog, inspector modal, connector cards.
- `12px` (`var(--radius-frame)`): Outer hero graph stage frame.
- `9999px` (`var(--radius-pill)`): Compact live pulse dots and stage chips only.

### Elevation & Hairline Archetypes
- **Deck Card (`.oc-deck`)**: `bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--oc-shadow-panel)]` — crisp `1px` top catchlight + subtle ambient grounding.
- **Active Trace Deck**: Border shifts from `var(--border)` to `var(--oc-ice-border)` (`rgba(56, 189, 248, 0.34)` dark) without adding blurred glow halos.
- **Terminal / Payload Well**: `bg-[var(--background)] border border-[var(--border)] rounded-[var(--radius)] p-2.5` nested inside `.oc-gutter` (`#0c121a`) for clear contrast depth.
- **Floating Inspector & Command Palette**: `bg-[var(--popover)] border border-[var(--input)] shadow-[var(--oc-shadow-drawer)]`.

---

## 5. Do's and Don'ts

### Do
- Pair dark `#38bdf8` ice-blue fills exclusively with `#07131c` (`--primary-foreground`, `8.76:1 AAA`).
- Use ultra-light `Inter` (`weight 200` / `300`) with `-0.03em` tracking for display headings and `JetBrains Mono` (`tabular-nums`) for every control, eyebrow, trace span, and metric.
- Alternate dark void bands (`#090d12`) with crisp ice-paper sections (`#f7fafc`) on marketing pages while keeping workbench shells consistently focused.
- Signal live running agent steps with emerald (`#10b981`) + `.oc-node-ring` so active execution reads instantly.
- Separate decks with `1px` hairlines (`var(--border)`) and stepped surface luminance rather than heavy drop shadows.

### Don't
- Never place white text on `#38bdf8` (fails WCAG AA at `2.13:1`).
- Never use heavy `700`–`900` weights on hero headlines—calm ultra-light typography is Orchestra's signature voice.
- Never apply `rounded-2xl`, `rounded-3xl`, `blur-3xl`, `shadow-2xl`, or purple/pink gradients (blocked by `lint.json`).
- Never hardcode `#090d12`, `#111822`, or `#edf2f7` inside TSX templates—consume semantic CSS variables exclusively for seamless Dark ↔ Light polarity.
- Never omit `tabular-nums` on latency figures, span offsets, token tallies, or connector p95 counters.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Orchestra — Agent Graph** full-pill actions paired with `var(--radius)` (`0.375rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.46`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#0284c7` | `#38bdf8` | Primary series & lead KPI trend |
| `--chart-2` | `#047857` | `#10b981` | Secondary comparison series |
| `--chart-3` | `#6d28d9` | `#a78bfa` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#f59e0b` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#f43f5e` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(15, 23, 42, 0.08)` | `rgba(237, 242, 247, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#475569` | `#8899ad` | Tabular tick labels & legend captions |
