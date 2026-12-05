# DESIGN.md — Alabaster Warm Editorial Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Alabaster — Warm Editorial** merges **quiet literary print typography** with **tactile, human-centric AI workspaces**. Rather than forcing long-form thought onto stark pure-white grids or cold obsidian slabs, every surface steps along a warm mineral paper ramp:

- **Light Mode (Default)**: Warm alabaster canvas (`#faf9f5`), soft oat editorial bands (`#f5f4ed`), tactile parchment sidebars and message pills (`#f0eee6`), and crisp elevated white cards (`#ffffff`) reserved strictly for focused reading artifacts, prompt composers, and dialogs.
- **Warm Obsidian Dark Mode**: Switching `[data-theme="dark"]` or `.dark` shifts to warm charcoal-obsidian ground (`#1a1917`), oat-slate bands (`#1f1e1b`), elevated dark parchment (`#242320`), warm ivory ink (`#f5f3ec`), and luminous terracotta (`#e08868`)—never cold blue-black or sterile gray.
- **Typographic Voice**: `Newsreader` editorial serif anchors display headlines and publication titles; `Inter` delivers crisp UI controls and `62ch`–`68ch` body prose; `JetBrains Mono` enforces `tabular-nums` discipline on benchmarks, timestamps, token counts, and keyboard shortcuts.
- **Restrained Chromatic Accents**: Solid charcoal (`#141413`) leads primary marketing actions; terracotta (`#d97757`) marks active workspace creation and Send triggers; dusty slate blue (`#6a9bcc`) and calm sage olive (`#788c5d`) communicate informational and verified states without visual clamor.

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA Contrast Pairings

### Light Mode (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Approved Foreground & WCAG Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--al-bg` | `#faf9f5` | Primary warm alabaster page canvas | `--foreground` `#141413` (**17.6:1 AAA**), `--muted-foreground` `#5e5d59` (**6.2:1 AA**) |
| `--app-bg` | `--al-oat` | `#f5f4ed` | Warm oat editorial section & spotlight band | `--foreground` `#141413` (**16.9:1 AAA**), `--muted-foreground` `#5e5d59` (**5.9:1 AA**) |
| `--surface` | `--al-surface` | `#f0eee6` | Parchment sidebar rail, user bubbles & secondary chips | `--foreground` `#141413` (**16.1:1 AAA**), `--muted-foreground` `#5e5d59` (**5.6:1 AA**) |
| `--al-surface-2` | `--al-surface-2` | `#e8e6dc` | Hover parchment state & `.al-skeleton` loading pulse | `--foreground` `#141413` (**14.9:1 AAA**) |
| `--card` / `--popover` | `--al-card` | `#ffffff` | Elevated Prompt Composer, Live Artifact viewer, modals & auth cards | `--card-foreground` `#141413` (**18.5:1 AAA**) |
| `--foreground` / `--primary` | `--al-ink` | `#141413` | Primary headlines, body ink & solid onboarding CTAs | `--primary-foreground` `#faf9f5` (**17.6:1 AAA**), `#ffffff` (**18.5:1 AAA**) |
| `--al-ink-soft` | `--al-ink-soft` | `#30302e` | Long-form assistant prose & artifact body copy | On `#faf9f5` (**12.6:1 AAA**), on `#ffffff` (**13.2:1 AAA**) |
| `--muted-foreground` | `--al-muted` | `#5e5d59` | Helper labels, timestamps, breadcrumbs & captions | On `#faf9f5` (**6.2:1 AA**), on `#ffffff` (**6.5:1 AA**) |
| `--accent` / `--ring` | `--al-accent` | `#d97757` | Terracotta Send button, `New chat`, active indicators & focus ring | `#ffffff` for icons & bold UI labels >= 14px (**3.2:1 AA UI/Large**); pair smaller text with `#141413` (**5.7:1 AA**) |
| `--al-blue` / `--chart-2` | `--al-info` | `#6a9bcc` | Editorial slate blue callout icon & chart series 2 | Pair text with `--al-info-ink` `#23394f` on `--al-info-surface` (**9.4:1 AAA**) |
| `--al-olive` / `--chart-3` | `--al-verified` | `#788c5d` | Calm sage olive verified callout icon & chart series 3 | Pair text with `--al-verified-ink` `#2f3b22` on `--al-verified-surface` (**9.8:1 AAA**) |
| `--warning` / `--chart-4` | `--warning` | `#b45309` | Warm ochre caution state & chart series 4 | `#ffffff` (**5.0:1 AA**) |
| `--destructive` / `--chart-5` | `--destructive` | `#b3402a` | Warm crimson inline errors, danger zone actions & chart series 5 | `#ffffff` (**5.8:1 AA**) |
| `--border` | `--al-border` | `#dedcd1` | Warm stone `1px` hairline structural dividers & card borders | Non-text UI boundary |
| `--input` | `--al-border-strong` | `#c9c6b8` | Form input outlines & stronger active dividers | Non-text interactive boundary |

