# DESIGN.md — Modelhub — Open ML Registry Design System (v2.2.0)

## 1. Visual Thesis & Developer-Dense Registry Architecture

**Modelhub — Open ML Registry** treats machine learning infrastructure as a high-signal developer instrument first and a marketing showcase second. Rather than burying model checkpoints under soft pastel gradients, Modelhub grounds catalog browsing, dataset inspection, local CLI pulls, and live inference testing on a crisp pure-white `#ffffff` sheet, structured by cool `#f7f8fa` card headers, `1px` `#e5e7eb` hairlines, authoritative jet `#111827` action pills, disciplined warm amber `#d97706` hub accents, and ubiquitous `IBM Plex Mono` repository identifiers.

- **Default Light Mode (`:root`, `[data-theme="light"]`, `.light`)**: Pure white `#ffffff` canvas with `#f7f8fa` header strips and filter sidebars, `#f1f3f6` CLI snippet wells, `#e5e7eb` `1px` structural hairlines, `#111827` primary ink (`17.74:1 AAA`), `#4b5563` secondary metrics (`7.56:1 AAA`), jet `#111827` black action pills (`#ffffff` label), and warm amber `#d97706` accents paired strictly with `#111827` dark ink (`5.57:1 AA`) or `#92400e` amber label ink on `#fffbeb` washes (`6.84:1 AA`).
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Deep graphite `#0c0e12` canvas stepping cleanly to `#141820` elevated repo cards and `#1a202b` raised popovers, `#f3f4f6` primary ink (`17.55:1 AAA`), `#9ca3af` metadata (`7.00:1 AAA` on surface), crisp `#f3f4f6` inverted action pills (`#0c0e12` ink), and luminous warm amber `#f59e0b` (`8.99:1 AAA` with `#0c0e12` ink).
- **Compact Rounded Geometry (`0.375rem` Base)**: Dense repo rows, secondary buttons, filter chips, and inputs sit at `6px` (`0.375rem`); keyboard keycaps and SHA digest chips tighten to `4px` (`0.25rem`); inference playgrounds and terminal cards step to `8px` (`0.5rem`); dark hero and compute anchor panels step to `12px` (`0.75rem`); primary CTA buttons and inline CLI pull snippets use `9999px` full pills.

---

