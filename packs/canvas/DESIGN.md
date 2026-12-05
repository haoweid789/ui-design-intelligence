# DESIGN.md — Canvas — Multiplayer Studio System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

A five-page marketing audit observed a `72px` / `400` headline at `1440px` and `44px` at `390px`, presented in a central interactive stage above large media panels. The stage in the capture was still animating, so verify its final state separately before reproducing layout nuances. The dark studio workspace palette below is an intentional Canvas kit duality designed for long-session visual editing alongside the crisp white gallery surface.

**Canvas — Multiplayer Studio** pairs **airy gallery-grade white surfaces lit by an ultra-subtle violet-and-lime radial mesh** (`--cv-mesh-ambient`) with **precision dark-chrome vector editing rails** (`#1e1e1e` / `#252526` / `#2c2c2c`):

- **Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Pure white (`#ffffff`) marketing canvases and `#fafafa` bounded artboard stages framed by `inset 0 0 0 1px rgba(0, 0, 0, 0.16)` hairlines (`--cv-inset-frame`) and deep soft stage shadows (`0 24px 70px rgba(0, 0, 0, 0.1)`). Interactive focus anchors onto electric selection blue (`#0d99ff`), collaborator violet (`#a259ff`), published token emerald (`#14ae5c`), and coral alert (`#f24e1e`).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Neutral graphite studio canvases (`#1e1e1e` workspace, `#181818` bounded artboard stage, `#252526` layer/property rails, `#2c2c2c` popovers and floating docks) paired with crisp `#ffffff` primary ink, `#a1a1aa` telemetry labels, and bright semantic accent strokes (`#0d99ff`, `#a259ff`, `#34d399`, `#ff6b4a`).
- **Spatial Precision**: Weight `400` `-0.02em` optically kerned display headlines (`"kern" 1`) create calm editorial authority while `JetBrains Mono` `tabular-nums` readouts lock coordinate bars (`X`, `Y`, `W × H`, `gap`, `radius`) into razor-aligned numeric columns.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--cv-bg` | `#ffffff` | Primary gallery canvas & marketing backdrop | `--foreground` `#111111` (`18.88:1` AAA) |
| `--app-bg` | `--cv-surface-stage` | `#fafafa` | Bounded artboard stage viewport | `--foreground` `#111111` (`18.09:1` AAA) |
| `--surface` | `--cv-surface` | `#f5f5f5` | Layer rails, property inspector panels, headers | `--foreground` `#111111` (`17.32:1` AAA) |
| `--card` / `--popover` | `--cv-bg` | `#ffffff` | Floating artboard cards, dialogs, tool docks | `--card-foreground` `#111111` (`18.88:1` AAA) |
| `--foreground` | `--cv-ink` | `#111111` | Display headings, layer titles, tool icons | On `#ffffff` (`18.88:1` AAA), on `#f5f5f5` (`17.32:1` AAA) |
| `--muted-foreground` | `--cv-muted` | `#555555` | Inspector property labels (`W`/`H`/`gap`), secondary nav | On `#ffffff` (`7.46:1` AAA), on `#f5f5f5` (`6.84:1` AA+) |
| `--primary` / `--accent` | `--cv-accent` | `#0d99ff` | Active selection outlines, tool fills, focus rings, large CTAs | UI graphics (`>= 3:1`); pair with `--accent-foreground` `#ffffff` on bold controls or `#111111` (`6.31:1`) |
| `--accent-ink` | — | `#0066cc` | Small text links, coordinate tags, active presets on light surfaces | On `#ffffff` (`5.57:1` AA), on `#f5f5f5` (`5.11:1` AA) |
| `--highlight` | `--cv-violet` | `#a259ff` | Collaborator cursor badges & component variant frames | `--highlight-foreground` `#ffffff` (`3.88:1` large/bold); use `--highlight-ink` `#7628d6` (`6.90:1` AA) for small text |
| `--success` | `--cv-green` | `#14ae5c` | Published token fills & healthy indicator strokes | Pair small badge text with `--success-ink` `#0f7a41` on light washes (`5.41:1` AA on `#ffffff`) |
| `--warning` | — | `#b45309` | Detached component warnings & review banners | On `#ffffff` (`5.02:1` AA), on `#f5f5f5` (`4.61:1` AA) |
| `--destructive` | `--cv-danger` | `#f24e1e` | Sync conflicts, destructive vector actions, alert borders | Pair small light-mode error text with `--destructive-ink` `#c8330a` (`5.34:1` AA on `#ffffff`) |
| `--border` | — | `rgba(17, 17, 17, 0.14)` | Artboard frames & tool chrome dividers | Structural hairline framing |
| `--input` | — | `rgba(17, 17, 17, 0.18)` | Coordinate & form field default borders | Transitions to `var(--accent)` on focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#1e1e1e` | Dark studio workspace canvas | `--foreground` `#ffffff` (`16.67:1` AAA) |
| `--app-bg` | `#181818` | Dark bounded canvas viewport | `--foreground` `#ffffff` (`17.76:1` AAA) |
| `--surface` / `--card` | `#252526` | Dark layer rails, inspector panels, floating artboards | `--foreground` `#ffffff` (`15.31:1` AAA) |
| `--popover` / `--secondary` | `#2c2c2c` | Dark tool docks, dropdowns, command palette, secondary controls | `--foreground` `#ffffff` (`13.97:1` AAA) |
| `--foreground` | `#ffffff` | Primary workspace headings, layer titles, icons | On `#1e1e1e` (`16.67:1` AAA) |
| `--muted-foreground` | `#a1a1aa` | Inspector coordinate labels, breadcrumbs, secondary copy | On `#1e1e1e` (`6.50:1` AA), on `#252526` (`5.98:1` AA) |
| `--primary` / `--accent` | `#0d99ff` | Active selection outlines, primary CTAs, focus rings | On `#1e1e1e` (`5.57:1` AA), on `#252526` (`5.12:1` AA) |
| `--accent-ink` | `#38bdf8` | Small links & frame dimension readouts in dark mode | On `#1e1e1e` (`7.78:1` AAA) |
| `--highlight` / `--highlight-ink` | `#a259ff` / `#c084fc` | Collaborator badges & small violet text in dark mode | `#c084fc` on `#1e1e1e` (`6.31:1` AA) |
| `--success` / `--success-ink` | `#34d399` | Published tokens & sync health badges | On `#1e1e1e` (`8.67:1` AAA), `--success-foreground` `#111111` (`9.82:1` AAA) |
| `--warning` / `--warning-ink` | `#fbbf24` | Detached instances & pending review alerts | On `#1e1e1e` (`9.99:1` AAA) |
| `--destructive` / `--destructive-ink` | `#ff6b4a` | Sync conflicts & validation messages | On `#1e1e1e` (`5.92:1` AA), `--destructive-foreground` `#111111` (`6.70:1` AA) |
| `--border` | `rgba(255, 255, 255, 0.14)` | Dark panel chrome dividers & frame borders | Structural hairline framing |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Hex | Dark Hex | Studio Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d99ff` | `#0d99ff` | Primary library adoption & weekly active components |
| `--chart-2` | `#a259ff` | `#c084fc` | Component variant usage & multiplayer cursor sessions |
| `--chart-3` | `#14ae5c` | `#34d399` | Semantic token coverage & published release rate |
| `--chart-4` | `#f24e1e` | `#fb7185` | Detached instance rate & conflict alerts |
| `--chart-5` | `#f59e0b` | `#fbbf24` | Review turnaround & design handoff latency |

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-inter`, weights `400`, `500`, `600`) and `JetBrains_Mono` (`--font-jetbrains-mono`, weights `400`, `500`, `600`) via `next/font/google`, and apply `.cv-root` (`"kern" 1`) on `<body>`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `38px` → `72px` (`86px` pricing) | `400` | `-0.02em` / `1.06` | `font-sans text-[38px] sm:text-[56px] lg:text-[72px] font-normal tracking-[-0.02em] leading-[1.06] text-[var(--foreground)]` |
| **Section Eyebrow H2** | `Inter` | `14px` | `400` | `+0.5px` / `1.3` | `text-[14px] font-normal uppercase tracking-[0.5px] text-[var(--muted-foreground)]` |
| **Section Display H2** | `Inter` | `28px` → `44px` | `400` | `-0.02em` / `1.12` | `text-[28px] sm:text-[44px] font-normal tracking-[-0.02em] leading-[1.12] text-[var(--foreground)]` |
| **Artboard Card H3** | `Inter` | `16px` → `18px` | `600` | `-0.01em` / `1.3` | `text-[16px] sm:text-[18px] font-semibold tracking-[-0.01em] leading-[1.3] text-[var(--card-foreground)]` |
| **Body Lead** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.45` | `text-[15px] sm:text-[16px] font-normal leading-[1.45] text-[var(--muted-foreground)]` |
| **Compact UI Copy** | `Inter` | `12px` → `13.5px` | `400`–`500` | `0em` / `1.4` | `text-xs sm:text-[13.5px] leading-[1.4] text-[var(--foreground)]` |
| **KPI Metric** | `JetBrains Mono` | `24px` → `34px` | `500` | `-0.03em` / `1.1` | `font-mono text-[26px] sm:text-[32px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Inspector Coordinates** | `JetBrains Mono` | `10.5px` → `11px` | `500` | `0em` / `1.35` | `font-mono text-[10.5px] sm:text-[11px] font-medium tabular-nums text-[var(--muted-foreground)]` |
| **Shortcut Keycap** | `JetBrains Mono` | `10px` | `500` | `0.02em` / `1.2` | `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Ambient Mesh, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-5 lg:px-8`
- **Studio App Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Ambient Mesh Backdrop (`.cv-stage-backdrop`)**: Combines `--cv-surface-stage` (`#fafafa` Light / `#181818` Dark) with `--cv-mesh-ambient`:
  `radial-gradient(circle at 20% 80%, rgba(77, 73, 252, 0.125) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(228, 255, 151, 0.082) 0%, transparent 50%)` (enhanced softly for Dark mode).
