# DESIGN.md — Meridian — Enterprise Ops Visual Architecture (v2.2.0)

**Meridian — Enterprise Ops** is a stark dark-first industrial intelligence and operational telemetry design system engineered for supply-chain ontology graphs, real-time OLAP query consoles, distributed infrastructure dashboards, and incident response queues. It pairs stepped carbon surfaces (`#0b0d10` → `#13171d` → `#1a2029`) and `2px` precision corners with decimal-indexed `IBM Plex Mono` eyebrows (`/0.1`, `/0.2`, `/0.3`), tightly tracked `Inter` display typography, rationed Signal Amber (`#f5b700`) priority voltage, and Ice Telemetry Blue (`#4da6ff`) link telemetry.

---

## 1. Empirical Palette Matrix (Dark Default + Daylight Light Mode)

Every foreground/background pair is mathematically verified against WCAG 2.2 AA (`>= 4.5:1` body, `>= 3.0:1` UI graphics and large display).

### Dark Mode (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Role | Token | Value | Contrast Pair | WCAG Ratio |
| :--- | :--- | :--- | :--- | :--- |
| **Carbon Ground** | `--background` / `--mr-bg` | `#0b0d10` | `#eef2f6` on `#0b0d10` | `17.30:1` (AAA) |
| **Console Backdrop** | `--app-bg` / `--mr-app-bg` | `#080a0d` | `#eef2f6` on `#080a0d` | `17.85:1` (AAA) |
| **Instrument Surface** | `--surface` / `--card` | `#13171d` | `#eef2f6` on `#13171d` | `15.98:1` (AAA) |
| **Elevated Panel / Popover** | `--popover` / `--secondary` | `#1a2029` | `#eef2f6` on `#1a2029` | `14.55:1` (AAA) |
| **Primary Ink** | `--foreground` / `--mr-ink` | `#eef2f6` | `#eef2f6` on `#13171d` | `15.98:1` (AAA) |
| **Muted Metadata** | `--muted-foreground` / `--mr-muted` | `#8b95a5` | `#8b95a5` on `#0b0d10` / `#13171d` | `6.43:1` / `5.94:1` (AA) |
| **Signal Amber Primary** | `--primary` / `--mr-amber` | `#f5b700` | `#0b0d10` on `#f5b700` | `10.80:1` (AAA) |
| **Signal Amber Stat Ink** | `--mr-amber` | `#f5b700` | `#f5b700` on `#13171d` | `9.98:1` (AAA) |
| **Ice Telemetry Blue** | `--highlight` / `--mr-ice` | `#4da6ff` | `#4da6ff` on `#0b0d10` / `#13171d` | `7.61:1` / `7.03:1` (AAA) |
| **Crimson SEV-1 Alert** | `--destructive` / `--mr-crimson` | `#ef4444` | `#0b0d10` on `#ef4444` / text on `#13171d` | `5.17:1` / `4.78:1` (AA) |
| **Nominal Emerald** | `--success` / `--mr-emerald` | `#22c55e` | `#22c55e` on `#13171d` | `7.89:1` (AAA) |
| **Structural Hairline** | `--border` / `--mr-border` | `rgba(238, 242, 246, 0.12)` | Panel & grid seams | Structural divider |
| **Strong Active Hairline** | `--mr-border-strong` | `rgba(238, 242, 246, 0.22)` | Focused inputs & hover cards | Interactive emphasis |

### Light Mode (Daylight Field & Audit Console — `[data-theme="light"]`, `.light`)

| Role | Token | Value | Contrast Pair | WCAG Ratio |
| :--- | :--- | :--- | :--- | :--- |
| **Industrial Canvas** | `--background` / `--mr-bg` | `#f4f6f8` | `#0f1419` on `#f4f6f8` | `17.09:1` (AAA) |
| **Console Backdrop** | `--app-bg` / `--mr-app-bg` | `#ebeef2` | `#0f1419` on `#ebeef2` | `15.88:1` (AAA) |
| **Instrument Surface** | `--surface` / `--card` | `#ffffff` | `#0f1419` on `#ffffff` | `18.51:1` (AAA) |
| **Recessed Well / Popover** | `--secondary` / `--muted` | `#eef1f5` | `#0f1419` on `#eef1f5` | `16.34:1` (AAA) |
| **Primary Ink** | `--foreground` / `--mr-ink` | `#0f1419` | `#0f1419` on `#ffffff` | `18.51:1` (AAA) |
| **Muted Metadata** | `--muted-foreground` / `--mr-muted` | `#4b5563` | `#4b5563` on `#f4f6f8` / `#ffffff` | `6.98:1` / `7.56:1` (AAA) |
| **Accessible Amber-Ochre** | `--primary` / `--mr-amber` | `#b45309` | `#ffffff` on `#b45309` / text on `#f4f6f8` | `5.02:1` / `4.64:1` (AA) |
| **Steel Telemetry Blue** | `--highlight` / `--mr-ice` | `#0369a1` | `#0369a1` on `#ffffff` / `#f4f6f8` | `5.93:1` / `5.48:1` (AA) |
| **Crimson Alert** | `--destructive` / `--mr-crimson` | `#b91c1c` | `#ffffff` on `#b91c1c` / text on `#f4f6f8` | `6.47:1` / `5.97:1` (AA) |
| **Nominal Emerald** | `--success` / `--mr-emerald` | `#15803d` | `#15803d` on `#ffffff` | `5.02:1` (AA) |
| **Structural Hairline** | `--border` / `--mr-border` | `rgba(15, 20, 25, 0.14)` | Card & table boundaries | Structural divider |

