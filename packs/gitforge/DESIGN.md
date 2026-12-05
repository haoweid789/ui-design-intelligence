# DESIGN.md — Gitforge: Code Platform Visual System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Gitforge — Code Platform** treats software engineering workspaces like calibrated drafting paper. Pages sit inside crisp `1px` hairline columns (`#d0d7de` light / `#30363d` dark), separating pure-white code canvases (`#ffffff`) from cool engineering chrome (`#f6f8fa`) and subtle `24px` graph-paper showcase bands (`.gf-graph-paper`).

- **Light-First Engineering Clarity + Deep-Charcoal & Pure-Black Dark Parity**: Light mode defaults to pure white (`#ffffff`) and cool neutral chrome (`#f6f8fa`) with `#1f2328` ink (`15.80:1 AAA`). Switching to `[data-theme="dark"]` or `.dark` moves seamlessly onto `#0d1117` canvas and `#161b22` cards (`#e6edf3` ink, `16.02:1 AAA`), while enterprise security bands and terminal wells leverage pure black `var(--gf-void)` (`#000000`, `17.77:1 AAA`).
- **Dual-Signal Action Restraint**: Saturated engineering blue (`#0969da` light / `#2f81f7` dark) owns primary platform navigation, active repository tabs, links, branch refs, and focus rings. Emerald (`#1a7f37` light / `#238636` dark) is strictly earned by passing CI checks, diff additions, and merge-ready confirmation buttons.
- **Engineered Inter + Ubiquitous JetBrains Mono**: Display headlines stay calm and authoritative at weights `500–600` (`Inter`, tight `-0.025em` tracking), never bloated novelty weights. Every commit SHA (`9f4a2e1`), PR identifier (`#418`), branch ref (`feat/zero-downtime-migrations`), line gutter, diff count (`+184 / -42`), and runner duration (`1m 14s`) is set in `JetBrains Mono` with `tabular-nums`.
- **Flat Hairline Discipline Over Heavy Drop Shadows**: Structure comes from `1px` borders, subtle tonal fills (`#f6f8fa` vs `#ffffff`), and graph-paper texture—not thick shadows, neon glow orbs, or bubbly oversized radii.

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA/AAA Contrast Pairings

### Light Mode (`:root, [data-theme="light"], .light`)

