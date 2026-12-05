# DESIGN.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. Visual Thesis & Faceplate Philosophy

**Console01 — Y2K Chrome Web** treats the browser viewport like the brushed-metal faceplate of a 2001 flagship game console. Every container is a tactile embossed plate (`#23283d`) set into a halftone-dotted carbon chassis (`#151724`), punctuated by crisp `1px` specular bevel highlights on the top/left edges, dark recessed shadows on the bottom/right edges, luminous periwinkle circuit traces (`#818cf8`), and glowing amber LED switches (`#f59e0b`).

Unlike bloated modern soft-blur glassmorphism, Console01 relies on **crisp 4px mechanical corners**, physical switch detent presses (`translateY(1px)` + inverted bevel shadow), dense scannable cartridge specs, and uncompromising WCAG 2.2 AA/AAA readability.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 AA/AAA Audit

### Carbon Chrome Dark Mode (Default)

| Token | Hex | Role | Contrast Audit |
| :--- | :--- | :--- | :--- |
| `--background` (`--c1-bg`) | `#151724` | Halftone carbon-indigo chassis backdrop | Base canvas |
| `--app-bg` (`--c1-app-bg`) | `#10121d` | Top console deck & recessed header rail | Deepest chassis channel |
| `--surface` (`--card`) | `#23283d` | Brushed-periwinkle beveled metal plate | Embossed surface step |
| `--c1-surface-raised` | `#2b314b` | Raised command palette & dropdown bezel | Elevated chrome layer |
| `--c1-panel-inset` | `#191c2c` | Recessed LCD/LED metric readout bay | Inset telemetry frame |
| `--foreground` (`--c1-ink`) | `#f2f5ff` | Primary ice-chrome headline & copy ink | **15.8:1 AAA** on `#151724` · **13.1:1 AAA** on `#23283d` |
| `--c1-ink-secondary` | `#cfd7f5` | Strategy guide & cartridge synopses | **11.8:1 AAA** on `#151724` |
| `--muted-foreground` | `#9ba7d4` | Block counts, release codes, player specs | **7.4:1 AAA** on `#151724` · **6.1:1 AA** on `#23283d` |
| `--primary` (`--c1-amber-led`) | `#f59e0b` | Glowing amber LED primary hardware switch | **9.9:1 AAA** with `#120d00` ink |
| `--highlight` | `#818cf8` | Brushed-periwinkle circuit trace & badge | **6.6:1 AA+** with `#0f1120` ink |
| `--c1-circuit-cyan` | `#38bdf8` | Signal trace & 60 FPS telemetry readout | **8.7:1 AAA** on `#151724` |
| `--success` | `#34d399` | Memory card saved & online relay indicator | **9.2:1 AAA** on `#151724` |
| `--destructive` | `#f87171` | Slot full & code error indicator | **6.7:1 AA** on `#151724` |
| `--border` | `#3a4263` | 1px outer brushed-metal seam | Structural hairline |

### Brushed Chrome Light Companion (`[data-theme="light"]`, `.light`)

| Token | Hex | Role | Contrast Audit |
| :--- | :--- | :--- | :--- |
| `--background` | `#dce1f2` | Brushed-periwinkle silver faceplate canvas | Daylight chassis |
| `--surface` | `#eef1fa` | Raised daylight bevel metal plate | Crisp light highlight |
| `--foreground` | `#151724` | Deep carbon ink | **13.6:1 AAA** on `#dce1f2` |
| `--muted-foreground` | `#4b547a` | Secondary hardware labels | **6.2:1 AA** on `#eef1fa` |
| `--primary` | `#b45309` | Calibrated deep amber switch fill | **5.02:1 AA** with `#ffffff` ink |
| `--highlight` | `#4338ca` | Chrome-indigo trace & active tab | **7.1:1 AAA** with `#ffffff` ink |

**Critical Amber Contrast Rule:** On Dark mode, `#f59e0b` primary fills MUST ALWAYS pair with `#120d00` dark ink (`9.9:1 AAA`). Never pair white text with `#f59e0b`.

---

## 3. Typography Stack

