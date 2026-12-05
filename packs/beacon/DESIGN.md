# DESIGN.md — Beacon Glass Launcher Visual System (v2.2.0)

*Empirical audit grounding: pitch obsidian `rgb(7, 8, 10)` (`#07080a`) primary canvas, centered `Inter` display headline measuring `64px` (`font-weight: 600`, `-1.28px` tracking) at `1440px` and `36px` at `390px`, frosted translucent command panels with crisp top specular catchlights, tactile monospace keycaps, and diagonal crimson optical light beams. Dark obsidian is the canonical default; Light mode (`#f8f8fa` / `#ffffff` / `#e11d48`) is a full WCAG 2.2 AA calibrated dual-mode companion.*

---

## 1. Visual Thesis & Aesthetic Identity

**Beacon — Glass Launcher** channels **precision desktop utility craft**: pitch-black optical depth, razor-crisp frosted glass panes, tactile mechanical keycap micro-geometry, and disciplined crimson light shafts.
- **Dark-First Obsidian Ground**: Primary canvases rest on `#07080a` (`--background`) and `#0b0c10` (`--app-bg`), allowing frosted panels (`rgba(20, 21, 26, 0.78)` with `blur(22px) saturate(135%)`) to float with unmistakable specular separation.
- **Controlled Chromatic Punctuation**: Crimson `#ff6363` (`--accent` / `--primary`) acts as the focused laser beam—reserved for hero optical rays, primary CTAs, Pro tier highlight rims, focus-visible rings, and conflict alerts. Sky `#58a6ff` signals hotkey bindings & cloud integrations; Mint `#59d499` confirms installed/verified status; Amber `#f59e0b` marks active syncs.
- **Dual-Mode Semantic Rigor**: Every UI surface binds to CSS custom properties (`var(--background)`, `var(--card)`, `var(--foreground)`, `var(--border)`) so switching to `[data-theme="light"]` / `.light` shifts cleanly to frosted alabaster (`#f8f8fa`) with calibrated rose-crimson `#e11d48` (`4.68:1` AA on white).
- **Keyboard-Native Precision**: Every shortcut (`⌘ Space`, `⌥ ↵`), install count (`142k`), latency metric (`11ms`), and color hex (`#FF6363`) renders in `JetBrains Mono` with `tabular-nums`.

---

## 2. Complete Color Token Matrix & WCAG 2.2 AA Contrast Pairings

### A. Obsidian Dark Mode (Default — `:root`, `[data-theme="dark"]`, `.dark`)

| Semantic / Brand Token | Value | Role | Approved Pairing & WCAG Ratio |
| :--- | :--- | :--- | :--- |
| `--background` / `--bc-bg` | `#07080a` | Primary marketing & hero canvas | `#ffffff` (`19.8:1` AAA), `#a1a1aa` (`7.9:1` AAA) |
| `--app-bg` / `--bc-app-bg` | `#0b0c10` | App shell workspace ground | `#ffffff` (`19.3:1` AAA), `#a1a1aa` (`7.7:1` AAA) |
| `--surface` / `--card` / `--bc-surface` | `#111215` | Solid bezel frames, extension tiles, pricing cards | `#ffffff` (`18.5:1` AAA), `#a1a1aa` (`7.4:1` AAA) |
| `--bc-surface-glass` | `rgba(20, 21, 26, 0.78)` | Floating nav capsule, `GlassLauncher`, modals | `#ffffff` (`>= 14.5:1` AAA over obsidian), `#a1a1aa` (`>= 6.2:1` AA) |
| `--bc-surface-hover` | `rgba(255, 255, 255, 0.08)` | Command row hover & secondary pill fill | `#ffffff` (`>= 13.8:1` AAA) |
| `--bc-surface-active` | `rgba(255, 255, 255, 0.12)` | Active/selected command palette entry | `#ffffff` (`>= 12.1:1` AAA) |
| `--foreground` / `--bc-ink` | `#ffffff` | Hero H1, active commands, primary headings | Over `#07080a` (`19.8:1`), over `#111215` (`18.5:1`) |
| `--muted-foreground` / `--bc-ink-muted` | `#a1a1aa` | Subtitles, descriptions, inactive tabs | Over `#07080a` (`7.9:1` AAA), over `#111215` (`7.4:1` AAA) |
| `--bc-ink-faint` | `#71717a` | Decorative section labels & disabled hints | Large/auxiliary metadata only (`4.3:1` on `#07080a`) |
| `--primary` / `--accent` / `--bc-crimson` | `#ff6363` | Primary CTA fill, beams, focus rings, Pro highlight | `#07080a` dark ink on `#ff6363` (`6.9:1` AA+); `#ff6363` text on `#111215` (`6.4:1` AA) |
| `--bc-blue` / `--chart-2` | `#58a6ff` | Bound hotkey badges, cloud sync links | `#58a6ff` on `#111215` (`7.6:1` AAA) |
| `--bc-mint` / `--chart-3` | `#59d499` | `Installed` toggles, verified extension badges | `#59d499` on `#111215` (`10.2:1` AAA) |
| `--bc-amber` / `--chart-4` | `#f59e0b` | Pending updates, syncing indicators | `#f59e0b` on `#111215` (`8.9:1` AAA) |
| `--bc-violet` / `--chart-5` | `#a78bfa` | Secondary plugin series & telemetry accents | `#a78bfa` on `#111215` (`7.2:1` AAA) |
| `--border` / `--bc-border` | `rgba(255, 255, 255, 0.10)` | Universal `1px` glass hairline border | Structural framing only |
| `--input` / `--bc-border-top` | `rgba(255, 255, 255, 0.18)` | Hover borders, inputs, top rim catchlight | Structural framing & focus hover |