- **Conic Draft Accent (`--cv-conic-draft`)**: `repeating-conic-gradient(rgb(0, 182, 255) 0deg, rgb(0, 182, 255) 18deg, transparent 18deg, transparent 30deg)` reserved exclusively for technical vector draft ticks and radial measurement bezels.
- **Disciplined Radii Grammar (`--radius: 0.25rem` default)**:
  - `2px`: Vector resize handles and corner grips.
  - `4px` (`--radius` / `--radius-sm`): Chips, status badges, segmented tabs, compact inspector controls.
  - `8px` (`--radius-md`): Primary CTA buttons, tool dock keys, form text inputs.
  - `12px` (`--radius-lg`): Studio panels, floating docks, inspector containers, command overlays.
  - `16px` (`--radius-artboard`): Floating artboard preview cards (`.cv-artboard-card`).
  - `9999px` (`rounded-full`): Strictly reserved for collaborator cursor name pills and circular swatch selectors.
- **Elevation Hierarchy**:
  1. **Base Canvas**: `bg-[var(--background)]` / `bg-[var(--app-bg)]`
  2. **Inset Studio Surface (`.cv-surface`)**: `bg-[var(--surface)] border border-[var(--border)] shadow-[var(--cv-inset-frame)]`
  3. **Elevated Card**: `bg-[var(--card)] border border-[var(--border)] shadow-[var(--cv-shadow-card)]`
  4. **Floating Artboard Stage (`.cv-artboard-card`)**: `bg-[var(--card)] border border-[var(--border)] shadow-[var(--cv-inset-frame),var(--cv-shadow-stage)]`
  5. **Floating Tool Dock / Command Palette**: `bg-[var(--popover)] border border-[var(--border)] shadow-[var(--cv-shadow-dock)]`
