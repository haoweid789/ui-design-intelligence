# DESIGN.md — Skylight — Conversational AI Design System (v2.2.0)

## 1. Visual Thesis & Atmospheric Conversational Identity

**Skylight — Conversational AI** creates an airy, serene assistant lobby and multi-turn workspace where the prompt composer is the architectural focal point—not loud promotional chrome.

- **Light Mode (`:root`, `[data-theme="light"]`, `.light` — Default)**: An expansive pale-sky canvas (`#f4f8ff`) washed with a soft azure halo (`#dbeafe` fading cleanly into the backdrop) over a subtle dot grid, paired with pure white translucent response cards (`#ffffff`), frosted glass prompt boxes (`rgba(255, 255, 255, 0.78)` with `12px` backdrop blur), quiet zinc conversation sidebars (`#f4f4f5`), and crisp near-black ink (`#18181b`). Royal sky blue (`#2563eb` with `#ffffff` ink) stays deliberately rare—reserved for the circular send control, active reasoning/search chips, and keyboard focus outlines—while decisive near-black slate pills (`#0f172a` with `#ffffff` ink) carry primary workspace CTAs.
- **Dark Mode (`[data-theme="dark"]`, `.dark`)**: Flips the daylight atmosphere into a calm midnight observatory: deep midnight sky canvases (`#0d111a`) with subtle `#172554` ambient halo light, `#0a0e16` conversation rails, elevated `#151c29` cards, `#1d2638` popovers, cloud-white `#f1f5f9` typography, `#94a3b8` metadata, luminous `#60a5fa` sky blue controls (`#0d111a` ink), and inverted crisp `#f1f5f9` pill CTAs.
- **Tactile Rounded Shell Geometry**: Balances crisp `16px` (`1rem`) cards, message bubbles, and modals against `24px` (`1.5rem`) frosted prompt composers, `12px` (`0.75rem`) form fields and auth buttons, `10px` (`0.625rem`) code panels, and `9999px` pill actions. Depth comes from soft blue-tinted translucency and crisp `1px` sky hairlines (`#d7e2f2` / `#c3d2e8`), never heavy dark drop shadows.
- **Measured Type Voice**: `Plus Jakarta Sans` handles both calm display headlines and crisp conversational prose, keeping headings tight (`-0.02em` to `-0.025em`) without heavy display clutter, while `JetBrains Mono` with `tabular-nums` anchors token counts, latency readouts, context limits, citation markers, and API code blocks.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--sk-bg` | `#f4f8ff` | Airy pale-sky page canvas & chat backdrop | `--foreground` `#18181b` (**16.63:1 AAA**) |
| `--app-bg` | `--sk-shell` | `#f4f4f5` | Quiet zinc sidebar rail & secondary workspace band | `--foreground` `#18181b` (**16.21:1 AAA**) |
| `--surface` / `--card` | `--sk-surface` | `#ffffff` | Assistant bubbles, persona cards, modals, sign-in card | `--foreground` `#18181b` (**17.72:1 AAA**) |
| `--secondary` / `--muted` | `--sk-surface-muted` | `#eaf1fb` | User message bubbles, recessed chips, skeleton bars | `--muted-foreground` `#52525b` (**6.80:1 AA**) |
| `--sk-glass` | `--sk-glass` | `rgba(255, 255, 255, 0.78)` | Frosted glass prompt composer (`12px` backdrop blur) | `--foreground` `#18181b` (**>= 16.8:1 AAA**) |
| `--sk-sky-haze` | `--sk-sky-haze` | `#dbeafe` | Soft azure hero ambient halo gradient stop | Decorative atmospheric wash |
| `--sk-sky-tint` | `--sk-sky-tint` | `#eff6ff` | Active `Deep Reason` / `Web Search` composer chip fill | `--primary` `#2563eb` (**4.75:1 AA**) |
| `--foreground` | `--sk-ink` | `#18181b` | Headings, chat copy, persona titles, wordmark | On `#f4f8ff` (**16.63:1 AAA**), on `#ffffff` (**17.72:1 AAA**) |
| `--sk-body-secondary` | `--sk-body-secondary` | `#3f3f46` | Supporting descriptions & secondary prose | On `#f4f8ff` (**9.81:1 AAA**) |
| `--muted-foreground` | `--sk-muted` | `#52525b` | Timestamps, token counts, footnotes, placeholders | On `#f4f8ff` (**7.26:1 AAA**), on `#ffffff` (**7.73:1 AAA**) |
| `--primary` / `--accent` | `--sk-blue` | `#2563eb` | Circular send button, active chips, links, focus ring | `--primary-foreground` `#ffffff` (**5.17:1 AA**) |
| `--sk-blue-hover` | `--sk-blue-hover` | `#1d4ed8` | Hover fill for royal sky blue controls & info badges | On `#eff6ff` (**6.16:1 AA**) |
| `--highlight` | `--sk-cta-dark` | `#0f172a` | Decisive pill CTAs (`New Conversation`, `Start Chat`) | `--highlight-foreground` `#ffffff` (**17.85:1 AAA**) |
| `--success` | — | `#047857` | Ready model & verified citation badge ink | On `#ffffff` (**5.48:1 AA**) |
| `--warning` | — | `#b45309` | Context quota & rate-limit warning status ink | On `#ffffff` (**5.02:1 AA**) |
| `--destructive` | `--danger` | `#dc2626` | Guardrail errors, form alerts, delete actions | `--destructive-foreground` `#ffffff` (**4.83:1 AA**) |
| `--border` | `--sk-border` | `#d7e2f2` | Crisp `1px` card, sidebar, and bubble hairlines | Transitions to `var(--focus-ring)` `#2563eb` on focus |
| `--input` | `--sk-border-strong` | `#c3d2e8` | Frosted composer outline & glass pill borders | High clarity over `#f4f8ff` sky backdrop |