## 2. Empirical Palette Matrix & WCAG 2.2 Contrast Audit

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light` — Default)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--mh-bg` | `#ffffff` | Pure white catalog & model page canvas | `--foreground` `#111827` (**17.74:1 AAA**) |
| `--surface` / `--app-bg` | `--mh-surface` | `#f7f8fa` | Repo card headers, filter rail, secondary band | `--foreground` `#111827` (**16.69:1 AAA**), `--muted-foreground` `#4b5563` (**7.11:1 AAA**) |
| `--muted` | `--mh-surface-raised` | `#f1f3f6` | CLI pull snippet pill, `<kbd>` chips, recessed wells | `--foreground` `#111827` (**15.96:1 AAA**) |
| `--card` / `--popover` | `--mh-bg` | `#ffffff` | Repo rows, inference panel, command palette | `--foreground` `#111827` (**17.74:1 AAA**) |
| `--foreground` | `--mh-ink` | `#111827` | Headings, nav links, `IBM Plex Mono` repo slugs | On `#ffffff` (**17.74:1 AAA**), on `#f7f8fa` (**16.69:1 AAA**) |
| `--mh-ink-secondary` | `--mh-ink-secondary` | `#374151` | Model card prose, tag chips, pagination labels | On `#ffffff` (**10.31:1 AAA**) |
| `--muted-foreground` | `--mh-muted` | `#4b5563` | Download counts, timestamps, inactive tabs | On `#ffffff` (**7.56:1 AAA**), on `#f7f8fa` (**7.11:1 AAA**) |
| `--mh-faint` | `--mh-faint` | `#6b7280` | Search placeholder, subtle SHA prefixes | On `#ffffff` (**4.83:1 AA**) |
| `--primary` / `--highlight` | `--mh-action` | `#111827` | Jet black primary pills (`Pull`, `Use Model`, `Sign Up`) | `--primary-foreground` `#ffffff` (**17.74:1 AAA**) |
| `--accent` | `--mh-amber` | `#d97706` | Active tab rail, focus ring, solid amber hub CTA | `--accent-foreground` `#111827` (**5.57:1 AA** — NEVER white); non-text on `#ffffff` (**3.19:1 AA**) |
| `--mh-amber-ink` | `--mh-amber-ink` | `#92400e` | Small amber tag text on `#fffbeb` (`--accent-wash`) | On `#fffbeb` (**6.84:1 AA**), on `#ffffff` (**7.09:1 AAA**) |
| `--mh-blue` | `--mh-blue` | `#1d4ed8` | Dataset catalog pills, storage links, docs anchors | On `#ffffff` (**6.70:1 AA**), on `#eff6ff` (**6.16:1 AA**) |
| `--success` | `--mh-emerald` | `#047857` | Verified checksums, online endpoints, eval pass | On `#ffffff` (**5.48:1 AA**), on `#ecfdf5` (**5.21:1 AA**) |
| `--mh-violet` | `--mh-violet` | `#6d28d9` | Compute hardware tags & runtime accelerator pills | On `#ffffff` (**7.10:1 AAA**), on `#f5f3ff` (**6.48:1 AA**) |
| `--destructive` | `--mh-rose` | `#be123c` | Gated repository notice, integrity error, delete CTA | `--destructive-foreground` `#ffffff` (**6.29:1 AA**) |
| `--mh-night` | `--mh-night` | `#0b0f19` | Single inverted hero card / enterprise compute panel | `--mh-night-ink` `#f3f4f6` (**17.40:1 AAA**), `--mh-night-muted` `#9ca3af` (**7.54:1 AAA**) |
| `--border` | `--mh-border` | `#e5e7eb` | Crisp `1px` repo card outlines & table dividers | Elevates to `--mh-border-strong` (`#d1d5db`) on hover/focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--mh-bg` | `#0c0e12` | Deep graphite primary dark canvas | `--foreground` `#f3f4f6` (**17.55:1 AAA**) |
| `--surface` / `--card` | `--mh-surface` | `#141820` | Elevated repo cards, headers, inference sandbox | `--foreground` `#f3f4f6` (**16.15:1 AAA**), `--muted-foreground` `#9ca3af` (**7.00:1 AAA**) |
| `--popover` / `--muted` | `--mh-surface-raised` | `#1a202b` | `⌘K` palette, CLI snippet pill, filter input well | `--foreground` `#f3f4f6` (**14.77:1 AAA**) |
| `--foreground` | `--mh-ink` | `#f3f4f6` | Headlines, repo slugs, active tab labels | On `#0c0e12` (**17.55:1 AAA**), on `#141820` (**16.15:1 AAA**) |
| `--mh-ink-secondary` | `--mh-ink-secondary` | `#d1d5db` | Dark mode model card copy & parameter docs | On `#141820` (**12.06:1 AAA**) |
| `--muted-foreground` | `--mh-muted` | `#9ca3af` | Downloads, updated timestamps, inactive tabs | On `#0c0e12` (**7.61:1 AAA**), on `#141820` (**7.00:1 AAA**) |
| `--primary` / `--highlight` | `--mh-action` | `#f3f4f6` | Crisp inverted light action pills on dark canvas | `--primary-foreground` `#0c0e12` (**17.55:1 AAA**) |
| `--accent` | `--mh-amber` | `#f59e0b` | Luminous warm amber tags, active tab rail, focus ring | `--accent-foreground` `#0c0e12` (**8.99:1 AAA**); on `#141820` (**8.28:1 AAA**) |
| `--mh-blue` | `--mh-blue` | `#60a5fa` | Dark dataset pills & documentation links | On `#141820` (**6.99:1 AA**) |
| `--success` | `--mh-emerald` | `#34d399` | Dark verified checksum & endpoint online status | On `#141820` (**9.25:1 AAA**) |
| `--mh-violet` | `--mh-violet` | `#a78bfa` | Dark hardware tier & accelerator runtime label | On `#141820` (**6.53:1 AA**) |
| `--destructive` | `--mh-rose` | `#f43f5e` | Dark destructive CTA & gated repo warning | `--destructive-foreground` `#0c0e12` (**5.26:1 AA**); `--mh-rose` `#fb7185` on `#141820` (**6.61:1 AA**) |
| `--border` | `--mh-border` | `rgba(255, 255, 255, 0.10)` | Dark crisp `1px` structural hairline | Elevates to `--mh-border-strong` (`0.18`) on hover/focus |

---

## 3. Typography Scale & Copy-Paste Recipes

