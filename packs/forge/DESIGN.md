# DESIGN.md — Forge — AI Code IDE Design System (v2.2.0)

## 1. Visual Thesis & Tactile Obsidian Architecture

**Forge — AI Code IDE** fuses the quiet editorial restraint of precision engineering publications with the functional density of an AI-native code editor, patch diff reviewer, and block-based developer terminal. Rather than drowning workspaces in neon glows or soft consumer bubbles, Forge builds clear pane depth through stepped obsidian surfaces, `1px` crisp hairlines, calm `Inter` typography, ubiquitous `JetBrains Mono` code surfaces, and disciplined warm amber focus signals.

- **Default Dark Mode (`:root`, `[data-theme="dark"]`, `.dark`)**: Anchored on warm obsidian `#111113`, recessed `#0c0c0e` outer workbench rails, `#141417` editor line-number gutters, and `#18181c` elevated editor and terminal panes separated by `rgba(255, 255, 255, 0.09)` split hairlines. Primary ink reads at `#ededf0` (`16.14:1 AAA`), muted file metadata at `#8e8e9a` (`5.83:1 AA`), warm amber primary actions at `#f59e0b` paired strictly with `#111113` ink (`8.78:1 AAA`), sky syntax highlights at `#38bdf8` (`8.26:1 AAA`), and semantic emerald `#22c55e` / rose `#f43f5e` diff washes.
- **Daylight Light Mode (`[data-theme="light"]`, `.light`)**: Warm code paper (`#f7f7f5`) canvas hosting pure `#ffffff` elevated code panes, `#f1f1ed` warm line-number gutters, `#141416` near-black ink (`17.15:1 AAA`), `#575764` muted metadata (`6.63:1 AA`), calibrated `#b45309` amber primary (`#ffffff` ink, `5.02:1 AA`), and `#0369a1` daylight sky syntax ink (`5.93:1 AA`).
- **Developer-Dialect Geometry (`0.5rem` Rounded)**: Panes, terminal blocks, and dialogs use a disciplined `8px` (`0.5rem`) corner radius; interactive buttons, explorer rows, inputs, and editor tabs tighten to `6px` (`0.375rem`); keyboard keycaps and diff tags sit at `4px` (`0.25rem`). Pill radii (`9999px`) stay reserved for compact status and agent stage tags.

---

## 2. Empirical Palette Matrix & WCAG 2.2 Contrast Audit

### Dark Mode Tokens (`:root`, `[data-theme="dark"]`, `.dark` — Default)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--fg-bg` | `#111113` | Warm obsidian primary canvas | `--foreground` `#ededf0` (**16.14:1 AAA**) |
| `--app-bg` | `--fg-app-bg` | `#0c0c0e` | Recessed activity rail & workbench frame | `--foreground` `#ededf0` (**17.32:1 AAA**) |
| `--fg-gutter` | `--fg-gutter` | `#141417` | Editor line-number gutter & file explorer | `--foreground` `#ededf0` (**15.74:1 AAA**), `--muted-foreground` `#8e8e9a` (**5.68:1 AA**) |
| `--surface` / `--card` | `--fg-surface` | `#18181c` | Elevated code pane, diff viewer, terminal block | `--foreground` `#ededf0` (**15.15:1 AAA**), `--muted-foreground` `#8e8e9a` (**5.47:1 AA**) |
| `--popover` / `--muted` | `--fg-surface-raised` | `#1f1f25` | `⌘K` command palette, popovers, recessed wells | `--foreground` `#ededf0` (**14.03:1 AAA**), `--muted-foreground` `#8e8e9a` (**5.06:1 AA**) |
| `--secondary` | `--fg-surface-hover` | `#26262e` | Secondary buttons & interactive row hover | `--foreground` `#ededf0` (**12.85:1 AAA**) |
| `--foreground` | `--fg-ink` | `#ededf0` | Primary code, headlines, active tab labels | On `#111113` (**16.14:1 AAA**), on `#18181c` (**15.15:1 AAA**) |
| `--fg-ink-secondary` | `--fg-ink-secondary` | `#c8c8d2` | Editorial subheads & prose explanations | On `#18181c` (**10.66:1 AAA**) |
| `--muted-foreground` | `--fg-muted` | `#8e8e9a` | Line numbers, file paths, timings, inactive tabs | On `#111113` (**5.83:1 AA**), on `#18181c` (**5.47:1 AA**) |
| `--primary` / `--accent` | `--fg-amber` | `#f59e0b` | Primary CTA, focus rings, active tab indicator | `--primary-foreground` `#111113` (**8.78:1 AAA** — NEVER white); on `#111113` (**8.78:1 AAA**) |
| `--highlight` | `--fg-sky` | `#38bdf8` | Syntax types, active branch pill, symbol links | On `#111113` (**8.80:1 AAA**), on `#18181c` (**8.26:1 AAA**) |
| `--success` | `--fg-diff-add` | `#22c55e` | Diff addition icon, passing CI block badge | On `#18181c` (**7.77:1 AAA**); `--fg-diff-add-ink` `#4ade80` (**10.16:1 AAA**) |
| `--destructive` | `--fg-diff-remove` | `#f43f5e` | Diff removal icon, failing build, destructive CTA | `--destructive-foreground` `#111113` (**5.14:1 AA**); `--fg-diff-remove-ink` `#fb7185` (**6.58:1 AA**) |
| `--chart-4` | `--fg-violet` | `#a78bfa` | Syntax keywords & AI reasoning stage badge | On `#18181c` (**6.50:1 AA**) |
| `--border` | `--fg-border` | `rgba(255, 255, 255, 0.09)` | Crisp `1px` pane splits & terminal block hairlines | Elevates to `--fg-border-strong` (`0.16`) on focus/hover |

