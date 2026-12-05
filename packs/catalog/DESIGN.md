# DESIGN.md — Catalog Component Workshop Visual System (v2.2.0)

*Design system grounding: midnight-navy `#0f1422` developer workshop surfaces paired with `#171e30` toolbar decks, crisp `#f4f6fc` ink, vibrant coral-pink `#f43f8e` highlight pins (`#db2777` AA filled primary controls with white ink), electric cyan `#38bdf8` active story links, and a companion crisp white `#ffffff` catalog stage Light mode with `#f5f7fb` sidebar chrome, `#111827` ink, and `#be185d` accent. Depth comes from `1px` hairlines, specular top-rim catchlights, and tactile button inset highlights—never heavy drop shadows.*

---

## 1. Visual Thesis & Aesthetic Identity

**Catalog — Component Workshop** unites two complementary developer modes under one disciplined geometry and type scale:
- **Midnight-Navy Workshop Chrome (Default Dark)**: Opens on deep navy `#0f1422` (`--background`) with `#131a2b` story-tree rails (`--ct-sidebar-bg`) and `#171e30` inspector toolbars (`--surface` / `--card`). Soft radial pink-and-cyan atmospheric washes sit strictly behind marketing heroes and featured stage headers, leaving every interactive workbench quiet and legible so user components carry the focal color.
- **Crisp White Catalog Stage (Dual-Mode Light)**: Toggling `[data-theme="light"]` / `.light` shifts cleanly to a pure `#ffffff` component canvas, `#f5f7fb` cool alabaster sidebars, `1px` crisp hairlines, `#111827` primary ink, `#be185d` coral-magenta accents, and `#0369a1` active story links.
- **Calibrated Dual-Accent Discipline**: Coral-pink (`#f43f8e` pin / `#db2777` filled button in Dark; `#be185d` in Light) marks primary creation actions, pinned stories, and active inspector tabs. Electric cyan (`#38bdf8` in Dark; `#0369a1` in Light) marks active navigation entries, viewport selections, focus rings, and inline docs links.
- **Three-Voice Engineering Typography**: `Space Grotesk` compresses display headlines with sharp technical personality; `Inter` handles dense story trees, forms, and long-form docs effortlessly; `JetBrains Mono` locks every prop signature, pixel viewport (`390 × 540px`), code snippet, and telemetry figure to `tabular-nums`.

---

## 2. Complete Color Token Matrix & Verified WCAG 2.2 AA/AAA Pairings