### B. Frosted Alabaster Light Mode (`[data-theme="light"]`, `.light`)

| Semantic / Brand Token | Value | Role | Approved Pairing & WCAG Ratio |
| :--- | :--- | :--- | :--- |
| `--background` / `--bc-bg` | `#f8f8fa` | Light marketing & page canvas | `#111215` (`17.6:1` AAA), `#52525b` (`7.3:1` AAA) |
| `--app-bg` / `--bc-app-bg` | `#f1f2f5` | Light app workspace ground | `#111215` (`16.7:1` AAA), `#52525b` (`6.9:1` AA) |
| `--surface` / `--card` | `#ffffff` | Light elevated cards & modals | `#111215` (`18.7:1` AAA), `#52525b` (`7.7:1` AAA) |
| `--bc-surface-glass` | `rgba(255, 255, 255, 0.88)` | Light frosted launcher & nav capsule | `#111215` (`>= 15.8:1` AAA), `#52525b` (`>= 6.5:1` AA) |
| `--primary` / `--accent` | `#e11d48` | Light primary CTA, focus ring, crimson badges | `#ffffff` text on `#e11d48` (`4.68:1` AA); `#e11d48` text on `#ffffff` (`4.68:1` AA) |
| `--chart-2` / `--bc-blue` | `#0284c7` | Light bound hotkey & info accents | On `#ffffff` (`4.55:1` AA) |
| `--chart-3` / `--bc-mint` | `#059669` | Light verified/installed badges | On `#ffffff` (`3.77:1` large/UI; pair with dark tint or `font-semibold` pill) |
| `--destructive` | `#dc2626` | Light conflict & error states | `#ffffff` on `#dc2626` (`4.83:1` AA) |
| `--border` | `rgba(17, 18, 21, 0.12)` | Crisp light glass hairline | Structural framing |

### C. Optical Beam & Specular Depth Tokens
- `--bc-specular`: `inset 0 1px 1px rgba(255, 255, 255, 0.15)` (dark) / `inset 0 1px 1px rgba(255, 255, 255, 0.9)` (light) — razor-thin top rim reflection.
- `--bc-crimson-aura`: `0 0 20px rgba(245, 48, 107, 0.14)` — subtle ambient glow reserved exclusively for Pro pricing tiles, primary featured telemetry cards, and focused hero launcher bezels.
- `--bc-beam-conic` & `--bc-radial-top`: Optical top-rim light sweep tokens for desktop stage backdrops (layered beneath hero glass, never replacing photographic beam art).

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Configure `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) in `layout.tsx`. Apply `font-feature-settings: "liga" 0, "ss02", "ss08"` on hero display titles for razor-crisp character geometry.

| Role | Font Family | Size (Mobile -> Desktop) | Weight | Tracking / Line Height | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `36px` -> `52px` -> `64px` | `600` | `-0.03em` / `1.0` | `text-[clamp(36px,4.8vw,64px)] font-semibold tracking-[-0.03em] leading-none text-[var(--foreground)] [font-feature-settings:"liga"_0,"ss02","ss08"]` |
| **Section H2** | `Inter` | `24px` -> `36px` | `600` | `-0.025em` / `1.15` | `text-[24px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.15] text-[var(--foreground)]` |
| **App View H1** | `Inter` | `20px` -> `26px` | `600` | `-0.02em` / `1.2` | `text-[20px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--foreground)]` |
| **Card / Extension H3** | `Inter` | `14px` -> `16px` | `600` | `-0.01em` / `1.35` | `text-[15px] font-semibold tracking-[-0.01em] text-[var(--foreground)]` |
| **Command Entry Title** | `Inter` | `12.5px` -> `14px` | `500` | `0em` / `1.35` | `text-[13px] font-medium text-[var(--foreground)] truncate` |
| **Hero Subcopy Lead** | `Inter` | `15px` -> `17px` | `400` | `0em` / `1.6` | `max-w-[54ch] text-[15px] sm:text-[17px] leading-relaxed text-[var(--muted-foreground)]` |
| **Body Compact** | `Inter` | `12px` -> `13.5px` | `400` | `0em` / `1.55` | `text-xs sm:text-[13.5px] leading-relaxed text-[var(--muted-foreground)]` |
| **KPI Telemetry Value** | `JetBrains Mono` | `24px` -> `30px` | `600` | `-0.03em` / `1.15` | `font-mono text-[26px] font-semibold tabular-nums tracking-tight text-[var(--foreground)]` |
| **Keycap / Shortcut** | `JetBrains Mono` | `10.5px` -> `11px` | `500` | `0em` / `1` | `font-mono text-[10.5px] font-medium tabular-nums text-[var(--bc-kbd-ink)]` |
| **Micro Eyebrow / Meta** | `JetBrains Mono` | `10px` -> `11px` | `500` | `+0.08em` / `1.2` | `font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grid, Radii, Elevation & Z-Index Scale