### Warm Obsidian Dark Mode (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Dark Hex / RGBA | Role | Approved Foreground & WCAG Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#1a1917` | Warm obsidian page canvas | `--foreground` `#f5f3ec` (**16.2:1 AAA**), `--muted-foreground` `#a8a49b` (**7.2:1 AAA**) |
| `--app-bg` | `#1f1e1b` | Dark oat editorial band | `--foreground` `#f5f3ec` (**15.4:1 AAA**) |
| `--surface` / `--card` | `#242320` | Dark parchment sidebar, cards & artifact panel | `--foreground` `#f5f3ec` (**14.2:1 AAA**), `--muted-foreground` `#a8a49b` (**6.3:1 AA**) |
| `--secondary` / `--muted` | `#2e2c28` | Dark interactive hover surface & skeleton blocks | `--foreground` `#f5f3ec` (**12.4:1 AAA**) |
| `--accent` / `--focus-ring` | `#e08868` | Luminous dark-mode terracotta accent & focus ring | `--accent-foreground` `#1a1917` (**7.1:1 AAA**) |
| `--al-info` / `--al-info-ink` | `#7db0e0` / `#dbe9f8` | Dark slate blue callout icon & legible tinted copy | `#dbe9f8` on dark info surface (**10.6:1 AAA**) |
| `--al-verified` / `--al-verified-ink` | `#92a874` / `#e2ebd6` | Dark sage olive verified icon & copy | `#e2ebd6` on dark verified surface (**11.2:1 AAA**) |
| `--destructive` | `#f87171` | High-legibility dark error & danger accent | `--destructive-foreground` `#1a1917` (**7.3:1 AAA**) |
| `--border` / `--input` | `#3a3832` / `#4a4740` | Warm dark hairline borders & input strokes | Subtle structural separation |

> **Zero-Hardcode Rule**: Bind every JSX component strictly to semantic CSS variables (`bg-[var(--background)]`, `text-[var(--foreground)]`, `border-[var(--border)]`, `bg-[var(--accent)]`) without inline `#hex` values so Light ↔ Dark theme switches require zero component changes.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Newsreader`, `Inter`, and `JetBrains_Mono` via `next/font/google` in `src/app/layout.tsx`:

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Editorial H1** | `Newsreader` | `34px` → `48px` → `64px` | `400`–`500` | `-0.02em` / `1.08` | `al-display text-[clamp(34px,4.8vw,64px)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--foreground)]` |
| **Section Display H2** | `Newsreader` | `28px` → `38px` | `400` | `-0.015em` / `1.16` | `al-display text-[28px] sm:text-[38px] font-normal leading-[1.16] tracking-[-0.015em] text-[var(--foreground)]` |
| **Workspace Page H1** | `Newsreader` | `22px` → `28px` | `500` | `-0.015em` / `1.22` | `al-display text-[22px] sm:text-[28px] font-medium leading-[1.22] tracking-[-0.015em] text-[var(--foreground)]` |
| **Card / Artifact H3** | `Inter` | `16px` → `18px` | `500` | `-0.01em` / `1.35` | `text-[16px] sm:text-[18px] font-medium leading-snug tracking-[-0.01em] text-[var(--foreground)]` |
| **Long-Form Prose** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.65` | `max-w-[68ch] text-[15px] sm:text-[16px] leading-[1.65] text-[var(--al-ink-soft)]` |
| **Compact UI Body** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.55` | `text-sm leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Metric Figure** | `JetBrains Mono` | `24px` → `32px` | `500` | `-0.03em` / `1.15` | `font-mono text-[26px] sm:text-[32px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Table Cell / Date** | `JetBrains Mono` | `12px` | `400`–`500` | `0em` / `1.4` | `font-mono text-xs tabular-nums text-[var(--foreground)]` |
| **Eyebrow / Category** | `JetBrains Mono` | `10.5px` → `11px` | `600` | `+0.08em` / `1.2` | `font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Organic Radii, Elevation & Z-Index Scale

