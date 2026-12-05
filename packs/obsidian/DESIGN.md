# DESIGN.md — Obsidian Precision Workspace System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Obsidian — Precision Workspace** is a machined, dark-first software grammar engineered for issue trackers, triage consoles, developer tools, and high-signal technical product sites. Instead of noisy glow gradients or oversized rounded cards, Obsidian builds visual authority through four disciplined principles:

1. **Four-Step Luminance Ladder**: Elevation is communicated by stepping surface brightness in tight, calibrated increments (`#08090a` -> `#0f1011` -> `#141516` -> `#191a1b` in Dark mode; `#fafafa` -> `#ffffff` -> `#f4f4f6` -> `#eceef2` in Light mode) rather than blurry drop shadows.
2. **Moonlit `1px` Inset Hairlines**: Panels and chrome rails are etched with low-opacity `1px` borders (`var(--border)`) and crisp `inset 0 0 0 1px` inner rims (`--ob-inset-hairline`) that preserve crisp architectural separation across high-DPI displays.
3. **Metallic Silver Typography & Tight Geometry**: `Inter` (`"cv01"`, `"ss03"`) set at calibrated `510` medium weight with `-0.022em` display tracking pairs luminous primary ink (`#f7f8f8`) against metallic silver secondary chrome (`#d0d6e0`) and monospace `JetBrains Mono` (`tabular-nums`) for every issue ID, counter, latency, and price.
4. **Single-Point Indigo Restraint**: Precision indigo (`#5e6ad2`) is strictly rationed to a single primary workspace action (`New issue`), active focus rings, billing switches, and primary telemetry series—keeping high-density queues calm and scannable for hours.

Route-specific empirical note: on 1440px marketing pricing pages, section headings typically run `48px` at `510` weight with `16px` body copy and a `72px` header; treat these as route-calibrated proportions rather than rigid global constants across compact app toolbars.

---

## 2. Complete Color Token Matrix & WCAG Contrast Pairings

### A. Dark Mode Tokens (`:root, [data-theme="dark"], .dark` — Default)

| Semantic Token | Obsidian Alias | Value | Surface / Ink Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--ob-bg` | `#08090a` | Foundational obsidian page canvas |
| `--surface` / `--card` | `--ob-surface-1` | `#0f1011` | Workspace sidebar rail, inspector rail, feature panels |
| `--popover` / `--secondary` | `--ob-surface-2` | `#141516` | Hover rows, dropdown containers, command palette, secondary buttons |
| `--muted` | `--ob-surface-3` | `#191a1b` | Active selected list item, inline code chips, loading skeletons |
| — | `--ob-surface-4` | `#222326` | Keycap badges (`⌘K`, `ESC`), pressed utility controls |
| — | `--ob-surface-pill` | `#2e2e32` | Secondary dark pill CTAs (`Contact sales`) |
| `--foreground` / `--primary` | `--ob-ink` | `#f7f8f8` | Luminous primary headings, marketing hero CTA fill |
| `--primary-foreground` | `--ob-bg` | `#08090a` | Ink placed on primary `#f7f8f8` hero CTA pills |
| — | `--ob-silver` | `#d0d6e0` | Metallic silver secondary display ink & silver gradient bottom stop |
| `--muted-foreground` | `--ob-muted` | `#8a8f98` | Metadata, nav items, timestamps, activity subtitles |
| — | `--ob-faint` | `#62666d` | Inline placeholders, section sublabels (decorative / large hints only) |
| `--accent` / `--ring` / `--chart-1` | `--ob-accent` | `#5e6ad2` | Workspace primary CTA (`New issue`), billing toggle, active focus ring |
| `--accent-foreground` | — | `#ffffff` | Crisp text placed over `--accent` fills |
| — | `--ob-accent-hover` | `#6875e0` | Primary indigo button hover step |
| — | `--ob-highlight` | `#828fff` | Interactive link highlights (`Revert`), hairline beam glint |
| `--chart-2` | `--ob-cyan` | `#26b5ce` | Secondary telemetry & throughput series |
| `--chart-3` | `--ob-green` | `#4cb782` | SLA healthy, completed milestones, positive delta indicators |
| `--chart-4` | `--ob-amber` | `#f2994a` | In-progress / high-priority warning status rings |
| `--destructive` / `--chart-5` | `--ob-red` | `#eb5757` | Urgent priority, destructive actions, error callout borders |
| `--border` / `--chart-grid` | `--ob-border` | `rgba(255, 255, 255, 0.08)` | Moonlit `1px` structural hairline |
| `--input` | `--ob-border-strong` | `rgba(255, 255, 255, 0.14)` | Input borders, elevated popover rim |

### B. Light Mode Tokens (`[data-theme="light"], .light`)