Load `Inter` (`--font-sans`, `--font-display`) and `IBM_Plex_Mono` (`--font-mono`) via `next/font/google`. Keep UI headings crisp and structured while giving **every copyable technical artifact** — repository slugs, SHA-256 digests, quantization identifiers, CLI commands, GPU memory tables, and numeric telemetry — exclusively to `IBM Plex Mono`.

| Role | Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `32px` (`2rem`) → `48px` (`3rem`) | `700` | `-0.03em` / `1.06` | `font-sans text-[32px] sm:text-[48px] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `24px` (`1.5rem`) → `30px` (`1.875rem`) | `700` | `-0.025em` / `1.2` | `font-sans text-[24px] sm:text-[30px] font-bold tracking-[-0.025em] leading-[1.2] text-[var(--foreground)]` |
| **Panel Title H3** | `Inter` | `18px` (`1.125rem`) → `20px` (`1.25rem`) | `600` | `-0.015em` / `1.35` | `font-sans text-[18px] sm:text-[20px] font-semibold tracking-[-0.015em] leading-[1.35] text-[var(--foreground)]` |
| **Repo Title (Detail)** | `IBM Plex Mono` | `18px` (`1.125rem`) → `20px` (`1.25rem`) | `600` | `-0.01em` / `1.4` | `font-mono text-[18px] sm:text-[20px] font-semibold tracking-[-0.01em] leading-[1.4] text-[var(--foreground)]` |
| **Repo Slug (Row)** | `IBM Plex Mono` | `14px` (`0.875rem`) → `15px` (`0.9375rem`) | `500` | `0em` / `1.45` | `font-mono text-[14px] sm:text-[15px] font-medium leading-[1.45] text-[var(--foreground)]` |
| **Body & Docs Prose** | `Inter` | `14px` (`0.875rem`) → `16px` (`1rem`) | `400` | `0em` / `1.55` | `text-[14px] sm:text-[16px] leading-[1.55] text-[var(--mh-ink-secondary)]` |
| **CLI Snippet / Code** | `IBM Plex Mono` | `12.5px` (`0.78125rem`) → `13.5px` (`0.84375rem`) | `400`–`500` | `0em` / `1.5` | `font-mono text-[13px] leading-[1.5] tabular-nums text-[var(--foreground)]` |
| **KPI / Counter** | `IBM Plex Mono` | `22px` (`1.375rem`) → `26px` (`1.625rem`) | `600` | `-0.02em` / `1.15` | `font-mono text-[22px] sm:text-[26px] font-semibold tabular-nums tracking-[-0.02em] text-[var(--foreground)]` |
| **Micro Tag / SHA / Kbd** | `IBM Plex Mono` | `11px` (`0.6875rem`) → `12px` (`0.75rem`) | `500`–`600` | `+0.03em` / `1.3` | `font-mono text-[11px] font-medium tabular-nums tracking-[0.03em]` |

---

## 4. Surface, Border, Spacing & Shadow Grammar

### Spacing & Container Cadence
- **Base Unit**: `4px` (`0.25rem`) scaling cleanly across `8px` (`sm` card gaps), `12px` (`md` chip clusters), `16px` (`lg` card insets), `24px` (`xl` split gutters), `32px` (`xxl` pricing cards), and `64px` (`section` landing band rhythm).
- **Catalog Container**: `max-w-[1280px] mx-auto px-4 sm:px-6` with a `260px` collapsible filter sidebar (`--surface`) beside the primary repository list (`1fr`).
- **Model Detail Split**: Full-width `#f7f8fa` repo header band (`--mh-header-sheen`) above a 12-column grid pairing the 7-column Model Card / README with the 5-column live `<InferenceSandboxPanel />` and metadata rail.

