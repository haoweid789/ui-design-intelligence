# DESIGN.md — Monolith Stark Cloud Visual System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Monolith — Stark Cloud** is an architectural monochrome design language engineered for cloud deployment platforms, CI/CD pipelines, edge observability consoles, and technical developer documentation.

- **Stark Neutral Duality**: Light mode rests on an ultra-clean `#fafafa` page canvas (`--background`) with crisp `#ffffff` structural modules (`--card`), `1px solid #eaeaea` hairlines (`--border`), and razor-sharp `#171717` / `#000000` ink (`--foreground` / `--primary`). Dark mode inverts cleanly onto a pure `#000000` ground with `#0a0a0a` modules, `#262626` hairlines, and `#ededed` / `#ffffff` ink—never muddy navy or slate grays.
- **Orthogonal Gridlines Over Drop Shadows**: Hierarchy is established through connected `1px` blueprint partitions, `+` corner crosshairs, and `-45deg` diagonal hatched spacer bands (`.mo-hatched-band`), keeping elevation flat, disciplined, and legible at dense telemetry scale.
- **Chromatic Restraint**: Color enters the canvas strictly as high-signal operational telemetry—Edge Blue (`#0070f3` / `#3291ff`) for focus and links, Ready Cyan (`#50e3c2`) for healthy deployments, Building Amber (`#f5a623`) for active jobs, and Error Red (`#ee0000` / `#ff4545`) for failed builds or destructive confirmation.
- **Typographic Tension**: Weight `400` tightly tracked `Geist` display headlines (`-0.055em`) contrast with tabular `Geist Mono` commit SHAs, edge region tags (`iad1`, `fra1`), and streaming build logs.

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA Contrast Pairings

### Light Mode (`:root`, `[data-theme="light"]`, `.light`)

| Role | Semantic Token | Brand Alias | Value | Approved Foreground & WCAG Contrast |
| :--- | :--- | :--- | :--- | :--- |
| **Page Ground** | `--background` | `--mo-bg` | `#fafafa` | `#171717` (`17.2:1` AAA), `#666666` (`5.5:1` AA) |
| **Card / Panel Surface** | `--card`, `--surface` | `--mo-surface` | `#ffffff` | `#171717` (`18.1:1` AAA), `#666666` (`5.74:1` AA) |
| **Subtle Surface / Hover** | `--surface-subtle`, `--muted` | `--mo-surface-subtle` | `#f5f5f5` | `#171717` (`16.5:1` AAA), `#666666` (`5.26:1` AA) |
| **Primary Ink** | `--foreground` | `--mo-ink` | `#171717` | Used on `#fafafa` / `#ffffff` / `#f5f5f5` |
| **Primary Solid CTA** | `--primary` | `--mo-ink-strong` | `#000000` | `--primary-foreground` `#ffffff` (`21.0:1` AAA) |
| **Muted Metadata Ink** | `--muted-foreground` | `--mo-ink-muted` | `#666666` | Passes AA (`>= 4.5:1`) on `#ffffff`, `#fafafa`, `#f5f5f5` |
| **Faint Hint Ink** | `--mo-ink-faint` | `--mo-ink-faint` | `#888888` | Large icons, separators, and decorative metadata only |
| **Hairline Border** | `--border` | `--mo-border` | `#eaeaea` | Universal `1px` grid rails, table dividers, and card frames |
| **Elevated Border / Input** | `--border-strong`, `--input` | `--mo-border-strong` | `rgba(0, 0, 0, 0.14)` | Card hover state and resting input outlines |
| **Edge Blue Accent** | `--accent`, `--ring`, `--focus-ring` | `--mo-blue` (`#0072f5`) | `#0070f3` | `--accent-foreground` `#ffffff` (`4.52:1` AA) |
| **Ready Mint / Cyan** | `--success`, `--chart-3` | `--mo-cyan` | `#50e3c2` | Indicator dot + `--success-foreground` `#0a5c47` (`7.9:1` AAA) on light |
| **Building Amber** | `--warning`, `--chart-4` | `--mo-amber` | `#f5a623` | Indicator dot + `--status-building-foreground` `#9a6300` (`4.8:1` AA) on light tint |
| **Error / Destructive Red** | `--destructive`, `--chart-5` | `--mo-error` | `#ee0000` | `#ffffff` solid (`4.53:1` AA) or `#ee0000` text on `--status-error-bg` |
| **Terminal Log Surface** | `--terminal-bg` / `--terminal-header` | — | `#111111` / `#171717` | `--terminal-foreground` `#ededed` (`16.3:1` AAA) |