### Light Mode Tokens (`[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--fg-bg` | `#f7f7f5` | Warm code paper primary canvas | `--foreground` `#141416` (**17.15:1 AAA**) |
| `--app-bg` | `--fg-app-bg` | `#efefeb` | Daylight activity rail & recessed shell | `--foreground` `#141416` (**15.96:1 AAA**) |
| `--fg-gutter` | `--fg-gutter` | `#f1f1ed` | Daylight line-number gutter & file tree | `--foreground` `#141416` (**16.28:1 AAA**) |
| `--surface` / `--card` | `--fg-surface` | `#ffffff` | Crisp white editor pane, diff viewport, blocks | `--foreground` `#141416` (**18.40:1 AAA**) |
| `--popover` / `--muted` | `--fg-surface-raised` | `#f3f2ee` | Daylight recessed wells & keycap surfaces | `--foreground` `#141416` (**16.47:1 AAA**) |
| `--secondary` | `--fg-surface-hover` | `#eae9e4` | Secondary buttons & daylight hover highlight | `--foreground` `#141416` (**15.22:1 AAA**) |
| `--foreground` | `--fg-ink` | `#141416` | Primary code, display headlines, active labels | On `#f7f7f5` (**17.15:1 AAA**), on `#ffffff` (**18.40:1 AAA**) |
| `--muted-foreground` | `--fg-muted` | `#575764` | Line numbers, paths, timings, inactive tabs | On `#f7f7f5` (**6.63:1 AA**), on `#ffffff` (**7.11:1 AAA**) |
| `--primary` / `--accent` | `--fg-amber` | `#b45309` | Daylight primary CTA, active tab rule, focus ring | `--primary-foreground` `#ffffff` (**5.02:1 AA**); on `#f7f7f5` (**4.68:1 AA**) |
| `--highlight` | `--fg-sky` | `#0369a1` | Daylight syntax highlight & branch marker | On `#ffffff` (**5.93:1 AA**), on `#f7f7f5` (**5.53:1 AA**) |
| `--success` | `--fg-diff-add` | `#15803d` | Daylight diff addition & green check badge | On `#ffffff` (**5.02:1 AA**) |
| `--destructive` | `--fg-diff-remove` | `#be123c` | Daylight diff removal & error alert foreground | `--destructive-foreground` `#ffffff` (**6.29:1 AA**) |
| `--chart-4` | `--fg-violet` | `#6d28d9` | Daylight syntax keyword & reasoning stage ink | On `#ffffff` (**7.10:1 AAA**) |
| `--border` | `--fg-border` | `rgba(20, 20, 22, 0.11)` | Crisp daylight `1px` split-pane divider | Elevates to `--fg-border-strong` (`0.20`) on focus |

---

## 3. Typography Scale & Copy-Paste Recipes

Load `Inter` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`. Keep marketing display headings calm at weight `400`–`500` with tight negative tracking, and set every code line, terminal command, diff stat, and timestamp in `JetBrains Mono`.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `36px` (`2.25rem`) → `56px` (`3.5rem`) → `64px` (`4rem`) | `400`–`500` | `-0.03em` / `1.08` | `font-sans text-[36px] sm:text-[52px] lg:text-[64px] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `26px` (`1.625rem`) → `36px` (`2.25rem`) | `400`–`500` | `-0.025em` / `1.18` | `font-sans text-[26px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.18] text-[var(--foreground)]` |
| **Pane Title H3** | `Inter` | `18px` (`1.125rem`) → `22px` (`1.375rem`) | `500`–`600` | `-0.015em` / `1.3` | `font-sans text-[18px] sm:text-[22px] font-semibold tracking-[-0.015em] leading-[1.3] text-[var(--foreground)]` |
| **Body Narrative** | `Inter` | `15px` (`0.9375rem`) → `16px` (`1rem`) | `400` | `0em` / `1.55` | `text-[15px] sm:text-[16px] leading-[1.55] text-[var(--fg-ink-secondary)]` |
| **Workbench UI Label** | `Inter` | `13px` (`0.8125rem`) → `14px` (`0.875rem`) | `500` | `-0.005em` / `1.4` | `text-[13px] font-medium tracking-[-0.005em] leading-[1.4] text-[var(--foreground)]` |
| **Code & Diff Line** | `JetBrains Mono` | `12.5px` (`0.78125rem`) → `13px` (`0.8125rem`) | `400` | `0em` / `1.6` | `font-mono text-[12.5px] sm:text-[13px] leading-[1.6] tabular-nums text-[var(--foreground)]` |
| **Terminal Block Command** | `JetBrains Mono` | `13px` (`0.8125rem`) | `500` | `0em` / `1.5` | `font-mono text-[13px] font-medium leading-[1.5] text-[var(--foreground)]` |
| **KPI Readout** | `JetBrains Mono` | `24px` (`1.5rem`) → `28px` (`1.75rem`) | `600` | `-0.02em` / `1.15` | `font-mono text-[24px] sm:text-[28px] font-semibold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Mono Eyebrow / Stage** | `JetBrains Mono` | `10.5px` (`0.65625rem`) → `11px` (`0.6875rem`) | `600` | `+0.08em` / `1.2` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]` |

