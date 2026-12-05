# DESIGN.md — Vectorlab Native Craft Tool (v2.2.0)

## 1. Aesthetic Philosophy

Vectorlab embodies the calm authority of a precision native desktop design studio. Instead of competing with the designer's artwork, the interface acts as a quiet neutral gallery: soft silver-grey floors (`#f5f5f7`), crisp floating white inspector panes (`#ffffff`), generous margins, and expressive `Cormorant Garamond` serif display headlines paired with disciplined `Inter` controls.

Saturated color is strictly rationed. Interactive chrome relies on tactile glossy jet-black pills (`#121216` with an inner specular top sheen), hairline dividers (`#e0e0e6`), and warm diamond amber (`#f59e0b`) precision markers. Soft pastel ambient halos (`#f472b6` → `#a78bfa` and `#fbbf24` → `#fb923c`) and tinted chapter capsules (`#fae6c8`, `#c4ede3`, `#dceefe`) provide emotional warmth without ever turning the workspace noisy.

---

## 2. Color System & WCAG 2.2 Contrast Matrix

### Light Mode (Default Studio Canvas)

| Token | Hex | Role | Contrast Pair & Ratio |
| :--- | :--- | :--- | :--- |
| `--vl-bg` / `--background` | `#f5f5f7` | Primary silver-grey studio floor | Ground surface |
| `--vl-bg-soft` / `--app-bg` | `#fafafc` | Quiet elevated chapter & footer band | Ground variant |
| `--vl-surface` / `--card` | `#ffffff` | Floating inspector panes, bento cards & modals | Elevated surface |
| `--vl-surface-muted` | `#ececf0` | Recessed pill tracks, toolbar wells & keycaps | Secondary fill |
| `--vl-surface-dark` | `#121216` | Dark contrast bento tiles & announcement ribbon | `#ffffff` ink: **18.8:1 AAA** |
| `--vl-surface-midnight` | `#161d31` | Midnight showcase bento lower gradient stop | `#f5f5f7` ink: **15.6:1 AAA** |
| `--vl-ink` / `--foreground` | `#121216` | Display headlines, active controls & primary copy | On `#f5f5f7`: **17.1:1 AAA** · On `#ffffff`: **18.8:1 AAA** |
| `--vl-ink-soft` | `#34343c` | Body prose & documentation paragraphs | On `#f5f5f7`: **11.8:1 AAA** · On `#ffffff`: **12.4:1 AAA** |
| `--vl-muted` | `#555562` | Captions, release metadata & inactive tabs | On `#f5f5f7`: **6.8:1 AA+** · On `#ffffff`: **7.4:1 AAA** |
| `--vl-faint` | `#636370` | Ruler tick labels & fine print | On `#f5f5f7`: **5.4:1 AA** · On `#ffffff`: **5.9:1 AA** |
| `--vl-accent` / `--primary` | `#121216` | Glossy jet-black primary pill CTA | `#ffffff` ink: **18.8:1 AAA** |
| `--vl-highlight` | `#f59e0b` | Warm diamond amber badge, active anchor & highlight | `#121216` ink: **8.3:1 AAA** (NEVER white ink) |
| `--vl-amber-text` | `#854d0e` | Accessible deep amber inline text & eyebrows | On `#f5f5f7`: **6.3:1 AA** · On `#ffffff`: **6.8:1 AA** |
| `--vl-verified` | `#047857` | Stable build & verified plugin status | `#ffffff` ink: **5.5:1 AA** |
| `--vl-info` | `#1d4ed8` | Coordinate guide & beta channel badge | `#ffffff` ink: **6.7:1 AA** |
| `--vl-warning` | `#b45309` | Caution banner & focus indicator | `#ffffff` ink: **5.0:1 AA** |
| `--vl-destructive` | `#b91c1c` | Validation errors & destructive actions | `#ffffff` ink: **6.4:1 AA** |
| `--vl-border` | `#e0e0e6` | 1px structural hairline & feature-grid rule | Subtle separation |
| `--vl-border-strong` | `#c4c4ce` | Input focus border & shortcut keycap rim | Clear boundary |

### Dark Mode (`[data-theme="dark"]`, `.dark`)