- **Containers**:
  - Marketing sections: `mx-auto max-w-[1152px] px-4 sm:px-6 lg:px-8`
  - App console / Extension Store workspace: `mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8`
  - Floating Top Nav Capsule: `mx-auto max-w-[960px] rounded-[14px] bc-glass px-4 py-2.5`
- **Radii Scale (`geometry: "rounded"`, default `--radius: 0.75rem`)**:
  - `5px` (`rounded-[5px]`): Physical `.bc-kbd` keycaps, color swatches, icon tiles inside list rows.
  - `6px`–`8px` (`rounded-[6px]` / `rounded-[8px]`): Action buttons, filter chips, status badges, form inputs, command list rows.
  - `12px` (`rounded-[12px]` / `var(--radius)`): Default extension cards, telemetry tiles, inspector sub-panels.
  - `14px` (`rounded-[14px]`): Command launcher shell (`GlassLauncher`), floating nav capsule, Pro pricing cards, modals.
  - `9999px` (`rounded-full`): Strictly reserved for live status dots and compact AI toggle pills—NEVER on cards or large containers.
- **Elevation Hierarchy**:
  - Level 0 (Canvas): `bg-[var(--background)]` with zero shadow.
  - Level 1 (Card / Tile): `bg-[var(--card)] border border-[var(--border)] shadow-[var(--bc-specular)]`.
  - Level 2 (Frosted Floating Glass): `.bc-glass` (`backdrop-filter: blur(22px) saturate(135%)` + `var(--bc-glass-shadow)`).
  - Level 3 (Crimson Focal Spotlight): Level 1/2 + `color-mix(in srgb, var(--accent) 42%, transparent)` border + `var(--bc-crimson-aura)`.
- **Z-Index Scale**:
  - `z-0`: Obsidian canvas & diagonal crimson beam artwork (`/media/beacon-crimson-beams.webp`)
  - `z-10`: Main hero typography, launcher showcase, extension grids
  - `z-30`: Sticky floating frosted navbar capsule & app topbar
  - `z-40`: Slide-over extension detail drawers & mobile sidebar sheet
  - `z-50`: Global `⌘ Space` / `⌘ K` launcher overlay, confirmation modals, and toast stack

---

## 5. Copy-Paste Component Primitive Recipes (100% Semantic CSS Vars)

### Buttons
- **Primary Crimson CTA**:
  `inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)] transition-all duration-150 hover:opacity-95 active:scale-[0.98] cursor-pointer`
- **High-Contrast Hero Download Pill**:
  `inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--foreground)] px-4 py-2 text-xs font-semibold text-[var(--background)] transition-all duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer`
- **Frosted Secondary Button**:
  `inline-flex items-center justify-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--muted)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--input)] hover:bg-[var(--bc-surface-active)] cursor-pointer`
- **Ghost Icon / Filter Chip**:
  `inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--bc-surface-hover)] hover:text-[var(--foreground)] cursor-pointer`

### Cards, Inputs & Badges
- **Obsidian Glass Card**:
  `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] shadow-[var(--bc-specular)] transition-colors duration-150 hover:border-[var(--input)]`
- **Frosted Overlay Frame**:
  `bc-glass rounded-[14px] overflow-hidden text-[var(--foreground)]`
- **Command / Form Input**:
  `w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors focus:border-[var(--ring)] focus:outline-none`
- **Status Badge & Keycap**:
  Import `<StatusBadge tone="verified" label="Verified" />` and `<HotkeyChord keys={["⌘", "K"]} />` from `templates/`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** hardcode `#07080a`, `#111215`, `#ff6363`, `text-white`, or `bg-black/40` inside reusable component TSX—bind to semantic CSS vars (`var(--background)`, `var(--card)`, `var(--accent)`, `var(--foreground)`, `var(--bc-footer-bg)`) so Light and Dark modes stay balanced.
- **NEVER** use puffy `rounded-3xl` consumer pills or generic `bg-slate-900` dark fills; Beacon's geometry peaks at `14px` (`rounded-[14px]`) over pitch obsidian `#07080a`.
- **NEVER** substitute purple/indigo/pink CSS gradient blobs (`bg-gradient-to-r from-indigo-500`) for Beacon's stippled crimson optical beams.
- **NEVER** place bright white `#ffffff` text directly over `#ff6363` in Dark mode (`3.0:1` fails AA small text)—pair `#ff6363` solid buttons with obsidian `#07080a` (`var(--primary-foreground)`, `6.9:1` AA+), and in Light mode pair `#e11d48` with `#ffffff` (`4.68:1` AA).
- **NEVER** omit `font-mono tabular-nums` on shortcut chords, install counts, telemetry KPIs, latency badges, or price figures.