| Semantic Token | System Alias | Hex / Value | Surface / UI Role | Verified Pairing & Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--gf-bg` | `#ffffff` | Primary code canvas, diff body & marketing column | `--foreground` (`#1f2328`, **15.80:1 AAA**), `--muted-foreground` (`#59636e`, **6.11:1 AA**) |
| `--surface` | `--gf-surface` | `#f6f8fa` | Repo header chrome, diff headers, toolbars & graph-paper bands | `--foreground` (**14.84:1 AAA**), `--muted-foreground` (**5.74:1 AA**) |
| `--muted` | `--gf-surface-raised` | `#eff2f5` | Keycaps, neutral label chips & loading skeletons | `--foreground` (**13.92:1 AAA**), `--muted-foreground` (**5.38:1 AA**) |
| `--card` | `--gf-bg` | `#ffffff` | Pull-request cards, pipeline panels & KPI tiles | `--card-foreground` (`#1f2328`, **15.80:1 AAA**) |
| `--foreground` | `--gf-ink` | `#1f2328` | Primary headlines, code lines, file paths & labels | On `#ffffff` (**15.80:1 AAA**), on `#f6f8fa` (**14.84:1 AAA**) |
| `--muted-foreground` | `--gf-muted` | `#59636e` | Commit summaries, timestamps & section intros | On `#ffffff` (**6.11:1 AA**), on `#f6f8fa` (**5.74:1 AA**) |
| `--gf-faint` | — | `#656d76` | Diff gutter line numbers & quiet captions | On `#ffffff` (**5.25:1 AA**), on `#f6f8fa` (**4.93:1 AA**) |
| `--primary` / `--accent` | `--gf-blue` | `#0969da` | Primary platform CTA, active tabs, links & `--chart-1` | `--primary-foreground` (`#ffffff`, **5.19:1 AA**), on `#ddf4ff` (**4.56:1 AA**) |
| `--highlight` / `--success` | `--gf-emerald` | `#1a7f37` | Merge pull-request CTA, passed checks & `--chart-2` | `--highlight-foreground` (`#ffffff`, **5.08:1 AA**), on `#dafbe1` (**4.56:1 AA**) |
| `--gf-purple` | — | `#8250df` | Merged PR pill, release tags & `--chart-3` | `#ffffff` (**5.05:1 AA**), on `#fbefff` (**4.54:1 AA**) |
| `--warning` | `--gf-amber` | `#9a6700` | Queued checks, review requested & `--chart-4` | On `#ffffff` (**4.87:1 AA**), on `#fff8c5` (**4.52:1 AA**) |
| `--destructive` | `--gf-crimson` | `#cf222e` | Failed security check, diff deletions, danger CTA & `--chart-5` | `#ffffff` (**5.36:1 AA**), on `#ffebe9` (**4.67:1 AA**) |
| `--gf-diff-add-bg` | — | `#e6ffec` | Unified & split diff added code line background | `--foreground` (`#1f2328`, **14.95:1 AAA**) |
| `--gf-diff-del-bg` | — | `#ffebe9` | Unified & split diff removed code line background | `--foreground` (`#1f2328`, **13.78:1 AAA**) |
| `--gf-diff-hunk-bg` | — | `#ddf4ff` | Diff hunk range row (`@@ -18,6 +18,11 @@`) | `--gf-diff-hunk-ink` (`#0969da`, **4.56:1 AA**), `--foreground` (**13.89:1 AAA**) |
| `--border` | `--gf-border` | `#d0d7de` | Crisp `1px` card, table, diff & hairline grid dividers | Structural separator |
| `--gf-void` | — | `#000000` | High-contrast dark enterprise showcase & terminal well | `--gf-void-ink` (`#e6edf3`, **17.77:1 AAA**) |

### Dark Mode (`[data-theme="dark"], .dark`)

| Semantic Token | Dark Value | Surface / UI Role | Verified Pairing & Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#0d1117` | Primary deep charcoal-black code canvas | `--foreground` (`#e6edf3`, **16.02:1 AAA**), `--muted-foreground` (`#8b949e`, **6.15:1 AA**) |
| `--app-bg` | `#010409` | Recessed outer navigation rail & shell gutter | `--foreground` (**17.34:1 AAA**) |
| `--surface` / `--card` | `#161b22` | Repository chrome, diff headers & pipeline cards | `--foreground` (**14.64:1 AAA**), `--muted-foreground` (**5.62:1 AA**) |
| `--muted` / `--secondary` | `#21262d` | Raised controls, secondary buttons & keycaps | `--foreground` (**12.88:1 AAA**) |
| `--gf-void` | `#000000` | Pure-black enterprise showcase & CLI well | `--gf-void-ink` (`#e6edf3`, **17.77:1 AAA**) |
| `--primary` / `--accent` | `#2f81f7` | Dark primary engineering blue CTA & focus glow | `--primary-foreground` (`#0d1117`, **5.05:1 AA**) — NEVER pair with white text |
| `--gf-link` | `#58a6ff` | Inline links, branch refs & `--chart-1` on dark | On `#0d1117` (**7.49:1 AAA**), on `#161b22` (**6.85:1 AA**) |
| `--highlight` | `#238636` | Dark merge-ready solid CTA fill | `--highlight-foreground` (`#ffffff`, **4.63:1 AA**) |
| `--success` | `#3fb950` | Dark passing check icons, `+` counts & `--chart-2` | On `#0d1117` (**7.45:1 AAA**), on `#12261e` (**6.25:1 AA**) |
| `--gf-purple` | `#bc8cff` | Dark merged PR pill & `--chart-3` | On `#0d1117` (**7.51:1 AAA**), on `#211936` (**6.63:1 AA**) |
| `--warning` | `#e3b341` | Dark queued runner & review warning (`--chart-4`) | On `#161b22` (**8.89:1 AAA**), on `#2b2111` (**8.12:1 AAA**) |
| `--destructive` | `#ff7b72` | Dark failed check text, deletions & `--chart-5` | On `#161b22` (**6.86:1 AA**), on `#2c1619` (**6.74:1 AA**) |
| `--gf-diff-add-bg` / `--gf-diff-del-bg` | `#12261e` / `#2c1619` | Dark diff added & removed code lines | `--foreground` (`#e6edf3`, **13.45:1 / 14.38:1 AAA**) |
| `--border` | `#30363d` | Crisp dark `1px` structural hairline | Structural separator |

