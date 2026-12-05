# DESIGN.md — Microfeed — Social Stream Design System (v2.2.0)

## 1. Visual Thesis & Monochrome Stream Identity

**Microfeed — Social Stream** is a reading surface first and chrome second. Built for fast-moving public discussions, product dispatches, and community reply chains, it strips away nested boxes, loud shadows, and decorative gradients so human writing commands immediate attention.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light` — Default)**: Pure `#ffffff` stream background with ultra-crisp `1px` `#e5e5e5` hairline dividers between post rows, `#fafafa` composer and search fields, `#f5f5f5` companion sign-in panels, and jet `#0a0a0a` typography and solid pill buttons (`19.8:1` AAA). Color enters only with semantic intent: `#2563eb` cobalt for verified badges, topic tags, and `@mentions`; `#fef08a` soft highlighter ink behind trending markers; `#e11d48` rose for active likes; and `#047857` emerald for active reposts.
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Deep `#101010` charcoal canvas paired with `#181818` composer surfaces, `#262626` structural hairlines, crisp `#f5f5f5` primary ink (`17.5:1` AAA), inverted `#f5f5f5` primary pill buttons with `#101010` labels, and accessible `#60a5fa` cobalt links (`7.9:1` AAA).
- **Hairlines Over Cards**: Individual posts never wear borders around all four sides, card fills, or drop shadows. One centered `640px` column outlined in `1px solid var(--mf-border-column)` frames the entire reading stream while `1px` horizontal rules separate entries cleanly.
- **Calm Typographic Restraint**: `Inter` at `15px` / `21px` carries body prose, rail labels, and composer copy. Hierarchy emerges through weight (`600` author name against `400` post text) and contrast (`#0a0a0a` ink against `#666666` timestamps) rather than shouting font sizes, while `JetBrains Mono` with `tabular-nums` stabilizes every counter and timestamp.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--mf-bg` | `#ffffff` | Primary stream canvas and page ground | `--foreground` `#0a0a0a` (**19.8:1 AAA**) |
| `--surface` | `--mf-surface` | `#fafafa` | Inline composer box, search fields, subtle row hover | `--foreground` `#0a0a0a` (**19.0:1 AAA**) |
| `--secondary` | `--mf-surface-soft` | `#f5f5f5` | Companion account card, pricing strip, recessed chips | `--foreground` `#0a0a0a` (**18.2:1 AAA**) |
| `--mf-surface-selected` | `--mf-surface-selected` | `#f0f0f0` | Active navigation rail state | `--foreground` `#0a0a0a` (**17.3:1 AAA**) |
| `--foreground` | `--mf-ink` | `#0a0a0a` | Author names, post copy, headings, active icons | On `#ffffff` (**19.8:1 AAA**) |
| `--mf-ink-secondary` | `--mf-ink-secondary` | `#404040` | Action row counts and secondary summary text | On `#ffffff` (**10.4:1 AAA**) |
| `--muted-foreground` | `--mf-muted` | `#666666` | Timestamps, handles, placeholders, footer links | On `#ffffff` (**5.74:1 AA**), on `#fafafa` (**5.48:1 AA**) |
| `--primary` | `--mf-primary` | `#0a0a0a` | Primary pill CTA (`Publish`, `New post`, `Upgrade`) | `--primary-foreground` `#ffffff` (**19.8:1 AAA**) |
| `--highlight` | `--mf-cobalt` | `#2563eb` | Verified cobalt badge, topic tags, `@mentions`, focus rings | On `#ffffff` (**5.17:1 AA**); white tick on `#2563eb` (**5.17:1 AA**) |
| `--mf-marker-bg` | `--mf-marker-bg` | `#fef08a` | Trending topic highlight marker | `--mf-marker-ink` `#14330c` (**12.8:1 AAA**) |
| `--mf-like` | `--mf-like` | `#e11d48` | Active like heart icon and count ink | On `#ffffff` (**4.70:1 AA**) |
| `--mf-repost` | `--success` | `#047857` | Active repost toggle and healthy stream status | On `#ffffff` (**5.48:1 AA**) |
| `--warning` | `--mf-warning` | `#b45309` | Character warning and rate-limit advisory | On `#ffffff` (**5.02:1 AA**) |
| `--destructive` | `--mf-danger` | `#dc2626` | Over-limit validation and delete confirmation | `--destructive-foreground` `#ffffff` (**4.83:1 AA**) |
| `--border` | `--mf-border` | `#e5e5e5` | Ultra-crisp `1px` post row hairline divider | Subtle visual rhythm without noise |
| `--mf-border-column` | `--input` | `#d4d4d4` | `1px` reading rail frame and form field border | Transitions to `#2563eb` on focus |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#101010` | Dark monochrome stream ground | `--foreground` `#f5f5f5` (**17.5:1 AAA**) |
| `--surface` / `--card` | `#181818` | Dark composer surface and reading column | `--foreground` `#f5f5f5` (**16.3:1 AAA**) |
| `--popover` / `--secondary` | `#1d1d1d` | Composer modal sheet and command dialog | `--foreground` `#f5f5f5` (**15.4:1 AAA**) |
| `--foreground` | `#f5f5f5` | Primary author handles and post text | On `#101010` (**17.5:1 AAA**) |
| `--muted-foreground` | `#a3a3a3` | Timestamps, secondary metadata, axis ticks | On `#101010` (**7.3:1 AAA**), on `#181818` (**6.8:1 AA**) |
| `--primary` | `#f5f5f5` | Inverted crisp light pill CTA | `--primary-foreground` `#101010` (**17.5:1 AAA**) |
| `--highlight` | `#60a5fa` | Accessible dark-mode mentions and topic tags | On `#101010` (**7.9:1 AAA**) |
| `--mf-cobalt-badge` | `#2563eb` | Verified check badge fill with `#ffffff` tick | `#ffffff` tick (**5.17:1 AA**) |
| `--mf-like` | `#fb7185` | Dark active heart icon and count | On `#101010` (**7.3:1 AAA**) |
| `--mf-repost` | `#34d399` | Dark active repost indicator | On `#101010` (**10.1:1 AAA**) |
| `--border` | `#262626` | Dark `1px` post hairline divider | Clean row separation without glare |
| `--mf-border-column` | `#333333` | Dark `1px` reading rail outline | Frames the `640px` column clearly |

