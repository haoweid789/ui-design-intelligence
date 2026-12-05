# DESIGN.md — Letterpress Editorial Docs Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Letterpress — Editorial Docs** treats digital workspaces like **printed letters and hand-annotated studio memos** rather than cluttered dashboard chrome. Every page rests on warm rag paper (`#fbf8f1`), elevates focused writing onto crisp floating white sheets (`#ffffff`), distinguishes team updates through pale rotating pastel stationery stocks, and uses a single cobalt hue (`#1d4ed8`) for every clickable action so a vivid yellow highlighter wash (`#fde047`) can emphasize the words that truly matter.

- **Light Mode (Default — Daylight Rag Paper)**: Warm cream paper canvas (`#fbf8f1`), warm linen section bands (`#f4efe4`), pure white floating reading sheets (`#ffffff`), charcoal letterpress ink (`#1f1d1a`), single-hue cobalt actions (`#1d4ed8`), and full-bleed hard-edged yellow marker emphasis (`#fde047` ALWAYS paired with `#1f1d1a` dark ink).
- **Evening Dark Mode (`[data-theme="dark"]`, `.dark`)**: Warm charcoal-obsidian desk (`#151412`), elevated dark paper (`#201e1b`), warm ivory ink (`#f5f1e8`), luminous cobalt (`#60a5fa` paired with `#151412` ink), and an evening plum marker wash (`#5b3e82` paired with `#f5f1e8` ivory ink) so highlighted prose stays calm in low light without eye glare.
- **Typographic Pairing**: `Instrument Serif` brings literary poise to headlines and letter titles; `Inter` carries plain-spoken UI labels and comfortable `64ch`–`76ch` prose; `JetBrains Mono` enforces `tabular-nums` alignment on edition stamps, dates, keyboard hints, and reading statistics.
- **Severe Chromatic Restraint**: Cobalt (`#1d4ed8`) is reserved strictly for interactive actions and underlined links. Botanical green (`#166534`), warm ochre (`#b45309`), and pressroom crimson (`#b91c1c`) serve as single-purpose semantic signals—never competing brand accents.

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA Contrast Pairings