### Dark Mode (`[data-theme="dark"]`, `.dark`)

| Role | Semantic Token | Value | Approved Foreground & WCAG Contrast |
| :--- | :--- | :--- | :--- |
| **Dark Page Ground** | `--background` | `#000000` | `#ededed` (`18.1:1` AAA), `#a1a1a1` (`8.1:1` AAA) |
| **Dark Card / Popover** | `--card`, `--surface`, `--popover` | `#0a0a0a` | `#ededed` (`17.3:1` AAA), `#a1a1a1` (`7.7:1` AAA) |
| **Dark Subtle Surface** | `--surface-subtle`, `--secondary`, `--muted` | `#111111` | `#ededed` (`16.3:1` AAA), `#a1a1a1` (`7.3:1` AAA) |
| **Dark Primary CTA** | `--primary` / `--primary-foreground` | `#ffffff` / `#000000` | `21.0:1` AAA inverted crisp pill & console primary action |
| **Dark Hairline Border** | `--border` / `--border-strong` | `#262626` / `rgba(255,255,255,0.2)` | Crisp dark blueprint rails without glowing halos |
| **Dark Edge Blue Focus** | `--accent`, `--ring`, `--focus-ring`, `--chart-2` | `#3291ff` | `6.1:1` AA on `#000000` / `#0a0a0a` |
| **Dark Error Red** | `--destructive`, `--chart-5` | `#ff4545` | `5.8:1` AA on `#000000` / `#0a0a0a` |
| **Dark Ready / Building** | `--chart-3` / `--chart-4` | `#50e3c2` / `#f5a623` | `13.4:1` AAA and `10.5:1` AAA on `#0a0a0a` |