| Role | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Faceplate Display** | `Barlow Condensed` | `clamp(34px, 4.6vw, 56px)` | `800` | `1.02` | `0.025em` | Uppercase hero titles & cartridge headers |
| **Section Title** | `Barlow Condensed` | `clamp(24px, 2.6vw, 32px)` | `700` | `1.1` | `0.03em` | Deck headers (`CARTRIDGE VAULT`, `CIRCUIT HUD`) |
| **UI Body & Controls** | `Space Grotesk` | `14px–15px` | `400–600` | `1.5` | `-0.01em` | Synopses, nav tabs, strategy paragraphs |
| **Hardware Telemetry** | `JetBrains Mono` | `11.5px–13.5px` | `500–700` | `1.3` | `0.02em` | Memory blocks (`12 / 16 BLK`), scores (`9.6`), FPS (`60 FPS`), release codes |

---

## 4. Hero Card & Visual Centerpiece Architecture

The flagship Hero pairs a bold condensed Y2K headline and amber switch CTA on the left with a **Beveled Circuit-Board Cartridge Showcase Card** on the right:
- **Directional Metal Bevel**: `inset 1px 1px 0 rgba(242,245,255,0.18), inset -1px -1px 0 rgba(8,10,18,0.72)` plus a top specular ridge hairline.
- **Precision Orthogonal PCB Traces**: Clean 45°/90° schematic paths rendered in `#818cf8` and `#38bdf8` with subtle offscreen-paused signal flow (`c1-circuit-flow`).
- **Collision-Free Hardware Pills**: Every SVG callout (`64-BIT BUS`, `128 KB SRAM`, `60 FPS LOCK`) sits inside an opaque `#151724` rounded pill (`rx="4"`, `1px` border) with explicit vertical and horizontal margins so zero letters intersect traces or sibling badges.
- **Live Interactive Cartridge Selector**: Clicking any of 4 featured cartridge tabs directly inside the Hero switches the active release code, memory-block requirement, score meter, and 1-click `Save to Memory Card` state without leaving the Hero.

---

## 5. Card Archetypes

1. **Embossed Bevel Plate (`.c1-bevel-panel`)**: Brushed periwinkle plate with 4px corners, top-left specular rim, and bottom-right shadow seam.
2. **Inset LCD Telemetry Well (`--c1-panel-inset`)**: Darker recessed `#191c2c` bay displaying tabular memory block grids, clock frequencies, and cheat inputs.
3. **Cartridge Slot Card**: Interactive list/grid plate showing release serial (`C01-048`), genre badge, block footprint (`3 BLK`), player count (`1–4P`), and live saved-state amber LED.
4. **Hardware Switch Button (`.c1-btn-bevel`)**: Mechanical push-button with `translateY(1px)` depression and inverted bevel lighting on press.

---

## 6. Do / Don't

| Do | Don't |
| :--- | :--- |
| Cast panels with crisp 4px corners and directional top-left/bottom-right bevel rims. | Use puffy `rounded-3xl` bubbles or diffuse neon `blur-3xl` blobs. |
| Pair `#f59e0b` amber fills exclusively with `#120d00` deep dark ink (`9.9:1 AAA`). | Put white text over `#f59e0b` amber buttons. |
| Render schematic PCB circuit traces with opaque `rx="4"` hardware status pills. | Draw cartoon gamepads or retro mascots with primitive SVG clipart polygons. |
| Toggle halftone dot grids and amber LED glow cleanly from live Settings. | Force flickering marquee animations when `prefers-reduced-motion: reduce` is active. |

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Console01 — Y2K Chrome Web** full-pill actions paired with `var(--radius)` (`0.25rem`) containers (`--duration-fast: 110ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#b45309` | `#f59e0b` | Primary series & lead KPI trend |
| `--chart-2` | `#4338ca` | `#818cf8` | Secondary comparison series |
| `--chart-3` | `#0369a1` | `#38bdf8` | Positive / throughput / cohort series |
| `--chart-4` | `#047857` | `#34d399` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(21, 23, 36, 0.12)` | `rgba(242, 245, 255, 0.1)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4b547a` | `#9ba7d4` | Tabular tick labels & legend captions |
