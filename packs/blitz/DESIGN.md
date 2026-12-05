# DESIGN.md — Blitz — Browser Game Portal Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Blitz — Browser Game Portal** synthesizes high-energy instant-play browser arcade ergonomics with disciplined OLED-dark telemetry HUD clarity.

- **OLED Midnight Arcade Default (`:root`, `[data-theme="dark"]`, `.dark`)**: Deep obsidian-charcoal canvases (`#0f1117`), inset theater surrounds (`#0b0d14`), elevated graphite rails (`#17191f`), and slate-indigo control pills (`#1c2233`) create maximum perceptual contrast so vivid `285deg` directional cover gradients and saturated game artwork pop immediately without visual fatigue.
- **High-Contrast Light Portal Mode (`[data-theme="light"]`, `.light`)**: Crisp cool-alabaster canvas (`#f8fafc`), subtle slate stage surfaces (`#f1f5f9`), pure white category rails (`#ffffff`), and deep navy ink (`#0f172a`) paired with WCAG AA arcade accents (`#6842ff` violet, `#0369a1` cyan, `#4d7c0f` lime) so daytime reading, documentation, and creator consoles maintain identical legibility.
- **Tactile Arcade Affordance**: Controls reject flat SaaS uniformity in favor of rounded `12px` (`0.75rem`) 3D squishy buttons (`.bz-btn-3d`, `.bz-btn-cyan`, `.bz-btn-lime`) backed by solid `4px` physical depth ledges, `16px` (`1rem`) squircle game tiles, `20px` (`1.25rem`) matchmaking overlay sheets, and `9999px` genre/ping pills.
- **Monospace HUD Rigor**: Concurrent player counts (`2,840`), regional ping latencies (`18ms`), room invite codes (`ORBIT-882`), XP progression (`LVL 12`), and lap/match timers always render in `JetBrains Mono` with `tabular-nums` so streaming numbers never jitter horizontally.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### OLED Dark Default Tokens (`:root`, `[data-theme="dark"]`, `.dark`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--bz-bg` | `#0f1117` | Primary OLED slate-charcoal portal canvas | `--foreground` `#f8fafc` (`17.9:1` AAA) |
| `--app-bg` | `--bz-app-bg` | `#0b0d14` | Inset 16:9 game stage & theater surround | `--foreground` `#f8fafc` (`18.7:1` AAA) |
| `--surface` / `--card` | `--bz-surface` | `#17191f` | Collapsible category rail, lobby drawers, card surfaces | `--card-foreground` `#f8fafc` (`16.9:1` AAA) |
| `--surface-2` / `--popover` | `--bz-surface-2` | `#1c2233` | Search bar, XP chip, `⌘K` palette, active rail tints | `--popover-foreground` `#f8fafc` (`15.1:1` AAA) |
| `--foreground` | `--bz-ink` | `#f8fafc` | Primary game titles, headings, and HUD labels | On `#0f1117` (`17.9:1` AAA), on `#17191f` (`16.9:1` AAA) |
| `--muted-foreground` | `--bz-muted` | `#94a3b8` | Player counts, genre subtitles, latency labels | On `#0f1117` (`7.4:1` AAA), on `#17191f` (`7.0:1` AAA) |
| `--primary` / `--accent` | `--bz-cyan` | `#00e5ff` | Active nav icon, focus rings, cyan 3D controls, `Guest Play` | `--accent-foreground` `#0b0d14` (`13.3:1` AAA); never white text |
| `--highlight` | `--bz-lime` | `#c7ff5b` | Active genre pills, `READY` toggles, XP bar, live dots | `--highlight-foreground` `#0f1a00` (`15.5:1` AAA); never white text |
| `--violet` | `--bz-violet` | `#6842ff` | Signature 3D `PLAY INSTANTLY` / `READY UP` CTA fill | `--violet-foreground` `#ffffff` (`5.5:1` AA) |
| `--warning` | `--bz-gold` | `#fbbf24` | Queue wait badges, RPG epic tier, latency spikes | On `#0f1117` (`11.6:1` AAA), on `--warning-wash` (`8.9:1` AAA) |
| `--destructive` | `--danger` | `#ef4444` | Server disconnect alerts, high ping (`> 120ms`), danger actions | Text on `#0f1117` (`5.0:1` AA); solid badges bold `14px+` with `#ffffff` |
| `--border` | — | `rgba(248, 250, 252, 0.12)` | Squircle tile framing & matchmaking dividers | Crisp structural separation without glare |
| `--input` | — | `rgba(248, 250, 252, 0.18)` | Form control default outline | Transitions to `var(--accent)` on focus |