| Semantic Token | Obsidian Alias | Value | Surface / Ink Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--ob-bg` | `#fafafa` | Crisp architectural off-white canvas |
| `--surface` / `--card` / `--popover` | `--ob-surface-1` | `#ffffff` | Workspace sidebar rail, cards, command palette |
| `--secondary` | `--ob-surface-2` | `#f4f4f6` | Hover rows, secondary pill fills, subtle bands |
| `--muted` | `--ob-surface-3` | `#eceef2` | Active nav items, inline code chips, skeletons |
| `--foreground` / `--primary` | `--ob-ink` | `#111214` | Primary headings, light-mode primary CTA fill |
| `--primary-foreground` | `--ob-bg` | `#fafafa` | Ink placed on primary `#111214` buttons |
| — | `--ob-silver` | `#3f434a` | Secondary metallic graphite display stop |
| `--muted-foreground` | `--ob-muted` | `#5c606b` | Secondary copy, timestamps, muted metadata |
| `--accent` / `--ring` / `--chart-1` | `--ob-accent` | `#5e6ad2` | Workspace primary CTA, switches, focus ring |
| — | `--ob-highlight` | `#4c56b8` | Interactive text links & light hover indigo |
| `--chart-2` | `--ob-cyan` | `#0891b2` | Light-calibrated telemetry cyan |
| `--chart-3` | `--ob-green` | `#16a34a` | Light-calibrated healthy emerald |
| `--chart-4` | `--ob-amber` | `#d97706` | Light-calibrated warning amber |
| `--destructive` / `--chart-5` | `--ob-red` | `#d9383a` | Light-calibrated destructive red |
| `--border` | `--ob-border` | `rgba(17, 18, 20, 0.1)` | Crisp `1px` light structural hairline |
| `--input` | `--ob-border-strong` | `rgba(17, 18, 20, 0.16)` | Light input and dialog rim |

### C. Verified WCAG 2.2 AA / AAA Contrast Pairings

| Mode | Foreground on Background | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- |
| **Dark** | `#f7f8f8` on `#08090a` (Primary body & H1) | **18.9 : 1** | AAA |
| **Dark** | `#d0d6e0` on `#08090a` (Silver display copy) | **13.6 : 1** | AAA |
| **Dark** | `#8a8f98` on `#0f1011` (Muted metadata) | **5.8 : 1** | AA |
| **Dark** | `#08090a` on `#f7f8f8` (Marketing hero CTA) | **18.9 : 1** | AAA |
| **Dark** | `#ffffff` on `#5e6ad2` (Workspace primary CTA) | **4.7 : 1** | AA |
| **Dark** | `#828fff` on `#0f1011` (Highlight action links) | **6.8 : 1** | AA |
| **Light** | `#111214` on `#fafafa` (Primary body & H1) | **17.9 : 1** | AAA |
| **Light** | `#3f434a` on `#ffffff` (Secondary display) | **10.1 : 1** | AAA |
| **Light** | `#5c606b` on `#ffffff` (Muted metadata) | **6.3 : 1** | AA |
| **Light** | `#ffffff` on `#5e6ad2` (Workspace primary CTA) | **4.7 : 1** | AA |
| **Light** | `#ffffff` on `#d9383a` (Destructive button) | **4.9 : 1** | AA |

> **Dual-Mode Rule**: Always bind components to semantic CSS custom properties (`bg-[var(--surface)]`, `text-[var(--foreground)]`, `border-[var(--border)]`) with **zero** hardcoded hex literals or fallback hexes inside `var(...)`.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

- **Sans & Display Family**: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` with `font-feature-settings: "cv01" 1, "ss03" 1;` enabled globally via `.ob-root`.
- **Monospace Family**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` (`tabular-nums` mandatory on all numeric metrics, IDs, counts, and prices).

