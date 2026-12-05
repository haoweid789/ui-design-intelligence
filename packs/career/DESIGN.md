# DESIGN.md — Career — Tasks & Hiring Design System (v2.2.0)

## 1. Visual Thesis & Warm Paper Architecture

**Career — Tasks & Hiring** unites two everyday workflows—personal task checklists and high-focus job search / hiring pipelines—into a calm, tactile editorial paper system that refuses visual clutter.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light` — Default)**: Pages open on warm off-white paper (`#faf8f5`) rather than clinical white so pure white (`#ffffff`) task sheets, project boards, and AI role match cards lift gently off the ground with minimal shadow. Deep warm charcoal ink (`#1c1917`) anchors headlines and active checklist items while warm stone muted copy (`#66605a`) keeps due dates, location labels, and compensation metadata quiet and scannable.
- **Purposeful Dual Action Accents + Spring-Emerald Fit Signal**:
  - **Tactile Terracotta Coral (`#d93829`)**: Reserved for the primary daily creation action (`"Add Task"`, `"Start Free"`, P1 urgency flags), paired with `#ffffff` ink (`4.62:1 AA`) and a pressable `#f7b5a8` underside lip (`.cr-btn-tactile`) that depresses on press like a physical key.
  - **Crisp Charcoal Pills (`#1c1917`)**: Committed navigation and hiring CTAs (`"Apply Now"`, `"Review Shortlist"`, `"Create Workspace"`) use full-pill deep charcoal surfaces with warm `#faf8f5` bone ink (`16.50:1 AAA`).
  - **Spring Emerald Match Highlight (`#059669`)**: Dedicated exclusively to AI career match score rings (`94% Match`), skill overlap pills, and completed checklist milestones—set on soft `#ecfdf5` mint washes with `#047857` ink (`5.21:1 AA`).
  - **Warm Butter Highlighter (`#fde68a`)**: A subtle `2px` editorial marker span (`.cr-mark`) behind highlighted interview notes, resume evidence phrases, and recruiter quotes.
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Shifts smoothly to warm espresso-charcoal (`#141210` canvas, `#1f1c19` cards, `#292521` recessed controls, `#f5f3ef` warm bone ink), lifting the terracotta accent to luminous coral (`#f87171` with `#141210` ink at `6.76:1 AA`) and spring emerald to `#34d399` (`9.72:1 AAA`), while flipping the butter highlighter to warm umber (`#3b2f16` with `#fde68a` text at `10.51:1 AAA`).

---

## 2. Complete Color Token Matrix & Verified WCAG 2.2 Ratios