### Light Portal Mode Tokens (`[data-theme="light"]`, `.light`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#f8fafc` | Bright portal discovery canvas | `--foreground` `#0f172a` (`17.2:1` AAA) |
| `--app-bg` | `#f1f5f9` | Inset stage & secondary toolbar backdrop | `--foreground` `#0f172a` (`16.1:1` AAA) |
| `--surface` / `--card` | `#ffffff` | Category rail, drawers, popovers, & panels | `--card-foreground` `#0f172a` (`18.1:1` AAA) |
| `--surface-2` / `--secondary` | `#eef2ff` | Search bar, XP badge shell, hover rows | `--secondary-foreground` `#0f172a` (`16.0:1` AAA) |
| `--foreground` | `#0f172a` | Deep navy primary titles & body copy | On `#ffffff` (`18.1:1` AAA) |
| `--muted-foreground` | `#475569` | Telemetry labels, player tallies, timestamps | On `#ffffff` (`7.6:1` AAA), on `#f8fafc` (`7.2:1` AAA) |
| `--primary` / `--violet` | `#6842ff` | Primary 3D Play buttons & active focus accents | `--primary-foreground` `#ffffff` (`5.5:1` AA) |
| `--accent` | `#0369a1` | High-contrast arcade cyan links, active nav, `Guest Play` | `--accent-foreground` `#ffffff` (`5.9:1` AA) |
| `--highlight` | `#4d7c0f` | Active genre pills, `READY` toggles, XP bar fill | `--highlight-foreground` `#ffffff` (`5.0:1` AA) |
| `--warning` | `#b45309` | Queue warning badges & latency threshold indicators | On `#ffffff` (`5.0:1` AA) |
| `--destructive` | `#dc2626` | Disconnect alerts & danger zone confirmation CTA | `--destructive-foreground` `#ffffff` (`4.8:1` AA) |
| `--border` | `rgba(15, 23, 42, 0.14)` | Crisp squircle tile and table hairlines | Subtle daylight structural separation |

### Studio `285deg` Cover Gradients & Data-Viz Series (`--chart-1` .. `--chart-5`)

| Token | Value (Dark / Light) | Approved Usage |
| :--- | :--- | :--- |
| `--bz-grad-blue` | `linear-gradient(285deg, #171d2e 20%, #154a6f 100%)` | Racing / Cyber Arcade cover tiles (pair with `--tile-foreground` `#f8fafc`) |
| `--bz-grad-magenta` | `linear-gradient(285deg, #171d2e 20%, #68294d 100%)` | Action / .IO Arena cover tiles |
| `--bz-grad-teal` | `linear-gradient(285deg, #171d2e 20%, #1f645c 100%)` | Puzzle / Logic cover tiles |
| `--bz-grad-gold` | `linear-gradient(285deg, #171d2e 20%, #58522c 100%)` | RPG / Tournament featured tiles |
| `--bz-grad-green` | `linear-gradient(285deg, #171d2e 20%, #2e6136 100%)` | Sandbox / Co-Op Arena tiles |
| `--chart-1` | `#00e5ff` / `#6842ff` | Primary telemetry series (concurrent players) |
| `--chart-2` | `#c7ff5b` / `#0369a1` | XP velocity & win-streak trend |
| `--chart-3` | `#6842ff` / `#4d7c0f` | Tournament lobby throughput |
| `--chart-4` | `#fbbf24` / `#b45309` | Queue wait time & frame budget |
| `--chart-5` | `#f43f5e` / `#dc2626` | Packet loss & high-ping anomalies |

