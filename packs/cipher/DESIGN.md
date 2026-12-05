# DESIGN.md — Cipher — Developer API Craft System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Cipher — Developer API Craft** is a dark-first developer infrastructure design system engineered for transactional email APIs, signed webhook pipelines, CLI platforms, and low-latency SDK consoles. It pairs **pitch-black obsidian depth** (`#000000` -> `#0a0a0c` -> `#141517`) and **metallic silver top-edge hairlines** with **monumental `Newsreader` editorial serif headlines**, `"ss01", "ss04", "ss05", "ss11"` OpenType `Inter` UI prose, and `JetBrains Mono tabular-nums` HTTP telemetry.

- **Dark Mode Default (`:root`, `[data-theme="dark"]`, `.dark`)**: Pure `#000000` obsidian stage surfaces elevate cleanly through `#0a0a0c` inset code panes, `#141517` specular API cards (`.cp-card-sheen`), and `rgba(24, 25, 28, 0.88)` frosted control overlays. Typography renders in crisp `#f0f0f0` (`18.5:1` AAA) while developer actions ignite cleanly in `#38bdf8` cyan paired with `#05131d` deep-ocean ink (`8.9:1` AAA).
- **Light Mode Parity (`[data-theme="light"]`, `.light`)**: Explicit high-contrast daytime polarity translating the exact hierarchy onto `#fafafa` crisp paper, `#f4f4f5` inset code panes, `#ffffff` cards, `#09090b` obsidian ink (`19.2:1` AAA), and `#0284c7` developer cyan with `#ffffff` CTA labels (`4.6:1` AA).
- **Metallic Restraint Over Neon Slop**: Elevation never relies on glowing purple drop shadows; Cipher separates surfaces through `1px` specular silver top-edge hairlines (`--cp-silver-hairline`), subtle `104deg` diagonal metallic washes (`--cp-sheen-diagonal`), and transparent cyan-ice pills (`--cp-cyan-wash`).

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Dark Mode Default Tokens (`:root`, `[data-theme="dark"]`, `.dark`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--cp-bg` | `#000000` | Primary hero, landing & obsidian canvas | `--foreground` `#f0f0f0` (`18.5:1` AAA) |
| `--app-bg` | `--cp-surface-deep` | `#0a0a0c` | Console workspace backdrop, inset SDK & JSON code panes | `--foreground` `#f0f0f0` (`17.6:1` AAA) |
| `--surface` / `--card` | `--cp-surface-card` | `#141517` | Pricing tiers, API tester cards, webhook tables, KPI tiles | `--card-foreground` `#f0f0f0` (`16.2:1` AAA) |
| `--popover` / `--muted` | — | `#18191c` | `⌘K` command palette, menus, secondary pills, skeleton fills | `--popover-foreground` `#f0f0f0` (`15.4:1` AAA) |
| `--cp-surface-glass` | `--cp-surface-glass` | `rgba(24, 25, 28, 0.88)` | Frosted floating controls & customer proof overlays | `--foreground` `#f0f0f0` (`>= 14.5:1` AAA) |
| `--foreground` | `--cp-ink` | `#f0f0f0` | Editorial serif headlines, primary body prose, active icons | On `#000000` (`18.5:1` AAA), on `#141517` (`16.2:1` AAA) |
| `--secondary-foreground` | `--cp-ink-bright` | `#ebeced` | Highlighted code headings & secondary panel titles | On `#141517` (`15.6:1` AAA) |
| `--muted-foreground` | `--cp-muted` | `#a1a4a5` | HTTP timestamps, labels, table headers, subtle metadata | On `#000000` (`8.2:1` AAA), on `#141517` (`7.2:1` AAA) |
| `--primary` / `--accent` | `--cp-accent` | `#38bdf8` | Primary developer CTAs, active tabs, focus rings, links | `--accent-foreground` `#05131d` (`8.9:1` AAA) |
| `--highlight` | — | `#ffffff` | Pure monochrome silver accent & primary dark contrast | Pair strictly with `#000000` / `#0a0a0c` ink (`21:1` AAA) |
| `--success` | — | `#34d399` | HTTP `2xx` delivered badges, verified DKIM/TLS telemetry | On `#141517` (`9.9:1` AAA) and `--success-wash` (`7.6:1` AAA) |
| `--warning` | — | `#fbbf24` | Queued retries, rate-limit notices, pending DNS selectors | On `#141517` (`10.9:1` AAA) and `--warning-wash` (`8.4:1` AAA) |
| `--destructive` | `--cp-danger` | `#ff6465` | HTTP `4xx`/`5xx` bounce alerts, validation errors, danger CTAs | On `#141517` (`6.3:1` AA); solid button with `#09090b` or large bold `#ffffff` |
| `--border` | `--cp-border` | `rgba(240, 240, 240, 0.12)` | Hairline structural dividers & card framing | Non-text UI boundary framing |
| `--input` | — | `rgba(240, 240, 240, 0.16)` | Form inputs, API key fields, filter selectors | Transitions to `var(--accent)` on `:focus` |

### Light Mode Tokens (`[data-theme="light"]`, `.light`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#fafafa` | Crisp light marketing & document canvas | `--foreground` `#09090b` (`19.2:1` AAA) |
| `--app-bg` / `--cp-surface-deep` | `#f4f4f5` | Console backdrop & inset SDK / JSON code panes | `--foreground` `#09090b` (`18.1:1` AAA) |
| `--surface` / `--card` / `--popover` | `#ffffff` | Elevated API cards, pricing tiers, tables & modals | `--foreground` `#09090b` (`19.9:1` AAA) |
| `--foreground` | `#09090b` | Primary serif headlines, body copy, active tab ink | On `#fafafa` (`19.2:1` AAA), on `#ffffff` (`19.9:1` AAA) |
| `--muted-foreground` | `#52525b` | Captions, HTTP metadata, table headers, timestamps | On `#ffffff` (`7.6:1` AAA), on `#f4f4f5` (`6.9:1` AA+) |
| `--primary` / `--accent` | `#0284c7` | Primary CTAs, active tabs, focus rings | `--primary-foreground` `#ffffff` (`4.6:1` AA) |
| `--success` | `#059669` | HTTP `2xx` delivered badges & verified DKIM checks | On `#ffffff` (`4.5:1` AA) with `--success-wash` |
| `--warning` | `#b45309` | Queued retries & pending DNS validation badges | On `#ffffff` (`5.0:1` AA) with `--warning-wash` |
| `--destructive` | `#dc2626` | HTTP `4xx`/`5xx` bounce alerts & danger buttons | `--destructive-foreground` `#ffffff` (`4.8:1` AA) |
| `--border` | `rgba(9, 9, 11, 0.12)` | Crisp light hairline dividers & table rules | Non-text structural framing |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Dark Default | Light Mode | Telemetry Series Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#38bdf8` | `#0284c7` | Primary delivery velocity / API throughput |
| `--chart-2` | `#ffffff` | `#09090b` | Total baseline request volume |
| `--chart-3` | `#34d399` | `#059669` | HTTP `2xx` delivered / inbox placement |
| `--chart-4` | `#a78bfa` | `#7c3aed` | Queued retries & webhook backoff attempts |
| `--chart-5` | `#ff6465` | `#dc2626` | Hard bounces & HTTP `4xx`/`5xx` failures |

---

## 3. Signature Gradient & Metallic Sheen Architecture

1. **Silver Top-Edge Hairline (`--cp-silver-hairline`)**:
   - Dark: `linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(232,232,232,0.20) 33%, rgba(143,143,143,0.67) 64%, rgba(56,189,248,0) 99%)`
   - Light: `linear-gradient(90deg, rgba(2,132,199,0) 0%, rgba(9,9,11,0.14) 33%, rgba(2,132,199,0.42) 64%, rgba(9,9,11,0) 99%)`
   - Applied automatically along the top `1px` bezel of `.cp-card-sheen::before`.
2. **Diagonal Metallic Card Sheen (`--cp-sheen-diagonal`)**:
   - Dark: `linear-gradient(104deg, rgba(253,253,253,0.05) 5%, rgba(240,240,228,0.10) 100%)`
   - Light: `linear-gradient(104deg, rgba(255,255,255,0.88) 5%, rgba(244,244,245,0.96) 100%)`
3. **Cyan-Ice Pill Wash (`--cp-cyan-wash`)**:
   - Dark: `linear-gradient(rgba(214,235,253,0.19) 0%, rgba(211,237,248,0.114) 100%)`
   - Light: `linear-gradient(rgba(2,132,199,0.10) 0%, rgba(56,189,248,0.06) 100%)`
4. **Hero Conic Light Beam (`--cp-conic-beam`)**:
   - Subtle studio horizon highlight for hero stages and split-auth obsidian brand panels.

---

## 4. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-inter`), `Newsreader` (`--font-newsreader`), and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, and attach `.cp-root` to `<body>` for OpenType `"ss01", "ss04", "ss05", "ss11"` stylistic alternates.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Editorial H1** | `Newsreader` | `40px` → `76px` → `96px` | `400` | `-0.96px` / `1.04` | `font-display text-[40px] sm:text-[72px] lg:text-[96px] font-normal tracking-[-0.96px] leading-[1.04] text-[var(--foreground)]` |
| **Section Editorial H2** | `Newsreader` | `28px` → `44px` → `56px` | `400` | `-0.05em` / `1.08` | `font-display text-[28px] sm:text-[44px] lg:text-[56px] font-normal tracking-[-0.05em] leading-[1.08] text-[var(--foreground)]` |
| **Console Page H1** | `Inter` | `20px` → `24px` | `600` | `-0.02em` / `1.25` | `font-sans text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.25] text-[var(--foreground)]` |
| **Card / Section H3** | `Inter` | `16px` → `18px` | `500` | `-0.015em` / `1.35` | `font-sans text-[17px] font-medium tracking-[-0.015em] text-[var(--secondary-foreground)]` |
| **Lead Prose** | `Inter` | `15px` → `17px` | `400` | `-0.005em` / `1.60` | `text-[15.5px] sm:text-[17px] leading-relaxed text-[var(--cp-ice-muted)]` |
| **Body Compact** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.55` | `text-sm leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Telemetry Value** | `JetBrains Mono` | `24px` → `32px` | `500` | `-0.03em` / `1.15` | `font-mono text-[26px] sm:text-[32px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **SDK / JSON Block** | `JetBrains Mono` | `12px` → `13px` | `400` | `0em` / `1.65` | `font-mono text-xs leading-relaxed text-[var(--foreground)]` |
| **HTTP Status & Latency** | `JetBrains Mono` | `10.5px` → `11px` | `600` | `0em` / `1.20` | `font-mono text-[11px] font-semibold tabular-nums` |
| **Eyebrow Pill** | `JetBrains Mono` | `11px` | `500` | `+0.06em` / `1.20` | `cp-pill-ice inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em]` |

---

## 5. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8`
- **App / Console Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Section Vertical Rhythm**: `py-20 lg:py-28` separated by `1px solid var(--border)` hairline rules.
- **Hero Stage Composition**: Left-aligned editorial `Newsreader` headline + primary CTA + cyan-ice status pill (`lg:col-span-7`) paired with a studio obsidian 3D hardware visual or interactive `<SdkEmailTester />` on the right (`lg:col-span-5`).
- **Developer Bento Grid**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4` with featured API cards spanning `lg:col-span-7` and telemetry/webhook summaries spanning `lg:col-span-5`.
- **Engineered Radius Ladder (`--radius: 0.5rem`)**:
  - `--radius-sm` (`0.375rem` / `6px`): Buttons, SDK language tabs, webhook filter chips, status badges, `<kbd>` hints.
  - `--radius` (`0.5rem` / `8px`): Inputs, select menus, console containers, default surfaces.
  - `--radius-lg` (`0.75rem` / `12px`): `.cp-card-sheen` API tester cards, webhook tables, pricing tiers, `⌘K` command palette, modals.
  - `9999px` (`rounded-full`): Permitted ONLY on compact cyan-ice eyebrow pills and `6px` live telemetry dots.
- **Elevation Hierarchy**:
  1. **Obsidian Stage**: `bg-[var(--background)]`
  2. **Console Workspace / Inset Code Pane**: `bg-[var(--app-bg)]` / `bg-[var(--cp-surface-deep)] border border-[var(--border)]`
  3. **Elevated Metallic Card**: `.cp-card-sheen bg-[var(--card)] border border-[var(--border)]`
  4. **Frosted Sticky Bar**: `bg-[var(--topbar-bg)] border-b border-[var(--border)] backdrop-blur-md`
  5. **Floating Overlay (`⌘K` / Modal / Drawer / Toast)**: `.cp-card-sheen bg-[var(--popover)] border border-[var(--border)] shadow-2xl`
- **Z-Index Scale**:
  - `z-0`: Hero studio conic beam (`--cp-conic-beam`) and background artwork
  - `z-10`: Primary section content and interactive code cards
  - `z-30`: Sticky `h-14` `ApiConsoleShell` header (`bg-[var(--topbar-bg)]`)
  - `z-40`: Floating live-stream status bar & sticky inspector action footers
  - `z-50`: Modals, mobile dialog drawer, `<CommandPalette />`, and toast viewport
  - `z-[100]`: Keyboard skip-to-content link on `:focus`

---

## 6. Copy-Paste Component Primitive Recipes

### Buttons (`rounded-[var(--radius-sm)]`)
- **Primary Developer CTA**: `cp-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm font-medium cursor-pointer`
- **High-Contrast Monochrome CTA**: `inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`
- **Secondary Surface Button**: `inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer`
- **Arrow CTA with Chevron Slide**: `cp-arrow-cta inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer`
- **Destructive Action**: `inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--destructive)] px-4 py-2 text-sm font-medium text-[var(--destructive-foreground)] hover:opacity-90 active:scale-[0.985] transition-all cursor-pointer`

### Cards, Code Panes & Inputs
- **Metallic Sheen Card**: `cp-card-sheen p-6 text-[var(--card-foreground)]`
- **Inset SDK / JSON Code Pane**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--cp-surface-deep)] p-4 font-mono text-xs leading-relaxed text-[var(--foreground)] overflow-x-auto`
- **Text / API Input Field**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--cp-surface-deep)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Error Input Modifier**: `border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Badges**: Use `StatusBadge` (`success`, `warning`, `error`, `neutral`) from `templates/StatusBadge.tsx`.

---

## 7. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-3xl`, bubbly pill cards, or multi-color purple/indigo/fuchsia glowing borders around code blocks or buttons.
- **NEVER** use generic neutral slate canvases (`bg-slate-900`, `bg-gray-900`)—Cipher's dark luminance ladder is strictly `#000000` -> `#0a0a0c` -> `#141517` -> `#18191c`.
- **NEVER** hardcode dark-only hexes or raw Tailwind color utilities (`text-emerald-400`, `bg-red-500/15`, `bg-black/50`) inside reusable components; bind every surface and state to semantic CSS custom properties (`var(--...)`).
- **NEVER** render HTTP codes, latencies, email IDs, webhook IDs, or KPI counts without `font-mono tabular-nums`.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, copy, or code samples.