> **Zero Hardcoded Hex Rule**: Reusable TSX components must NEVER hardcode `#ffffff`, `#f6f8fa`, `#1f2328`, `#0969da`, `#0d1117`, or `#161b22`. Always bind styles to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`, `var(--gf-diff-*)`).

---

## 3. Typography Scale, Tracking & Utility Recipes

- **Sans / Display Family**: `var(--font-sans)` (`Inter`, weights `400`, `500`, `600`, `700`)
- **Monospace Family**: `var(--font-mono)` (`JetBrains Mono`, weights `400`, `500`, `600`, strict `tabular-nums` via `.gf-mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Copy-Paste Class Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Marketing Hero H1** | `36px` → `48px` → `56px` | `500` | `-0.025em` / `1.08` | `text-[clamp(36px,4.8vw,56px)] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--foreground)]` |
| **Section H2** | `26px` → `36px` | `500` | `-0.02em` / `1.16` | `text-[clamp(26px,3vw,36px)] font-medium tracking-[-0.02em] leading-[1.16] text-[var(--foreground)]` |
| **PR / Workspace Title** | `20px` → `24px` | `600` | `-0.015em` / `1.25` | `text-[20px] sm:text-[24px] font-semibold tracking-[-0.015em] text-[var(--foreground)]` |
| **Panel / Card Heading** | `15px` → `16px` | `600` | `-0.01em` / `1.35` | `text-[15px] sm:text-base font-semibold tracking-[-0.01em] text-[var(--foreground)]` |
| **Mono Eyebrow** | `11px` → `12px` | `500` | `+0.08em` / `1.3` | `gf-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |
| **Body Lead** | `16px` → `18px` | `400` | `0em` / `1.55` | `text-base sm:text-lg leading-[1.55] text-[var(--muted-foreground)]` |
| **Workspace Body / UI** | `13px` → `14px` | `400` | `0em` / `1.5` | `text-[13.5px] leading-[1.5] text-[var(--foreground)]` |
| **Diff Code Line** | `12.5px` | `400` | `0em` / `1.6` | `gf-mono text-[12.5px] leading-[1.6] text-[var(--foreground)]` |
| **Commit SHA / Branch Pill** | `11.5px` → `12px` | `500` | `0em` / `1.35` | `gf-mono text-xs font-medium text-[var(--gf-link)]` |
| **KPI Telemetry Numeral** | `24px` → `32px` | `600` | `-0.025em` / `1.1` | `gf-mono text-[24px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[var(--foreground)]` |
| **Caption / Timestamp** | `11px` → `12px` | `400` | `0em` / `1.4` | `gf-mono text-[11.5px] text-[var(--muted-foreground)]` |

---

## 4. Layout Grid, Surfaces, Radii, Elevation & Card Archetypes

- **Marketing Column**: `mx-auto max-w-[1200px]` enclosed inside `.gf-grid-frame` (`1px solid var(--border)` outer rails) with full-width `1px` horizontal section rules.
- **App / Repository Container**: `mx-auto max-w-[1440px]` with `248px` collapsible desktop file/branch rail (`CodeHostShell`) and fluid PR/pipeline workspace.
- **Graph-Paper Trays (`.gf-graph-paper`)**: Subtle `24px × 24px` engineering grid (`var(--gf-grid-line)`) framing embedded diff cards, pipeline monitors, and architecture diagrams.
- **Radius Scale**:
  - `--radius-xs` (`0.25rem` / `4px`): `<kbd>` keycaps, commit SHA chips, diff line counters.
  - `--radius` (`0.375rem` / `6px` — **Default**): Buttons, inputs, pull-request cards, diff panels, pipeline check containers, filter controls.
  - `--radius-md` (`0.5rem` / `8px`): Command palettes, confirmation modals, feature showcase trays.
  - `--radius-lg` (`0.75rem` / `12px`): Icon tiles and dark enterprise banners.
  - `--radius-pill` (`9999px`): Status badges (`Open`, `Merged`, `Checks passed`) and branch ref pills.
- **Elevation Ladder**:
  - **Level 0 (Flat Hairline)**: `1px solid var(--border)` on repository rows, diff hunks, pricing tiers, and comparison tables.
  - **Level 1 (Card / Control)**: `--gf-shadow-btn` (`0 1px 0 rgba(31,35,40,0.04)`) and `--gf-shadow-card` (`0 1px 2px rgba(31,35,40,0.05)`).
  - **Level 2 (Elevated Overlay)**: `--gf-shadow-elevated` for popovers, drawers, and tooltips; `--gf-shadow-palette` for `⌘K` CommandPalette.

### Core Card Archetypes
1. **Pull-Request Diff Card (`.gf-card`)**: `#f6f8fa` sticky file header (path, `+18 / -6` delta, `Unified` / `Split` toggle, collapse chevron, copy path button) over `#ffffff` / `#0d1117` tabular line-numbered code hunks.
2. **Pipeline Checks Panel (`.gf-card`)**: Aggregate merge-readiness header with `.gf-merge-bar` progress bar, filterable job rows (`SAST`, `Unit Tests`, `SBOM Sign`, `Container Scan`), expandable console log drawer, and emerald `Merge pull request` CTA.
3. **Graph-Paper Showcase Tray (`.gf-graph-paper`)**: `1px` bordered engineering grid band hosting live interactive product surfaces without synthetic device bezels.
4. **Hairline Metric Cell (`.gf-card`)**: Compact `16px` padded KPI tile pairing mono uppercase eyebrow, large tabular numeral, semantic delta badge, and 36px `<Sparkline />`.

---

## 5. Do's and Don'ts

### Do
- Frame repository cards, diff viewers, and check lists with crisp `1px solid var(--border)` hairlines and `0.375rem` (`6px`) corners.
- Keep blue (`var(--primary)`) for navigation/primary actions and emerald (`var(--highlight)`) strictly for passing checks and merge actions.
- Set every SHA, line number, diff delta, PR number, and runner duration in `JetBrains Mono` (`tabular-nums`).
- Pair every status color (`Passed`, `Running`, `Failed`, `Merged`, `Draft`) with an explicit `@phosphor-icons/react` icon and text label.
- Use `.gf-graph-paper` for engineering showcase bands and `var(--gf-void)` (`#000000`) for high-contrast enterprise security sections.

### Don't
- Never use white text on Dark Mode `--primary` (`#2f81f7`); pair it with `var(--primary-foreground)` (`#0d1117`, `5.05:1 AA`).
- Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop purple/indigo/pink gradients.
- Never place marketing copy in pure decorative all-caps display headings; reserve uppercase strictly for mono eyebrows (`11px–12px`) and table headers.
- Never wrap product diffs in tilted 3D mockups or drop shadows that obscure `1px` hairline alignment.
- Never include third-party code-host trademarks, borrowed logos, or external stock placeholder URLs.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Gitforge — Code Platform** full-pill actions paired with `var(--radius)` (`0.375rem`) containers (`--duration-fast: 150ms`, `--disabled-opacity: 0.5`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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

### Data Visualization & Backbone Bridge Tokens
- Bind all charts, sparklines, and status meters to `--chart-1` through `--chart-5`, with structural gridlines on `--chart-grid` (Light `rgba(31, 35, 40, 0.08)` / Dark `rgba(230, 237, 243, 0.08)`) and tabular axis labels on `--chart-axis` (Light `#59636e` / Dark `#8b949e`).
- Recessed control surfaces and secondary table headers bind to `--surface-muted` (Light `#eff2f5` / Dark `#21262d`) and elevated framing borders bind to `--border-strong` (Light `#afb8c1` / Dark `#484f58`).