- **Marketing / Editorial Container**: `mx-auto max-w-[1100px] px-5 lg:px-8` — open paper rhythm using alternating `--background` (`#faf9f5`) and `--app-bg` (`#f5f4ed`) bands rather than boxing every section into heavy cards.
- **Workspace / App Container**: `mx-auto max-w-[1400px]` — full-bleed `ChatArtifactShell` 3-pane split (`228px` sidebar rail | fluid `1fr` conversational lane with centered `max-w-[68ch]` stream | `348px` toggleable Live Artifact panel).
- **Organic Radius Scale**:
  - `8px` (`rounded-[8px]` / `--radius-sm`): Inline buttons, inputs, sidebar nav items, kbd chips, compact badges.
  - `10px` (`rounded-[10px]`): Primary `New chat` action, Send icon trigger, command palette option rows.
  - `12px` (`rounded-[12px]` / `--radius-md`): `.al-parchment` containers, `EditorialCallout`, secondary KPI cards, benchmark panels.
  - `14px` (`rounded-[14px]`): `.al-paper-card`, `CommandPalette` dialog, `ResearchSplitEditorial` feature frame, modals.
  - `18px` (`rounded-[18px]` / `--radius-lg`): Floating `PromptComposer` and 50/50 onboarding auth cards.
  - `9999px` (`rounded-full`): Status indicator dots, compact version pills (`v2 · Live`), and editorial pill CTAs.
- **Elevation Philosophy**: Elevation is carried by **tonal warmth contrast** (`#faf9f5` → `#f0eee6` → `#ffffff`) plus crisp `1px solid var(--border)` hairlines. Use `shadow-xs` on floating `PromptComposer` and `shadow-lg` exclusively on modals, drawers, and `CommandPalette`.
- **Z-Index Scale**:
  - `z-0`: Base paper canvas & editorial section bands
  - `z-10`: Primary content, prose rails & hairline publication indexes
  - `z-20`: Sticky workspace topbar (`h-12`) & anchored bottom `PromptComposer`
  - `z-30`: Sticky marketing navigation bar (`h-16`)
  - `z-40`: Slide-over panels & inline floating toolbars
  - `z-50`: Skip link, `CommandPalette` (`⌘K`), mobile navigation drawer, modal dialogs & toast stack

---

## 5. Copy-Paste Component Primitive Recipes (100% Semantic CSS Vars)

### Buttons
- **Primary Charcoal (Marketing & Onboarding)**:
  `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-all hover:opacity-90 active:scale-[0.97] cursor-pointer`
- **Terracotta Workspace Action (`New chat`, Save, Submit)**:
  `inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-foreground)] transition-all hover:opacity-92 active:scale-[0.97] cursor-pointer`
- **Parchment Secondary**:
  `inline-flex items-center justify-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--card)] cursor-pointer`
- **Paper Hairline Outline**:
  `inline-flex items-center justify-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] cursor-pointer`
- **Destructive Warm Crimson**:
  `inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--destructive)] px-4 py-2 text-xs font-medium text-[var(--destructive-foreground)] transition-opacity hover:opacity-90 cursor-pointer`

### Cards & Editorial Surfaces
- **Paper Card**: `rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-5`
- **Parchment Surface**: `rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-4`
- **Oat Editorial Band**: `rounded-[14px] border border-[var(--border)] bg-[var(--app-bg)] p-6 lg:p-8`
- **Hairline Index Row**: `al-arrow-cta border-b border-[var(--border)] py-4 transition-colors hover:bg-[var(--surface)]/60`

### Inputs & Status Badges
- **Standard Text Input**:
  `w-full rounded-[10px] border border-[var(--input)] bg-[var(--card)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-all focus:border-[var(--accent)] focus:shadow-[var(--al-focus-ring)] focus:outline-none`
- **Live Artifact Badge**:
  `inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]`
- **Verified Sage Pill**:
  `inline-flex items-center gap-1 rounded-full border border-[var(--al-verified-border)] bg-[var(--al-verified-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--al-verified-ink)]`
- **Info Slate Pill**:
  `inline-flex items-center gap-1 rounded-full border border-[var(--al-info-border)] bg-[var(--al-info-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--al-info-ink)]`

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** use stark pure-black (`#000000` / `bg-black`), cold `bg-slate-950`, neon purple/indigo gradients, or glowing cyberpunk borders—Alabaster is warm mineral paper and charcoal ink.
- **NEVER** apply `rounded-3xl` or heavy `shadow-2xl` drop shadows to static cards or containers.
- **NEVER** stretch reading prose past `72ch`; constrain essays, chat replies, and documentation to `62ch`–`68ch` (`max-w-[68ch]`).
- **NEVER** hardcode light-mode `#hex` fills in TSX components—always use semantic CSS variables from `tokens.css` so Light and Warm Obsidian Dark modes maintain WCAG 2.2 AA contrast automatically.
- **NEVER** include third-party trademarks or brand assets inside templates, copy, or visual previews.