### Dark Mode Tokens (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#0d111a` | Midnight-sky dark canvas | `--foreground` `#f1f5f9` (**17.24:1 AAA**) |
| `--app-bg` | `#0a0e16` | Deep night collapsible conversation sidebar | `--foreground` `#f1f5f9` (**17.90:1 AAA**) |
| `--surface` / `--card` | `#151c29` | Elevated night-slate cards & assistant bubbles | `--foreground` `#f1f5f9` (**15.58:1 AAA**) |
| `--popover` / `--secondary` | `#1d2638` | Command palette, dropdowns, user bubbles | `--foreground` `#f1f5f9` (**13.82:1 AAA**) |
| `--sk-glass` | `rgba(21, 28, 41, 0.80)` | Frosted dark glass prompt composer (`12px` blur) | `--foreground` `#f1f5f9` (**>= 15.5:1 AAA**) |
| `--foreground` | `#f1f5f9` | Cloud-white primary headings & chat prose | On `#0d111a` (**17.24:1 AAA**) |
| `--sk-body-secondary` | `#cbd5e1` | Secondary persona summaries & docs copy | On `#151c29` (**11.50:1 AAA**) |
| `--muted-foreground` | `#94a3b8` | Timestamps, model metadata, axis ticks | On `#0d111a` (**7.36:1 AAA**), on `#151c29` (**6.66:1 AA**) |
| `--primary` / `--accent` | `#60a5fa` | Luminous sky blue send button & focus outline | `--primary-foreground` `#0d111a` (**7.43:1 AAA**) |
| `--highlight` | `#f1f5f9` | Inverted crisp light pill CTA on dark surfaces | `--highlight-foreground` `#0d111a` (**17.24:1 AAA**) |
| `--success` | `#34d399` | Grounded citation & ready model status | On `#151c29` (**8.88:1 AAA**) |
| `--warning` | `#fbbf24` | Queue delay & quota threshold warning | On `#151c29` (**10.23:1 AAA**) |
| `--destructive` | `#f87171` | Error banners & destructive confirmations | `--destructive-foreground` `#0d111a` (**6.83:1 AA**) |
| `--border` | `rgba(241, 245, 249, 0.14)` | Faint light perimeter rings on night cards | Subtle elevation without harsh neon edges |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Conversational Telemetry Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#2563eb` | `#60a5fa` | Tokens per second throughput / primary assistant metric |
| `--chart-2` | `#0f172a` | `#f1f5f9` | Reasoning depth / grounded citation share |
| `--chart-3` | `#0891b2` | `#38bdf8` | Web retrieval & tool latency |
| `--chart-4` | `#d97706` | `#fbbf24` | Queue wait & context cache misses |
| `--chart-5` | `#e11d48` | `#fb7185` | Guardrail blocks & request timeouts |