---

## 2. Typography Scale & Hierarchy

Meridian pairs **Inter** (display, headings, dense UI labels, table text) with **IBM Plex Mono** (decimal section eyebrows, incident IDs, SQL telemetry queries, SLA metrics, shortcut keycaps).

| Tier | Family | Size (`px` / `rem`) | Weight | Line Height | Tracking | Role |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display XL** | `Inter` | `64px` / `4rem` | `600` | `1.04` (`66.5px`) | `-0.04em` | Mission briefing hero H1 (collapses to `40px` on mobile) |
| **Display LG** | `Inter` | `44px` / `2.75rem` | `600` | `1.08` (`47.5px`) | `-0.03em` | Major platform section headers & split-band calls to action |
| **Heading LG** | `Inter` | `32px` / `2rem` | `600` | `1.15` (`36.8px`) | `-0.025em` | Workspace page titles & module openers |
| **Heading MD** | `Inter` | `22px` / `1.375rem` | `600` | `1.25` (`27.5px`) | `-0.015em` | Panel titles, modal headers, documentation H2 |
| **Heading SM** | `Inter` | `16px` / `1rem` | `600` | `1.35` (`21.6px`) | `-0.01em` | Card headers, incident titles, sub-panel labels |
| **KPI Stat** | `IBM Plex Mono` | `32px` / `2rem` | `600` | `1.0` (`32px`) | `-0.03em` | Primary operational metrics (`tabular-nums`, optional `--primary`) |
| **Body Default** | `Inter` | `15px` / `0.9375rem` | `400` | `1.55` (`23.25px`) | `0` | Documentation prose, alert descriptions, briefing paragraphs |
| **UI Control / Row** | `Inter` | `13px` / `0.8125rem` | `500` | `1.4` (`18.2px`) | `0` | Sidebar navigation, incident table cells, buttons, selects |
| **Code / SQL / ID** | `IBM Plex Mono` | `12px` / `0.75rem` | `400`–`500` | `1.5` (`18px`) | `0` | OLAP queries, trace hashes, timestamps, node coordinates (`tabular-nums`) |
| **Eyebrow / Index** | `IBM Plex Mono` | `11px` / `0.6875rem` | `500` | `1.4` (`15.4px`) | `+0.12em` | Uppercase section indices (`/0.1 TELEMETRY`, `/0.2 ONTOLOGY`), column headers |
| **Micro Badge** | `IBM Plex Mono` | `10px` / `0.625rem` | `600` | `1.3` (`13px`) | `+0.08em` | Severity badges (`SEV-1`, `NOMINAL`), keyboard hints (`⌘K`, `ESC`) |

### Typographic Rules
- Negative tracking scales proportionally with headline size (`-0.04em` at `64px`, `-0.025em` at `32px`). Never apply negative tracking to `IBM Plex Mono` uppercase eyebrows.
- Every numerical metric, counter, latency (`14.2 ms`), ingestion rate (`1.42M/s`), and incident code (`INC-4821`) MUST include `tabular-nums` so live updates cause zero column jitter.
- Section eyebrows carry decimal index prefixes (`/0.1`, `/0.2`, `/0.3`) to give operational consoles a structured, auditable briefing cadence.

---

## 3. Surface, Border & Elevation Grammar

Meridian rejects blurred soft shadows in favor of **stepped carbon polarity** and **1px structural hairlines**.