### Light Mode (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Kit Alias | Hex / RGBA | Role | Approved Foreground & WCAG Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--lp-bg` | `#fbf8f1` | Warm rag paper page canvas | `--foreground` `#1f1d1a` (**15.85:1 AAA**), `--muted-foreground` `#5e5850` (**6.63:1 AA**) |
| `--app-bg` | `--lp-linen` | `#f4efe4` | Warm linen editorial band & archive header | `--foreground` `#1f1d1a` (**14.70:1 AAA**), `--muted-foreground` `#5e5850` (**6.15:1 AA**) |
| `--surface` / `--card` | `--lp-surface` | `#ffffff` | Crisp white floating letter sheets, drawers & modals | `--foreground` `#1f1d1a` (**16.81:1 AAA**), `--muted-foreground` `#5e5850` (**7.03:1 AAA**) |
| `--secondary` / `--muted` | `--lp-surface-2` | `#ede6d8` | Tactile parchment buttons, keycaps & loading skeletons | `--foreground` `#1f1d1a` (**13.75:1 AAA**) |
| `--lp-pastel-mint` | `--lp-pastel-mint` | `#f4faf5` | Rotating stationery sheet — mint stock | `--foreground` `#1f1d1a` (**15.89:1 AAA**) |
| `--lp-pastel-lilac` | `--lp-pastel-lilac` | `#faf5ff` | Rotating stationery sheet — lilac stock | `--foreground` `#1f1d1a` (**15.67:1 AAA**) |
| `--lp-pastel-peach` | `--lp-pastel-peach` | `#fff7f0` | Rotating stationery sheet — peach stock | `--foreground` `#1f1d1a` (**15.87:1 AAA**) |
| `--lp-pastel-sky` | `--lp-pastel-sky` | `#f2f7ff` | Rotating stationery sheet — sky stock | `--foreground` `#1f1d1a` (**15.63:1 AAA**) |
| `--foreground` | `--lp-ink` | `#1f1d1a` | Headlines, primary ink, quote attribution & borders | On `#fbf8f1` (**15.85:1 AAA**), on `#ffffff` (**16.81:1 AAA**) |
| `--lp-ink-soft` | `--lp-ink-soft` | `#3b3731` | Long-form letter & manifesto body paragraphs | On `#fbf8f1` (**11.14:1 AAA**), on `#ffffff` (**11.81:1 AAA**) |
| `--muted-foreground` | `--lp-muted` | `#5e5850` | Dates, reading time, subtle captions & metadata | On `#fbf8f1` (**6.63:1 AA**), on `#ffffff` (**7.03:1 AAA**) |
| `--primary` / `--accent` | `--lp-accent` | `#1d4ed8` | Single clickable cobalt CTA, active tab & inline links | `--accent-foreground` `#ffffff` (**6.70:1 AA**); inline on `#fbf8f1` (**6.32:1 AA**) |
| `--lp-accent-hover` | `--lp-accent-hover` | `#1e40af` | Pressed / hover cobalt action fill | `#ffffff` (**8.72:1 AAA**) |
| `--lp-highlight` | `--lp-highlight` | `#fde047` | Hard-edged yellow highlighter wash (`0px` radius) | **ALWAYS** `--lp-highlight-ink` `#1f1d1a` (**12.75:1 AAA**) |
| `--lp-verified` | `--lp-verified` | `#166534` | Live status dot & published check-in signal | `#ffffff` (**7.13:1 AAA**); tinted pill ink `#14532d` |
| `--warning` | `--lp-warning` | `#b45309` | Draft review badge & caution callout | `#ffffff` (**5.02:1 AA**); tinted pill ink `#78350f` |
| `--destructive` | `--lp-destructive` | `#b91c1c` | Validation error, calendar date cap & archive warning | `#ffffff` (**6.47:1 AA**); tinted pill ink `#7f1d1d` |
| `--border` / `--input` | `--lp-border` / `--lp-border-strong` | `#e4dccb` / `#cdc3ae` | Warm linen `1px` hairlines & form field strokes | Structural separation without harsh dark boxes |

### Evening Dark Mode (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Dark Hex | Role | Approved Foreground & WCAG Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#151412` | Warm obsidian folio desk canvas | `--foreground` `#f5f1e8` (**16.33:1 AAA**), `--muted-foreground` `#aba498` (**7.44:1 AAA**) |
| `--app-bg` | `#1b1916` | Dark linen editorial band | `--foreground` `#f5f1e8` (**15.48:1 AAA**) |
| `--surface` / `--card` | `#201e1b` | Elevated evening reading sheet & modals | `--foreground` `#f5f1e8` (**14.75:1 AAA**), `--muted-foreground` `#aba498` (**6.73:1 AA**) |
| `--secondary` / `--muted` | `#2a2723` | Dark hover surface, keycaps & loading blocks | `--foreground` `#f5f1e8` (**12.90:1 AAA**) |
| `--lp-pastel-mint..sky` | `#18231c`, `#221b29`, `#261e18`, `#17202c` | Deep evening stationery stock tints | `--foreground` `#f5f1e8` (**>= 13.4:1 AAA**) |
| `--primary` / `--accent` | `#60a5fa` | Luminous dark cobalt actions & links | `--accent-foreground` `#151412` (**7.24:1 AAA**); on `#201e1b` (**6.54:1 AA**) |
| `--lp-highlight` | `#5b3e82` | Evening plum marker wash replacing glare yellow | `--lp-highlight-ink` `#f5f1e8` (**7.58:1 AAA**) |
| `--lp-verified` | `#4ade80` | Dark operational status dot & verified badge | `#151412` (**10.57:1 AAA**) |
| `--warning` | `#fbbf24` | Dark draft review caution badge | `#151412` (**11.03:1 AAA**) |
| `--destructive` | `#f87171` | Dark inline error & archive danger signal | `#151412` (**6.66:1 AA**) |
| `--border` / `--input` | `#34302a` / `#4a443c` | Warm dark hairline dividers & input borders | Calm low-glare boundary |

