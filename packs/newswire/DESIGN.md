# DESIGN.md — Newswire Global News System (v2.2.0)

Newswire is a printing-press editorial design language for global breaking-news desks, live broadcast wires, and multi-column journalism. The surface stays deliberately flat and unembellished so headlines, verified timestamps, and data telemetry command immediate visual authority.

---

## 1. Color System & WCAG 2.2 AA/AAA Contrast Matrix

Every foreground/background pair is audited against WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` large display and UI controls).

### Light Mode (`:root`, `[data-theme="light"]`, `.light`)

| Role | Token | Hex | Paired Against | Contrast Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Broadsheet Paper | `--nw-bg` / `--background` | `#ffffff` | `--nw-ink` (`#111111`) | `18.88:1` | AAA |
| Index / Briefing Box | `--nw-surface` / `--surface` | `#f6f6f6` | `--nw-ink` (`#111111`) | `17.44:1` | AAA |
| Primary Headline Ink | `--nw-ink` / `--foreground` | `#111111` | `#ffffff` | `18.88:1` | AAA |
| Article Body Charcoal | `--nw-ink-body` | `#2c2c2c` | `#ffffff` | `13.97:1` | AAA |
| Muted Eyebrow / Deck | `--nw-muted` / `--muted-foreground` | `#525252` | `#ffffff` / `#f6f6f6` | `7.75:1` / `7.16:1` | AAA |
| Timestamps & Wire IDs | `--nw-faint` | `#666666` | `#ffffff` / `#f6f6f6` | `5.74:1` / `5.30:1` | AA+ |
| Live Broadcast Crimson | `--nw-live` / `--primary` | `#c81e1e` | `#ffffff` (`--primary-foreground`) | `5.96:1` | AA+ |
| Live Crimson Hover | `--nw-live-hover` | `#a61818` | `#ffffff` | `7.58:1` | AAA |
| Signature Amber Marker | `--nw-amber` / `--accent` | `#d97706` | `#111111` (`--accent-foreground`) | `5.93:1` | AA+ |
| Amber Text on Paper | `--nw-amber-text` | `#9a4d04` | `#ffffff` | `5.85:1` | AA+ |
| Action Pill Fill | `--nw-action-pill` | `#111111` | `#ffffff` | `18.88:1` | AAA |
| Verified Success | `--nw-success` / `--success` | `#157347` | `#ffffff` | `5.79:1` | AA+ |
| Hairline Column Rule | `--nw-border` / `--border` | `#dfdfdf` | `#ffffff` | Decorative / `1.34:1` | Hairline |
| Control Input Edge | `--nw-border-strong` / `--input` | `#bdbdbd` | `#ffffff` | Structural border | Interactive |

### Dark Mode (`[data-theme="dark"]`, `.dark`)

| Role | Token | Hex | Paired Against | Contrast Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Night Newsroom Paper | `--nw-bg` / `--background` | `#101010` | `--nw-ink` (`#f2f2f2`) | `17.11:1` | AAA |
| Dark Index Card | `--nw-surface` / `--surface` | `#1a1a1a` | `--nw-ink` (`#f2f2f2`) | `15.49:1` | AAA |
| Primary Headline Ink | `--nw-ink` / `--foreground` | `#f2f2f2` | `#101010` | `17.11:1` | AAA |
| Article Body Ink | `--nw-ink-body` | `#d6d6d6` | `#101010` | `13.21:1` | AAA |
| Muted Eyebrow / Deck | `--nw-muted` / `--muted-foreground` | `#a3a3a3` | `#101010` / `#1a1a1a` | `7.57:1` / `6.85:1` | AAA / AA+ |
| Live Broadcast Red | `--nw-live` / `--primary` | `#ef4444` | `#101010` (`--primary-foreground`) | `5.06:1` | AA |
| Live Text on Night Paper | `--nw-live` | `#ef4444` | `#101010` / `#1a1a1a` | `5.06:1` / `4.65:1` | AA |
| Signature Amber Marker | `--nw-amber` / `--accent` | `#f59e0b` | `#101010` (`--accent-foreground`) | `8.91:1` | AAA |
| Inverted Action Pill | `--nw-action-pill` | `#f2f2f2` | `#101010` | `17.11:1` | AAA |