> **Zero Hardcoded Hex Rule**: Bind every surface, foreground, border, glass backdrop, and chart stroke directly to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--card)`, `var(--sk-glass)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`) so Light ↔ Dark switching stays 100% lossless.

---

## 3. Full Typography Scale & Copy-Paste Utility Recipes

Load `Plus_Jakarta_Sans` (`--font-sans`, `--font-display`) and `JetBrains_Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sky Hero Display H1** | `Plus Jakarta Sans` | `34px` → `48px` → `56px` | `500`–`600` | `-0.025em` / `1.12` | `font-sans text-[34px] sm:text-[48px] lg:text-[56px] font-medium tracking-[-0.025em] leading-[1.12] text-[var(--highlight)]` |
| **Section H2** | `Plus Jakarta Sans` | `26px` → `34px` | `600` | `-0.02em` / `1.20` | `font-sans text-[26px] sm:text-[34px] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]` |
| **Workspace Header H1** | `Plus Jakarta Sans` | `20px` → `24px` | `600` | `-0.015em` / `1.25` | `font-sans text-[20px] sm:text-[24px] font-semibold tracking-[-0.015em] leading-[1.25] text-[var(--foreground)]` |
| **Persona Card Title** | `Plus Jakarta Sans` | `14px` → `16px` | `600` | `-0.01em` / `1.35` | `font-sans text-[14px] sm:text-[16px] font-semibold tracking-[-0.01em] leading-snug text-[var(--foreground)]` |
| **Prompt & Chat Prose** | `Plus Jakarta Sans` | `15px` → `16px` | `400` | `0em` / `1.60` | `text-[15px] sm:text-[16px] leading-[1.6] text-[var(--foreground)]` |
| **Secondary / Helper Copy** | `Plus Jakarta Sans` | `13px` → `14px` | `400` | `0em` / `1.50` | `text-[13px] sm:text-[14px] leading-relaxed text-[var(--sk-body-secondary)]` |
| **Usage KPI Figure** | `JetBrains Mono` | `26px` → `32px` | `600` | `-0.025em` / `1.10` | `font-mono text-[26px] sm:text-[32px] font-semibold tabular-nums tracking-[-0.025em] text-[var(--foreground)]` |
| **Token / Latency Metadata** | `JetBrains Mono` | `11px` → `12px` | `500` | `0em` / `1.35` | `font-mono text-[11px] font-medium tabular-nums text-[var(--muted-foreground)]` |
| **Code & Prompt Snippet** | `JetBrains Mono` | `13px` → `14px` | `400` | `0em` / `1.55` | `font-mono text-[13px] leading-[1.55] text-[var(--foreground)]` |
| **Section Eyebrow** | `JetBrains Mono` | `10px` → `11px` | `600` | `+0.08em` / `1.20` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Surfaces, Borders, Radii, Shadows & Card Archetypes

### Container & Grid Cadence
- **Hero Prompt Stage**: `mx-auto max-w-[780px] px-4 sm:px-6` centered inside an airy pale-sky viewport (`min-h-[78vh]`).
- **Editorial & Docs Container**: `mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8`.
- **Conversational Workspace**: `min-h-screen flex` with collapsible `w-68` zinc sidebar (`bg-[var(--app-bg)]`) beside an independently scrollable `.sk-sky-backdrop` message column (`max-w-[780px]` inner reading measure).

### Border Radius Scale (`--radius: 1rem`)
- `10px` (`0.625rem`, `rounded-[var(--radius-sm)]`): Code panels, persona emblem tiles, compact badges.
- `12px` (`0.75rem`, `rounded-[var(--radius-btn)]`): Form inputs, auth provider buttons, sidebar conversation rows, command palette rows.
- `16px` (`1rem`, `rounded-[var(--radius)]`): Persona cards, assistant & user bubbles, modals, settings panels, pricing tiers.
- `24px` (`1.5rem`, `rounded-[var(--radius-composer)]`): Signature frosted glass prompt composer.
- `9999px` (`rounded-full`): Decisive near-black CTAs, frosted starter pills, Deep Reason / Web Search mode chips, circular send button, and status pills.