---

## 3. Typography Scale & Copy-Paste Tailwind Recipes

Load `Instrument_Serif` (normal + italic), `Inter`, and `JetBrains_Mono` via `next/font/google`:

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Manifesto Hero H1** | `Instrument Serif` | `40px` → `56px` → `68px` | `400` | `-0.025em` / `1.05` | `lp-display text-[clamp(40px,5.4vw,68px)] font-normal leading-[1.05] tracking-[-0.025em] text-[var(--foreground)]` |
| **Section Display H2** | `Instrument Serif` | `30px` → `42px` | `400` | `-0.02em` / `1.14` | `lp-display text-[30px] sm:text-[42px] font-normal leading-[1.14] tracking-[-0.02em] text-[var(--foreground)]` |
| **Letter Sheet Title** | `Instrument Serif` | `26px` → `34px` | `400` | `-0.015em` / `1.18` | `lp-display text-[26px] sm:text-[34px] font-normal leading-[1.18] tracking-[-0.015em] text-[var(--foreground)]` |
| **Card / Check-in H3** | `Inter` | `16px` → `18px` | `600` | `-0.015em` / `1.35` | `text-[16px] sm:text-[18px] font-semibold leading-snug tracking-[-0.015em] text-[var(--foreground)]` |
| **Letter Prose** | `Inter` | `15.5px` → `17px` | `400` | `-0.008em` / `1.68` | `max-w-[64ch] text-[15.5px] sm:text-[17px] leading-[1.68] text-[var(--lp-ink-soft)]` |
| **Highlighted Clause** | `Inter` | `15.5px` → `17px` | `600` | `-0.008em` / `1.68` | `lp-mark` (`--lp-highlight` + `--lp-highlight-ink`, `0px` radius) |
| **UI Body / Form Label** | `Inter` | `13.5px` → `14px` | `500` | `-0.005em` / `1.45` | `text-[14px] font-medium leading-[1.45] text-[var(--foreground)]` |
| **Edition Metric Figure** | `JetBrains Mono` | `24px` → `30px` | `500` | `-0.03em` / `1.15` | `font-mono text-[24px] sm:text-[30px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Eyebrow / Stamp** | `JetBrains Mono` | `11px` | `600` | `+0.08em` / `1.2` | `font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Hero Card & Visual Centerpiece Architecture

Letterpress landing pages MUST open with a tactile **Editorial Letter Sheet Hero Card** (`HighlightLetterCard.tsx`) rather than generic SaaS screenshot mockups or empty decorative rings:

1. **Layered Stationery Stack**: Set a crisp `--card` letter sheet (`rounded-[12px]`, `border border-[var(--border)]`, subtle top specular hairline `inset 0 1px 0 rgba(255,255,255,0.75)` in Light mode / `rgba(245,241,232,0.08)` in Dark mode) above two softly offset background paper edges suggesting a stack of real pages.
2. **Ruled Edition Header & Live Controls**: Include a monospace edition stamp (`ISSUE NO. 042 · AUTUMN LETTER`), interactive controls directly inside the sheet (Toggle Marker Highlights, Replay Ink Signature, Switch Paper Stock), and `tabular-nums` readership metrics with opaque rounded badges (`rx="4"`) so zero labels collide.
3. **Animated Yellow Marker Wash**: Emphasize the thesis sentence inside the letter using a crisp `0px`-radius highlighter sweep (`--lp-highlight` + `--lp-highlight-ink`) that animates smoothly left-to-right on reveal and toggles cleanly on user click.
4. **Calligraphic Vector Signature**: Close the letter with a smooth, single-stroke inline `<svg>` handwritten signature (`lp-signature-path`, `stroke="currentColor"`, `strokeLinecap="round"`, `strokeLinejoin="round"`) paired with printed author attribution in `JetBrains Mono` uppercase.

