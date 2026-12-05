# DESIGN.md — Folio — Block Workspace Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Folio — Block Workspace** is a warm editorial collaborative studio built for structured documents, team wikis, AI note workflows, and relational project databases. Rather than relying on heavy chrome or dark neon gradients, Folio establishes effortless reading focus through subtle paper-to-stone luminance shifts, tactile pastel block callouts, crisp `Inter` OpenType typography, and whisper-quiet elevation.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Pure white (`#ffffff`) primary reading canvases paired with warm stone teamspace rails (`#f6f5f4`), warm paper workspace backdrops (`#f7f6f3`), charcoal editorial ink (`#191918`), crisp interactive blue (`#2383e2` / `#0075de`), and four empirically calibrated pastel washes (`#f2f9ff` blue, `#fff5ed` amber, `#fbebf4` pink, `#dbeddb` sage green).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Warm charcoal studio canvas (`#191918`) and lifted obsidian stone surfaces (`#20201f` / `#242423` / `#262625`) paired with warm off-white ink (`#f4f4f2`), luminous azure interactive controls (`#4493f8` with `#09131e` high-contrast ink), and deep jewel-tinted callout surfaces (`#132132`, `#261c12`, `#281520`, `#163628`).
- **Editorial Precision**: Document headings use `Inter` with `"lnum" 1, "locl" 0, "ss01" 1` OpenType features and restrained negative tracking (`-0.02em`), while every database rollup, page counter, slash command, and code block switches to `JetBrains Mono` with `tabular-nums`.

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--fl-bg` | `#ffffff` | Primary document canvas & reading backdrop | `--foreground` `#191918` (`17.6:1` AAA) |
| `--app-bg` | `--fl-surface-warm` | `#f7f6f3` | Warm paper workspace backdrop & kanban bed | `--foreground` `#191918` (`16.3:1` AAA) |
| `--surface` | `--fl-surface` | `#f6f5f4` | Teamspace sidebar rail, toolbars & rollup headers | `--foreground` `#191918` (`16.1:1` AAA) |
| `--card` / `--popover` | `--fl-bg` | `#ffffff` | Document block cards, database frames & floating menus | `--card-foreground` `#191918` (`17.6:1` AAA) |
| `--foreground` | `--fl-ink` | `#191918` | Headings, prose blocks, active icons | On `#ffffff` (`17.6:1` AAA) |
| `--muted` | `--fl-tint-gray` | `#f1f1ef` | Neutral chips, hover surfaces, skeleton fills | `--foreground` `#191918` (`15.4:1` AAA) |
| `--muted-foreground` | `--fl-muted` | `#6f6e69` | Breadcrumbs, timestamps, column headers, hints | On `#ffffff` (`5.1:1` AA), on `#f6f5f4` (`4.7:1` AA) |
| `--accent` / `--primary` | `--fl-accent` | `#2383e2` (`#0075de` CTA) | Focus rings, active tabs, interactive links | `--accent-foreground` `#ffffff` (`3.95:1` UI/Large; use `#0075de` `4.64:1` or hover `#1b6ec2` `5.1:1` AA for dense text CTAs) |
| `--highlight` | `--fl-emerald` | `#1f4d3a` | Verified completion indicators & done accent | On `#ffffff` (`9.9:1` AAA), on `#dbeddb` (`8.2:1` AAA) |
| `--warning` | `--fl-amber` | `#d9730d` | Caution indicators, sync notices | Pair text with `--fl-tint-amber-ink` `#9a5010` (`5.8:1` AA) on `#fff5ed` |
| `--destructive` | `--fl-danger` | `#eb5757` | Validation errors, destructive CTAs, error banners | Pair text with `#ffffff` large/bold or `--fl-tint-pink-ink` `#c0264b` (`5.3:1` AA) on `#fbebf4` |
| `--fl-tint-blue` | `--fl-tint-blue` | `#f2f9ff` | AI summary callouts & In-Progress status pills | `--fl-tint-blue-ink` `#1b6ec2` (`4.9:1` AA) |
| `--fl-tint-amber` | `--fl-tint-amber` | `#fff5ed` | Editorial callouts, quick tips & database tags | `--fl-tint-amber-ink` `#9a5010` (`5.8:1` AA) |
| `--fl-tint-pink` | `--fl-tint-pink` | `#fbebf4` | Blocked status pills & release notice banners | `--fl-tint-pink-ink` `#c0264b` (`5.3:1` AA) |
| `--fl-tint-green` | `--fl-tint-green` | `#dbeddb` | Done status pills & published indicators | `--fl-tint-green-ink` `#1f4d3a` (`8.2:1` AAA) |
| `--border` | `--fl-border` | `rgba(25, 25, 24, 0.12)` | Hairline table rules, card outlines, sidebar dividers | Decorative structure & container edges |
| `--input` | — | `rgba(25, 25, 24, 0.16)` | Default form field stroke | Transitions to `var(--accent)` on focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#191918` | Warm charcoal dark reading canvas | `--foreground` `#f4f4f2` (`16.1:1` AAA) |
| `--app-bg` | `#242423` | Warm dark workspace backdrop & kanban bed | `--foreground` `#f4f4f2` (`13.8:1` AAA) |
| `--surface` / `--card` | `#20201f` | Sidebar rail, toolbars, cards & database frames | `--foreground` `#f4f4f2` (`14.7:1` AAA) |
| `--popover` / `--muted` | `#262625` | Floating command palette, slash popover & chips | `--foreground` `#f4f4f2` (`13.3:1` AAA) |
| `--foreground` | `#f4f4f2` | Warm off-white primary text and icons | On `#191918` (`16.1:1` AAA) |
| `--muted-foreground` | `#a6a5a0` | Dark timestamps, breadcrumbs & table headers | On `#191918` (`7.3:1` AAA), on `#20201f` (`6.7:1` AA) |
| `--accent` / `--primary` | `#4493f8` | Dark interactive buttons, links, active nav & rings | `--accent-foreground` `#09131e` (`6.4:1` AA) |
| `--highlight` | `#34d399` | Completed badges & verified checkmarks | On `#191918` (`9.6:1` AAA) |
| `--destructive` | `#f87171` | Dark danger actions & validation alerts | `--destructive-foreground` `#191918` (`6.6:1` AA) |
| `--fl-tint-blue` | `#132132` | Dark blue callouts & In-Progress pills | `--fl-tint-blue-ink` `#60a5fa` (`5.9:1` AA) |
| `--fl-tint-amber` | `#261c12` | Dark warm amber callouts & spec tags | `--fl-tint-amber-ink` `#fdba74` (`9.3:1` AAA) |
| `--fl-tint-pink` | `#281520` | Dark blush blocked pills & release notices | `--fl-tint-pink-ink` `#f472b6` (`6.2:1` AA) |
| `--fl-tint-green` | `#163628` | Dark sage completed status pills | `--fl-tint-green-ink` `#6ee7b7` (`8.9:1` AAA) |
| `--border` | `rgba(244, 244, 242, 0.13)` | Subtle dark hairline dividers | Decorative structure & container framing |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#2383e2` | `#4493f8` | Primary workspace velocity / active pages |
| `--chart-2` | `#1f4d3a` | `#34d399` | Completed tasks / published docs |
| `--chart-3` | `#d9730d` | `#fbbf24` | In-review specs / pending approvals |
| `--chart-4` | `#9065b0` | `#c084fc` | Cross-workspace backlinks / agent summaries |
| `--chart-5` | `#eb5757` | `#f87171` | Blocked items / sync conflict spikes |