---

## 4. Surface, Border, Spacing & Shadow Grammar

### Spacing & Container Cadence
- **Base Unit**: `4px` (`0.25rem`) stepping cleanly through `8px` (`xs`), `12px` (`sm`), `16px` (`md`), `24px` (`lg`), `32px` (`xl`), and `80px` (`section`).
- **Marketing Stage**: `max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8` with `80px` (`5rem`) vertical rhythm between bands.
- **IDE Workbench Shell**: `44px` activity bar (optional on desktop) + `232px` collapsible file explorer (`--fg-gutter`) + fluid multi-pane editor/diff split + resizable/scrollable bottom block terminal.

### Shadow Formulas
| Level | Token | Dark Value | Light Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Flat Hairline** | `border: 1px solid var(--border)` | `rgba(255, 255, 255, 0.09)` | `rgba(20, 20, 22, 0.11)` | Internal split dividers, diff hunk boundaries, table rows |
| **Elevated Pane** | `--fg-shadow-pane` | `0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 8px 24px rgba(0, 0, 0, 0.38)` | `0 1px 2px rgba(20, 20, 22, 0.05), 0 6px 18px rgba(20, 20, 22, 0.04)` | Outer IDE showcase cards, terminal block decks, metric cards |
| **Floating Palette** | `--fg-shadow-palette` | `0 20px 56px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.10)` | `0 18px 44px rgba(20, 20, 22, 0.16), 0 2px 8px rgba(20, 20, 22, 0.06)` | `⌘K` command palette, context menus, mobile drawer dialogs |

---

## 5. Card & Pane Archetypes

1. **Multi-Pane IDE Workbench (`.fg-pane`)**: `8px` outer radius, `1px` `--border`, horizontal tab bar with `2px` gliding amber indicator (`.fg-tab[data-active="true"]`), recessed `--fg-gutter` explorer rail, and main code/diff viewport.
2. **Patch Diff Hunk Card (`PatchDiffViewer.tsx`)**: Header bar showing file path (`src/runtime/scheduler.ts`), hunk range (`@@ -42,7 +42,11 @@`), inline `+14 / -4` mono badge, and tactile `Accept` / `Reject` buttons above line-numbered `--diff-add-wash` and `--diff-remove-wash` code rows.
3. **Terminal Command Block (`BlockTerminalPanel.tsx`)**: Individual `8px` block card grouping working directory, Git branch chip (`--highlight-wash`), `$ command` invocation, exit code pill (`0` emerald or non-zero rose), execution duration (`142 ms`), monospace stdout/stderr, and one-click `Copy` / `Rerun` buttons.
4. **Agent Stage & Telemetry Tile (`StatusBadge.tsx`)**: Compact `8px` metric card pairing uppercase mono eyebrow (`PATCH ACCEPTANCE`), bold `tabular-nums` value (`94.2%`), status badge (`Verified`, `Patching`, `Scanning`, `Blocked`), and optional `<Sparkline />`.

---

## 6. Do & Don't Guardrails

### Do
- Keep workbench chrome warm neutral obsidian (`#111113`–`#26262e`) so amber focus cues, sky syntax tokens, and emerald/rose diff lines communicate status immediately.
- Pair dark `#f59e0b` strictly with `#111113` (`--primary-foreground`) for `8.78:1 AAA` legibility.
- Set every line number, diff tally, exit duration, SHA hash, and code line in `JetBrains Mono` with `tabular-nums`.
- Separate split panes with `1px` crisp hairlines (`var(--border)`) rather than thick opaque borders or muddy shadows.

### Don't
- Never place white text on `#f59e0b` amber in dark mode.
- Never hardcode `#hex` values or dark-only utility classes (`bg-slate-900`, `bg-indigo-600`) inside reusable TSX templates.
- Never use `rounded-2xl` / `rounded-3xl` bubble geometry, rainbow purple/pink gradients, or `blur-3xl` decorative hero orbs.
- Never omit `+` / `-` character markers on diff rows — color alone must never carry code change meaning.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Forge — AI Code IDE** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.46`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-2` | `#0369a1` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#15803d` | `#22c55e` | Positive / throughput / cohort series |
| `--chart-4` | `#6d28d9` | `#a78bfa` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#f43f5e` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(20, 20, 22, 0.08)` | `rgba(255, 255, 255, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#575764` | `#8e8e9a` | Tabular tick labels & legend captions |
