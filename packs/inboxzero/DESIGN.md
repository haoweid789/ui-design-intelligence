# DESIGN.md — Inboxzero Velocity Comms System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Inboxzero — Velocity Comms** is a dark-first, keyboard-accelerated communications grammar built for rapid email triage, focused team channels, and async video-thread messaging. Rather than bloated chrome or distracting multi-color gradients, Inboxzero establishes calm speed through four calibrated pillars:

1. **Plum-Obsidian Four-Step Luminance Ladder**: Instead of stark void-black or muddy flat grays, surfaces step cleanly through cool plum-charcoal tones (`#0c0b10` -> `#16151d` -> `#1e1c28` -> `#272434` in Dark mode; `#ffffff` -> `#f6f6fa` -> `#edeaf5` -> `#e4dff0` in Light mode), etched with low-opacity `1px` hairlines (`var(--border)`) and `inset` inner rims (`--iz-inset-hairline`).
2. **Subtle Violet Crown Glow + Cobalt Highlight Discipline**: A hushed top-edge radial violet sheen (`.iz-crown-stage`) frames hero headers and workspace topbars without touching body legibility. Solid action violet (`#7c3aed` dark -> `5.70:1 AA`; `#6d28d9` light -> `7.10:1 AAA`) is rationed to one decisive primary button per pane, while cobalt (`#3b82f6` / `#60a5fa` dark; `#2563eb` light) exclusively signals unread activity, inline links, and async clip playback.
3. **Calibrated Mid-Weight Inter + Tabular Keycap Grammar**: `Inter` uses calibrated editorial display weights (`540` display, `460` body, `500` dense list rows) with tight negative display tracking (`-0.025em`) and compact display leading (`0.98`–`1.06`), paired with `JetBrains Mono` (`tabular-nums`) for every timestamp, clip timer (`01:42`), counter, and inline `<kbd>` keycap (`J`, `K`, `E`, `H`, `R`, `⌘K`).
4. **Distraction-Free Split Ergonomics**: Every list row (`44px`), split reading pane, and async clip card optimizes eye-scan velocity so operators process 100+ messages and video-thread updates without visual fatigue.

---

## 2. Complete Color Token Matrix & WCAG Contrast Audit

### A. Dark Mode Tokens (`:root, [data-theme="dark"], .dark` — Default)

| Semantic Token | Inboxzero Alias | Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--iz-bg` | `#0c0b10` | Foundational dark plum-obsidian canvas |
| `--surface` / `--card` | `--iz-surface-1` | `#16151d` | Left channel rail, triage list surface, primary cards |
| `--secondary` / `--popover` | `--iz-surface-2` | `#1e1c28` | Row hover step, clip recorder card, command palette, popovers |
| `--muted` | `--iz-surface-3` | `#272434` | Focused J/K triage row, `<kbd>` chip fill, loading skeletons |
| — | `--iz-surface-4` | `#312d42` | Pressed utility controls and active split-inbox pill |
| `--foreground` / `--primary` | `--iz-ink` | `#f4f3f8` | Primary headlines, unread senders, high-contrast marketing CTA fill |
| `--primary-foreground` | `--iz-bg` | `#0c0b10` | Ink placed over `--primary` high-contrast fills |
| — | `--iz-ink-secondary` | `#c8c4d8` | Message body prose, transcript paragraphs, secondary headings |
| `--muted-foreground` | `--iz-muted-ink` | `#9a95ad` | Timestamps, snippet previews, sidebar counts, shortcut labels |
| — | `--iz-faint-ink` | `#736e87` | Subtle input placeholders and non-essential dividers |
| `--ring` / `--chart-1` | `--iz-violet` | `#8b5cf6` | Brand luminous violet: crown glow, focus ring, primary chart series |
| — | `--iz-violet-ink` | `#a78bfa` | Text-safe luminous violet links and badges on `#16151d` |
| `--accent` | `--iz-accent` | `#7c3aed` | Solid primary CTA fill (`Compose`, `Send clip`) paired with `#ffffff` |
| `--accent-hover` | `--iz-accent-hover` | `#6d28d9` | Pressed/hover solid CTA violet |
| `--accent-foreground` | — | `#ffffff` | Crisp white ink over `--accent` (`5.70:1 AA`) |
| `--highlight` / `--chart-2` | `--iz-highlight` | `#3b82f6` | Unread cobalt dot, active tab indicator, secondary chart series |
| — | `--iz-highlight-ink` | `#60a5fa` | Inline links, `Undo` toast links, chapter timestamp jumps (`7.13:1 AAA`) |
| — | `--iz-highlight-solid` | `#2563eb` | Solid cobalt play/record pill paired with `#ffffff` (`5.17:1 AA`) |
| `--success` / `--chart-3` | `--iz-success` | `#34d399` | Triaged/Done confirmation dot, SLA healthy delta |
| `--warning` / `--chart-4` | `--iz-warning` | `#fbbf24` | Snoozed reminder status, waiting-on-reply indicator |
| `--destructive` / `--chart-5` | `--iz-destructive` | `#dc2626` | Solid destructive button fill paired with `#ffffff` (`4.83:1 AA`) |
| — | `--iz-destructive-ink` | `#f87171` | Recording dot, error banner text, urgent badge label (`6.55:1 AA`) |
| `--border` / `--chart-grid` | `--iz-border` | `rgba(244, 243, 248, 0.09)` | Crisp `1px` structural hairline |
| `--input` | `--iz-border-strong` | `rgba(244, 243, 248, 0.16)` | Input frames, `<kbd>` rim, elevated dialog border |

