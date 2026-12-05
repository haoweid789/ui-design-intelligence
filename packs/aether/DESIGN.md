# DESIGN.md — Aether Weightless Frontier Visual System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Aether — Weightless Frontier** is an atmospheric, precision-engineered visual language designed for frontier AI platforms, autonomous multi-surface developer agents, model research portals, and clean technical SaaS consoles.

*Based on a multi-page empirical audit of frontier agent platforms: public landing views anchor on an optical white canvas (`#ffffff`) with a centered medium-weight display headline and procedural orbital dot-wave canvas. Full Dark Mode (`[data-theme="dark"]`, `.dark`) is engineered as a first-class obsidian slate counterpart with verified WCAG 2.2 AA/AAA contrast pairings across every surface and control.*

- **Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Optical pure white (`#ffffff`) page canvases layered with cool atmospheric slate containers (`#f8f9fc`) and soft pill surfaces (`#eff2f7`). Primary ink sits at deep obsidian (`#121317`), accented by luminous frontier cobalt (`#3279f9`), active blue (`#1a73e8`), and telemetry emerald (`#0ebc5f`).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Deep obsidian slate (`#121317`) and nocturnal terminal ground (`#0e0f12`) paired with elevated `#18191d` bento cards, `#212226` interactive chips, crisp `#f8f9fc` foreground typography, luminous sky blue (`#8ab4f8`) focus accents, and verified mint (`#81c995`) success indicators.
- **Weightless Geometric Clarity**: Generous negative space, calm `400–500` display weights with tight optical negative tracking, signature `24px` (`--ae-radius-lg`) bento containers, `16px` (`--radius: 1rem`) embedded panes, and `9999px` pill CTAs create effortless visual elevation without noisy chrome.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--ae-bg` | `#ffffff` | Primary marketing & document canvas | `--foreground` `#121317` (`18.56:1` AAA) |
| `--app-bg` | `--ae-surface` | `#f8f9fc` | AppShell outer workspace canvas | `--foreground` `#121317` (`17.63:1` AAA) |
| `--card` / `--surface` | `--ae-surface` | `#f8f9fc` | `24px` bento cards, filter rail, embedded panes | `--card-foreground` `#121317` (`17.63:1` AAA) |
| `--secondary` | `--ae-surface-high` | `#eff2f7` | Tonal pill buttons, workflow tag chips, tab pills | `--secondary-foreground` `#121317` (`16.54:1` AAA) |
| `--muted` | `--ae-grey-15` | `#f0f1f5` | Loading skeleton fills, recessed panels | `--muted-foreground` `#45474d` (`8.3:1` AAA) |
| `--foreground` | `--ae-ink` | `#121317` | Display headings, active tab labels, primary copy | On `#ffffff` (`18.56:1` AAA), on `#f8f9fc` (`17.63:1` AAA) |
| `--muted-foreground` | `--ae-ink-variant` | `#45474d` | Subtitles, descriptions, table headers, nav links | On `#ffffff` (`9.29:1` AAA), on `#f8f9fc` (`8.82:1` AAA) |
| `--ae-ink-subtle` | `--ae-ink-subtle` | `#6a6a71` | Secondary captions & timestamps | On `#ffffff` (`5.37:1` AA) |
| `--primary` | `--ae-grey-1200` | `#121317` | Primary solid pill CTAs & featured badges | `--primary-foreground` `#ffffff` (`18.56:1` AAA) |
| `--accent` | `--ae-blue-600` | `#3279f9` | Focus rings, active icons, orbital core, featured rim | `--accent-foreground` `#ffffff` (`4.01:1` AA Large/UI; use `--ae-blue-500` `#1a73e8` at `4.51:1` AA for small text links on `#ffffff`) |
| `--ae-badge-bg` / `--ae-badge-fg` | `--ae-blue-ice` / `--ae-blue-700` | `#e8f0fe` / `#1558b0` | Non-featured tier pills & info tags | `#1558b0` on `#e8f0fe` (`5.9:1` AA) |
| `--highlight` | `--ae-emerald-500` | `#0ebc5f` | Verified execution badges & diff additions | Pair with `#121317` ink (`7.41:1` AAA) on fills; never white small text on `#0ebc5f` |
| `--destructive` | `--destructive` | `#d93025` | Validation errors, quota banners, danger actions | `--destructive-foreground` `#ffffff` (`4.77:1` AA) |
| `--warning` | `--warning` | `#b45309` | Rate-limit alerts & deprecation notices | On `#ffffff` (`5.02:1` AA) |
| `--border` | `--ae-outline` | `rgba(33, 34, 38, 0.12)` | Card strokes, pill outlines, section dividers | Hairline framing & container edges |
| `--input` | `--input` | `rgba(33, 34, 38, 0.18)` | Form control default border | Transitions to `var(--accent)` on focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#121317` | Obsidian-slate primary page canvas | `--foreground` `#f8f9fc` (`17.63:1` AAA) |
| `--app-bg` | `#0e0f12` | Deep obsidian workspace & terminal stage | `--foreground` `#f8f9fc` (`18.20:1` AAA) |
| `--card` / `--surface` | `#18191d` | Elevated `24px` bento cards, sidebars, panels | `--foreground` `#f8f9fc` (`16.68:1` AAA) |
| `--secondary` | `#212226` | Interactive chips, secondary pills, active rows | `--foreground` `#f8f9fc` (`15.09:1` AAA) |
| `--foreground` | `#f8f9fc` | Crisp optical light typography | On `#121317` (`17.63:1` AAA), on `#18191d` (`16.68:1` AAA) |
| `--muted-foreground` | `#b2bbc5` | Secondary descriptions, subtitles, axis labels | On `#121317` (`9.55:1` AAA), on `#18191d` (`9.04:1` AAA) |
| `--primary` | `#e8eaed` | Dark mode solid primary pill CTA fill | `--primary-foreground` `#121317` (`15.40:1` AAA) |
| `--accent` | `#8ab4f8` | Focus rings, active tab indicators, links, badges | `--accent-foreground` `#121317` (`8.81:1` AAA); on `#121317` (`8.81:1` AAA) |
| `--highlight` | `#81c995` | Verified execution status & dark diff additions | On `#121317` (`9.48:1` AAA) |
| `--destructive` | `#f28b82` | Dark error banners, validation text, danger CTAs | `--destructive-foreground` `#121317` (`7.77:1` AAA) |
| `--warning` | `#fbbf24` | Dark warning indicators & quota notices | On `#121317` (`11.12:1` AAA) |
| `--border` | `rgba(230, 234, 240, 0.12)` | Hairline inverse card & pill outline | Subtle luminous edge definition |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#3279f9` | `#8ab4f8` | Primary series / frontier cobalt / token throughput |
| `--chart-2` | `#0ebc5f` | `#81c995` | Secondary series / verified pass rate / emerald telemetry |
| `--chart-3` | `#de249e` | `#ff88d3` | Tertiary series / multimodal reasoning / p99 spike |
| `--chart-4` | `#4d34cf` | `#a78bfa` | Quaternary series / parallel sandbox workers |
| `--chart-5` | `#45474d` | `#b2bbc5` | Neutral baseline / historical benchmark series |