### Light Mode (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Career Alias | Hex / RGBA | UI Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--cr-bg` | `#faf8f5` | Warm off-white paper canvas | `--foreground` `#1c1917` (**16.50:1 AAA**) |
| `--app-bg` | `--cr-app-bg` | `#f5f2ec` | Collapsible workspace sidebar rail | `--foreground` `#1c1917` (**15.72:1 AAA**) |
| `--surface` / `--card` | `--cr-surface` | `#ffffff` | Floating task sheets, role match cards, dialogs | `--card-foreground` `#1c1917` (**17.49:1 AAA**) |
| `--secondary` / `--muted` | `--cr-surface-subtle` | `#f3efe9` | Secondary buttons, idle filter pills, table headers | `--foreground` `#1c1917` (**15.26:1 AAA**), `--muted-foreground` `#66605a` (**5.42:1 AA**) |
| `--foreground` | `--cr-ink` | `#1c1917` | Headlines, task titles, active nav text | On `#faf8f5` (**16.50:1 AAA**), on `#ffffff` (**17.49:1 AAA**) |
| `--cr-ink-secondary` | `--cr-ink-secondary` | `#44403c` | Editorial lead copy, role summaries, notes | On `#faf8f5` (**9.69:1 AAA**) |
| `--muted-foreground` | `--cr-muted` | `#66605a` | Due dates, project labels, salary captions | On `#faf8f5` (**5.85:1 AA**), on `#f3efe9` (**5.42:1 AA**) |
| `--primary` / `--accent` | `--cr-accent` | `#d93829` | Primary tactile CTAs, P1 urgency, active rings | `--primary-foreground` `#ffffff` (**4.62:1 AA**) |
| `--cr-accent-lip` | `--cr-accent-lip` | `#f7b5a8` | 3px tactile bottom lip on primary hero CTAs | Decorative press depth under `#d93829` |
| `--cr-accent-ink` | `--cr-accent-ink` | `#b91c1c` | Small P1 priority badge text on `#fff1ed` wash | On `#fff1ed` (**5.87:1 AA**) |
| `--highlight` | `--cr-highlight` | `#059669` | Match score progress ring stroke, solid badges | `--highlight-foreground` `#1c1917` (**4.64:1 AA**); UI graphic on `#ffffff` (**3.77:1 AA**) |
| `--cr-highlight-ink` / `--success` | `--cr-success` | `#047857` | Match badge text, completed task labels | On `#ecfdf5` (**5.21:1 AA**), on `#ffffff` (**5.48:1 AA**) |
| `--cr-pill-ink` | `--cr-pill-ink` | `#1c1917` | Committed charcoal pill CTAs (`"Apply Now"`) | `--cr-pill-fg` `#faf8f5` (**16.50:1 AAA**) |
| `--cr-marker` | `--cr-marker` | `#fde68a` | Inline butter highlight on interview quotes | `--cr-marker-ink` `#1c1917` (**14.04:1 AAA**) |
| `--cr-link` | `--cr-info` | `#1d5fa7` | Inline job description and guide links | On `#faf8f5` (**6.10:1 AA**) |
| `--warning` | `--cr-warning` | `#9a4a06` | Follow-up due soon and interview reminder text | On `#faf8f5` (**5.90:1 AA**), on `#fef3c7` (**5.62:1 AA**) |
| `--destructive` | `--cr-destructive` | `#be123c` | Form validation errors and archive warnings | `--destructive-foreground` `#ffffff` (**6.29:1 AA**) |
| `--border` | `--cr-border` | `#e7e2da` | Warm stone `1px` card and row hairlines | Escalates to `--cr-border-strong` (`#d6cfc4`) on hover |

### Dark Mode (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | UI Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#141210` | Warm espresso-charcoal canvas | `--foreground` `#f5f3ef` (**16.86:1 AAA**) |
| `--app-bg` | `#191613` | Dark workspace navigation rail | `--foreground` `#f5f3ef` (**16.12:1 AAA**) |
| `--surface` / `--card` | `#1f1c19` | Elevated dark task cards and match dossiers | `--foreground` `#f5f3ef` (**15.30:1 AAA**) |
| `--popover` / `--secondary` | `#292521` | Command palette, dropdowns, recessed filters | `--foreground` `#f5f3ef` (**13.72:1 AAA**) |
| `--foreground` | `#f5f3ef` | Primary warm bone headlines and task titles | On `#141210` (**16.86:1 AAA**) |
| `--muted-foreground` | `#a8a29e` | Dates, tags, compensation ranges, axis ticks | On `#141210` (**7.41:1 AAA**), on `#1f1c19` (**6.72:1 AA**) |
| `--primary` / `--accent` | `#f87171` | Luminous coral CTAs and focus rings | `--primary-foreground` `#141210` (**6.76:1 AA**) |
| `--highlight` / `--success` | `#34d399` | Luminous spring-mint match ring and milestones | `--highlight-foreground` `#141210` (**9.72:1 AAA**); on `#1f1c19` (**8.82:1 AAA**) |
| `--cr-pill-ink` | `#f5f3ef` | Inverted crisp bone pill buttons | `--cr-pill-fg` `#141210` (**16.86:1 AAA**) |
| `--cr-marker` | `#3b2f16` | Dark-mode warm umber highlight stroke | `--cr-marker-ink` `#fde68a` (**10.51:1 AAA**) |
| `--warning` | `#fbbf24` | Upcoming deadline and interview reminders | On `#1f1c19` (**10.16:1 AAA**) |
| `--destructive` | `#fda4af` | Validation error text and delete confirmation | `--destructive-foreground` `#141210` (**9.88:1 AAA**) |
| `--border` | `#302b26` | Warm dark stone card and checklist hairlines | Subtle separation with zero harsh white glare |