---

## 3. Typography Scale & Copy-Paste Tailwind Recipes

Load `Inter` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero / Modal Display** | `Inter` | `28px` → `36px` | `800` | `-0.03em` / `1.14` | `font-sans text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.14] text-[var(--foreground)]` |
| **Column Page Title** | `Inter` | `19px` → `20px` | `600` | `-0.015em` / `1.25` | `font-sans text-[20px] font-semibold tracking-[-0.015em] leading-[1.25] text-[var(--foreground)]` |
| **Companion Panel Title** | `Inter` | `18px` → `20px` | `700` | `-0.02em` / `1.25` | `font-sans text-[19px] font-bold tracking-[-0.02em] leading-[1.25] text-[var(--foreground)]` |
| **Author Handle / Primary CTA** | `Inter` | `15px` | `600` | `0em` / `1.40` | `font-sans text-[15px] font-semibold leading-[1.4] text-[var(--foreground)]` |
| **Post Body / Rail Label** | `Inter` | `15px` | `400` | `0em` / `1.45` | `font-sans text-[15px] font-normal leading-[1.45] text-[var(--foreground)]` |
| **Topic Tag / `@mention`** | `Inter` | `13px` → `15px` | `600` | `0em` / `1.40` | `font-sans text-[13px] font-semibold text-[var(--highlight)]` |
| **Action Count / Timestamp** | `JetBrains Mono` | `12px` → `13px` | `500` | `0em` / `1.40` | `mf-tabular font-mono text-[12px] font-medium text-[var(--muted-foreground)]` |
| **Caption / Footer Link** | `Inter` | `12px` | `400` | `0em` / `1.40` | `text-[12px] leading-[1.4] text-[var(--muted-foreground)]` |