### B. Light Mode Tokens (`[data-theme="light"], .light`)

| Semantic Token | Inboxzero Alias | Value | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `--iz-bg` | `#ffffff` | Crisp paper primary canvas and reading pane |
| `--surface` / `--card` | `--iz-surface-1` | `#f6f6fa` | Soft lavender-paper sidebar rail, triage list, recessed panels |
| `--secondary` | `--iz-surface-2` | `#edeaf5` | Row hover step, secondary pills, `<kbd>` chip background |
| `--muted` | `--iz-surface-3` | `#e4dff0` | Active J/K selected row, loading skeletons, active filter chip |
| `--popover` | `--iz-bg` | `#ffffff` | Command palette, modals, and floating menus |
| `--foreground` / `--primary` | `--iz-ink` | `#16151d` | Deep plum-charcoal primary ink and dark hero CTA fill |
| `--primary-foreground` | `--iz-bg` | `#ffffff` | Crisp white ink over `--primary` |
| — | `--iz-ink-secondary` | `#3e3b4d` | Body copy, message prose, clip transcripts |
| `--muted-foreground` | `--iz-muted-ink` | `#5a566b` | Timestamps, snippet previews, metadata, shortcut labels |
| `--accent` / `--ring` / `--chart-1` | `--iz-accent` | `#6d28d9` | Primary violet CTA fill, focus ring, active switch, primary chart |
| `--accent-hover` | `--iz-accent-hover` | `#5b21b6` | Hover/pressed violet CTA (`8.98:1 AAA` with `#ffffff`) |
| `--highlight` / `--chart-2` | `--iz-highlight` | `#2563eb` | Unread cobalt dot, inline link, secondary chart series |
| — | `--iz-highlight-ink` | `#1d4ed8` | High-contrast cobalt links and play pill on `#f6f6fa` |
| `--success` / `--chart-3` | `--iz-success` | `#047857` | Triaged/Done confirmation and positive telemetry |
| `--warning` / `--chart-4` | `--iz-warning` | `#b45309` | Snoozed state and reminder badges |
| `--destructive` / `--chart-5` | `--iz-destructive` | `#b91c1c` | Urgent badge, live recording dot, error alerts & buttons |
| `--border` | `--iz-border` | `rgba(22, 21, 29, 0.1)` | Crisp `1px` light structural hairline |
| `--input` | `--iz-border-strong` | `rgba(22, 21, 29, 0.18)` | Form inputs, `<kbd>` outlines, elevated modal border |

### C. Mathematically Verified WCAG 2.2 AA / AAA Contrast Pairings

| Mode | Foreground on Background | Contrast Ratio | WCAG 2.2 Tier |
| :--- | :--- | :--- | :--- |
| **Dark** | `#f4f3f8` on `#0c0b10` (Primary headline & body) | **17.76 : 1** | AAA |
| **Dark** | `#f4f3f8` on `#16151d` (Triage list primary text) | **16.41 : 1** | AAA |
| **Dark** | `#c8c4d8` on `#16151d` (Message prose & transcript) | **10.65 : 1** | AAA |
| **Dark** | `#9a95ad` on `#16151d` (Muted timestamps & snippets) | **6.28 : 1** | AA |
| **Dark** | `#9a95ad` on `#1e1c28` (Popover / recorder metadata) | **5.81 : 1** | AA |
| **Dark** | `#ffffff` on `#7c3aed` (Primary solid violet CTA) | **5.70 : 1** | AA |
| **Dark** | `#a78bfa` on `#16151d` (Violet text badges & accents) | **6.66 : 1** | AA |
| **Dark** | `#60a5fa` on `#16151d` (Cobalt links & chapter jumps) | **7.13 : 1** | AAA |
| **Dark** | `#ffffff` on `#2563eb` (Solid cobalt clip play pill) | **5.17 : 1** | AA |
| **Dark** | `#ffffff` on `#dc2626` (Destructive action button) | **4.83 : 1** | AA |
| **Light** | `#16151d` on `#ffffff` (Primary headline & body) | **18.12 : 1** | AAA |
| **Light** | `#16151d` on `#f6f6fa` (Sidebar & list primary text) | **16.81 : 1** | AAA |
| **Light** | `#5a566b` on `#ffffff` (Muted metadata on paper) | **7.05 : 1** | AAA |
| **Light** | `#5a566b` on `#f6f6fa` (Sidebar & list muted text) | **6.54 : 1** | AA |
| **Light** | `#ffffff` on `#6d28d9` (Primary solid violet CTA) | **7.10 : 1** | AAA |
| **Light** | `#2563eb` on `#ffffff` (Inline cobalt links) | **5.17 : 1** | AA |
| **Light** | `#1d4ed8` on `#f6f6fa` (Cobalt link on tinted surface) | **6.22 : 1** | AA |
| **Light** | `#ffffff` on `#b91c1c` (Destructive action button) | **6.47 : 1** | AA |