| Role | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `38px` → `64px` | `510` | `-0.022em` / `1.06` | `text-[clamp(38px,5vw,64px)] font-[510] tracking-[-0.022em] leading-[1.06] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `28px` → `48px` | `510` | `-0.022em` / `1.12` | `text-[clamp(28px,3.2vw,48px)] font-[510] tracking-[-0.022em] leading-[1.12] text-[var(--foreground)]` |
| **Silver Gradient Headline** | `28px` → `56px` | `510` | `-0.022em` / `1.08` | `ob-silver-text text-[clamp(28px,4.2vw,56px)] font-[510] tracking-[-0.022em] leading-[1.08]` |
| **App Header / Card Title (`h3`)** | `14px` → `18px` | `510` | `-0.015em` / `1.35` | `text-[15px] font-[510] tracking-[-0.015em] leading-[1.35] text-[var(--foreground)]` |
| **Body Lead** | `15px` → `17px` | `400` | `-0.01em` / `1.6` | `text-[15px] sm:text-[17px] leading-[1.6] tracking-[-0.01em] text-[var(--muted-foreground)]` |
| **Dense Workspace Row** | `13px` | `500` | `0em` / `1.4` | `text-[13px] font-medium leading-[1.4] text-[var(--foreground)]` |
| **KPI Metric Figure** | `24px` → `32px` | `500` | `-0.03em` / `1.15` | `font-mono text-[24px] sm:text-[32px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Issue Key / Table ID** | `11px` → `12px` | `500` | `0.02em` / `1.2` | `font-mono text-[11px] font-medium tabular-nums tracking-[0.02em] text-[var(--muted-foreground)]` |
| **Keyboard Shortcut (`<kbd>`)** | `10px` → `11px` | `500` | `0.04em` / `1.0` | `rounded-[4px] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]` |
| **Section Eyebrow Label** | `11px` | `500` | `+0.08em` / `1.2` | `font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

### Container & Structural Rhythm
- **Marketing Container**: `mx-auto max-w-[1200px] px-5 lg:px-8`
- **Workspace App Container**: `w-full max-w-[1440px] mx-auto` (or full-bleed fluid `min-h-screen flex` inside `WorkspaceShell.tsx`)
- **Workspace Proportions**: Left navigation rail `232px` desktop (`hidden lg:flex`, slide-over dialog `< 1024px`), sticky context topbar `44px` (`h-11`), dense issue row height `40px` (`h-10`), optional right inspector rail `320px`.
- **4-Column Pricing Rail**: `grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-4 lg:divide-x lg:divide-y-0` (no enclosing box border; vertical hairlines separate tiers).
- **Editorial Customer Grid**: `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3` with `aspect-[16/9]` cards.

### Radii Governance (`--radius: 0.375rem` / `6px`)
- `4px` (`rounded-[4px]`): Issue status badges, workspace emblem badge, `<kbd>` chips, micro tags.
- `5px`–`6px` (`rounded-[5px]` / `rounded-[var(--radius)]`): Workspace buttons, sidebar nav items, inputs, compact cards.
- `8px` (`rounded-[8px]`): Command palette dialog, modal panels, editorial `16:9` cards, embedded workspace preview frames.
- `9999px` (`rounded-full`): Strictly limited to marketing CTA pills (`Sign up`, `Get started`, `Contact sales`), `Billed yearly` toggle switches, and `10px` status dots.

### Elevation & Z-Index Scale
- **Level 0 (Canvas)**: `bg-[var(--background)]` with optional `.ob-stage-glow` subtle top radial sheen.
- **Level 1 (Panel)**: `.ob-panel` (`bg-[var(--surface)] border border-[var(--border)] shadow-[var(--ob-inset-hairline)]`).
- **Level 2 (Interactive / Hover)**: `bg-[var(--secondary)] border border-[var(--border)]`.
- **Level 3 (Floating Overlay)**: `.ob-panel-elevated` (`bg-[var(--popover)] border border-[var(--input)] shadow-2xl`).
- **Z-Index Layers**: `z-0` ambient stage sheen / beam hairlines; `z-10` content; `z-20` sticky headers & table heads; `z-30` mobile drawer scrim; `z-40` mobile sidebar drawer & floating inspector; `z-50` `⌘K` command palette, modals & toast stack.

---

## 5. Copy-Paste Component Primitive Recipes

All primitives below are 100% CSS-variable-driven and switch cleanly between Dark and Light modes:

### Buttons
- **Marketing Primary Pill**: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2 text-xs font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 cursor-pointer`
- **Marketing Secondary Pill**: `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--secondary)] px-5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] cursor-pointer`
- **Workspace Primary Indigo (Max 1 per view)**: `ob-cta-primary inline-flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-xs cursor-pointer`
- **Ghost Icon Button**: `inline-flex items-center justify-center rounded-[5px] border border-[var(--border)] bg-[var(--secondary)] p-1.5 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] cursor-pointer`
- **Destructive Action**: `inline-flex items-center gap-1.5 rounded-[5px] bg-[var(--destructive)] px-3 py-1.5 text-xs font-medium text-[var(--destructive-foreground)] transition-opacity hover:opacity-90 cursor-pointer`

### Cards, Inputs, Badges & Rows
- **Standard Hairline Panel**: `ob-panel rounded-[8px] p-5 text-[var(--foreground)]`
- **Beam-Accented Feature Card**: `ob-panel ob-beam rounded-[8px] p-5 text-[var(--foreground)]`
- **Text Input / Search Field**: `w-full rounded-[6px] border border-[var(--input)] bg-[var(--secondary)] px-3 py-2 text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:border-[var(--accent)]`
- **Dense Issue Queue Row**: `ob-row-hover flex h-10 items-center justify-between gap-3 border-b border-[var(--border)] px-3 text-[13px] text-[var(--foreground)] last:border-b-0`
- **Status Badge**: Use `<IssueBadge status="in-progress" />` (`rounded-[4px] border border-[var(--border)] bg-[var(--secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--foreground)]`).

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-3xl`, `rounded-2xl`, or `shadow-xl` on static page containers (enforced by `lint.json`).
- **NEVER** paint glowing neon purple/cyan blobs (`blur-3xl`, `bg-gradient-to-r from-indigo-500`) behind hero typography or cards.
- **NEVER** place more than one solid `var(--accent)` (`#5e6ad2`) CTA inside a single workspace header or card cluster.
- **NEVER** hardcode dark-only hexes (`#08090a`, `#0f1011`, `#141516`, `#f7f8f8`) or `border-white/[0.08]` inside reusable templates—consume semantic CSS variables exclusively.
- **NEVER** render numeric metrics, issue keys, counts, or prices without `font-mono tabular-nums`.
