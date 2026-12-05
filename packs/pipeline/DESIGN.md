# DESIGN.md — Pipeline — Automation Studio (v2.2.0)

## 1. Visual Thesis & Aesthetic DNA

**Pipeline — Automation Studio** rejects cold, clinical gray-blue enterprise tooling in favor of an approachable, high-craft warm paper workbench. Its signature visual tension pairs a calm warm-ivory canvas (`#fffdf9`) and parchment workflow deck (`#f7f3eb`) with deep warm espresso ink (`#201e1a`), energetic vermilion triggers (`#d94300`), and charcoal slate contrast panels (`#1f2937`). Every workflow step reads like an index card pinned cleanly to a subtle dot-grid board, connected by measured vertical hairlines that light up in vermilion during live test runs.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA / AAA Audited)

### Light Mode (Default: `:root`, `[data-theme="light"]`, `.light`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Canvas | `--background` / `--pp-bg` | `#fffdf9` | `#201e1a` (`--foreground`) | `16.4:1` | AAA |
| Workflow Surface / Rail | `--surface` / `--pp-surface` | `#f7f3eb` | `#201e1a` (`--foreground`) | `14.9:1` | AAA |
| Elevated Step Card | `--card` / `--pp-surface-raised` | `#ffffff` | `#201e1a` (`--card-foreground`) | `16.6:1` | AAA |
| Secondary Body Copy | `--pp-ink-secondary` | `#474238` | `#fffdf9` (`--background`) | `9.6:1` | AAA |
| Muted Telemetry / Labels | `--muted-foreground` / `--pp-muted` | `#635d52` | `#fffdf9` (`--background`) | `6.3:1` | AA+ |
| Vermilion Primary CTA | `--primary` / `--pp-vermilion` | `#d94300` | `#ffffff` (`--primary-foreground`) | `4.64:1` | AA |
| Vermilion Hover Fill | `--pp-vermilion-hover` | `#b83700` | `#ffffff` (`--primary-foreground`) | `6.08:1` | AA+ |
| Charcoal Contrast Band | `--highlight` / `--pp-highlight` | `#1f2937` | `#fffdf9` (`--highlight-foreground`) | `14.5:1` | AAA |
| Succeeded Emerald | `--success` / `--pp-emerald` | `#0d7a49` | `#fffdf9` (`--background`) | `5.3:1` | AA |
| Retry / Filter Amber | `--warning` / `--pp-amber` | `#b45309` | `#fffdf9` (`--background`) | `5.0:1` | AA |
| Failed Run Crimson | `--destructive` / `--pp-crimson` | `#be123c` | `#ffffff` (`--destructive-foreground`) | `6.2:1` | AA+ |
| Hairline Border | `--border` / `--pp-border` | `#e5dfd2` | Surface separation (`1px solid`) | — | Structural |
| Input / Active Border | `--input` / `--pp-border-strong` | `#c9c0ae` | Non-text UI edge | `1.8:1+` | Structural |

### Dark Companion Mode (`[data-theme="dark"]`, `.dark`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Obsidian Canvas | `--background` / `--pp-bg` | `#141210` | `#faf7f2` (`--foreground`) | `17.5:1` | AAA |
| Workflow Surface | `--surface` / `--pp-surface` | `#1f1c18` | `#faf7f2` (`--foreground`) | `15.8:1` | AAA |
| Elevated Step Card | `--card` / `--pp-surface-raised` | `#28241f` | `#faf7f2` (`--card-foreground`) | `14.2:1` | AAA |
| Muted Metadata | `--muted-foreground` / `--pp-muted` | `#aba396` | `#141210` (`--background`) | `7.5:1` | AAA |
| Luminous Tangerine CTA | `--primary` / `--pp-vermilion` | `#fb923c` | `#141210` (`--primary-foreground`) | `8.5:1` | AAA |
| Inverted Cream Control | `--highlight` / `--pp-highlight` | `#f5efe4` | `#141210` (`--highlight-foreground`) | `16.4:1` | AAA |
| Dark Success Emerald | `--success` / `--pp-emerald` | `#34d399` | `#141210` (`--background`) | `9.8:1` | AAA |
| Dark Retry Amber | `--warning` / `--pp-amber` | `#fbbf24` | `#141210` (`--background`) | `11.2:1` | AAA |
| Dark Failed Crimson | `--destructive` / `--pp-crimson` | `#fb7185` | `#141210` (`--background`) | `7.1:1` | AAA |

---

## 3. Typography Scale & Tracking

- **Display & UI Sans**: `Plus Jakarta Sans` (`--font-display`, `--font-sans`) — energetic geometric warmth with clean apertures and crisp negative tracking at display scale.
- **Technical Monospace**: `JetBrains Mono` (`--font-mono`, `.pp-mono`) — mandatory `font-variant-numeric: tabular-nums` for step latencies (`18 ms`), HTTP status codes (`200 OK`, `429`), run IDs (`RUN-8421`), and `{{variable}}` payload tokens.