**Color Budget Discipline**:
1. **Live Crimson (`#c81e1e` / `#ef4444`)** is strictly bounded to live/breaking coverage: the LIVE indicator beside the masthead, the full-width breaking wire ticker, pulsing timeline nodes, and urgent wire alerts.
2. **Signature Warm Amber (`#d97706` / `#f59e0b`)** serves as an architectural marker pen—the masthead emblem block and the `8px` vertical bar fronting every section eyebrow. Never place white text on `#d97706`; use `#111111` dark ink on filled amber chips or `#9a4d04` for amber text on white paper.
3. **Neutral Paper & Obsidian Pills**: Routine CTAs (`Subscribe`, `Save`, `Read Edition`) stay monochrome (`#111111` light / `#f2f2f2` dark) so interactive chrome never competes with breaking alerts.

---

## 2. Typography Scale & Editorial Hierarchy

| Role | Font Family | Size | Weight | Line Height | Tracking | Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Broadsheet Lead H1 | `Instrument Serif` | `clamp(32px, 4.2vw, 48px)` | `400` | `1.06` | `-0.02em` | Front-page flagship lead & feature headers |
| Breaking Wire H2 | `Inter` | `clamp(24px, 2.8vw, 32px)` | `700` | `1.18` | `-0.02em` | Breaking desk leads & major story stacks |
| Card Headline H3 | `Inter` | `18px–21px` | `700` | `1.28` | `-0.015em` | Secondary broadsheet cards & briefing blocks |
| List Headline H4 | `Inter` | `15px–16px` | `700` | `1.34` | `-0.01em` | Most Read rows & chronological wire headlines |
| Section Eyebrow | `Inter` | `13px–14px` | `700` | `1.2` | `+0.08em` | Uppercase desk labels beside `8px` amber bar |
| Urgent Live Tag | `Inter` | `11px–12px` | `800` | `1.0` | `+0.08em` | `LIVE`, `BREAKING`, `FLASH` badges |
| Article Body | `Inter` | `15px–16px` | `400` | `1.58` | `0` | Dispatch prose, summaries, reader drawer |
| Wire Metadata / UTC | `JetBrains Mono` | `12px` | `500` | `1.4` | `+0.01em` | `14:22 UTC`, `NW-GVA-04`, Most Read `01`–`05` |

All numeric indicators (timestamps, dispatch counters, Most Read numerals, subscriber pricing, wire velocity metrics) MUST apply `.nw-tabular` (`font-variant-numeric: tabular-nums`).

---

## 3. Surfaces, Borders, Radius & Flat Elevation

Newswire rejects floating SaaS card shadows in favor of flat paper discipline:

- **Elevation Level 0 (Broadsheet Paper)**: `background: var(--background); box-shadow: none;`. Stories separate via `1px solid var(--border)` horizontal and vertical hairlines and `2px solid var(--nw-rule-ink)` section caps.
- **Elevation Level 1 (Index & Briefing Box)**: `background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);` (`0.25rem` / `4px`). Used for Most Read indexes, bureau summary boxes, and newsletter sign-up blocks.
- **Elevation Level 2 (Transient Overlays Only)**: Popover select menus (`--nw-shadow-popover`) and slide-over reader drawers (`--nw-shadow-drawer`) carry restrained functional elevation strictly to separate modal focus layers from underlying broadsheet columns.

### Bimodal Radius Scale

- `2px` (`--radius-xs`): Compact `LIVE` and `BREAKING` micro-badges.
- `4px` (`--radius` / `--radius-sm`): Editorial index boxes, search inputs, filter triggers, data tables, and telemetry frames.
- `8px` (`--radius-md`): Video/audio dispatch cards and hero telemetry panels.
- `18px` (`--radius-lg`) / `9999px` (`full`): Monochrome reader action pills (`Subscribe`, `Save Story`, desk filter chips) so interactive controls distinguish themselves by silhouette on a flat page.