---

## 3. Typography Scale & Copy-Paste Recipes

Load `Plus Jakarta Sans` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`. Display headlines tighten tracking (`-0.025em`) while compact monospace badges open slightly (`+0.06em`) so checklists and match numbers read effortlessly.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Utility Class Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero H1** | `Plus Jakarta Sans` | `34px` → `44px` → `52px` | `700` | `-0.025em` / `1.12` | `font-sans text-[34px] sm:text-[44px] lg:text-[52px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--foreground)]` |
| **Section H2** | `Plus Jakarta Sans` | `24px` → `34px` | `600` | `-0.02em` / `1.20` | `font-sans text-[24px] sm:text-[34px] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **Workspace View H1** | `Plus Jakarta Sans` | `20px` → `26px` | `700` | `-0.018em` / `1.25` | `font-sans text-[20px] sm:text-[26px] font-bold tracking-[-0.018em] leading-[1.25] text-[var(--foreground)]` |
| **Card / Role Title** | `Plus Jakarta Sans` | `15px` → `17px` | `600` | `-0.01em` / `1.35` | `font-sans text-[15px] sm:text-[17px] font-semibold tracking-[-0.01em] leading-snug text-[var(--foreground)]` |
| **Task Row / Body** | `Plus Jakarta Sans` | `14px` → `15px` | `500` | `0em` / `1.55` | `text-[14px] sm:text-[15px] font-medium leading-[1.55] text-[var(--foreground)]` |
| **Editorial Prose** | `Plus Jakarta Sans` | `15px` → `16px` | `400` | `0em` / `1.62` | `text-[15px] sm:text-[16px] leading-[1.62] text-[var(--cr-ink-secondary)] max-w-[68ch]` |
| **Secondary Metadata** | `Plus Jakarta Sans` | `12px` → `13px` | `500` | `0em` / `1.45` | `text-[12.5px] font-medium text-[var(--muted-foreground)]` |
| **Match Score Numeral** | `JetBrains Mono` | `18px` → `20px` | `700` | `-0.03em` / `1.00` | `font-mono text-[19px] font-bold cr-tabular tracking-[-0.03em] text-[var(--cr-highlight-ink)]` |
| **Compensation / Metric** | `JetBrains Mono` | `12px` → `13px` | `600` | `-0.01em` / `1.30` | `font-mono text-[12px] font-semibold cr-tabular text-[var(--foreground)]` |
| **Eyebrow / Priority Pill** | `JetBrains Mono` | `10px` → `11px` | `600` | `+0.06em` / `1.20` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] cr-tabular` |

---

## 4. Surfaces, Borders, Radii & Elevation Ladder

- **Containers**:
  - Marketing / Editorial Canvas: `mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8`
  - Productivity Workspace Container: `mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8`
- **Radius Policy (`--radius: 0.5rem` / `8px`)**:
  - `4px` (`--radius-xs`): Priority flags, `<kbd>` shortcut chips, inline highlight tags.
  - `6px` (`--radius-sm`): Text inputs, sidebar navigation items, command palette rows.
  - `8px` (`--radius` / `--radius-md`): Task cards, match score cards, tactile primary CTAs, forms, and data tables.
  - `12px` (`--radius-lg`): Modal dialogs, featured editorial preview frames, and command palette containers.
  - `9999px` (`rounded-full`): Charcoal action pills (`.cr-btn-pill`), filter tabs, status badges, circular task checkboxes, and score rings.
- **Elevation Hierarchy (Warm Stone Shadows, Zero Heavy Blur)**:
  1. **Level 0 — Paper Ground**: `bg-[var(--background)]` (flat `#faf8f5` / `#141210`)
  2. **Level 1 — Recessed Rail / Strip**: `bg-[var(--app-bg)]` or `bg-[var(--secondary)] border border-[var(--border)]`
  3. **Level 2 — Floating Paper Card (`.cr-card`)**: `bg-[var(--card)] border border-[var(--border)] shadow-[var(--cr-shadow-card)]`
  4. **Level 3 — Hover Lift**: `transform: translate3d(0, -2px, 0); shadow-[var(--cr-shadow-lift)]`
  5. **Level 4 — Dialog / Palette / Toast**: `bg-[var(--popover)] border border-[var(--border)] shadow-[var(--cr-shadow-dialog)]`
  6. **Tactile Key Ledge (`.cr-btn-tactile`)**: `box-shadow: 0 3px 0 0 var(--cr-accent-lip)` collapsing to `1px` on `:active`.

