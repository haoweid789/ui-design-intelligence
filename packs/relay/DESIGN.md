# DESIGN.md — Relay — AI Chatbot & Support System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Relay — AI Chatbot & Support** fuses **airy sky-blue hospitality** with **high-density omnichannel inbox clarity** engineered for AI support agents, live customer chat consoles, and knowledge-base grounding workflows.

- **Empirical Multi-Surface Foundation**: Audited across eight live customer-operations flows (landing hero, pricing tiers, ecommerce automation, customer stories, omnichannel routing, and SDK docs), Relay centers on crisp pure-white (`#ffffff`) and cloud-paper (`#fcfcfd`) conversation cards bordered by calibrated slate hairlines (`#d9dbe6`), deep slate ink (`#242f47`), high-contrast midnight navy escalation headers (`#030d26`), and electric support blue (`#0d66e9`) primary actions paired with soft sky washes (`#f0f7ff`, `rgba(25, 114, 245, 0.06)`).
- **Light-First Default (`:root`, `[data-theme="light"]`, `.light`)**: Bright, calm paper clarity designed for 8-hour support shifts where agents scan dozens of concurrent threads without eye fatigue. Marketing heroes float product dialogues over `.rl-sky-backdrop` (`#89ccf7` → `#c6e9fd` with a crisp `18px` white dot matrix) and warm contrast proof sections.
- **Full Midnight Dark Parity (`[data-theme="dark"]`, `.dark`)**: Shifts seamlessly onto deep midnight navy (`#0b1120` canvas, `#080d1a` outer shell, `#131b2e` cards, `#17223b` sky-tinted panels) paired with crisp `#f1f5f9` ice-white typography, `#3b82f6` electric cobalt controls, and `#34d399` emerald resolution badges—never generic flat gray or neutral black.
- **Operational Monospace Precision**: Approachable `Inter` handles customer dialogue and headings while `JetBrains Mono` (`tabular-nums`) anchors ticket IDs (`#RLY-2041`), SLA countdowns (`1m 42s`), AI confidence scores (`96%`), and shortcut keycaps (`⌘K`).

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role & Approved Usage | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--rl-bg` | `#ffffff` | Primary conversation stage & documentation canvas | `--foreground` `#242f47` (**13.4:1 AAA**) |
| `--app-bg` | `--rl-app-bg` | `#f7f9fc` | Outer 3-pane inbox application workspace canvas | `--foreground` `#242f47` (**12.6:1 AAA**) |
| `--surface` | `--rl-surface` | `#fcfcfd` | Sidebar inbox queue, composer tray, & KB filter bar | `--foreground` `#242f47` (**13.1:1 AAA**) |
| `--secondary` / `--muted` | `--rl-surface-sky` | `#f0f7ff` | Sky-tinted hero cards, grounding metadata strip, hover washes | `--foreground` `#242f47` (**12.3:1 AAA**) |
| `--rl-surface-navy` | `--rl-surface-navy` | `#030d26` | Midnight announcement strip & ticket escalation bar | `--rl-navy-foreground` `#ffffff` (**19.2:1 AAA**) |
| `--card` | `--rl-bg` | `#ffffff` | Customer message bubbles, panels, modals, & ticket cards | `--card-foreground` `#242f47` (**13.4:1 AAA**) |
| `--foreground` | `--rl-ink` | `#242f47` | Support prose, ticket subjects, & display headings | On `#ffffff` (**13.4:1 AAA**) |
| `--muted-foreground` | `--rl-muted` | `#5b677d` | Message timestamps, SLA timers, URL previews, axis labels | On `#ffffff` (**5.8:1 AA**), on `#fcfcfd` (**5.7:1 AA**) |
| `--primary` / `--accent` | `--rl-accent` | `#0d66e9` | Sent agent replies, primary CTAs, active nav pills, focus rings | `--primary-foreground` `#ffffff` (**5.1:1 AA**) |
| `--highlight` | `--rl-success-solid` | `#22c55e` | Solid `"Resolved"` toggle pill & online presence indicator | `--rl-success-solid-fg` `#030d26` (**9.2:1 AAA**); never white text |
| `--rl-success` | `--rl-success` | `#15803d` | Accessible text for soft-wash emerald badges & indexed docs | On `#ffffff` (**5.1:1 AA**) and `--rl-success-bg` (**4.6:1 AA**) |
| `--rl-blue-tint` | `--rl-blue-tint` | `rgba(25, 114, 245, 0.06)` | AI copilot draft bubble fill & active command palette row | `--foreground` `#242f47` (**12.1:1 AAA**), `--primary` `#0d66e9` (**4.6:1 AA**) |
| `--warning` | `--rl-amber` | `#9d4b0f` | `"Needs Review"` confidence badges & SLA caution alerts | On `#ffffff` (**6.2:1 AA**) and `--rl-warning-bg` (**5.3:1 AA**) |
| `--destructive` | `--rl-danger` | `#ef4444` | Breached SLA indicator fills & danger borders | Pair text alerts with `--rl-danger-text` `#b91c1c` (**6.5:1 AA** on light) |
| `--border` / `--input` | `--rl-border` | `#d9dbe6` | Crisp `1px` hairlines framing inbox panes, bubbles, & inputs | Non-text structural dividers & composer borders |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role & Approved Usage | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#0b1120` | Midnight support canvas for dark mode parity | `--foreground` `#f1f5f9` (**16.9:1 AAA**) |
| `--app-bg` | `#080d1a` | Deep nocturnal outer inbox shell background | `--foreground` `#f1f5f9` (**17.9:1 AAA**) |
| `--surface` / `--card` | `#131b2e` | Elevated inbox queues, message cards, composer trays | `--foreground` `#f1f5f9` (**15.2:1 AAA**) |
| `--popover` / `--secondary` | `#1a243d` | Command palette dialog, dropdown menus, secondary pills | `--foreground` `#f1f5f9` (**13.4:1 AAA**) |
| `--rl-surface-navy` | `#030d26` | Midnight ticket escalation strip with crisp top contrast | `--rl-navy-foreground` `#f1f5f9` (**17.6:1 AAA**) |
| `--foreground` | `#f1f5f9` | High-legibility ice-white conversation & heading ink | On `#0b1120` (**16.9:1 AAA**) |
| `--muted-foreground` | `#94a3b8` | Timestamps, secondary metadata, keyboard shortcut hints | On `#0b1120` (**7.4:1 AAA**), on `#131b2e` (**6.6:1 AA**) |
| `--primary` / `--accent` | `#3b82f6` | Sent agent replies, active nav pills, range sliders | `--primary-foreground` `#ffffff` (**3.7:1 large / bold UI**; use `--rl-navy-accent` `#93c5fd` for inline dark links at **10.1:1 AAA**) |
| `--highlight` / `--rl-success` | `#34d399` | `"Resolved"` badges, indexed knowledge sources, live pins | On `#0b1120` (**10.6:1 AAA**), solid fill with `#030d26` ink (**10.9:1 AAA**) |
| `--warning` | `#fbbf24` | Low-confidence source pills & approaching SLA timers | On `#0b1120` (**11.7:1 AAA**) |
| `--destructive` | `#f87171` | Failed webhook alerts, breached SLA timers, danger actions | `--destructive-foreground` `#0b1120` (**7.1:1 AA**), text `--rl-danger-text` `#fca5a5` (**9.8:1 AAA**) |
| `--border` | `rgba(241, 245, 249, 0.14)` | Subtle dark hairlines separating 3-pane inbox regions | Structural pane dividers |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Hex | Dark Hex | Support Telemetry Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d66e9` | `#60a5fa` | Primary AI deflection velocity & response throughput |
| `--chart-2` | `#22c55e` | `#34d399` | First-contact resolutions & verified knowledge hits |
| `--chart-3` | `#68a9f7` | `#93c5fd` | AI copilot assisted agent replies |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Queued for human review & SLA watchband |
| `--chart-5` | `#ef4444` | `#f87171` | Tier-2 escalations & SLA breaches |