| Level | Surface Token | Border / Shadow Formula | Typical Use |
| :--- | :--- | :--- | :--- |
| **Level 0 — Ground** | `var(--app-bg)` (`#080a0d`) / `var(--background)` (`#0b0d10`) | None (`0px` elevation) | Console shell backdrop and full-bleed page canvas |
| **Level 1 — Instrument Panel** | `var(--surface)` (`#13171d` dark / `#ffffff` light) | `1px solid var(--border)` + `--mr-shadow-panel` (`0 1px 0 rgba(238,242,246,0.05) inset, 0 8px 24px rgba(0,0,0,0.45)`) | KPI cards, incident tables, SQL panels, filter toolbars |
| **Level 2 — Focused Module** | `var(--surface)` + `.mr-corner-ticks` | `1px solid var(--mr-border-strong)` + `12px × 1.5px` amber L-ticks at all four corners | Ontology graph canvas, active alert inspector, featured tier |
| **Level 3 — Elevated Overlay** | `var(--popover)` (`#1a2029` dark / `#ffffff` light) | `1px solid var(--mr-border-strong)` + `--mr-shadow-drawer` (`0 16px 48px rgba(0,0,0,0.68)`) | `⌘K` command palette, slide-over drawers, dropdown menus |
| **Level 4 — High-Voltage Band** | `var(--primary)` (`#f5b700` dark / `#b45309` light) | None (`0px` seam in split bands) | Primary CTA buttons and closing 50/50 split polarity band |

### Corner Geometry Scale (`geometry: "sharp"`, `maxCornerRadiusRem: 0.25`)
- **`0px` (`rounded-none`)**: Flush grid cell dividers, split CTA bands, docked sidebar rails, full-width header/footer rules.
- **`2px` (`0.125rem`, `var(--radius)` / `var(--radius-btn)` / `var(--radius-pill)`)**: Default bevel for every panel, card, button, input, filter chip, and status badge.
- **`4px` (`0.25rem`, `var(--radius-overlay)`)**: Hard upper bound reserved exclusively for floating `⌘K` dialogs and detached popovers.
- **Exception**: Tiny `6px`–`8px` status beacon dots inside `<StatusBadge>` may use `rounded-full`.

---

## 4. Card & Component Archetypes

1. **Telemetry KPI Instrument Card**: `border border-[var(--border)] bg-[var(--surface)] rounded-[var(--radius)] p-4`. Top row pairs uppercase `IBM Plex Mono` label + `<StatusBadge>`; middle row shows `tabular-nums` metric + delta; bottom embeds `<Sparkline>`.
2. **Ontology Topology Stage (`OntologyGraphPanel`)**: Framed with `.mr-corner-ticks .mr-scan-stage .mr-telemetry-grid`. Displays interactive `2px`-beveled node rectangles linked by solid/dashed telemetry edges, Ice Blue (`#4da6ff`) selected outlines, zoom/reset toolbar, and accessible `sr-only` table fallback.
3. **Incident Triage Queue (`TelemetryIncidentTable`)**: Sticky header row with uppercase `IBM Plex Mono` column labels, `38px`–`44px` crisp bordered rows, hover highlight (`var(--secondary)`), live severity beacon (`SEV-1` crimson, `SEV-2` amber, `SEV-3` ice blue, `NOMINAL` emerald), inline trace drawer expansion, and one-click `Acknowledge` / `Resolve` controls.
4. **Embedded OLAP Query Window**: `bg-[var(--app-bg)] border border-[var(--border)] rounded-[var(--radius)]`. Header displays `IBM Plex Mono` engine label (`SQL · 14.2 ms · 4.8M rows scanned`) + `Copy` button; body renders syntax-colored query tokens (`--highlight` keywords, `--primary` metrics, `--success` strings).
5. **Split Polarity Closing Band**: Zero-gap 2-column band (`grid-cols-1 md:grid-cols-2`): left tile sits on `var(--surface)` with `var(--foreground)` ink; right tile sits on `var(--primary)` with `var(--primary-foreground)` ink and right-aligned `ArrowRight`.

---

## 5. Do's and Don'ts Guardrails

### Do
- Keep `90%+` of every viewport neutral carbon (`#0b0d10`, `#13171d`, `#1a2029`) so Signal Amber (`#f5b700`), Ice Blue (`#4da6ff`), and Crimson (`#ef4444`) carry immediate operational meaning.
- Pair `#f5b700` Signal Amber fills with `#0b0d10` carbon ink (`10.80:1` AAA); switch to `#b45309` with `#ffffff` ink (`5.02:1` AA) in Light Mode.
- Prefix major content bands with decimal `IBM Plex Mono` eyebrows (`/0.1`, `/0.2`, `/0.3`).
- Use `2px` (`0.125rem`) corner geometry uniformly across buttons, cards, badges, and inputs.
- Maintain `tabular-nums` on every counter, chart label, latency, and timestamp.

### Don't
- Never use `rounded-lg`, `rounded-xl`, `rounded-2xl`, or `rounded-3xl` on operational panels or controls.
- Never place white text over `#f5b700` Signal Amber or `#4da6ff` Ice Telemetry Blue.
- Never introduce soft consumer drop shadows (`shadow-xl`, `shadow-2xl`) or generic indigo/purple/pink gradients.
- Never use Signal Amber for decorative body paragraphs or passive border chrome—reserve it for primary CTAs, active selections, and warning/KPI voltage.
- Never use circular photo avatars or decorative stickers; keep identity markers geometric and rectangular (`2px` bevel).