> **100% CSS-Variable-First Rule**: Bind every surface, ink, border, badge, and accent utility in React components to semantic tokens (`bg-[var(--background)]`, `bg-[var(--card)]`, `text-[var(--foreground)]`, `border-[var(--border)]`, `accent-[var(--accent)]`) with zero hardcoded `#hex` utilities outside `<canvas>` pixel shaders.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Plus Jakarta Sans` (`--font-jakarta`, weights `400`, `500`, `600`, OpenType `"cv05"`) and `JetBrains Mono` (`--font-jetbrains-mono`, weights `400`, `500`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Plus Jakarta Sans` | `38px` → `64px` → `80px` | `400–500` | `-0.025em` / `1.03` | `text-[clamp(38px,6.2vw,80px)] font-medium tracking-[-0.025em] leading-[1.03] text-[var(--foreground)]` |
| **Section H2** | `Plus Jakarta Sans` | `28px` → `42px` | `500` | `-0.02em` / `1.08` | `text-[clamp(28px,3.2vw,42px)] font-medium tracking-[-0.02em] leading-[1.08] text-[var(--foreground)]` |
| **App Console H1** | `Plus Jakarta Sans` | `24px` → `30px` | `500` | `-0.02em` / `1.15` | `text-[24px] sm:text-[30px] font-medium tracking-[-0.02em] leading-[1.15] text-[var(--foreground)]` |
| **Card / Tier H3** | `Plus Jakarta Sans` | `19px` → `24px` | `500` | `-0.015em` / `1.20` | `text-[20px] sm:text-[24px] font-medium tracking-[-0.015em] leading-snug text-[var(--foreground)]` |
| **Lead Subtitle** | `Plus Jakarta Sans` | `16px` → `19px` | `400` | `-0.005em` / `1.50` | `text-[16px] sm:text-[18px] leading-relaxed text-[var(--muted-foreground)]` |
| **Body Prose** | `Plus Jakarta Sans` | `14px` → `16px` | `400` | `0.005em` / `1.55` | `text-[14.5px] leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Telemetry** | `JetBrains Mono` | `26px` → `34px` | `500` | `-0.03em` / `1.10` | `ae-mono text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[var(--foreground)]` |
| **Pill Button** | `Plus Jakarta Sans` | `13.5px` → `14.5px` | `500` | `-0.005em` / `1.20` | `text-[13.5px] font-medium tracking-[-0.005em]` |
| **Badge / Facet Count** | `JetBrains Mono` | `11px` → `12px` | `500` | `0.02em` / `1.20` | `ae-mono text-[11.5px] font-medium text-[var(--muted-foreground)]` |
| **Micro Eyebrow** | `JetBrains Mono` | `11px` | `500` | `+0.08em` / `1.20` | `ae-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