---

## 3. Subpage & Surface Contrast Modes

| Surface | Canvas Token | Primary CTA Treatment | Radii Grammar |
| :--- | :--- | :--- | :--- |
| **Marketing Hero (`/`)** | `var(--background)` + `.fl-feather-mask` | `bg-[var(--fl-cta-dark)]` ink CTA + `var(--accent)` secondary | `6px` (`--radius`) CTAs · `9999px` prompt pills · `16px` showcase frame |
| **AI & Block Studio (`/workspace`)** | `var(--background)` + `var(--fl-tint-blue)` callouts | `bg-[var(--accent)] text-[var(--accent-foreground)]` | `6px` block rows · `8px` callouts/code · `12px` editor card |
| **Pricing & Enterprise** | `var(--surface)` tier cards + `var(--card)` featured | `var(--fl-cta-dark)` / `var(--accent)` recommended tier | `12px` tier panels separated by `1px solid var(--border)` |
| **Relational Database & Wiki** | `var(--card)` table + `var(--app-bg)` kanban bed | `bg-[var(--accent)] text-[var(--accent-foreground)]` | `6px` controls · `8px` board columns · `9999px` status pills |

---

## 4. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, and mount `.fl-root` (`font-feature-settings: "lnum" 1, "locl" 0, "ss01" 1`) on `<body>`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `40px` → `64px` → `80px` | `500` | `-0.02em` / `1.00` | `text-4xl sm:text-6xl lg:text-[80px] font-medium tracking-[-0.02em] leading-none text-[var(--foreground)]` |
| **Editorial Section H2** | `Inter` | `28px` → `48px` → `54px` | `500` | `-0.02em` / `1.04` | `text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.04] text-[var(--foreground)]` |
| **Feature / Doc H2** | `Inter` | `24px` → `40px` | `700` | `-0.02em` / `1.20` | `text-2xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **Pricing / Panel H2** | `Inter` | `22px` → `32px` | `700` | `-0.015em` / `1.25` | `text-xl sm:text-3xl font-bold tracking-[-0.015em] leading-[1.25] text-[var(--foreground)]` |
| **Document Page H1** | `Inter` | `20px` → `28px` | `700` | `-0.02em` / `1.20` | `text-xl sm:text-[28px] font-bold tracking-[-0.02em] leading-tight text-[var(--foreground)]` |
| **Block Card H3** | `Inter` | `16px` → `18px` | `600` | `-0.015em` / `1.30` | `text-base sm:text-lg font-semibold tracking-[-0.015em] text-[var(--foreground)]` |
| **Body Block Prose** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.60` | `max-w-[68ch] text-sm sm:text-base leading-relaxed text-[var(--foreground)]` |
| **Compact UI / Table** | `Inter` | `12px` → `13.5px` | `400`–`500` | `0em` / `1.45` | `text-xs sm:text-[13.5px] leading-snug text-[var(--foreground)]` |
| **KPI / Rollup Metric** | `JetBrains Mono` | `20px` → `28px` | `600` | `-0.02em` / `1.10` | `font-mono text-xl sm:text-[28px] font-semibold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Micro Label / Badge** | `JetBrains Mono` | `10.5px` → `11px` | `500` | `+0.04em` / `1.30` | `font-mono text-[10.5px] font-medium uppercase tracking-[0.04em] text-[var(--muted-foreground)]` |

---

## 5. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-5 lg:px-8`
- **App Workspace Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Reading Prose Width**: Constrain long-form document canvases to `max-w-[68ch]` (`~720px`) for effortless editorial scanability.
- **Section Rhythm**: `py-16 lg:py-24` separated by hairline `border-t border-[var(--border)]` dividers.
- **Radius Policy (`--radius: 0.375rem` / `6px`, `geometry: "rounded"` in `lint.json`)**:
  - `4px` (`rounded-[4px]`): Keyboard `<kbd>` caps, inline database tags, segmented toggle inner pills.
  - `6px` (`rounded-[var(--radius)]`): Buttons, text inputs, slash menu items, checklist rows, navigation links.
  - `8px` (`rounded-[8px]`): Callout blocks, code blocks, kanban board columns, inline slash popover trays.
  - `12px` (`rounded-[12px]`): Editorial cards, `BlockSlashEditor`, `DatabaseRollupView`, `CommandPalette`, modals.
  - `16px` (`rounded-[16px]`): Upper cap for embedded marketing hero workspace showcases (never `rounded-3xl`).
  - `9999px` (`rounded-full`): Compact status pills, filter chips, and presence avatars only.