| Token | Hex | Role | Contrast Pair & Ratio |
| :--- | :--- | :--- | :--- |
| `--vl-bg` / `--background` | `#111115` | Deep obsidian-slate studio floor | Ground surface |
| `--vl-bg-soft` | `#16161c` | Elevated dark chapter & footer band | Ground variant |
| `--vl-surface` / `--card` | `#1b1b22` | Floating dark inspector cards & bento tiles | Elevated surface |
| `--vl-surface-muted` | `#25252f` | Dark segmented tracks & keycap fills | Secondary fill |
| `--vl-ink` / `--foreground` | `#f5f5f7` | Primary silver-white ink | On `#111115`: **17.5:1 AAA** · On `#1b1b22`: **15.8:1 AAA** |
| `--vl-muted` | `#a1a1b0` | Secondary metadata & inactive labels | On `#111115`: **7.4:1 AAA** · On `#1b1b22`: **6.6:1 AA** |
| `--vl-accent` / `--primary` | `#f5f5f7` | Inverted silver-white primary pill CTA | `#111115` ink: **17.5:1 AAA** |
| `--vl-highlight` | `#f59e0b` | Diamond amber precision highlight | `#111115` ink: **8.4:1 AAA** |
| `--vl-amber-text` | `#fbbf24` | Luminous amber text & focus indicator | On `#111115`: **11.8:1 AAA** |
| `--vl-border` | `#2c2c38` | Dark 1px structural hairline | Specular inset companion |

### Decorative Pastel Ambient Halos & Chapter Capsules

- **Hero Halo**: `104deg` ambient ring from `--vl-halo-pink` (`#f472b6`) to `--vl-halo-violet` (`#a78bfa`), strictly reserved for the single hero primary CTA or artboard back-glow.
- **Closing Sunset Halo**: `104deg` ambient ring from `--vl-halo-amber` (`#fbbf24`) to `--vl-halo-peach` (`#fb923c`), reserved for the page-closing CTA.
- **Chapter Capsules**: Rounded-full uppercase `11px`–`12px` labels set in dark `--vl-capsule-ink` (`#27272e` light / `#f5f5f7` dark) over soft washes: Vector (`--vl-capsule-peach` `#fae6c8`), Prototype (`--vl-capsule-mint` `#c4ede3`), Inspect (`--vl-capsule-sky` `#dceefe`).

---

## 3. Typography Architecture

Three complementary voices keep editorial poetry separated from technical precision:

| Role | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Display Hero | `Cormorant Garamond` | `clamp(42px, 5.4vw, 76px)` | `500`–`600` | `1.0` | `-0.025em` | Landing hero, chapter opener, statement headlines |
| Section Heading | `Cormorant Garamond` | `clamp(30px, 3.6vw, 48px)` | `500` | `1.08` | `-0.02em` | Section headers, pricing title, FAQ heading |
| Card / Plan Title | `Cormorant Garamond` | `24px`–`32px` | `500`–`600` | `1.15` | `-0.015em` | Plan tier names, monumental pricing figures |
| Bento Title | `Inter` | `20px`–`22px` | `600` | `1.22` | `-0.01em` | Bento feature cards & inspector panel titles |
| Lead Prose | `Inter` | `18px`–`20px` | `400` | `1.5` | `0` | Hero subtitle & chapter introductions (`<= 60ch`) |
| UI Body / Control | `Inter` | `14px`–`16px` | `400`–`600` | `1.5` | `0` | Menus, pills (`600`), body paragraphs, table cells |
| Coordinate & Spec | `JetBrains Mono` | `11.5px`–`13px` | `500`–`600` | `1.4` | `0` | `X/Y` pixel readouts, Bezier handles, radius/blur, `⌘K` |

Always apply `font-variant-numeric: tabular-nums` on every numeric readout, slider value, coordinate pill, price, and build checksum so live scrubbing never causes horizontal layout jitter.

---

## 4. Geometry, Elevation & Specular Lighting