---

## 4. Layout, Radii, Elevation & Z-Index Scale

- **Three-Column Desktop Shell (`>= 1200px`)**: `224px` left rail + `640px` centered conversation column + `320px` companion context panel (`gap: 24px`).
- **Drawer & Compact Tablet Width (`720px`–`1160px`)**: Switch top navigation cleanly to a 2-row sticky header or collapsible drawer so zero buttons overlap, keeping the `640px` conversation rail centered with generous margins.
- **Mobile (`<= 520px`)**: Full-width stream rail with `14px` outer padding, `16px` horizontal post row padding, and compact single-row action bar.
- **Radius Scale (`--radius: 0.75rem`)**:
  - `0px`: Individual post rows inside the column (flush hairline dividers only).
  - `8px` (`--radius-sm`): Nav rail rows, attached media frames, inline dispatch quotes.
  - `12px` (`--radius`): Composer box, settings cards, telemetry card, dropdown menus.
  - `16px` (`--radius-lg`): Search inputs, modal composer sheet, command palette.
  - `24px` (`--radius-column`): Outer reading rail and companion panel shell.
  - `9999px` (`--radius-pill`): Solid black primary CTAs, circular `36px` avatars, verified badges, notification dots.
- **Elevation Hierarchy**:
  1. Level 0 (Flat): Page canvas, left rail, individual post rows, header strip.
  2. Level 1 (Column Frame): `1px solid var(--mf-border-column)` + `--mf-shadow-column` (`0 0 12px rgba(10,10,10,0.04)`).
  3. Level 2 (Sheet & Palette): `var(--popover)` over `var(--backdrop)` with `--mf-shadow-sheet`.

---

## 5. Hero Card & Visual Centerpiece Architecture

Because Microfeed is a text-first conversation platform rather than a photography store, the Home hero pairs a **live instant composer** with a **Precision Stream Telemetry Card**:
- **Framing**: Crisp `1px solid var(--mf-border-column)` border, layered top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.7)` light / `rgba(255,255,255,0.08)` dark), and calm `--mf-shadow-column` lift.
- **Telemetry SVG**: Displays hourly conversation velocity across a 6-point grid with labeled `00h–24h` coordinate axes, an interactive timeframe toggle (`24h` / `7d`), a live peak marker dot, and **opaque rounded pill backdrops (`rx="4"`)** behind every SVG annotation so text never collides with lines or edges.
- **Interactive Coupling**: Publishing a post from the hero composer immediately inserts a new hairline row at the top of the stream AND increments the live telemetry counters (`Posts/hr`, `Active Replies`, `Verified Share`).

---

## 6. Component Archetypes & Do / Don't Guardrails

### Do
- Keep the page pure white (`#ffffff`) and text jet black (`#0a0a0a`) in Light mode; let neutral `#666666` carry timestamps and handles.
- Separate posts with `1px solid #e5e5e5` hairlines inside one `640px` rail.
- Reserve solid black pill CTAs (`#0a0a0a` / `#ffffff`) for the single primary action per screen.
- Reserve `#2563eb` cobalt for verified badges, topic tags, `@mentions`, and keyboard focus rings.
- Use `regular` weight icons for inactive items and `fill` weight icons for active nav links, liked hearts, and verified checks.

### Don't
- Never wrap every post inside separate shadowed cards or pastel boxes.
- Never place bright cobalt blue or yellow marker fills on primary CTA pills.
- Never use `rounded-3xl`, `shadow-2xl`, `bg-zinc-950`, `bg-neutral-950`, or purple/indigo/fuchsia gradients.
- Never render engagement counts, character limits, or timestamps without `tabular-nums`.
