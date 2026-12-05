# DESIGN.md — Broadsheet — Tech Editorial Design System (v2.2.0)

## 1. Visual Thesis & High-Voltage Editorial Identity

**Broadsheet — Tech Editorial** fuses high-contrast tech journalism, magazine cover drama, and structured headless CMS precision into a single dual-mode visual language.

- **Default Dark Editorial Canvas (`:root`, `[data-theme="dark"]`, `.dark`)**: Near-black `#111114` canvas (`--background`) paired with elevated `#1c1c21` slate tiles (`--surface` / `--card`), `#24242b` raised controls, and crisp `#f4f4f6` primary ink (`17.16:1 AAA`). High-voltage acid-mint (`#3cffd0`, ALWAYS paired with `#0b0d0e` dark ink at `15.22:1 AAA`) and electric violet (`#6c2eff`, paired with `#ffffff` ink at `6.05:1 AA`) operate as structural editorial signals and saturated color-block feature tiles rather than soft background washes.
- **Broadsheet Paper Light Mode (`[data-theme="light"]`, `.light`)**: Warm newsprint paper (`#fafaf9`) paired with crisp white cards (`#ffffff`), ink black typography (`#111114`, `18.05:1 AAA`), `#d6d5d0` / `#111114` print column rules, and calibrated deep mint-teal (`#0f766e` with `#ffffff` ink at `5.47:1 AA`) plus royal editorial violet (`#5b21b6` with `#ffffff` ink at `8.98:1 AAA`).
- **Flat Hairline & Color-Block Depth (Zero Soft Drop Shadows)**: Broadsheet strips away traditional floating card shadows entirely. Spatial separation relies on crisp `1px` solid borders (`rgba(244,244,246,0.18)` dark / `#d6d5d0` light), `1px` dashed ultraviolet StoryStream rails (`#5424cc`), `2px` inset mint active underlines, and full-bleed solid color-block story tiles (acid-mint, electric violet, signal amber, hot coral, spotlight white).
- **Editorial Typography Tension**: Bold, tight-tracked `Space Grotesk` display headlines (`-0.03em` to `-0.04em` tracking, `0.94`–`1.08` line-height) shout above clean `Inter` reading decks (`1.55`–`1.65` line-height) and uniformed UPPERCASE `JetBrains Mono` timestamps, category kickers, and review scores (`tabular-nums`, `+0.09em` tracking).

---

## 2. Empirical Palette Matrix & WCAG 2.2 Contrast Verification

### Dark Mode Tokens (`:root`, `[data-theme="dark"]`, `.dark` — Default)

| Semantic Token | Brand Alias | Hex / RGBA | Editorial Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--bs-bg` | `#111114` | Primary dark editorial canvas | `--foreground` `#f4f4f6` (**17.16:1 AAA**) |
| `--app-bg` | `--bs-app-bg` | `#0b0b0e` | Recessed CMS workspace & live-wire gutter | `--foreground` `#f4f4f6` (**18.20:1 AAA**) |
| `--surface` / `--card` | `--bs-surface` | `#1c1c21` | Secondary slate story tiles, filter strips, popovers | `--foreground` `#f4f4f6` (**15.45:1 AAA**) |
| `--secondary` / `--muted` | `--bs-surface-raised` | `#24242b` | Raised controls, code blocks, skeleton tracks | `--foreground` `#f4f4f6` (**13.95:1 AAA**) |
| `--foreground` | `--bs-ink` | `#f4f4f6` | Headlines, masthead wordmark, primary titles | On `#111114` (**17.16:1 AAA**) |
| `--bs-ink-secondary` | `--bs-ink-secondary` | `#d4d4dc` | Long-form article decks & body paragraphs | On `#111114` (**12.79:1 AAA**) |
| `--muted-foreground` | `--bs-muted` | `#9e9ea8` | StoryStream timestamps, author bylines, axis ticks | On `#111114` (**7.10:1 AAA**), on `#1c1c21` (**6.39:1 AA**) |
| `--primary` / `--accent` | `--bs-mint` | `#3cffd0` | Acid-mint CTAs, active borders, live wire, focus ring | `--primary-foreground` `#0b0d0e` (**15.22:1 AAA** — NEVER white ink) |
| `--primary-foreground` | `--bs-mint-ink` | `#0b0d0e` | Exclusive ink color on acid-mint CTAs & mint tiles | On `#3cffd0` (**15.22:1 AAA**) |
| `--highlight` | `--bs-violet` | `#6c2eff` | Electric violet color-block tiles & promotional accents | `--highlight-foreground` `#ffffff` (**6.05:1 AA**) |
| `--bs-violet-text` | `--exclusive-foreground` | `#b794ff` | Accessible violet kicker/badge text on dark canvas | On `#111114` (**7.80:1 AAA**) |
| `--bs-rail` | `--bs-rail` | `#5424cc` | `1px` vertical dashed StoryStream timeline rail | Decorative structural spine paired with `#3cffd0` nodes |
| `--bs-link-hover` | `--bs-link-hover` | `#60a5fa` | Universal headline & inline link hover activation blue | On `#111114` (**7.41:1 AAA**) |
| `--warning` | `--warning` | `#fbbf24` | Review scores, embargo alerts, draft notices | On `#1c1c21` (**10.17:1 AAA**) |
| `--destructive` | `--destructive` | `#fb7185` | Corrections, validation errors, danger zone actions | On `#111114` (**7.00:1 AAA**); `#0b0d0e` ink on fill (**7.10:1 AAA**) |
| `--border` | `--bs-border` | `rgba(244, 244, 246, 0.18)` | Crisp `1px` hairline card perimeter & divider | Transitions to `var(--primary)` on hover/focus |