| Level | Radius | Shadow / Rim Treatment | Usage |
| :--- | :--- | :--- | :--- |
| Canvas (`0`) | `0px` | Flat `--vl-bg` or `--vl-bg-soft` | Page ground, hairline feature-grid cells |
| Recessed Field (`1`) | `10px`–`12px` | `1px solid var(--vl-border)` + `inset 0 1px 2px rgba(18,18,22,0.04)` | Search inputs, numeric inspector sliders, select triggers |
| Floating Card (`2`) | `16px`–`20px` | `--vl-card-shadow` + `1px solid var(--vl-border)` | Bento feature cards, plugin release cards, floating panels |
| Glossy Pill (`3`) | `9999px` | `--vl-pill-shadow` (top white specular + dark inner rim + soft drop) | Primary CTA pills, active segmented tabs |
| Glass Plan Card (`4`) | `24px`–`28px` | `--vl-plum-shadow` over radial `--vl-glow-sun` panel (`36px` outer radius) | Pricing tiers & billing switch |
| Hero Artboard (`5`) | `20px` | `--vl-artboard-shadow` (specular top hairline + layered studio depth) | Floating desktop vector studio showcase frame |

---

## 5. Hero Card & Visual Centerpiece Architecture

Vectorlab's hero pairs a left-hand editorial column (tinted capsule, `Cormorant Garamond` H1, concise Inter lead, and a **single** pastel-halo glossy black CTA pill + secondary outline pill) with a right-hand **Floating Native Artboard Frame**:

1. **Specular Window Chrome**: A realistic desktop studio titlebar with three quiet geometric window indicators, active document name (`Northstar_Icon_v4.vlab`), zoom selector (`100%` / `150%` / `200%`), and live geometry preset switcher (`Diamond Crest`, `Bezier Wave`, `Squircle Badge`).
2. **Ambient Pastel Back-Glow**: A restrained radial bloom (`--vl-halo-pink`, `--vl-halo-violet`, `--vl-halo-amber`) positioned behind the artboard frame and paused when offscreen (`[data-offscreen="true"]`).
3. **Precision Coordinate Grid & Live Bezier SVG**:
   - Crisp `24px` ruler grid with top and left coordinate ticks (`0`, `120`, `240`, `360`, `480`).
   - High-precision vector paths showing real cubic Bezier control handles (dashed tangent stems, crisp circular handle grips, and diamond amber active anchor vertices).
   - **Zero-Collision Telemetry Pills**: Every coordinate callout (`P1 · 116, 172`, `C2 · 288, 64`, `R · 28px`) sits inside an opaque rounded SVG `<rect rx="6">` backdrop with generous margin away from curves and sibling pills.
4. **Live Status Footer Bar**: Compact monospaced metrics strip showing `Points`, `Radius`, `Stroke`, and `Snap: 1px` with `tabular-nums`.

---

## 6. Do's and Don'ts

### Do
- Pair `Cormorant Garamond` headlines with crisp `Inter` controls and `JetBrains Mono` coordinate values.
- Use glossy jet-black pills (`#121216`) in light mode and inverted silver-white pills (`#f5f5f7`) in dark mode for primary actions.
- Keep diamond amber (`#f59e0b`) paired exclusively with `#121216` / `#111115` dark ink.
- Organize dense feature specifications in two-sided `1px solid var(--vl-border)` hairline grids.
- Give interactive SVG/artboard cards specular top hairlines and opaque coordinate pills.

### Don't
- Don't set menus, buttons, or inspector sliders in the serif font.
- Don't flatten primary pills into sharp rectangles or add neon indigo-purple gradients.
- Don't place pastel halos on more than one focal CTA per viewport.
- Don't put white text on `#f59e0b` amber fills.
- Don't draw physical real-world objects (laptops, people, buildings) with primitive clipart SVG polygons.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Vectorlab — Native Craft Tool** full-pill actions paired with `var(--radius)` (`0.75rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#121216` | `#f5f5f7` | Primary series & lead KPI trend |
| `--chart-2` | `#d97706` | `#fbbf24` | Secondary comparison series |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#047857` | `#34d399` | Warning / threshold / delta series |
| `--chart-5` | `#9333ea` | `#c084fc` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(18, 18, 22, 0.08)` | `rgba(245, 245, 247, 0.1)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#555562` | `#a1a1b0` | Tabular tick labels & legend captions |