> **Contrast Rule**: Reserve luminous `#8b5cf6` (`--iz-violet`) for the crown glow, focus outline, icon tints, and chart strokes—never as a background behind `#ffffff` body text. Always use `var(--accent)` (`#7c3aed` dark / `#6d28d9` light) for solid violet buttons.

---

## 3. Typography Scale, Tracking & Copy-Paste Recipes

- **Display & UI Sans**: `"Inter", ui-sans-serif, system-ui, "Segoe UI", sans-serif` with `font-feature-settings: "cv01" 1, "ss03" 1;` enabled via `.iz-root`. Variable sub-default weights (`460` body, `540` display) produce refined warmth without losing hairline clarity.
- **Monospace**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` (`tabular-nums` mandatory on timestamps, clip timers, unread counters, KPI numbers, and `<kbd>` chips).

| Role | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Copy-Paste Class Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `36px` → `64px` | `540` | `-0.025em` / `1.0` | `text-[clamp(36px,5vw,64px)] font-[540] tracking-[-0.025em] leading-[1.0] text-[var(--foreground)]` |
| **Section Display (`h2`)** | `26px` → `44px` | `520` | `-0.022em` / `1.08` | `text-[clamp(26px,3.2vw,44px)] font-[520] tracking-[-0.022em] leading-[1.08] text-[var(--foreground)]` |
| **Split Pane / Card Title (`h3`)** | `16px` → `22px` | `540` | `-0.018em` / `1.24` | `text-[17px] sm:text-[20px] font-[540] tracking-[-0.018em] leading-[1.24] text-[var(--foreground)]` |
| **Body Lead** | `16px` → `18px` | `460` | `-0.01em` / `1.52` | `text-[16px] sm:text-[18px] font-[460] leading-[1.52] tracking-[-0.01em] text-[var(--iz-ink-secondary)]` |
| **Message Body Copy** | `14px` → `15px` | `460` | `0em` / `1.55` | `text-[14px] sm:text-[15px] font-[460] leading-[1.55] text-[var(--iz-ink-secondary)]` |
| **Triage List Subject** | `13px` | `500`–`600` | `-0.005em` / `1.38` | `text-[13px] font-medium leading-[1.38] text-[var(--foreground)]` |
| **KPI Metric Numeral** | `24px` → `32px` | `600` | `-0.03em` / `1.12` | `font-mono text-[24px] sm:text-[32px] font-semibold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Clip Timer / Timestamp** | `11px` → `12px` | `500` | `0.01em` / `1.2` | `font-mono text-[11px] font-medium tabular-nums tracking-[0.01em] text-[var(--muted-foreground)]` |
| **Keyboard Keycap (`<kbd>`)** | `10px` → `11px` | `500` | `0.03em` / `1.0` | `iz-kbd inline-flex items-center justify-center rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--foreground)]` |
| **Eyebrow / Channel Group** | `11px` | `600` | `+0.07em` / `1.2` | `font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--muted-foreground)]` |

---

## 4. Surfaces, Borders, Radii, Shadows & Card Archetypes

### Radii Scale (`--radius: 0.5rem` / `8px`)
- `4px` (`--radius-xs` / `rounded-[4px]`): `<kbd>` keycaps, `<StatusBadge />`, chapter pills, micro tags.
- `6px` (`--radius-sm` / `rounded-[6px]`): Search fields, text inputs, compact toolbar buttons, sidebar nav items.
- `8px` (`--radius` / `rounded-[var(--radius)]`): Primary & secondary CTA buttons, standard panels, triage list containers, KPI cards.
- `12px` (`--radius-lg` / `rounded-[12px]`): `<AsyncClipRecorderCard />`, `<CommandPalette />` dialog, auth cards, pricing tier cards, modals.
- `9999px` (`rounded-full`): Strictly reserved for unread cobalt dots, status indicators, toggle switches, and circular speaker avatars.