> **Zero Hardcoded Hex Rule**: Bind all non-canvas React UI surfaces, text colors, borders, badges, and charts to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--highlight)`, `var(--violet)`, `var(--border)`) without `#hex` fallbacks inside `var(...)`.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Space_Grotesk` (`--font-display`), `Inter` (`--font-sans`), and `JetBrains_Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Portal Hero H1** | `Space Grotesk` | `28px` → `40px` → `48px` | `700` | `-0.03em` / `1.08` | `font-display text-[28px] sm:text-[40px] lg:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[var(--foreground)]` |
| **Arcade Section H2** | `Space Grotesk` | `22px` → `30px` | `700` | `-0.02em` / `1.18` | `font-display text-[22px] sm:text-[30px] font-bold tracking-[-0.02em] leading-[1.18] text-[var(--foreground)]` |
| **Game Tile Title** | `Space Grotesk` | `14px` → `16px` | `700` | `-0.01em` / `1.25` | `font-display text-sm sm:text-base font-bold tracking-[-0.01em] leading-snug text-[var(--tile-foreground)]` |
| **Panel / Drawer H3** | `Space Grotesk` | `15px` → `18px` | `700` | `-0.01em` / `1.30` | `font-display text-[15px] sm:text-[18px] font-bold tracking-[-0.01em] text-[var(--foreground)]` |
| **Body Lead** | `Inter` | `14.5px` → `16px` | `400` | `0em` / `1.60` | `text-[15px] leading-relaxed text-[var(--muted-foreground)]` |
| **Body Compact** | `Inter` | `13px` → `14px` | `400` | `0em` / `1.50` | `text-xs sm:text-sm leading-normal text-[var(--foreground)]` |
| **KPI / Rank Metric** | `JetBrains Mono` | `24px` → `32px` | `700` | `-0.03em` / `1.12` | `font-mono text-2xl sm:text-[32px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **HUD Telemetry / Ping** | `JetBrains Mono` | `10.5px` → `12px` | `700` | `0.02em` / `1.30` | `font-mono text-[11px] font-bold tabular-nums tracking-[0.02em] text-[var(--muted-foreground)]` |
| **Genre / Rarity Chip** | `JetBrains Mono` | `10px` → `11px` | `700` | `+0.08em` / `1.20` | `font-mono text-[10.5px] font-bold uppercase tracking-[0.08em]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing / Portal Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Full-Width Arcade Shell Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Bento Discovery Grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5` with featured hero card spanning `sm:col-span-2 lg:row-span-2` (`aspect-video` on mobile, full bento height on desktop).
- **16:9 Instant-Play Stage**: `relative aspect-video w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--app-bg)]` paired with an attached bottom utility bar (`h-12 border-t border-[var(--border)] bg-[var(--surface)] px-4`) housing Theater Mode, Fullscreen, Audio Mute, and Invite Squad controls.
- **Radius Policy (`--radius: 0.75rem`, `geometry: "rounded"`)**:
  - `0.5rem` (`8px`, `--radius-sm`): Keycaps (`⌘K`), compact badges, icon close buttons.
  - `0.75rem` (`12px`, `--radius`): Default radius for 3D Play buttons, text inputs, search chips, and sidebar nav items.
  - `1rem` (`16px`, `--radius-lg`): Signature arcade game squircle tiles, matchmaking consoles, and telemetry cards.
  - `1.25rem` (`20px`, `--radius-xl`): Modals, `⌘K` command palette frames, and bottom sheets.
  - `9999px` (`rounded-full`): Genre filter pills, server region latency chips, progress bars, and live pulse dots.
- **Elevation Hierarchy**:
  1. **Canvas**: `bg-[var(--background)]` (`#0f1117` Dark / `#f8fafc` Light)
  2. **Inset Stage**: `bg-[var(--app-bg)]` (`#0b0d14` Dark / `#f1f5f9` Light)
  3. **Structural Rail / Card**: `border border-[var(--border)] bg-[var(--surface)]`
  4. **Squircle Tile**: `.bz-squircle-card` (`box-shadow: var(--bz-shadow-card)`)
  5. **Floating Overlay (`⌘K` / Modal / Drawer)**: `bg-[var(--popover)] shadow-[var(--bz-shadow-deep)]`
- **Z-Index Scale**:
  - `z-10`: Standard discovery grids & telemetry panels
  - `z-20`: Sticky utility bars & table headers
  - `z-30`: Sticky `GamePortalShell` topbar (`h-14`)
  - `z-40`: Mobile drawer backdrop & theater focus overlay
  - `z-50`: Mobile navigation drawer, `⌘K` Command Palette, modals & toasts
  - `z-[100]`: Keyboard skip-to-games link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Tactile 3D & Utility Buttons
- **Primary 3D Play (`.bz-btn-3d`)**: `bz-btn-3d inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs font-bold cursor-pointer`
- **Cyan 3D Action (`.bz-btn-cyan`)**: `bz-btn-cyan inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs font-bold cursor-pointer`
- **Acid Lime Ready (`.bz-btn-lime`)**: `bz-btn-lime inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs font-bold cursor-pointer`
- **Ghost Surface Control**: `inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer`
- **Destructive Alert Action**: `inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--destructive)] px-4 py-2 font-mono text-xs font-bold text-[var(--destructive-foreground)] hover:opacity-90 transition-opacity cursor-pointer`

### Cards, Inputs & Badges
- **Squircle Game Tile**: `bz-squircle-card flex flex-col justify-between p-4` with `style={{ background: "var(--bz-grad-blue)" }}`
- **Telemetry / Panel Card**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 text-[var(--card-foreground)]`
- **Input Field**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Error Input Modifier**: `border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Badges**: Use `<StatusBadge tone="live" | "success" | "warning" | "error" | "neutral" />` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** render white text on `#c7ff5b` acid lime or `#00e5ff` cyan surfaces; always use `var(--highlight-foreground)` / `var(--accent-foreground)`.
- **NEVER** use `rounded-3xl`, `bg-slate-900`, `bg-zinc-950`, `bg-gray-900`, or `bg-gradient-to-r from-indigo-500` (all blocked in `lint.json`).
- **NEVER** replace `16px` squircle cover tiles and tactile 3D Play triggers with flat borderless SaaS rectangles.
- **NEVER** omit `font-mono tabular-nums` on player counts, ping telemetry, scores, ranks, room codes, or XP progress.
- **NEVER** include third-party trademarks or brand assets anywhere in templates, docs, or sample fixtures.