---

## 4. Hero Card & Visual Centerpiece Architecture

Because Newswire is a live global journalism and broadcast telemetry system, the Hero Centerpiece pairs a **high-density Front-Page Broadsheet Lead** with an interactive **Live Bureau Dispatch Telemetry Card**:

1. **Structural Framing**: Framed with a crisp `1px solid var(--border)` perimeter, `2px solid var(--nw-rule-ink)` top editorial cap, and subtle layered top highlight (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.65)` in light mode, `inset 0 1px 0 rgba(255,255,255,0.12)` in dark mode)—zero fuzzy gradients or clipart globes.
2. **Interactive Desk Controls Inside the Hero Card**: Readers switch live telemetry lenses (`Global Wire`, `Markets`, `Climate`, `Policy`) directly inside the hero card to inspect verified hourly dispatch volume, active correspondent bureaus, and latest UTC datelines.
3. **Collision-Free Precision SVG Graph**: Displays a 24-hour UTC dispatch velocity chart over labeled dashed coordinate grids (`00:00`, `06:00`, `12:00`, `18:00`, `NOW`). Every peak callout sits inside an opaque rounded `<rect rx="4">` backdrop pill with explicit coordinate clearance so no label ever overlaps axes, lines, or adjacent badges.
4. **No Cartoon Clipart**: Never render stylized flat-SVG Earth globes, microphones, newspapers, or buildings. When photography is added, embed verified local `.webp` assets with locked `16:9` / `4:3` aspect ratios (`CLS === 0`) and calibrated scrims.

---

## 5. Card & Container Archetypes

1. **Broadsheet Lead Block**: Top desk eyebrow + `LIVE` badge, `Instrument Serif` display headline, two-line deck in `var(--muted-foreground)`, bureau dateline in `JetBrains Mono`, and Save/Read actions.
2. **Most Read Index List**: Numbered `01`–`05` rows divided by `1px solid var(--border)` with oversized `tabular-nums` muted numerals beside bold `Inter` headlines.
3. **Live Wire Timeline Item**: Continuous left rail (`var(--nw-rail)`) with `8px` crimson or neutral dot, monospace `HH:MM UTC` timestamp, bureau tag, headline, and expandable dispatch note.
4. **Slide-Over Article Reader Drawer**: Right-aligned full-height reading column (`max-width: 580px`) with keyboard `Escape` dismissal, full dispatch paragraphs, verified source trail, and Save Story toggle.

---

## 6. Do's and Don'ts

### Do
- Front every major section with `.nw-section-eyebrow` (`8px` amber bar + uppercase bold label).
- Use `2px` ink top rules and `1px` hairlines to build crisp broadsheet column cadence.
- Reserve `#c81e1e` strictly for live/breaking broadcast elements.
- Format all timestamps, wire counts, and edition IDs in `JetBrains Mono` with `tabular-nums`.

### Don't
- Don't apply heavy drop shadows (`shadow-2xl`) or glossy blur (`backdrop-blur-xl`) to news cards.
- Don't place white labels on `#d97706` amber buttons or badges.
- Don't mix rounded consumer bubbles (`rounded-2xl`, `rounded-3xl`) into editorial grids.
- Don't leave empty gray boxes or clipart SVG graphics in place of real telemetry or verified media.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Newswire — Global News** `var(--radius)` (`0.25rem`) geometry (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#c81e1e` | `#ef4444` | Primary series & lead KPI trend |
| `--chart-2` | `#d97706` | `#f59e0b` | Secondary comparison series |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Positive / throughput / cohort series |
| `--chart-4` | `#157347` | `#34d399` | Warning / threshold / delta series |
| `--chart-5` | `#525252` | `#a3a3a3` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 17, 17, 0.1)` | `rgba(255, 255, 255, 0.12)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#525252` | `#a3a3a3` | Tabular tick labels & legend captions |