- **Whisper Elevation Hierarchy**:
  1. **Base Canvas**: `bg-[var(--background)]` or `bg-[var(--app-bg)]` (zero shadow)
  2. **Chrome / Rail**: `bg-[var(--surface)] border-r border-[var(--border)]`
  3. **Editorial Card / DB Panel**: `bg-[var(--card)] border border-[var(--border)] shadow-[var(--fl-shadow-card)]`
  4. **Floating Overlay (`CommandPalette`, Slash Menu, Modal, Peek Drawer)**: `bg-[var(--popover)] border border-[var(--border)] shadow-[var(--fl-shadow-popover)]`
- **Z-Index Scale**:
  - `z-10`: Standard content and inline block handles
  - `z-20`: Sticky table headers & secondary toolbars
  - `z-30`: Sticky frosted workspace topbar (`h-14`, `bg-[var(--topbar-bg)] backdrop-blur-md`)
  - `z-40`: Mobile workspace navigation drawer & floating inline slash popovers
  - `z-50`: Modal dialogs, slide-over page peeks, `⌘K` command palette & toast stack
  - `z-[100]`: Focus-visible keyboard skip-to-content link

---

## 6. Copy-Paste Component Primitive Recipes

### Buttons (`rounded-[var(--radius)]`)
- **Primary Accent**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-[var(--accent)] px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--accent-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`
- **Editorial Dark / Inverted Hero CTA**: `fl-arrow-cta inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--fl-cta-dark)] px-4 py-2.5 text-sm font-medium text-[var(--background)] hover:opacity-90 transition-opacity cursor-pointer`
- **Secondary Paper Outline**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors cursor-pointer`
- **Subtle Ghost**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] px-2.5 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer`
- **Destructive Action**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-[var(--destructive)] px-3.5 py-2 text-xs font-medium text-[var(--destructive-foreground)] hover:opacity-90 transition-opacity cursor-pointer`