> **Dual-Theme Binding Rule**: Always bind surfaces, text, and borders to semantic variables (`bg-[var(--background)]`, `bg-[var(--card)]`, `text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `border-[var(--border)]`) without redundant hex fallbacks inside `var(...)`. Toggling `.dark` / `data-theme="dark"` or `.light` / `data-theme="light"` then works automatically across every route.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) via `next/font/google`. Never use heavy `800`/`900` weights for headings.

| Role | Font Family | Size (Mobile -> Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Geist` | `40px` -> `48px` -> `64px` | `400` | `-0.055em` / `1.04` | `text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.04] tracking-[-0.055em] text-[var(--foreground)]` |
| **Section H2** | `Geist` | `28px` -> `40px` | `500` | `-0.035em` / `1.12` | `text-[28px] sm:text-[40px] font-medium leading-[1.12] tracking-[-0.035em] text-[var(--foreground)]` |
| **Console Page H1** | `Geist` | `22px` -> `28px` | `500` | `-0.025em` / `1.2` | `text-[22px] sm:text-[28px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--foreground)]` |
| **Card / Panel H3** | `Geist` | `15px` -> `17px` | `500` | `-0.015em` / `1.35` | `text-[15px] sm:text-[17px] font-medium leading-[1.35] tracking-[-0.015em] text-[var(--foreground)]` |
| **Body Lead** | `Geist` | `15px` -> `16px` | `400` | `-0.005em` / `1.6` | `text-[15px] sm:text-base leading-relaxed text-[var(--muted-foreground)]` |
| **Body Compact** | `Geist` | `13px` -> `14px` | `400` | `0em` / `1.55` | `text-[13px] sm:text-sm leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Metric Figure** | `Geist Mono` | `24px` -> `32px` | `500` | `-0.04em` / `1.1` | `font-mono text-2xl sm:text-[32px] font-medium tabular-nums tracking-[-0.04em] text-[var(--foreground)]` |
| **Commit SHA / Region** | `Geist Mono` | `11.5px` -> `12px` | `500` | `0em` / `1.4` | `font-mono text-xs tabular-nums text-[var(--foreground)]` |
| **Build Log Line** | `Geist Mono` | `11px` -> `12px` | `400` | `0em` / `1.65` | `font-mono text-[11px] leading-relaxed tabular-nums text-[var(--terminal-foreground)]` |
| **Micro Group Label** | `Geist Mono` | `10px` -> `11px` | `500` | `+0.10em` / `1.2` | `font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Blueprint Container**: `mx-auto max-w-[1200px] border-x border-[var(--border)]` with 4-column desktop / 2-column mobile vertical hairlines and corner `<Plus />` crosshair markers.
- **Console Workspace Container**: `mx-auto max-w-[1400px] px-4 sm:px-6` (or `max-w-[1200px]` for compact project detail views via `DeploymentShell`).
- **Connected Bento Gridlines**: Prefer hairline dividers (`grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border border-[var(--border)] bg-[var(--card)]`) over floating separated boxes.
- **Signature Hatched Band**: Separate major landing bands with `<div aria-hidden="true" className="mo-hatched-band h-6 border-y border-[var(--border)]" />`.
- **Radius Discipline**:
  - `0px` (`rounded-none`): Flush blueprint partitions and full-bleed grid sections.
  - `6px` (`0.375rem` / `rounded-[6px]` / `var(--radius)`): Default console buttons, form inputs, filter chips, env rows, command palette options.
  - `8px` (`0.5rem` / `rounded-[8px]` / `var(--radius-card)`): Console cards, build log terminals, deployment tables, modal & command palette panels.
  - `9999px` (`rounded-full`): Marketing hero CTAs (`Deploy now`, `Talk to sales`) and compact status pills (`DeployStatusPill`).
- **Elevation Scale**:
  - Level 0 (Flat): `border border-[var(--border)] bg-[var(--card)]` — default for tables, bento cells, settings sections.
  - Level 1 (Hover Hairline): `border-[var(--border-strong)] shadow-[var(--shadow-card)]` — interactive project cards.
  - Level 2 (Overlay): `border border-[var(--border)] bg-[var(--popover)] shadow-[var(--shadow-modal)]` — modals, drawers, and `Cmd+K` palette.
- **Z-Index Scale**:
  - `z-0`: Blueprint background grid rails and diagonal hatched bands.
  - `z-10`: Foreground section copy, hero CTAs, and interactive bento cells.
  - `z-20`: Sticky console header (`h-14`) and secondary tab navigation bar.
  - `z-30`: Sticky table headers and floating mobile drawer backdrop.
  - `z-40`: Slide-over detail drawers and notification banners.
  - `z-50`: Modals, `CommandPalette` (`Cmd+K`), skip link focus target, and bottom-right toast stack.

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons (100% Semantic CSS Variables)
- **Marketing Primary Pill**:
  `inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs font-medium text-[var(--primary-foreground)] transition-transform hover:opacity-90 active:scale-[0.98]`
- **Marketing Secondary Pill**:
  `inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-2.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]`
- **Console Primary Action (`6px`)**:
  `inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[var(--primary)] px-3.5 text-xs font-medium text-[var(--primary-foreground)] transition-transform hover:opacity-90 active:scale-[0.98]`
- **Console Secondary Outline (`6px`)**:
  `inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-3.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]`
- **Destructive Action (`6px`)**:
  `inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] bg-[var(--destructive)] px-3.5 text-xs font-medium text-[var(--destructive-foreground)] transition-opacity hover:opacity-90`

### Cards, Inputs & Badges
- **Architectural Console Card**:
  `rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]`
- **Console Input**:
  `h-9 w-full rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Monospace Identifier Badge**:
  `inline-flex items-center rounded-[6px] border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]`
- **Ready / Building / Error Status Pill**: Use drop-in `<DeployStatusPill status="ready" | "building" | "error" />`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** apply `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or `shadow-2xl` to cards, inputs, or console containers—use `6px`–`8px` corners and `var(--border)` hairlines.
- **NEVER** use decorative purple/violet/indigo gradients (`bg-gradient-to-r from-indigo-500`) or blurred rainbow glows on `#fafafa` or `#000000` surfaces.
- **NEVER** set hero display headings to `font-bold` (`700`) or `font-extrabold` (`800`); keep Monolith architectural weight `400`–`500` with tight negative tracking.
- **NEVER** convey build or deployment status by dot color alone; pair every colored dot with a readable text label (`Ready`, `Building`, `Error`).
- **NEVER** omit `font-mono tabular-nums` on commit hashes, durations, timestamps, region tags, or KPI telemetry numbers.