- **Z-Index Scale**:
  - `z-0`: `.cv-stage-backdrop` ambient radial mesh and vector grid
  - `z-10`: Artboards, inspector cards, and primary page sections
  - `z-20`: Floating bottom vector tool dock and collaborator cursor badges
  - `z-30`: Sticky `h-14` studio topbar (`bg-[var(--topbar-bg)] backdrop-blur-md`)
  - `z-40`: Slide-over property drawers and floating toast container
  - `z-50`: Modal dialogs, mobile navigation drawer, and `⌘K` `<CommandPalette />`
  - `z-[100]`: Keyboard skip-to-content link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons
- **Primary Canvas CTA**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--primary)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`
- **Secondary Chrome Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--foreground)] hover:bg-[var(--card)] transition-colors cursor-pointer`
- **Ghost Tool Action**: `inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] px-2.5 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] transition-colors cursor-pointer`
- **Arrow CTA (`.cv-arrow-cta`)**: `cv-arrow-cta inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ink)] hover:opacity-85 cursor-pointer`
- **Destructive Action**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--destructive)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--destructive-foreground)] hover:opacity-90 cursor-pointer`

### Cards & Artboard Framing
- **Studio Panel**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 text-[var(--card-foreground)]`
- **Floating Artboard Card**: `cv-artboard-card p-5 border-2 border-[var(--accent)]`
- **Inspector Rail Section**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3`

### Inputs, Sliders & Badges
- **Form Input**: `w-full rounded-[var(--radius-md)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Coordinate Numeric Input**: `w-20 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-2 py-1 font-mono text-xs tabular-nums text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Range Slider**: `w-full accent-[var(--primary)] cursor-pointer`
- **Status Badges**: Use `<StatusBadge tone="success" | "warning" | "error" | "neutral" />` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** apply `font-extrabold` or `font-black` (`800`/`900`) to hero headings; keep weight `400` with `-0.02em` optical kerning.
- **NEVER** use `rounded-3xl`, generic indigo/purple cyber gradients (`bg-gradient-to-r from-indigo-500`), or generic slate/zinc darks (`bg-slate-900`, `bg-zinc-950`); use Canvas's exact `#1e1e1e` / `#252526` / `#2c2c2c` semantic variables.
- **NEVER** hardcode hex colors inside reusable React UI components; bind every color, shadow, and surface to semantic `var(--...)` tokens.
- **NEVER** omit `font-mono tabular-nums` on frame dimensions, coordinates, zoom percentages, gap values, or KPI counts.
- **NEVER** reference third-party trademarks or brand assets anywhere in copy, templates, or documentation.