### A. Midnight-Navy Dark Mode (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Semantic / Workshop Token | Value | Role | Verified Pairing & WCAG Ratio |
| :--- | :--- | :--- | :--- |
| `--background` / `--ct-bg` | `#0f1422` | Primary workshop & landing canvas | `#f4f6fc` (`17.00:1` AAA), `#9aa7c7` (`7.63:1` AAA), `#7d8bad` (`5.39:1` AA) |
| `--app-bg` / `--ct-app-bg` | `#0b101c` | Outer app shell & modal scrim base | `#f4f6fc` (`17.70:1` AAA) |
| `--ct-sidebar-bg` | `#131a2b` | Story-tree navigation rail | `#f4f6fc` (`16.20:1` AAA), `#9aa7c7` (`7.28:1` AAA) |
| `--surface` / `--card` / `--ct-surface` | `#171e30` | Toolbars, inspector dock, catalog cards | `#f4f6fc` (`15.37:1` AAA), `#9aa7c7` (`6.90:1` AA+), `#7d8bad` (`4.88:1` AA) |
| `--secondary` / `--ct-surface-elevated` | `#1f2840` | Elevated trays, zoom pills, popovers | `#f4f6fc` (`13.54:1` AAA), `#9aa7c7` (`6.08:1` AA+) |
| `--foreground` / `--ct-ink` | `#f4f6fc` | Display headlines, active controls, code | Over `#0f1422` (`17.00:1` AAA), over `#171e30` (`15.37:1` AAA) |
| `--muted-foreground` / `--ct-ink-muted` | `#9aa7c7` | Prop descriptions, inactive stories, body | Over `#0f1422` (`7.63:1` AAA), over `#171e30` (`6.90:1` AA+) |
| `--ct-ink-faint` | `#7d8bad` | Input placeholders, ruler ticks, timestamps | Over `#0f1422` (`5.39:1` AA), over `#171e30` (`4.88:1` AA) |
| `--primary` / `--ct-coral-solid` | `#db2777` | Filled primary CTA & active switch track | `#ffffff` (`--primary-foreground`) on `#db2777` (`4.60:1` AA) |
| `--accent` / `--ct-coral` | `#f43f8e` | Highlight pins, active tab border, badge text | `#f43f8e` on `#0f1422` (`5.20:1` AA), on `#171e30` (`4.70:1` AA); `#0f1422` on `#f43f8e` (`5.20:1` AA) |
| `--ct-cyan` / `--focus-ring` | `#38bdf8` | Active story links, viewport pills, focus ring | `#38bdf8` on `#0f1422` (`8.57:1` AAA), on `#171e30` (`7.75:1` AAA) |
| `--ct-emerald` / `--chart-3` | `#34d399` | Passing A11y checks & clean visual diffs | `#34d399` on `#171e30` (`8.64:1` AAA) |
| `--ct-amber` / `--chart-4` | `#fbbf24` | Pending visual diffs & schema warnings | `#fbbf24` on `#171e30` (`9.95:1` AAA) |
| `--ct-violet` / `--chart-5` | `#a78bfa` | Addon modules & token-layer chart series | `#a78bfa` on `#171e30` (`6.10:1` AA+) |
| `--destructive` | `#e11d48` | Destructive buttons & critical reset fills | `#ffffff` on `#e11d48` (`4.70:1` AA); `--ct-danger` (`#fb7185`) text on `#171e30` (`6.17:1` AA+) |
| `--border` / `--ct-border` | `rgba(244, 246, 252, 0.11)` | Universal `1px` panel & card hairline | Structural framing |
| `--input` / `--ct-border-strong` | `rgba(244, 246, 252, 0.22)` | Inputs, hover rims, device preview bezels | Interactive framing |

### B. White Catalog Light Mode (`[data-theme="light"]`, `.light`)

| Semantic / Workshop Token | Value | Role | Verified Pairing & WCAG Ratio |
| :--- | :--- | :--- | :--- |
| `--background` / `--ct-bg` | `#ffffff` | Crisp white catalog stage & docs floor | `#111827` (`17.74:1` AAA), `#4b5563` (`7.56:1` AAA), `#647082` (`5.02:1` AA) |
| `--app-bg` / `--ct-sidebar-bg` | `#f5f7fb` | Light story-tree sidebar & app shell | `#111827` (`16.54:1` AAA), `#4b5563` (`7.05:1` AAA) |
| `--surface` / `--card` | `#ffffff` | Light cards, toolbars & prop inspectors | `#111827` (`17.74:1` AAA), `#4b5563` (`7.56:1` AAA) |
| `--secondary` / `--ct-surface-elevated` | `#eef2f9` | Secondary buttons, keycaps & inset wells | `#111827` (`15.60:1` AAA) |
| `--primary` / `--accent` / `--ct-coral` | `#be185d` | Primary CTA fill, highlight pins, active tab | `#ffffff` on `#be185d` (`6.04:1` AA+); `#be185d` on `#f5f7fb` (`5.63:1` AA) |
| `--ct-cyan` / `--focus-ring` | `#0369a1` | Active stories, docs links & focus rings | `#0369a1` on `#ffffff` (`5.93:1` AA), on `#f5f7fb` (`5.53:1` AA) |
| `--ct-emerald` / `--chart-3` | `#047857` | Light passing A11y & snapshot badges | `#047857` on `#ffffff` (`5.48:1` AA) |
| `--ct-amber` / `--chart-4` | `#b45309` | Light pending diff & caution indicators | `#b45309` on `#ffffff` (`5.02:1` AA) |
| `--ct-violet` / `--chart-5` | `#6d28d9` | Light addon & bundle series | `#6d28d9` on `#ffffff` (`7.10:1` AAA) |
| `--destructive` | `#be123c` | Light failing check & danger action fill | `#ffffff` on `#be123c` (`6.29:1` AA+) |
| `--border` | `rgba(17, 24, 39, 0.11)` | Light `1px` crisp zinc-slate hairline | Structural framing |