### Cards, Callouts & Code Blocks
- **Document Card**: `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 text-[var(--card-foreground)] shadow-[var(--fl-shadow-card)]`
- **Blue AI / Context Callout**: `flex items-start gap-2.5 rounded-[8px] border border-[var(--fl-tint-blue-border)] bg-[var(--fl-tint-blue)] px-3.5 py-2.5 text-xs text-[var(--foreground)]`
- **Amber Tip / Spec Callout**: `flex items-start gap-2.5 rounded-[8px] border border-[var(--fl-tint-amber-border)] bg-[var(--fl-tint-amber)] px-3.5 py-2.5 text-xs text-[var(--foreground)]`
- **Pink Release / Warning Callout**: `flex items-start gap-2.5 rounded-[8px] border border-[var(--fl-tint-pink-border)] bg-[var(--fl-tint-pink)] px-3.5 py-2.5 text-xs text-[var(--foreground)]`
- **Inline Code Block**: `overflow-x-auto rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-3 font-mono text-[11px] text-[var(--foreground)]`

### Inputs & Status Badges
- **Workspace Input**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-xs sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Invalid Input Modifier**: `border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Pills**: Use `<StatusBadge tone="success" | "warning" | "error" | "neutral" />` from `templates/StatusBadge.tsx` bound directly to `--fl-tint-*` tokens.

---

## 7. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-3xl`, heavy Tailwind drop shadows (`shadow-xl`, `shadow-2xl`), or `backdrop-blur-3xl` on cards, databases, or dialogs.
- **NEVER** apply neon indigo/purple gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`) or cool slate dark canvases (`bg-slate-900`, `bg-zinc-950`)—Folio's dark palette is warm charcoal (`#191918` / `#20201f`).
- **NEVER** place hardcoded `#hex` utilities or `#hex` fallbacks inside `var(...)` in React JSX templates; bind 100% of surfaces, text, borders, and tints to semantic CSS custom properties.
- **NEVER** omit `font-mono tabular-nums` on database rollups, point totals, counts, timestamps, or page counters.
- **NEVER** introduce third-party trademarks or brand assets anywhere in workspace fixtures, templates, or documentation.