---

## 5. Surfaces, Radii, Elevation & Card Archetypes

- **Radius Ladder (`--radius: 0.5rem`)**:
  - `0px`: `.lp-mark` yellow highlighter spans, hairline FAQ dividers, calendar header bands.
  - `6px` (`--radius-sm`): Inline buttons, inputs, keyboard keycaps, compact status pills.
  - `8px` (`--radius`): Primary cobalt buttons, select triggers, dropdown options, sidebar nav rows.
  - `12px` (`--radius-md`): Floating letter sheets, pastel check-in cards, pricing detail panes, modals.
  - `16px` (`--radius-lg`): Large editorial feature sheets and newsletter signup cards.
  - `9999px`: Operational status dots and compact pill filter tracks.
- **Elevation Hierarchy**:
  - **Level 0**: Warm rag paper canvas (`--background`) and bare quote columns sitting directly on the canvas with highlighter marks doing all visual emphasis.
  - **Level 1**: Floating white letter sheets (`--lp-shadow-sheet`), combining a `1px` low-opacity inset ring with a quiet bottom ambient pool.
  - **Level 2**: Interactive dropdowns, `CommandPalette`, and open reading modals (`--lp-shadow-popover`).
- **Four Core Card Archetypes**:
  1. **Floating Letter Sheet**: Pure `--card`, generous `28px`–`36px` interior padding, `64ch` prose rail, optional pastel top edge band.
  2. **Pastel Check-in Note**: Painted in `--lp-pastel-mint`, `--lp-pastel-lilac`, `--lp-pastel-peach`, or `--lp-pastel-sky` with `1px solid var(--border)` and author date stamp.
  3. **Bare Canvas Quote Cell**: Zero background card, zero shadow—plain ink prose resting directly on `--background` with `.lp-mark` yellow highlight doing the visual work.
  4. **Split Radio Pricing Sheet**: Left selectable tier radio list fused seamlessly into a tinted right detail panel (`--app-bg`), keeping options calm and scannable.

---

## 6. Hard Do & Don't Guardrails

### Do
- Keep every clickable link underlined (`.lp-inline-link`) so interactivity never relies on cobalt hue alone.
- Lock `#1f1d1a` dark ink on `#fde047` yellow highlighter washes in Light mode, and `#f5f1e8` ivory ink on `#5b3e82` evening plum in Dark mode.
- Step weight from `400` to `600` inside running prose to signal emphasis alongside highlighter washes.
- Use `64ch`–`76ch` reading measures and generous `>= 64px` section pauses so long documents breathe.

### Don't
- **NEVER** paint cobalt (`#1d4ed8`) onto decorative dividers, illustrations, or non-interactive badges—it signals clickable action only.
- **NEVER** round `.lp-mark` highlight spans into pills (`border-radius > 0` destroys the felt-tip marker feel).
- **NEVER** use pure `#000000` (`bg-black`), `bg-slate-950`, `shadow-2xl`, `rounded-3xl`, or multi-stop neon gradients (`from-indigo-500`).
- **NEVER** hardcode `#hex` colors inside TSX component markup; always reference semantic CSS variables from `tokens.css`.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Letterpress — Editorial Docs** `var(--radius)` (`0.5rem`) geometry (`--duration-fast: 150ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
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
| `--chart-1` | `#1d4ed8` | `#60a5fa` | Primary series & lead KPI trend |
| `--chart-2` | `#b45309` | `#fbbf24` | Secondary comparison series |
| `--chart-3` | `#166534` | `#4ade80` | Positive / throughput / cohort series |
| `--chart-4` | `#7c3aed` | `#c4b5fd` | Warning / threshold / delta series |
| `--chart-5` | `#b91c1c` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(31, 29, 26, 0.08)` | `rgba(245, 241, 232, 0.1)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#5e5850` | `#aba498` | Tabular tick labels & legend captions |