### Light Mode Tokens (`[data-theme="light"]`, `.light` — Broadsheet Paper)

| Semantic Token | Hex / RGBA | Editorial Role | Verified WCAG 2.2 Contrast |
| :--- | :--- | :--- | :--- |
| `--background` | `#fafaf9` | Broadsheet warm newsprint paper canvas | `--foreground` `#111114` (**18.05:1 AAA**) |
| `--app-bg` | `#f3f2ef` | Recessed editorial CMS desk paper backdrop | `--foreground` `#111114` (**16.90:1 AAA**) |
| `--surface` / `--card` | `#ffffff` | Crisp white story tiles, tables, & dialogs | `--foreground` `#111114` (**18.85:1 AAA**) |
| `--foreground` | `#111114` | Newsprint ink black headlines & titles | On `#fafaf9` (**18.05:1 AAA**) |
| `--bs-ink-secondary` | `#3b3b42` | Long-form reading body prose on paper | On `#fafaf9` (**10.64:1 AAA**) |
| `--muted-foreground` | `#5c5c66` | Bylines, mono timestamps, & chart ticks | On `#fafaf9` (**6.33:1 AA**), on `#ffffff` (**6.61:1 AA**) |
| `--primary` / `--accent` | `#0f766e` | Deep mint-teal CTA, active pill, & focus ring | `--primary-foreground` `#ffffff` (**5.47:1 AA**); on paper (**5.24:1 AA**) |
| `--highlight` | `#5b21b6` | Print-calibrated electric violet highlight & rail | `--highlight-foreground` `#ffffff` (**8.98:1 AAA**) |
| `--bs-link-hover` | `#1d4ed8` | Print-mode link & headline hover activation blue | On `#ffffff` (**6.70:1 AA**) |
| `--warning` | `#a16207` | Light-mode embargo & review warning ink | On `#fafaf9` (**4.71:1 AA**) |
| `--destructive` | `#be123c` | Correction banners & form validation errors | `--destructive-foreground` `#ffffff` (**6.29:1 AA**) |
| `--border` / `--bs-border-strong` | `#d6d5d0` / `#111114` | `1px` print column rules & emphasized dialog borders | Crisp separation with zero drop shadows |

### Saturated Feature Color-Block Matrix (`FeatureBlockCard.tsx`)

| Variant | Background Token | Foreground Token | Verified Contrast | Editorial Role |
| :--- | :--- | :--- | :--- | :--- |
| `mint` | `--bs-tile-mint` (`#3cffd0`) | `--bs-tile-mint-ink` (`#0b0d0e`) | **15.22:1 AAA** | Flagship breaking tech dispatch or launch cover |
| `violet` | `--bs-tile-violet` (`#6c2eff` / `#5b21b6`) | `--bs-tile-violet-ink` (`#ffffff`) | **6.05:1 AA** / **8.98:1 AAA** | Deep-dive investigation or headless CMS spotlight |
| `amber` | `--bs-tile-amber` (`#ffd60a` / `#facc15`) | `--bs-tile-amber-ink` (`#0b0d0e` / `#111114`) | **13.80:1 AAA** / **12.31:1 AAA** | Hardware review verdict or lab benchmark score |
| `coral` | `--bs-tile-coral` (`#ff4d79`) | `--bs-tile-coral-ink` (`#0b0d0e`) | **6.11:1 AA** | Live-event coverage block or urgent wire alert |
| `spotlight` | `--bs-tile-spotlight` (`#ffffff` / `#111114`) | `--bs-tile-spotlight-ink` (`#111114` / `#fafaf9`) | **18.85:1 AAA** / **18.05:1 AAA** | Polarity-flipped cover essay or editor's note |