> **Zero Hardcoded Hex Rule**: Always bind React UI surfaces, chat bubbles, escalation strips, badges, and charts to semantic CSS custom properties (`var(--card)`, `var(--rl-surface-navy)`, `var(--primary)`, `var(--rl-blue-tint)`, `var(--rl-success-bg)`) so Light and Dark modes stay perfectly synchronized.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `30px` → `40px` → `48px` | `700` | `-0.025em` / `1.12` | `text-[30px] sm:text-[40px] lg:text-[48px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--foreground)]` |
| **Section H2** | `Inter` | `26px` → `34px` → `38px` | `600` | `-0.02em` / `1.18` | `text-[26px] sm:text-[34px] lg:text-[38px] font-semibold tracking-[-0.02em] leading-[1.18] text-[var(--foreground)]` |
| **App View H1** | `Inter` | `20px` → `24px` | `600` | `-0.02em` / `1.25` | `text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em] leading-[1.25] text-[var(--foreground)]` |
| **Thread / Card H3** | `Inter` | `14px` → `16px` | `600` | `-0.01em` / `1.35` | `text-[15px] font-semibold tracking-[-0.01em] leading-snug text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `15px` → `17px` | `400` | `-0.005em` / `1.60` | `text-[15px] sm:text-[17px] leading-relaxed text-[var(--muted-foreground)]` |
| **Chat Message Copy** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.50` | `text-[13.5px] leading-[1.5] text-[var(--foreground)]` |
| **KPI Metric Figure** | `JetBrains Mono` | `24px` → `32px` | `600` | `-0.03em` / `1.15` | `font-mono text-[26px] sm:text-[32px] font-semibold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Ticket ID & SLA** | `JetBrains Mono` | `11px` → `12px` | `500` | `0em` / `1.35` | `font-mono text-xs font-medium tabular-nums text-[var(--muted-foreground)]` |
| **Badge / Shortcut Pill** | `JetBrains Mono` | `10px` → `10.5px` | `600` | `+0.04em` / `1.20` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.04em] tabular-nums` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Support Console Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **3-Pane Live Inbox Grid**: `grid grid-cols-1 gap-4 lg:grid-cols-[280px_minmax(0,1fr)_320px]` (Ticket Queue list · Live AI Copilot Thread · Customer Profile & Knowledge Grounding inspector).
- **Radius Grammar (`geometry: "rounded"`, default `--radius: 0.5rem`)**:
  - `0.5rem` (`8px`, `rounded-[var(--radius)]`): Composer inputs, send buttons, command palette rows, filter selects, re-index buttons.
  - `0.75rem` (`12px`, `rounded-[var(--radius-card)]`): Inbox panes, message bubbles, knowledge base managers, modals, command palette dialog.
  - `1.125rem` (`18px`, `rounded-[var(--radius-hero)]`): `.rl-sky-backdrop` hero product stages and feature spotlight containers.
  - `9999px` (`rounded-full`): `.rl-btn-primary` trial CTAs, active nav tabs, macro workflow pills, and `<StatusBadge />` status indicators.
  - **Blocked**: `rounded-3xl` is explicitly prohibited in `lint.json` to preserve crisp SaaS utility restraint.