---

## 3. Typography Scale & Tracking Cadence

Configure `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) in `src/app/layout.tsx`.

| Role | Family | Size (Mobile -> Desktop) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Display Hero H1** | `Space Grotesk` | `36px` -> `56px` | `700` | `1.06` | `-0.03em` | Landing hero & showcase titles |
| **Section H2** | `Space Grotesk` | `26px` -> `36px` | `600` | `1.14` | `-0.025em` | Feature bands, addon & docs page titles |
| **Workshop View H1** | `Space Grotesk` | `20px` -> `26px` | `600` | `1.20` | `-0.02em` | Active component documentation header |
| **Card / Panel H3** | `Inter` | `16px` -> `18px` | `600` | `1.35` | `-0.01em` | Addon tiles, inspector card headings |
| **Body Lead** | `Inter` | `16px` -> `18px` | `400` | `1.55` | `0em` | Hero lead, docs prose (`max-w-[60ch]`) |
| **UI Body / Tree Row** | `Inter` | `13px` -> `14px` | `400` / `500` | `1.45` | `0em` | Sidebar stories, prop descriptions, forms |
| **KPI Metric Value** | `JetBrains Mono` | `24px` -> `28px` | `600` | `1.15` | `-0.02em` | Coverage %, diff counts (`tabular-nums`) |
| **Code & Prop Signatures** | `JetBrains Mono` | `12px` -> `13px` | `400` | `1.55` | `0em` | Live JSX snippets, CLI commands, prop types |
| **Toolbar / Badge / Keycap** | `JetBrains Mono` | `10.5px` -> `11px` | `500` | `1.20` | `+0.02em` | Viewport pills (`390 × 540px`), `.ct-kbd` |
| **Micro Eyebrow** | `JetBrains Mono` | `10.5px` | `600` | `1.25` | `+0.08em` | Uppercase sidebar folder groups & metric labels |

---

## 4. Surfaces, Borders, Shadows & Geometry

- **Container Rhythm**:
  - Marketing & Showcase container: `mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8`
  - App Workshop shell: fluid full-bleed workspace (`max-w-[1440px]` for multi-column docs & addon directories) with `w-64` collapsible story sidebar.
  - Vertical spacing: `8px` toolbar gap, `16px` inspector padding, `24px` catalog card padding, `80px` (`5rem`) landing band cadence.
- **Border Radius Scale (`geometry: "rounded"`, default `--radius: 0.5rem`)**:
  - `4px` (`rounded-[4px]`): Compact swatch markers, code badges, inline tokens.
  - `6px` (`rounded-[6px]`): Story-tree rows, toolbar buttons, zoom pills, keycaps.
  - `8px` (`rounded-[8px]` / `var(--radius)`): Primary & secondary CTA buttons, form inputs, catalog cards, KPI metric tiles.
  - `12px` (`rounded-[12px]`): `ViewportDeviceFrame` bezels, `ComponentPropStage` shells, `CommandPalette` dialogs, featured showcase frames.
  - `9999px` (`rounded-full`): Strictly for search pills, `.ct-pin-badge`, `StatusBadge`, and boolean prop switches—never large containers or cards.
- **Elevation & Shadow Hierarchy**:
  - **Level 0 (Flat Canvas)**: `bg-[var(--background)]` or `.ct-stage-canvas` dot grid (`16px × 16px`, zero drop shadow).
  - **Level 1 (Hairline Card / Panel)**: `1px solid var(--border)` + `shadow-[var(--ct-specular)]` top catchlight.
  - **Level 2 (Tactile Primary Control)**: `var(--ct-button-inset)` subtle top white highlight + micro bottom edge shadow for pressed-in mechanical feel.
  - **Level 3 (Translucent Workshop Chrome)**: `.ct-chrome` (`backdrop-filter: blur(18px) saturate(135%)` + `var(--ct-chrome-shadow)`) for sticky headers, command palettes, and device bezels.
  - **Level 4 (Coral Highlight Pin Halo)**: `var(--ct-coral-glow)` reserved exclusively for featured KPI tiles, active pin callouts, and hero device stages.

---

## 5. Card Archetypes & Copy-Paste Component Recipes

1. **Isolated Stage Card (`ComponentPropStage`)**: `rounded-[12px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--ct-specular)]` splitting a `.ct-stage-canvas` top viewport from a docked bottom tab inspector.
2. **Addon / Catalog Directory Tile**: `rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-5 transition-colors duration-150 hover:border-[var(--ct-border-strong)]` with a `40×40` tinted icon badge, `Inter` bold name, 2-line description, verified `<StatusBadge />`, and `tabular-nums` download/story count.
3. **Device Simulator Composite (`ViewportDeviceFrame`)**: `rounded-[12px] border border-[var(--ct-border-strong)] bg-[var(--background)] shadow-[var(--ct-chrome-shadow)]` with 3 semantic chrome dots (`coral`, `amber`, `emerald`), centered URL pill, and live width readout.
4. **Code / CLI Install Block**: `rounded-[8px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden` with a compact `h-10` header strip (`TerminalWindow` icon + package tab + `Copy` control) and `JetBrains Mono` `13px` body.

### Button Recipes (100% Semantic Variables)
- **Primary Coral CTA**: `inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--primary)] px-4 py-2 text-[13px] font-semibold text-[var(--primary-foreground)] shadow-[var(--ct-button-inset)] transition-opacity duration-150 hover:opacity-95 active:scale-[0.98]`
- **Secondary Surface Button**: `inline-flex items-center justify-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--secondary)] px-3.5 py-2 text-[13px] font-medium text-[var(--secondary-foreground)] transition-colors duration-150 hover:border-[var(--ct-border-strong)]`
- **Cyan Highlight Pill**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--ct-pin-cyan-border)] bg-[var(--ct-pin-cyan-bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--ct-pin-cyan-ink)]`
- **Borderless Toolbar Control**: `inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]`

---

## 6. Do's & Don'ts

### Do
- Bind every component surface, border, and label to CSS variables from `tokens.css` so Midnight Dark and White Catalog Light modes pass WCAG 2.2 AA identically.
- Use `--primary` (`#db2777` Dark / `#be185d` Light) with `#ffffff` ink on filled buttons, and reserve `#f43f8e` (`--ct-coral`) for pins, tab rules, and dark-background badges.
- Keep component cards hairline-bordered (`1px solid var(--border)`) rather than dropping heavy blurred box shadows underneath catalog grids.
- Apply `font-mono tabular-nums` to all pixel dimensions, prop schemas, visual diff counts, bundle sizes, and keyboard shortcuts.

### Don't
- Never put white text on `#f43f8e` solid small buttons (`3.53:1` fails AA); always use `var(--primary)`.
- Never tint the Light-mode documentation/stage canvas with heavy gray or beige; Light mode lives on crisp `#ffffff` with `#f5f7fb` sidebars.
- Never use `rounded-3xl`, generic `bg-slate-900`, or uncalibrated indigo/purple/pink gradient banners.
- Never leave prop controls, viewport selectors, or search bars acting as static mockups.