> **Chromatic Vibration Guard**: On `#111114` dark surfaces, avoid setting dense multi-line body paragraphs in `#3cffd0` acid-mint below `16px`. Reserve `#3cffd0` text on dark surfaces for short UPPERCASE mono kickers, active tab labels, and metric readouts.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Space_Grotesk` (`--font-display`), `Inter` (`--font-sans`), and `JetBrains_Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Masthead / Cover H1** | `Space Grotesk` | `40px` → `64px` → `88px` | `700` | `-0.04em` / `0.94` | `bs-display text-[40px] sm:text-[64px] lg:text-[88px] font-bold tracking-[-0.04em] leading-[0.94] text-[var(--foreground)]` |
| **Feature Block Headline** | `Space Grotesk` | `26px` → `36px` → `44px` | `700` | `-0.03em` / `1.02` | `bs-display text-[26px] sm:text-[36px] lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.02]` |
| **Section Header H2** | `Space Grotesk` | `22px` → `30px` | `700` | `-0.025em` / `1.08` | `bs-display text-[22px] sm:text-[30px] font-bold tracking-[-0.025em] leading-[1.08] text-[var(--foreground)]` |
| **StoryStream Headline** | `Space Grotesk` | `19px` → `24px` | `700` | `-0.025em` / `1.08` | `bs-display text-[19px] sm:text-[24px] font-bold tracking-[-0.025em] leading-[1.08]` |
| **Editorial Whisper Eyebrow** | `Inter` | `16px` → `19px` | `300` | `+0.10em` / `1.20` | `font-sans text-[16px] sm:text-[19px] font-light uppercase tracking-[0.10em] leading-[1.2] text-[var(--muted-foreground)]` |
| **Long-Form Article Lead** | `Inter` | `17px` → `19px` | `400` | `-0.01em` / `1.55` | `font-sans text-[17px] sm:text-[19px] leading-[1.55] text-[var(--bs-ink-secondary)]` |
| **Article Body / Deck** | `Inter` | `15px` → `16px` | `400` | `0em` / `1.60` | `font-sans text-[15px] sm:text-[16px] leading-[1.6] text-[var(--bs-ink-secondary)]` |
| **Compact UI Label** | `Inter` | `13px` → `14px` | `500` | `0em` / `1.40` | `font-sans text-[13px] sm:text-[14px] font-medium leading-[1.4] text-[var(--foreground)]` |
| **Review Score / KPI** | `JetBrains Mono` | `28px` → `38px` | `700` | `-0.03em` / `1.05` | `font-mono text-[28px] sm:text-[38px] font-bold tabular-nums tracking-[-0.03em]` |
| **Mono Kicker & CTA** | `JetBrains Mono` | `11px` → `12px` | `700` | `+0.09em` / `1.25` | `bs-mono-caps text-[11px] font-bold` |
| **Stream Timestamp / Tag** | `JetBrains Mono` | `10px` → `11px` | `600` | `+0.09em` / `1.20` | `bs-mono-caps text-[10.5px] font-semibold text-[var(--muted-foreground)]` |

---

## 4. Layout Grid, Nested Radii & Flat Elevation System

- **Marketing / Magazine Container**: `mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8`
- **Newsroom & Headless CMS Shell**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Flagship 12-Column Editorial Grid**: `grid grid-cols-1 lg:grid-cols-12 gap-6` (`lg:col-span-8` StoryStream timeline + `lg:col-span-4` sticky review verdict & telemetry rail)
- **Nested Broadsheet Corner Radius Scale (`geometry: "rounded"`, default `--radius: 1.25rem`)**:
  - `4px` (`0.25rem`, `rounded-[var(--radius-input)]` / `rounded-[var(--radius-sm)]`): Typewriter search inputs, form fields, `<kbd>` keys, and nested photography frames.
  - `20px` (`1.25rem`, `rounded-[var(--radius)]`): Standard StoryStream tiles, CMS schema panels, filter toolbars, tables, and command palette dialogs.
  - `24px` (`1.5rem`, `rounded-[var(--radius-feature)]` / `rounded-[var(--radius-btn)]`): Saturated color-block feature cards and primary editorial pill CTAs.
  - `9999px` (`rounded-full`): Desk category pills, live-wire badges, status pills, circular bookmark/copy icon buttons, and author avatars.
  - **Hard Cap**: Never use `rounded-2xl` or `rounded-3xl` utility classes—always bind to `rounded-[var(--radius)]` (`20px`) or `rounded-[var(--radius-feature)]` (`24px`).
