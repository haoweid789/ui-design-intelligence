# DESIGN.md — Clarity — Answer Engine Visual Specification (v2.2.0)

## 1. Visual Architecture Thesis

**Clarity — Answer Engine** combines the calm legibility of a modern research publication with the operational precision of a citation-first answer workspace. Rather than competing with synthesized knowledge through heavy borders, dark-only glare, or noisy multi-hue chrome, Clarity organizes every viewport around four quiet structural layers:

1. **Paper-White Reading Canvas (`#fcfcfa`)**: Light surfaces open on a warm paper-white ground that prevents clinical glare during prolonged reading. A subtle radial teal halo (`--cl-prompt-glow`) breathes strictly behind the centered prompt composer on home and discovery views—never behind the navigation rail.
2. **Deep Teal-Navy Ink (`#13343b`) Replacing Harsh Black**: Headlines, prose, icons, and hairlines derive from deep teal-navy ink rather than neutral `#000000`. Muted metadata (`#4f686e`) and `1px` translucent hairlines (`rgba(19, 52, 59, 0.12)`) inherit the same oceanic undertone so every border and caption feels unified.
3. **Subtle Tonal Separation (`#f3f3ee`) + Crisp White Cards (`#ffffff`)**: Quiet navigation items, starter prompt cards, and segmented control tracks sit on `#f3f3ee`. Only active working surfaces—the floating prompt pill, source citation cards, and popovers—step up to crisp `#ffffff` with barely perceptible elevation.
4. **Rationed Clarity Teal (`#20808d`) & Obsidian Highlight (`#0f172a`)**: Primary teal (`#20808d` with white ink at `4.63:1 AA`) anchors inquiry submission, inline citation chips (`[1]`, `[2]`), active mode indicators, and verified tags. Deep obsidian-slate (`#0f172a`) grounds secondary committed pills and dark API/benchmark showcase panels.

---

## 2. Complete Color Matrix & WCAG 2.2 Contrast Audit

All foreground/background pairings below are mathematically verified against WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` large text and UI components).

### Light Mode (`:root, [data-theme="light"], .light`)

| Semantic Token | Clarity Alias | Hex / Value | Role | Paired Surface | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` | `--cl-bg` | `#fcfcfa` | Warm paper-white reading canvas | — | — | Surface |
| `--app-bg` | `--app-bg` | `#f6f6f2` | Quiet left navigation rail backdrop | — | — | Surface |
| `--surface` | `--cl-surface` | `#f3f3ee` | Starter cards, active rail pill, query chips | — | — | Surface |
| `--card` / `--popover` | `--cl-card` | `#ffffff` | Floating prompt pill, source cards, modals | — | — | Surface |
| `--border` | `--cl-hairline` | `#dde3e4` / `rgba(19,52,59,0.12)` | 1px structural hairline rules & card outlines | `#ffffff` | Structural | Hairline |
| `--foreground` | `--cl-ink` | `#13343b` | Editorial headlines, primary labels, icons | `#fcfcfa` / `#ffffff` | `12.92:1` / `13.27:1` | AAA |
| `--cl-ink-secondary` | `--cl-ink-secondary` | `#2d4c53` | Synthesized long-form answer prose | `#fcfcfa` | `9.00:1` | AAA |
| `--muted-foreground` | `--cl-muted` | `#4f686e` | Source domains, dates, inactive mode tabs | `#fcfcfa` / `#f3f3ee` | `5.78:1` / `5.33:1` | AA |
| `--cl-subtle` | `--cl-subtle` | `#61777c` | Placeholder hints and legal footer links | `#fcfcfa` | `4.61:1` | AA |
| `--primary` / `--accent` | `--cl-accent` | `#20808d` | Submit trigger, primary CTA, active indicator | `#ffffff` ink on `#20808d` | `4.63:1` | AA |
| `--cl-accent-hover` | `--cl-accent-hover` | `#196b76` | Hover state for primary teal buttons | `#ffffff` ink on `#196b76` | `6.17:1` | AA |
| `--cl-accent-ink` | `--cl-accent-ink` | `#176772` | Inline citation `[1]` labels & teal badge text | `#e6f3f5` / `#fcfcfa` | `5.75:1` / `6.35:1` | AA |
| `--highlight` | `--cl-highlight` | `#0f172a` | Secondary committed pill & dark showcase panel | `#fcfcfa` ink on `#0f172a` | `17.38:1` | AAA |
| `--success` | `--cl-success` | `#126e45` | Verified primary-source status & gain deltas | `#fcfcfa` / `#ffffff` | `6.12:1` / `6.28:1` | AA |
| `--warning` | `--cl-warning` | `#9a5608` | Partial coverage & stale-index cautions | `#fcfcfa` | `5.51:1` | AA |
| `--destructive` | `--cl-destructive` | `#b62d3c` | Unverified claim alert & retrieval errors | `#fcfcfa` / `#ffffff` ink | `5.96:1` / `6.12:1` | AA |

### Dark Mode (`[data-theme="dark"], .dark`)