### Shadow Formulas
| Level | Token | Light Value | Dark Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Level 0 — Hairline** | `1px solid var(--border)` | `#e5e7eb` | `rgba(255, 255, 255, 0.10)` | Tables, filter chips, tab rails, flat docs sections |
| **Level 1 — Card Lift** | `--mh-shadow-card` | `0 1px 2px rgba(17, 24, 39, 0.05)` | `0 1px 0 rgba(255,255,255,0.04) inset, 0 4px 12px rgba(0,0,0,0.35)` | Repository rows, metric tiles, storage cards |
| **Level 2 — Elevated** | `--mh-shadow-elevated` | `0 4px 12px rgba(17,24,39,0.07), 0 1px 2px rgba(17,24,39,0.05)` | `0 10px 28px rgba(0,0,0,0.48), 0 0 0 1px rgba(255,255,255,0.08)` | Hovered model cards, active inference trays |
| **Level 3 — Palette** | `--mh-shadow-palette` | `0 20px 48px rgba(17,24,39,0.16), 0 0 0 1px rgba(17,24,39,0.08)` | `0 24px 60px rgba(0,0,0,0.68), 0 0 0 1px rgba(255,255,255,0.12)` | `⌘K` command palette, mobile filter drawer, dropdowns |
| **Inset — Filter Well** | `--mh-shadow-inset` | `inset 0 1px 2px rgba(17, 24, 39, 0.05)` | `inset 0 1px 2px rgba(0, 0, 0, 0.45)` | Search trigger input, CLI filter box |

---

## 5. Card & Container Archetypes

1. **Dense Repository Row (`ModelCardTable.tsx`)**: `60px–72px` compact `.mh-card` pairing `IBM Plex Mono` `org/model-name` slug, verified checksum badge, task + quantization chips (`Text Generation`, `Q4_K_M`, `7.2B`), truncated `sha256:` digest, `tabular-nums` download/like counters, and a one-click `Copy pull` tool button.
2. **Inline CLI Pull Pill (`InferenceSandboxPanel.tsx`)**: Full-pill (`--radius-pill`) or `8px` well in `var(--muted)` with `1px solid var(--border)` housing `$ modelhub pull northstar/kestrel-7b-instruct:q4_k_m` in `IBM Plex Mono` alongside an accessible copy button displaying `.mh-terminal-fade` feedback.
3. **Live Inference Playground Pane (`InferenceSandboxPanel.tsx`)**: `.mh-card` capped with a `#f7f8fa` `.mh-surface-header` bar (model picker, active quantization badge, `CLI` / `cURL` / `JSON` tab switcher), prompt input, parameter sliders (`Temp`, `Max Tokens`), jet-black `Run Inference` pill, and live monospace token output with `tok/s` / `TTFT` / `VRAM` telemetry.
4. **Deep-Night Enterprise Anchor Panel**: One restrained inverted `--mh-night` (`#0b0f19`) `12px`-radius panel per marketing route for private weight registries, air-gapped runner nodes, or featured hero showcase — breaking the pure-white sheet intentionally once without overwhelming the page.
5. **Hardware & Evaluation Spec Table**: Full-width hairline grid with `11px` uppercase `IBM Plex Mono` headers on `--surface`, right-aligned numeric benchmarks (`MMLU`, `GSM8K`, `VRAM`, `$/hr`) in `tabular-nums`, and tinted `<StatusBadge />` availability markers.

---

## 6. Do & Don't Guardrails

### Do
- Keep the default canvas pure white (`#ffffff`) and reserve `#f7f8fa` strictly for card headers, filter sidebars, and quiet recessed wells so repository metadata scans cleanly.
- Use jet `#111827` pills (`var(--primary)`) for primary actions and reserve warm amber (`var(--accent)`) for hub taxonomy badges, active tab underlines, focus rings, and focal highlights.
- Always pair solid amber (`#d97706` / `#f59e0b`) with dark ink (`var(--accent-foreground)`) and use `#92400e` (`--mh-amber-ink`) on `#fffbeb` amber washes.
- Format every model slug, SHA digest, quantization format, parameter count, download total, and CLI snippet in `IBM Plex Mono` with `tabular-nums`.

### Don't
- Never put white text on `#d97706` or `#f59e0b` amber backgrounds.
- Never hardcode `#hex` values or static palette classes (`bg-indigo-600`, `bg-purple-600`) inside reusable TSX templates.
- Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop neon gradients to registry cards or buttons.
- Never bury model cards behind bloated hero banners or omit copyable CLI pull commands on detail views.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Modelhub — Open ML Registry** full-pill actions paired with `var(--radius)` (`0.375rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#d97706` | `#f59e0b` | Primary series & lead KPI trend |
| `--chart-2` | `#1d4ed8` | `#60a5fa` | Secondary comparison series |
| `--chart-3` | `#047857` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#6d28d9` | `#a78bfa` | Warning / threshold / delta series |
| `--chart-5` | `#be123c` | `#fb7185` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 24, 39, 0.08)` | `rgba(255, 255, 255, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#4b5563` | `#9ca3af` | Tabular tick labels & legend captions |