### Elevation & Translucent Depth Hierarchy
1. **Base Sky Canvas**: `bg-[var(--background)]` + `.sk-sky-backdrop` (flat atmospheric halo, zero box shadow).
2. **Zinc Conversation Shell**: `bg-[var(--app-bg)] border-r border-[var(--border)]` (quiet separation without shadow).
3. **Persona & Response Card (`.sk-persona-card`)**: `border border-[var(--border)] shadow-[var(--sk-shadow-card)]`.
4. **Frosted Glass Pill (`.sk-glass-pill`)**: `backdrop-blur-md border-[var(--sk-border-strong)] shadow-[var(--sk-shadow-pill)]`.
5. **Frosted Prompt Composer (`.sk-glass-composer`)**: `backdrop-blur-md border-[var(--sk-border-strong)] shadow-[var(--sk-shadow-composer)]` elevating smoothly to `--sk-shadow-composer-focus` on `:focus-within`.

### Four Signature Card Archetypes
1. **Frosted Prompt Card**: Translucent glass surface (`--sk-glass`), borderless inner textarea, bottom toolbar with reasoning/search toggle chips left and circular royal blue send button right.
2. **Persona Directory Card**: Pale sky/azure swatch header strip (`--sk-swatch-1..4`) holding icon tile, persona name, copy/pin icons; white body with description, tabular context/latency footer, and dark pill `"Start Chat"` CTA.
3. **Rule-Separated Research / Release Row**: Unboxed full-width publication row separated by `1px var(--border)` top hairlines (`py-5`) with a `140px` tabular date column left and clean title right—avoid boxing editorial index lists into redundant cards.
4. **Floating Sign-In Card**: Centered `max-w-sm` pure white rounded `16px` card floating over a pale sky backdrop with decisive near-black auth buttons, subtle `"OR"` separator, and email outline control.

---

## 5. Copy-Paste Component Recipes

- **Decisive Primary Pill CTA**: `sk-btn-dark-pill inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold`
- **Circular Royal Blue Send Action**: `sk-btn-send inline-flex h-9 w-9 items-center justify-center`
- **Frosted Glass Starter Pill**: `sk-glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[var(--foreground)]`
- **Active Composer Toggle Chip**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--sk-sky-tint)] px-3 py-1 text-xs font-medium text-[var(--primary)]`
- **Inactive Composer Toggle Chip**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--sk-border-strong)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--sk-body-secondary)] hover:text-[var(--foreground)]`
- **Form Input**: `w-full rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none`
- **Validation Error Field**: `border-[var(--destructive)] bg-[var(--destructive-wash)]` paired with `font-mono text-[11px] text-[var(--destructive)]`

---

## 6. Do's and Don'ts

### Do
- Keep `--primary` (`#2563eb` / `#60a5fa`) scarce so the circular send button and active reasoning chip immediately guide the eye.
- Pair frosted glass prompt boxes (`.sk-glass-composer`) with subtle azure halo washes (`.sk-sky-backdrop`) so backdrop translucency reads cleanly.
- Use decisive near-black pill CTAs (`var(--highlight)`) on light surfaces and inverted cloud-white pill CTAs on dark surfaces.
- Format every token counter, latency figure, context limit, and price in `font-mono tabular-nums`.
- Separate release notes and research index items with crisp `1px var(--border)` rules rather than heavy card chrome.

### Don't
- Do not fill every page button or navigation pill with `#2563eb` blue—overusing accent blue dilutes the calm conversational hierarchy.
- Do not give the inner prompt `<textarea>` its own outline border—the outer `.sk-glass-composer` shell frames the input cleanly.
- Do not use `rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `bg-zinc-950`, or purple/indigo/fuchsia gradients (`lint.json` rejects them).
- Do not put harsh pure-black drop shadows on pale sky surfaces—use Skylight's soft blue-tinted elevation tokens.
- Do not include third-party AI lab trademarks, model brand names, or borrowed benchmark claims anywhere in UI copy or docs.