| Semantic Token | Dark Hex / Value | Role | Paired Surface | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` | `#14181a` | Deep slate-teal reading canvas | — | — | Surface |
| `--app-bg` | `#171c1f` | Dark navigation rail chrome | — | — | Surface |
| `--surface` | `#1d2326` | Tonal dark starter cards, chips, active rail | — | — | Surface |
| `--card` / `--popover` | `#20272b` | Dark floating prompt pill, source cards, dialogs | — | — | Surface |
| `--border` | `#2a3338` | Subtle dark 1px structural divider | `#20272b` | Structural | Hairline |
| `--foreground` | `#eef3f4` | Cool paper headlines & primary reading ink | `#14181a` / `#1d2326` | `15.96:1` / `14.21:1` | AAA |
| `--cl-ink-secondary` | `#cbd7da` | Synthesized long-form dark answer body | `#14181a` | `12.14:1` | AAA |
| `--muted-foreground` | `#92a6ab` | Source domains, dates, muted rail headings | `#14181a` / `#1d2326` | `7.03:1` / `6.26:1` | AAA / AA |
| `--primary` / `--accent` | `#38b2c2` | Luminous dark-mode teal primary & focus ring | `#14181a` ink on `#38b2c2` | `7.07:1` | AAA |
| `--cl-accent-hover` | `#4fc3d2` | Hover teal in dark mode | `#14181a` ink on `#4fc3d2` | `8.57:1` | AAA |
| `--highlight` | `#e2ecee` | High-contrast inverted pill anchor | `#14181a` ink on `#e2ecee` | `14.86:1` | AAA |
| `--success` | `#38c78a` | Verified source telemetry in dark mode | `#1d2326` | `7.35:1` | AAA |
| `--warning` | `#f2b94b` | Coverage & freshness caution ink | `#1d2326` | `8.95:1` | AAA |
| `--destructive` | `#f06a78` | Retrieval failure & contradiction warning | `#1d2326` / `#14181a` ink | `5.33:1` / `5.99:1` | AA |

---

## 3. Typography Scale, Tracking & Two-Voice Discipline

Load `Instrument_Serif`, `Inter`, and `JetBrains_Mono` via `next/font/google` in `src/app/layout.tsx`.

- **Voice 1 — Editorial Reading (`Instrument Serif`)**: Speaks whenever a page is read—hero statements, centered inquiry greetings, synthesized brief titles, and discovery lead stories. Keep weight at `400` so authority comes from scale and crisp serif proportion rather than heavy bolding.
- **Voice 2 — Operational Chrome (`Inter`)**: Speaks whenever something is operated—sidebar links, floating prompt input, source titles, mode switches, and `64ch`–`68ch` answer prose (`weight: 400` body, `500` interactive labels).
- **Voice 3 — Verifiable Evidence (`JetBrains Mono`)**: Enforces strict `.cl-tabular` (`tabular-nums`) alignment on `[1]..[n]` citation chips, source counts, retrieval latency (`1.12s`), token budgets, confidence percentages, and keyboard shortcuts.

| Role | Family | Size (`px` / `rem`) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero H1** | Instrument Serif | `48px` / `3rem` | `400` | `52px` (`1.08`) | `-0.02em` | Landing hero & major editorial statement |
| **Inquiry Prompt Heading** | Instrument Serif | `32px` / `2rem` | `400` | `38px` (`1.18`) | `-0.015em` | Centered question above `FloatingPromptBar` |
| **Brief Title H1** | Instrument Serif | `28px` / `1.75rem` | `400` | `34px` (`1.21`) | `-0.015em` | Active research brief title & discovery leads |
| **Section Heading H2** | Inter | `20px` / `1.25rem` | `500` | `26px` (`1.30`) | `-0.015em` | Sub-sections inside synthesized answers & settings |
| **Card & Source Title** | Inter | `15px` / `0.9375rem` | `500` | `21px` (`1.40`) | `-0.01em` | Source citation cards, starter cards, dialogs |
| **Answer Prose Body** | Inter | `16px` / `1rem` | `400` | `26px` (`1.625`) | `-0.008em` | Grounded reading paragraphs (`max-w-[68ch]`) |
| **Prompt Input Copy** | Inter | `15px` / `0.9375rem` | `400` | `22px` (`1.47`) | `0` | Textarea copy inside `FloatingPromptBar` |
| **UI Control & Rail** | Inter | `13.5px` / `0.843rem` | `500` | `18px` (`1.33`) | `0` | Buttons, mode pills, sidebar navigation items |
| **Citation Index Pill** | JetBrains Mono | `11px` / `0.6875rem` | `600` | `16px` (`1.45`) | `0` | Inline `[1]`–`[9]` clickable citation anchors |
| **Source Domain / Provenance** | JetBrains Mono | `11px` / `0.6875rem` | `400` | `16px` (`1.45`) | `+0.02em` | Publisher domains, timestamps, latencies, kbd caps |

---

## 4. Surfaces, Hairlines, Radii & Elevation Grammar