- **Elevation Hierarchy**:
  1. **Outer Workspace**: `bg-[var(--app-bg)]`
  2. **Hairline Surface**: `border border-[var(--border)] bg-[var(--surface)]`
  3. **Crisp Support Card**: `.rl-card` (`box-shadow: var(--rl-shadow-card)` — subtle `0 3px 6px rgba(16,24,40,0.05)`)
  4. **Primary Beveled Pill**: `.rl-btn-primary` (`var(--rl-inset-white), var(--rl-shadow-halo)`)
  5. **Floating Overlay (`⌘K`, Modal, Mobile Drawer)**: `bg-[var(--popover)] shadow-[var(--rl-shadow-overlay)]`
- **Z-Index Scale**:
  - `z-0`: `.rl-sky-backdrop` dot-grid sky background
  - `z-10`: Foreground thread cards & floating workflow pills
  - `z-30`: Sticky `<ChatbotInboxShell />` topbar (`h-14`)
  - `z-40`: Midnight announcement / incident strip & sticky composer dock
  - `z-50`: `<CommandPalette />`, modals, slide-over copilot drawer, mobile nav drawer, & toast viewport
  - `z-[100]`: Keyboard skip-to-content link on `:focus`

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons
- **Electric Pill Primary CTA**: `rl-btn-primary rl-arrow-cta inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer`
- **Solid Console Action**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-[var(--primary)] px-3.5 py-2 text-xs font-medium text-[var(--primary-foreground)] hover:opacity-95 active:scale-[0.985] transition-all cursor-pointer`
- **Sky Secondary Button**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--rl-blue-border)] bg-[var(--secondary)] px-3.5 py-2 text-xs font-medium text-[var(--primary)] hover:bg-[var(--rl-blue-tint)] transition-colors cursor-pointer`
- **Neutral Hairline Button**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors cursor-pointer`
- **Macro Workflow Pill**: `rl-pill-pop rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)] transition-colors cursor-pointer`
- **Destructive Action**: `inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-[var(--destructive)] px-3.5 py-2 text-xs font-medium text-[var(--destructive-foreground)] hover:opacity-90 transition-opacity cursor-pointer`

### Cards, Chat Bubbles & Escalation Strips
- **Crisp Support Card**: `rl-card p-5` (`rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--rl-shadow-card)]`)
- **Midnight Escalation Strip**: `flex items-center justify-between gap-2 bg-[var(--rl-surface-navy)] px-4 py-2.5 text-xs font-medium text-[var(--rl-navy-foreground)]`
- **Customer Bubble (Left)**: `rl-msg-left max-w-[82%] rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--card-foreground)]`
- **AI Copilot Draft Bubble (Right)**: `rl-msg-right max-w-[82%] rounded-[var(--radius-card)] border border-[var(--rl-blue-border)] bg-[var(--rl-blue-tint)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--foreground)]`
- **Sent Agent Bubble (Right)**: `rl-msg-right max-w-[82%] rounded-[var(--radius-card)] bg-[var(--primary)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--primary-foreground)]`

### Inputs & Status Badges
- **Composer / Form Input**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]`
- **Error Input Modifier**: `border-[var(--rl-danger-border)] bg-[var(--rl-danger-bg)] text-[var(--foreground)]`
- **Status Pills**: Import `<StatusBadge label="..." tone="success" | "warning" | "error" | "ai" | "neutral" />` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-3xl`, `shadow-xl`, `bg-zinc-950`, `bg-neutral-950`, or purple/indigo cyber gradients (`from-indigo-500`, `from-purple-500`)—all blocked by `lint.json`.
- **NEVER** hardcode light-only `#ffffff` / `#242f47` or raw Tailwind color utilities (`bg-emerald-500/15`, `text-amber-700`) in shared TSX templates where semantic tokens (`var(--rl-success-bg)`, `var(--warning)`) belong.
- **NEVER** place white text on `#22c55e` or `#34d399` emerald fills; pair solid resolution emerald strictly with `#030d26` (`var(--rl-success-solid-fg)`).
- **NEVER** omit `font-mono tabular-nums` on ticket IDs, SLA timers, confidence ratios, or deflection KPIs.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, UI templates, or fixtures.