### Elevation & Hairline Shadows
- **Level 0 — Ground**: `bg-[var(--background)]` with `.iz-crown-stage` subtle radial violet wash at the upper viewport edge.
- **Level 1 — Structural Panel (`.iz-panel`)**: `bg-[var(--surface)] border border-[var(--border)] shadow-[var(--iz-inset-hairline)]`.
- **Level 2 — Interactive Surface (`.iz-card`)**: `bg-[var(--secondary)] border border-[var(--border)] shadow-[var(--iz-shadow-card)]` (used for async clip recorder cards and active split cards).
- **Level 3 — Floating Overlay (`.iz-panel-elevated`)**: `bg-[var(--popover)] border border-[var(--input)] shadow-[var(--iz-shadow-overlay)]` (used for `⌘K` palette, compose modal, and toast stack).

### Core Card Archetypes
1. **Triage Queue Panel (`TriageMessageList.tsx`)**: Full-width hairline container (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]`) hosting `44px` rows (`border-b border-[var(--border)]`) with a `2px` left violet rail on the J/K-selected row, unread cobalt dot, sender name, subject + muted snippet, clip duration tag, hover/focus `.iz-kbd-fade` action chips (`E`, `H`, `R`), and right-aligned `tabular-nums` timestamp.
2. **Async Video-Thread Clip Card (`AsyncClipRecorderCard.tsx`)**: `rounded-[12px]` elevated card (`bg-[var(--secondary)] border border-[var(--border)]`) featuring a `16:9` dark-plum video stage with live 12-bar waveform (`.iz-clip-wave`), cobalt play/record control (`var(--iz-highlight-solid)`), tabular duration clock, speaker/camera toggles, copy-link confirmation, and clickable timestamped chapter chips.
3. **Command Bar Dialog (`CommandPalette.tsx`)**: `max-w-[560px] rounded-[12px]` floating overlay (`.iz-cmdk-pop`) anchored `13vh` from top, pairing borderless search input + `ESC` keycap with grouped action rows and monospace right-aligned shortcuts.
4. **Telemetry KPI Card**: `iz-panel rounded-[var(--radius)] p-4` combining uppercase eyebrow label, positive/negative tabular delta pill, `26px` monospace KPI figure, and `<Sparkline />`.
5. **Pricing Tier Column**: `rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6` (featured `Velocity` tier highlighted by `border-[var(--iz-violet)]` and `.iz-crown-stage` hairline sheen rather than garish fill floods).

---

## 5. Do & Don't Design Guardrails

### Do
- Keep the violet crown glow subtle (`<= 22%` opacity in dark mode, `<= 10%` in light mode) and anchored solely to the top edge of hero or workspace headers.
- Pair every destructive or triage keyboard shortcut with a crisp `10px` monospace `<kbd>` chip (`E`, `H`, `R`, `⌘K`) so speed becomes self-documenting.
- Use `var(--accent)` (`#7c3aed` dark / `#6d28d9` light) for solid buttons and `var(--iz-highlight-ink)` (`#60a5fa` dark / `#1d4ed8` light) for clickable links and video chapter timestamps.
- Enforce `font-mono tabular-nums` on every counter, price, duration, latency, and timestamp.
- Test every new component in both Dark (`:root`) and Light (`[data-theme="light"]`) modes before merge.

### Don't
- Don't place white text over `#8b5cf6` (`4.23:1` fails WCAG AA for body/button copy); use `--accent` (`#7c3aed`) instead.
- Don't use `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `blur-3xl`, or multi-hue vibecode gradients (`from-indigo-500`, `from-purple-500`, `to-pink-500`).
- Don't stack more than one solid `var(--accent)` CTA inside a single toolbar or modal footer.
- Don't hardcode `#0c0b10`, `#16151d`, or `border-white/10` inside templates—consume semantic CSS variables exclusively.
- Don't animate `width`, `height`, `top`, `left`, or `filter: blur()` during scroll or triage interactions.

---

## 6. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Inboxzero — Velocity Comms** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.5`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
- Bind all charts, sparklines, and status meters to `--chart-1` through `--chart-5`, with structural gridlines on `--chart-grid` (Light `rgba(22, 21, 29, 0.09)` / Dark `rgba(244, 243, 248, 0.09)`) and tabular axis labels on `--chart-axis` (Light `#5a566b` / Dark `#9a95ad`).
- Recessed control surfaces and secondary table headers bind to `--surface-muted` (Light `#e4dff0` / Dark `#272434`) and elevated framing borders bind to `--border-strong` (Light `rgba(22, 21, 29, 0.18)` / Dark `rgba(244, 243, 248, 0.16)`).