- **Elevation Formula Table (Zero Soft Drop Shadows)**:

| Level | Treatment | CSS Expression | Use |
| :--- | :--- | :--- | :--- |
| **0 — Canvas** | Flat base ground | `background: var(--background); box-shadow: none;` | Masthead backdrop & article columns |
| **1 — Hairline Tile** | `1px` crisp perimeter | `border: 1px solid var(--border); box-shadow: none;` | Default slate StoryStream tiles & CMS panels |
| **2 — Active Hairline** | `1px` acid-mint / strong perimeter | `border: 1px solid var(--primary);` | Hovered story tiles, focused inputs, active command rows |
| **3 — Inset Tab Rule** | `2px` bottom inset underline | `box-shadow: var(--bs-inset-underline);` | Active section nav indicators & filter bar tabs |
| **4 — Color-Block Elevation** | Solid saturated editorial fill | `background: var(--bs-tile-mint \| --bs-tile-violet \| --bs-tile-amber);` | Feature stories promoted above the dark canvas without shadow |
| **5 — Modal / Drawer** | Flat backdrop + strong `1px` border | `background: var(--popover); border: 1px solid var(--bs-border-strong);` | `⌘K` Command Palette, confirmation modals, mobile drawer |

- **Z-Index Scale**: `z-0` base canvas/photography · `z-10` StoryStream timeline & feature grid · `z-20` sticky filter strips · `z-30` sticky `h-16` masthead header · `z-40` article quick-read & CMS draft drawers · `z-50` `⌘K` command palette, modals, & toast region · `z-[100]` skip-to-content link.

---

## 5. Card Archetypes & Copy-Paste Component Recipes

1. **Primary Acid-Mint CTA**: `bs-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.09em] cursor-pointer`
2. **Outlined Acid-Mint / Violet Secondary**: `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--primary)] bg-transparent px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.09em] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors cursor-pointer`
3. **Slate StoryStream Tile**: `bs-story-tile p-5 sm:p-6` (`20px` radius, `1px` border shifting to `var(--primary)` on hover, `.bs-story-headline` shifting to `var(--bs-link-hover)`).
4. **Saturated Feature Color Block**: `<FeatureBlockCard variant="mint" | "violet" | "amber" | "coral" | "spotlight" />` (`24px` radius, flat `1px` border, crisp `4px` nested media frame).
5. **Typewriter Editorial Input**: `w-full rounded-[var(--radius-input)] border border-[var(--input)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none`.

---

## 6. Do & Don't Guardrails

### Do
- **Do** keep `#111114` near-black as the default editorial canvas and ensure `[data-theme="light"]` cleanly flips to `#fafaf9` broadsheet paper.
- **Do** pair `#3cffd0` acid-mint exclusively with `#0b0d0e` dark ink (`15.22:1 AAA`).
- **Do** elevate stories using `1px` crisp hairline borders and solid color-block fills (`mint`, `violet`, `amber`, `coral`, `spotlight`).
- **Do** lock all timestamps, kickers, category tags, and scores to UPPERCASE `JetBrains Mono` with `tabular-nums` and `+0.09em` tracking.
- **Do** maintain static photography on hover so the headline color shift (`--bs-link-hover`) and `1px` border pop remain crisp and editorial.

### Don't
- **Don't** add blurred drop shadows (`shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`) to cards, buttons, or modals.
- **Don't** place white ink on `#3cffd0` acid-mint or `#ffd60a` signal-amber surfaces.
- **Don't** use decorative neon purple-to-pink gradients (`lint.json` forbids them).
- **Don't** set long paragraphs in `Space Grotesk` or lowercase `JetBrains Mono`—reserve `Inter` for reading prose.
- **Don't** hardcode `#hex` values or `bg-zinc-950` / `bg-slate-900` inside reusable TSX components.