*Audit note*: The audited homepage measured `80px` desktop and ~`37.6px` mobile H1 display size; optical `-0.025em` tracking calibrates `Plus Jakarta Sans` cleanly at display scales without ever needing heavy `800`/`900` weights.

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8`
- **App Workspace Container**: `mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8`
- **Section Vertical Cadence**: `py-16 sm:py-24 lg:py-28`, separated by generous whitespace or hairline `border-t border-[var(--border)]`.
- **Signature Multi-Column Grids**:
  - **4-Surface Selector Row**: `grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4`
  - **Faceted Directory Layout**: `grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]` with `grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3` card matrix
  - **4-Tier Pricing Matrix**: `grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4`
  - **Research Editorial Bento**: `grid grid-cols-1 gap-4 lg:grid-cols-2`
- **Radius Policy (`geometry: "pill-and-24"`, `--radius: 1rem`)**:
  - `9999px` (`rounded-full` / `.ae-pill`): ALL action buttons, search capsules, billing toggles, filter chips, announcement strips, and status pills.
  - `24px` (`rounded-[24px]` / `--ae-radius-lg`): Bento cards, pricing tiers, filter sidebar rails, workspace stage frames, dialogs, and empty states.
  - `16px` (`rounded-[16px]` / `rounded-2xl` / `--radius`): Embedded workspace sub-panes, surface selector tiles, prompt bubbles, and media thumbnails.
  - `8px` (`rounded-lg` / `--ae-radius-sm`): Inline code chips, keyboard shortcuts (`⌘K`), and compact inputs inside toolbars.
  - **Forbidden**: Tailwind `rounded-3xl` (use exact `rounded-[24px]` or `rounded-full`).
- **Elevation Hierarchy (Weightless Optical Depth)**:
  1. **Base Page Canvas**: `bg-[var(--background)]`
  2. **Resting Bento Card**: `.ae-card` (`border border-[var(--border)] shadow-[var(--ae-shadow-card)]` → `0 2px 8px 0 rgba(18, 19, 23, 0.04)`)
  3. **Hover / Active Surface / Featured Tier**: `shadow-[var(--ae-shadow-float)]` (`0 14px 36px -4px rgba(0, 0, 0, 0.14), 0 4px 12px -2px rgba(0, 0, 0, 0.06)`) + optional `.ae-sky-wash` radial atmospheric tint + `border-[var(--accent)]/50`
  4. **Embedded Code / CLI Stage**: `bg-[var(--ae-terminal-bg)] text-[var(--ae-terminal-fg)] border border-[var(--ae-terminal-border)]`
- **Z-Index Scale**:
  - `z-0`: `<OrbitalParticleCanvas />` procedural hero/auth backdrop
  - `z-10`: Foreground hero copy, cards, and interactive workspaces
  - `z-20`: Sticky AppShell topbar (`h-16`)
  - `z-30`: Sticky frosted marketing header & announcement strip
  - `z-40`: Dropdown menus, floating quick-actions, and popovers
  - `z-50`: Modal dialogs, mobile drawer, `⌘K` command palette, and toast stack
  - `z-[100]`: Keyboard skip-to-content link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Pill Buttons (`.ae-pill` — `9999px`)
- **Primary Obsidian / Inverse Pill**: `ae-pill inline-flex items-center justify-center gap-2 bg-[var(--primary)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer`
- **Secondary Outlined Pill**: `ae-pill inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer`
- **Tonal Slate Pill**: `ae-pill inline-flex items-center justify-center gap-2 bg-[var(--secondary)] px-4 py-2 text-[13px] font-medium text-[var(--foreground)] hover:bg-[var(--muted)] cursor-pointer`
- **Frontier Accent Pill**: `ae-pill inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-[13.5px] font-medium text-[var(--accent-foreground)] hover:opacity-90 cursor-pointer`
- **Destructive Pill**: `ae-pill inline-flex items-center justify-center gap-2 bg-[var(--destructive)] px-4 py-2 text-[13px] font-medium text-[var(--destructive-foreground)] hover:opacity-90 cursor-pointer`

### Cards & Surface Containers (`24px` / `16px`)
- **Standard Bento Card**: `ae-card p-6` (`bg-[var(--card)] border border-[var(--border)] rounded-[24px] shadow-[var(--ae-shadow-card)]`)
- **Featured Luminous Tier Card**: `ae-sky-wash rounded-[24px] border border-[var(--accent)]/50 bg-[var(--background)] p-6 shadow-[var(--ae-shadow-float)]`
- **Embedded Sub-Pane**: `rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-4`
- **Inline Code Chip**: `ae-mono rounded-lg bg-[var(--secondary)] px-1.5 py-0.5 text-[12px] text-[var(--accent)]`

### Inputs & Status Badges
- **Search Capsule**: `w-full rounded-full border border-[var(--border)] bg-[var(--card)] py-2.5 pl-11 pr-4 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Standard Form Input**: `w-full rounded-[16px] border border-[var(--input)] bg-[var(--background)] px-4 py-2.5 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Tonal Info Badge**: `inline-flex items-center gap-1.5 rounded-full bg-[var(--ae-badge-bg)] px-3 py-1 text-[11.5px] font-medium text-[var(--ae-badge-fg)]`
- **Verified Telemetry Pill**: `ae-mono inline-flex items-center gap-1.5 rounded-full bg-[var(--ae-success-wash)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--foreground)]` with `h-1.5 w-1.5 rounded-full bg-[var(--highlight)]`

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-3xl`, `font-extrabold`, or `font-black`; Aether enforces exact `rounded-[24px]` / `rounded-[16px]` / `rounded-full` geometry and calm `400–500` display weights.
- **NEVER** substitute generic blurred neon-purple gradients (`from-indigo-500 to-pink-500`, `from-purple-500`) for Aether's procedural `<OrbitalParticleCanvas />`.
- **NEVER** use generic `bg-slate-900` / `bg-zinc-950` dark modes; Aether dark mode is strictly obsidian `#121317` / `#0e0f12` / `#18191d` via semantic CSS custom properties.
- **NEVER** omit `ae-mono` (`tabular-nums`) on execution durations, pricing numbers, quota refreshes, version badges, or facet counts.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, templates, or fixtures.