---

## 5. Card Archetypes & Copy-Paste Primitives

- **Task Sheet Panel**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--cr-shadow-card)] divide-y divide-[var(--border)]`
- **AI Role Match Card**: `cr-card p-5 flex flex-col gap-4` combining a `64×64` spring-emerald SVG ring, company + role header, skill overlap chips (`bg-[var(--cr-highlight-wash)] text-[var(--cr-highlight-ink)]`), and footer charcoal pill action (`.cr-btn-pill`).
- **Dark Pipeline Strip**: `rounded-[var(--radius-lg)] bg-[var(--cr-band-dark)] text-[var(--cr-band-dark-ink)] p-6` highlighting live hiring metrics with `text-[var(--cr-band-dark-mint)]`.
- **Tactile Coral CTA**: `cr-btn-tactile inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold`
- **Committed Charcoal Pill**: `cr-btn-pill inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold`
- **Secondary Quiet Button**: `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--secondary)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--cr-border-strong)]`
- **Editorial Highlighter Span**: `<mark className="cr-mark">strong distributed systems portfolio</mark>`

---

## 6. Do's and Don'ts

### Do
- Keep light pages anchored on `#faf8f5` warm paper so pure `#ffffff` cards and task rows carry crisp figure-ground contrast without heavy drop shadows.
- Separate daily creation actions (`.cr-btn-tactile` terracotta `#d93829`) from committed navigation/hiring actions (`.cr-btn-pill` charcoal `#1c1917`) and AI fit readouts (`#059669` spring emerald).
- Show active filter states with crisp pill fills or soft pastel washes (`--cr-highlight-wash`, `--cr-accent-wash`, `--cr-butter-wash`) paired with accessible dark or deep-tinted ink.
- Lock every score percentage, compensation range, sprint count, and date into `font-mono cr-tabular`.

### Don't
- Never put white small text on `#059669` emerald backgrounds—use `#1c1917` charcoal ink (`4.64:1 AA`) or place `#047857` text inside `#ecfdf5` soft mint chips (`5.21:1 AA`).
- Never mix `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `bg-black`, or purple/indigo/fuchsia gradients into cards or heroes.
- Never hardcode `#faf8f5`, `#ffffff`, or `#1c1917` directly in JSX components—always consume semantic CSS variables so Dark mode works automatically.
- Never turn every badge on a page into saturated coral—keep terracotta focused on primary actions and P1 urgent flags.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Career — Tasks & Hiring** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.5`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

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
| `--chart-1` | `#059669` | `#34d399` | Primary series & lead KPI trend |
| `--chart-2` | `#d93829` | `#f87171` | Secondary comparison series |
| `--chart-3` | `#1c1917` | `#e7e5e4` | Positive / throughput / cohort series |
| `--chart-4` | `#d97706` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#1d5fa7` | `#60a5fa` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(28, 25, 23, 0.08)` | `rgba(245, 243, 239, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#66605a` | `#a8a29e` | Tabular tick labels & legend captions |