### Spacing Rhythm (`4px` / `8px` Scale)
- Micro inline gaps: `4px` (`xxs`) inside citation pills and segmented switch tracks; `8px` (`xs`) between rail rows and source tags.
- Card & toolbar spacing: `12px` (`sm`) inside compact toolbars; `16px` (`md`) inside source cards and starter cards.
- Section separation: `24px` (`lg`) between answer blocks and grid gutters; `32px` (`xl`) header padding; `80px` (`section`) vertical cadence between marketing chapters.

### Border Radius Scale (Rounded `0.75rem` Card Anchor)
| Token | Value | Use |
| :--- | :--- | :--- |
| `--radius-xs` | `4px` (`0.25rem`) | Keyboard shortcut caps (`⌘K`), compact inline code tags |
| `--radius-sm` | `8px` (`0.5rem`) | Rail items, secondary form inputs, compact outline buttons |
| `--radius` / `--radius-md` | `12px` (`0.75rem`) | Source citation cards, starter inquiry cards, metric tiles, settings cards |
| `--radius-lg` | `16px` (`1rem`) | Command palette modal, auth card, featured pricing tier |
| `--radius-composer` | `20px` (`1.25rem`) | Centered `FloatingPromptBar` composer shell |
| `--radius-pill` | `9999px` (`rounded-full`) | Mode switcher, filter chips, primary pill CTAs, inline citation chips, submit circle |

### Elevation & Shadow Hierarchy
Depth in Clarity comes primarily from **paper luminance steps** (`#f3f3ee` → `#fcfcfa` → `#ffffff`) and `1px` teal-tinted hairlines. Shadows stay restrained:
- **Level 0 (Flat)**: Left rail, reading prose column, hairline index rows, FAQ dividers — zero shadow.
- **Level 1 (`--cl-shadow-card`)**: Source citation cards, KPI tiles, and discovery cards (`0 1px 2px rgba(19,52,59,0.04), 0 4px 14px -6px rgba(19,52,59,0.06)`).
- **Level 2 (`--cl-shadow-prompt`)**: Centered `FloatingPromptBar` hovering over `--cl-prompt-glow`.
- **Level 3 (`--cl-shadow-elevated`)**: Focused prompt composer, `CommandPalette` modal, and popover sheets.

---

## 5. Card & Component Archetypes

1. **Floating Prompt Composer (`.cl-prompt-shell`)**: `max-w-[680px]` centered `--card` at `20px` radius with `1px solid var(--border)`, smooth teal focus halo on `:focus-within`, bottom control row holding segmented `Search` / `Deep Brief` / `Academic` pill switcher (`--cl-toggle-track`), scope selector, and `36px` circular `--accent` submit button.
2. **Source Citation Card (`.cl-surface-card`)**: `12px`-rounded white card showing monochrome numbered citation badge (`01`), domain favicon glyph + `JetBrains Mono` domain (`kestrel.example.com`), 2-line title, publication date, and `<StatusBadge />` verification indicator. Clicking highlights linked paragraphs in the reading column.
3. **Starter Inquiry Tile**: Tonal `--surface` (`#f3f3ee` / `#1d2326`) `12px`-rounded button with `1px solid var(--border)`, `16px` icon, concise question label, and single-line category tag; clicking populates and submits the prompt bar.
4. **Grounded Answer Block**: Borderless prose directly on `--background` constrained to `max-w-[68ch]`, using `16px` `Inter` (`leading-[1.625]`), `Instrument Serif` question title above, inline `.cl-citation-pill` buttons (`[1]`, `[2]`), and a subtle `1px` bottom rule before follow-up questions.
5. **Dark Grounding Benchmark Panel (`--cl-panel-dark`)**: Obsidian-slate (`#0f172a`) container at `16px` radius reserved for API curl/TypeScript examples and citation-accuracy scorecards so technical blocks anchor visually without polluting everyday reading chrome.

---

## 6. Do's and Don'ts

### Do
- Pair `Instrument Serif` display titles with `Inter` operational controls and `JetBrains Mono` tabular citations.
- Keep all body ink in deep teal-navy (`#13343b` light / `#eef3f4` dark) and derive every hairline from translucent ink tints.
- Constrain synthesized answers and long-form articles to `64ch`–`68ch` (`max-w-[68ch]`) for sustained reading comfort.
- Keep primary teal (`#20808d` / `#38b2c2`) purposeful: submit trigger, inline citation chips, active research scope, and keyboard focus rings.
- Bind every component strictly to CSS custom properties so Light and Dark modes preserve verified WCAG 2.2 AA/AAA contrast automatically.

### Don't
- Never use harsh `#000000` (`bg-black`, `text-black`), cold `bg-slate-950`, or neon rainbow gradients (`from-indigo-500`, `from-purple-500`).
- Never apply `rounded-2xl`, `rounded-3xl`, or heavy `shadow-2xl` drop shadows to static cards.
- Never place `--cl-prompt-glow` behind the left navigation rail or exaggerate it into a saturated band.
- Never display synthetic answers without linked source cards and numbered inline citation controls.
- Never hardcode `#hex` colors inside JSX `className` utilities or inline `style` objects.