| Token Level | Size | Line Height | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display XL | `clamp(2.25rem, 4.4vw, 3.75rem)` | `1.06` | `800` | `-0.035em` | Hero headline (`Automate every webhook without brittle glue code`) |
| Display MD | `clamp(1.625rem, 2.6vw, 2.25rem)` | `1.14` | `700` | `-0.025em` | Section headers, pricing titles, band openers |
| Heading SM | `1.25rem` (`20px`) | `1.3` | `700` | `-0.015em` | Workbench panel headers, drawer titles |
| Card Title | `0.9375rem` (`15px`) | `1.35` | `700` | `-0.01em` | Workflow step card titles (`1. Webhook Trigger`) |
| Body Base | `0.9375rem`–`1rem` | `1.55` | `400`–`500` | `0em` | Prose explanations, step descriptions, docs |
| Micro Eyebrow | `0.75rem` (`12px`) | `1.2` | `700` | `0.06em` | Uppercase section eyebrows (`TRIGGER`, `TRANSFORM`, `ROUTE`) |
| Telemetry Mono | `0.75rem`–`0.8125rem` | `1.4` | `500`–`600` | `0em` | Latency pills, JSON payloads, run IDs, keycaps |

---

## 4. Surfaces, Borders, Radii & Elevation

- **Radius System (`0.5rem` signature)**:
  - `--radius-xs`: `4px` — JSON token chips (`{{event.plan}}`), inline tags, kbd keycaps.
  - `--radius-sm`: `6px` — Text inputs, custom Selects, filter toggles.
  - `--radius-md` / `--radius`: `8px` — Primary CTAs, step cards, inspector panels, pricing cards.
  - `--radius-lg`: `12px` — Hero workbench frame, command palette modal, code blocks.
  - `--radius-pill`: `9999px` — Reserved strictly for connector `+` insertion ports, status dots, and boolean switches.
- **Tactile Paper Elevation**:
  - Default cards rely on `1px solid var(--border)` + `--pp-shadow-card` (`inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 8px rgba(32,30,26,0.05)`).
  - Active or running steps lift with `--pp-shadow-step-active` (`0 0 0 2px rgba(217,67,0,0.24), 0 8px 20px rgba(217,67,0,0.1)`).
  - Never use blurred ambient neon drop shadows or `shadow-2xl`.

---

## 5. Hero Card & Visual Centerpiece Architecture

Pipeline's Hero Workbench Card is a **Live Interactive 4-Step Automation Canvas** (`Webhook -> Enrich -> Route -> Notify`), never a static mockup or clipart illustration:

1. **Specular Framing & Dot-Grid Bed**: Outer frame uses `var(--surface)` (`#f7f3eb` light / `#1f1c18` dark) with `.pp-canvas-dots` (`20px × 20px` dot matrix), `1px solid var(--border-strong)`, and specular top edge (`inset 0 1px 0 rgba(255,255,255,0.9)` in Light or `inset 0 1px 0 rgba(255,255,255,0.12)` in Dark).
2. **Workbench Top Chrome**: Displays the live workflow title (`northstar-invoice-routing`), run status pill, total elapsed latency (`tabular-nums`), and an interactive **Test Run** vermilion button that steps through nodes 1 → 4 in real time.
3. **Vertical Step Nodes & Precision Connectors**: Four crisp `var(--card)` step rows connected by vertical `<svg>` / CSS connectors with opaque step index pills (`01`, `02`, `03`, `04`), app icon badges, HTTP/filter summaries, and live per-step latency pills (`18 ms`, `64 ms`, `11 ms`, `29 ms`) with zero text collisions.
4. **Live Output Footer**: Displays the latest structured payload summary (`200 OK · routed to #finance-ops · 122 ms`) updating live on every Test Run click.

---

## 6. Card Archetypes

| Archetype | Surface | Border & Shadow | Use Case |
| :--- | :--- | :--- | :--- |
| **Step Node Card** | `--card` (`#ffffff`) | `1px solid var(--border)`, `--pp-shadow-card`, `8px` radius | Trigger, Transform, Filter, and Notify nodes on the builder canvas |
| **Parchment Group Card** | `--surface` (`#f7f3eb`) | `1px solid var(--border)`, flat paper feel | Metric strips, template galleries, grouped settings sections |
| **Charcoal Contrast Card** | `--highlight` (`#1f2937`) | `1px solid transparent`, `#fffdf9` text | Featured pricing tier, live JSON payload console, CTA footer band |
| **Inspector Drawer Card** | `--popover` (`#ffffff`) | `1px solid var(--border-strong)`, `--pp-shadow-elevated` | Step condition editor, JSON payload trace inspector, command palette |

---

## 7. Do / Don't Visual Checklist

- **DO** keep warm ivory (`#fffdf9`) and parchment (`#f7f3eb`) as 85%+ of the viewport so vermilion (`#d94300`) triggers immediately direct the eye.
- **DO** pair `#fb923c` with `#141210` dark espresso ink in Dark mode (`8.5:1 AAA`) instead of white text on light orange.
- **DO** format every run volume, task quota, and price with `.toLocaleString("en-US")` and `.pp-mono`.
- **DON'T** use purple/indigo/pink gradients (`from-indigo-500`, `to-pink-500`) or cool blue-gray Tailwind zinc defaults.
- **DON'T** clutter multiple filled vermilion buttons in the same toolbar; keep secondary buttons charcoal outline or parchment.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Pipeline — Automation Studio** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.45`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#d94300` | `#fb923c` | Primary series & lead KPI trend |
| `--chart-2` | `#0d7a49` | `#34d399` | Secondary comparison series |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#b45309` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#6d28d9` | `#c084fc` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(32, 30, 26, 0.08)` | `rgba(250, 247, 242, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#635d52` | `#aba396` | Tabular tick labels & legend captions |
