# DESIGN.md — Chassis Industrial Hardware Design System (v2.2.0)

## 1. Visual Thesis & Aesthetic Identity

**Chassis — Industrial Hardware** translates precision-milled portable audio instruments and industrial laboratory consoles into deterministic web architecture.

A four-page live hardware-portal audit (`/`, `/products`, `/guides`, `/contact`) established the persistent structural grammar: a `#000000` pitch-black schematic site shell (`#4d4d4d` header chrome on documentation views), modular bead-blasted aluminum surfaces (`#d3d4d7` chassis deck, `#e5e5e5` module stage, `#f5f5f5` orthogonal product stage), `#0f0e12` obsidian index bands, `#b2b2b2` `1px` panel seam dividers, sharp `0px` structural form/tile fields paired with empirically measured `8.67px` (`8.66939px`) CNC enclosure bezels, and crisp geometric typography paired with monospace technical telemetry. Safety-orange tactile detents (`#ff4d00`) and full `.dark` obsidian rig parity extend this grammar for modern full-stack hardware consoles and DSP applications.

- **Light Mode — Anodized Aluminum (`:root`, `[data-theme="light"]`, `.light`)**: Bead-blasted matte aluminum canvas (`#d3d4d7`), brushed module trays (`#e5e5e5`), warm embossed tile faces (`#eaeae8`), crisp `#000000` laser-etched ink, and pitch-black (`#000000` / `#f1f2f2`) OLED schematic readout bars punctuated by `#ff4d00` safety-orange actuators.
- **Dark Mode — Obsidian Hardware Rig (`[data-theme="dark"]`, `.dark`)**: Anodized matte obsidian canvas (`#111111`) and nocturnal rack backdrop (`#0b0b0c`) paired with `#1c1c1a` embossed channel strips, `#242422` elevated popovers, `#f1f2f2` crisp laser-white engravings, `#000000` recessed OLED displays, and `#ff4d00` safety-orange focal LEDs.
- **Monospace Instrument Precision**: Every BPM readout, gain figure (`-6 dB`), cutoff frequency (`1800 Hz`), sample rate (`24-BIT / 96KHZ`), step index (`STEP 01/16`), and unit code (`TX-01`, `OP-04`, `SEQ-16`) renders in `Space Mono` with `tabular-nums` so numbers remain locked on vertical columns during live modulation.

---

## 2. Complete Color Token Matrix & WCAG 2.2 Contrast Pairings

### Light Mode Tokens — Anodized Aluminum (`:root`, `[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--ch-bg` | `#d3d4d7` | Primary CNC matte aluminum page canvas | `--foreground` `#000000` (14.2:1 AAA) |
| `--app-bg` | — | `#c9cacd` | Recessed rack workspace backdrop | `--foreground` `#000000` (12.8:1 AAA) |
| `--surface` | `--ch-surface` | `#e5e5e5` | Top transport bar, module grid stage, sequencer tray | `--foreground` `#000000` (16.7:1 AAA) |
| `--card` | `--ch-surface-warm` | `#eaeae8` | Embossed hardware tile faces & rotary encoder bays | `--card-foreground` `#000000` (17.4:1 AAA) |
| `--popover` | — | `#f1f2f2` | Command palette, modal panels, slide-over drawers | `--popover-foreground` `#000000` (18.7:1 AAA) |
| `--foreground` | `--ch-ink` | `#000000` | Primary display titles, knob indices, dial markers | On `#d3d4d7` (14.2:1 AAA), on `#e5e5e5` (16.7:1 AAA) |
| `--muted-foreground` | `--ch-muted` | `#555552` | Parameter units (`dB`, `Hz`, `BPM`), port labels | On `#d3d4d7` (5.05:1 AA), on `#e5e5e5` (5.94:1 AA), on `#eaeae8` (6.22:1 AA) |
| `--primary` / `--accent` | `--ch-accent` | `#ff4d00` | Safety-orange Play button, armed step pads, active LED rings | `--primary-foreground` `#ffffff` (3.33:1 AA Large & UI controls); pair `#000000` for small body text (6.31:1 AA) |
| `--highlight` | `--ch-obsidian` | `#0f0e12` | Obsidian schematic rows & high-contrast monochrome switches | Pairs with `#f1f2f2` ink (17.4:1 AAA) |
| `--destructive` | `--ch-danger` | `#d92d20` | Channel `MUTE` LED, DSP clip alert, factory reset | `--destructive-foreground` `#ffffff` (4.83:1 AA) |
| `--warning` | — | `#92400e` | Clock drift & buffer warning text on aluminum badges | On `#e5e5e5` (5.63:1 AA), on `#d3d4d7` (4.78:1 AA) |
| `--success` | — | `#166534` | Sync lock & nominal firmware text on aluminum badges | On `#e5e5e5` (5.67:1 AA), on `#d3d4d7` (4.82:1 AA) |
| `--border` | `--ch-border` | `rgba(0, 0, 0, 0.16)` | Precision module grid seams & control grooves | Structural hairline framing |
| `--input` | — | `rgba(0, 0, 0, 0.22)` | Default crisp `0px` form & numeric parameter input border | Transitions to solid `var(--accent)` on focus |

### Dark Mode Tokens — Obsidian Hardware Rig (`[data-theme="dark"]`, `.dark`)

| Semantic Token | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--background` | `#111111` | Anodized matte obsidian page canvas | `--foreground` `#f1f2f2` (16.8:1 AAA) |
| `--app-bg` | `#0b0b0c` | Deep nocturnal rack shell backdrop | `--foreground` `#f1f2f2` (17.9:1 AAA) |
| `--surface` / `--card` | `#1c1c1a` | Embossed dark channel strips, sequencer deck, cards | `--foreground` `#f1f2f2` (15.2:1 AAA) |
| `--popover` / `--secondary` | `#242422` | Command palette, modals, recessed dark control wells | `--foreground` `#f1f2f2` (13.6:1 AAA) |
| `--foreground` | `#f1f2f2` | Crisp laser-etched instrument typography | On `#111111` (16.8:1 AAA) |
| `--muted-foreground` | `#a1a19c` | Dark parameter units, axis ticks, inactive tabs | On `#111111` (7.28:1 AAA), on `#1c1c1a` (6.58:1 AA) |
| `--primary` / `--accent` | `#ff4d00` | Safety-orange focal actuator & active LED indicator | On `#111111` (5.68:1 AA), on `#1c1c1a` (5.13:1 AA) |
| `--highlight` | `#f1f2f2` | Monochrome active outline & high-contrast detent | On `#111111` (16.8:1 AAA) |
| `--destructive` | `#f87171` | Dark-mode `MUTE` LED & DSP overload alert | `--destructive-foreground` `#111111` (6.83:1 AA); on `#1c1c1a` (6.17:1 AA) |
| `--warning` | `#fbbf24` | Dark-mode sync/buffer warning badge | On `#1c1c1a` (10.6:1 AAA) |
| `--success` | `#34d399` | Dark-mode locked-clock nominal badge | On `#1c1c1a` (9.5:1 AAA) |
| `--border` | `rgba(241, 242, 242, 0.16)` | Precision dark module seam hairlines | Structural framing |

### Pitch-Black OLED Schematic Bay Tokens (Theme-Invariant High Contrast)

| Semantic Token | Value | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- |
| `--bay-bg` | `#000000` | Top schematic readout bar, transport screen, OLED toast | `--bay-foreground` `#f1f2f2` (18.7:1 AAA) |
| `--bay-foreground` | `#f1f2f2` | Live BPM, active channel readout, step coordinates | On `#000000` (18.7:1 AAA) |
| `--bay-muted` | `#a1a19c` | OLED sub-labels (`FIELD ENGINE`, `BPM`, `STEP 01/16`) | On `#000000` (8.09:1 AAA) |
| `--bay-border` | `rgba(241, 242, 242, 0.18)` | Recessed OLED bezel edge & internal transport buttons | Framing inside `#000000` displays |
| `--bay-surface` | `rgba(241, 242, 242, 0.14)` | Standby transport button fill & hover well inside OLED bay | `--bay-foreground` `#f1f2f2` (13.4:1 AAA) |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | DSP Metering Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#ff4d00` | `#ff4d00` | Master waveform / active bus signal |
| `--chart-2` | `#000000` | `#f1f2f2` | Reference clock / secondary input channel |
| `--chart-3` | `#22c55e` | `#34d399` | Nominal headroom / synced clock output |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Tape drive / saturation threshold |
| `--chart-5` | `#d92d20` | `#f87171` | Peak clip / DSP buffer overload |

> **Zero Hardcoded Hex Rule**: Bind every surface, ink, border, badge, and OLED bar in React JSX strictly to semantic CSS variables (`bg-[var(--surface)]`, `bg-[var(--bay-bg)]`, `text-[var(--foreground)]`, `border-[var(--border)]`) so switching `[data-theme="dark"]` / `.dark` or `[data-theme="light"]` / `.light` works automatically with zero visual drift.

---

## 3. Full Typography Scale & Copy-Paste Tailwind Recipes

Load `Space_Grotesk` (`--font-space-grotesk`) and `Space_Mono` (`--font-space-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Product Series H1** | `Space Grotesk` | `30px` → `44px` → `52px` | `600` | `-0.03em` / `1.06` | `font-sans text-[30px] sm:text-[44px] lg:text-[52px] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--foreground)]` |
| **Schematic Display Code** | `Space Mono` | `24px` → `36px` | `700` | `-0.02em` / `1.15` | `font-mono text-2xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.15] uppercase text-[var(--foreground)]` |
| **Section H2** | `Space Grotesk` | `22px` → `30px` | `600` | `-0.025em` / `1.18` | `font-sans text-[22px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.18] text-[var(--foreground)]` |
| **Console Page H1** | `Space Mono` | `18px` → `24px` | `700` | `-0.015em` / `1.22` | `font-mono text-lg sm:text-2xl font-bold tracking-[-0.015em] uppercase text-[var(--foreground)]` |
| **Module Card H3** | `Space Grotesk` | `16px` → `18px` | `600` | `-0.01em` / `1.30` | `font-sans text-base sm:text-lg font-semibold tracking-[-0.01em] text-[var(--foreground)]` |
| **Module Code Badge** | `Space Mono` | `11px` → `12px` | `700` | `+0.08em` / `1.20` | `font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--foreground)]` |
| **OLED Readout / BPM** | `Space Mono` | `12px` → `20px` | `700` | `0em` / `1.20` | `font-mono text-sm sm:text-xl font-bold tabular-nums text-[var(--bay-foreground)]` |
| **KPI Telemetry Figure** | `Space Mono` | `26px` → `32px` | `700` | `-0.03em` / `1.12` | `font-mono text-[26px] sm:text-[32px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` |
| **Body Technical Prose** | `Space Grotesk` | `14px` → `15.5px` | `400` | `0em` / `1.60` | `font-sans text-[14.5px] leading-relaxed text-[var(--foreground)]` |
| **Secondary Spec Copy** | `Space Grotesk` | `13px` → `14px` | `400` | `0em` / `1.50` | `font-sans text-xs sm:text-sm leading-relaxed text-[var(--muted-foreground)]` |
| **Panel Engraving** | `Space Mono` | `10px` → `11px` | `700` | `+0.06em` / `1.25` | `font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted-foreground)]` |

---

## 4. Layout, Grids, Radii, Elevation & Z-Index Scale

- **Marketing / Showcase Container**: `mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`
- **Hardware Console Container**: `mx-auto max-w-[1440px] px-4 sm:px-6`
- **Precision Seam Grid**: Divide adjacent hardware specification cells using `border border-[var(--border)] bg-[var(--surface)]` with `gap-px bg-[var(--border)]` hairlines so aluminum tiles join like machined rack faceplates.
- **4-Column Rotary Channel Matrix**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3` inside a milled `--ch-bezel-radius` (`8.67px`) tray.
- **Radius Policy (`--radius: 0px`)**:
  - `0px` (`rounded-none` / `rounded-[var(--radius)]`): Default industrial grid cells, headers, forms, inputs, tables, badges, modals, and mobile drawers.
  - `4px` (`rounded-[var(--ch-keycap-radius)]`): Micro-chamfered physical keycaps, primary safety-orange buttons, sequencer pads, and recessed OLED readout strips.
  - `8.67px` (`rounded-[var(--ch-bezel-radius)]`): Empirically audited CNC enclosure bezel reserved strictly for outer hardware module trays (`HardwareKnobGrid`, `SequencerStepMatrix`, `.ch-bezel-tile`).
  - `9999px` (`rounded-full`): Permitted ONLY on circular rotary dial caps (`h-16 w-16`) and `6px–8px` status LED pin lights.
- **Embossed Elevation Hierarchy (Zero Blurry Generic Shadows)**:
  1. **Base Aluminum / Obsidian Deck**: `bg-[var(--background)]` or `bg-[var(--app-bg)]`
  2. **Machined Panel Surface**: `.ch-surface` (`bg-[var(--surface)] border border-[var(--border)] shadow-[var(--ch-emboss)]`)
  3. **Milled Module Enclosure**: `.ch-bezel-tile` (`bg-[var(--card)] border border-[var(--border)] shadow-[var(--ch-emboss)] rounded-[var(--ch-bezel-radius)]`)
  4. **Recessed Pitch-Black OLED Bay**: `.ch-oled-bay` (`bg-[var(--bay-bg)] text-[var(--bay-foreground)] border border-[var(--bay-border)]`)
  5. **Floating Overlay (`⌘K` / Modal / Drawer)**: `bg-[var(--popover)] border border-[var(--border)] shadow-[var(--ch-overlay-shadow)]`
- **Z-Index Scale**:
  - `z-10`: Foreground grid modules and interactive channel strips
  - `z-20`: Recessed sticky table headers and filter strips
  - `z-30`: Sticky `<HardwareGridShell />` transport topbar (`h-14`)
  - `z-40`: Persistent transport status dock & notification strip
  - `z-50`: `<CommandPalette />`, modal dialogs, mobile nav drawer, and OLED toast notifications
  - `z-[100]`: Keyboard skip-to-content link on focus

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons & Hardware Actuators
- **Primary Safety-Orange Detent**:
  `inline-flex items-center justify-center gap-2 rounded-[var(--ch-keycap-radius)] bg-[var(--primary)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[var(--primary-foreground)] shadow-[var(--ch-detent-shadow)] hover:opacity-92 active:translate-y-[1px] transition-all cursor-pointer`
- **Secondary Aluminum Keycap**:
  `inline-flex items-center justify-center gap-2 rounded-[var(--ch-keycap-radius)] border border-[var(--border)] bg-[var(--card)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[var(--foreground)] shadow-[var(--ch-emboss)] hover:border-[var(--foreground)] active:translate-y-[1px] transition-all cursor-pointer`
- **Monochrome Obsidian Switch**:
  `inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--highlight)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[var(--background)] hover:opacity-90 active:translate-y-[1px] transition-all cursor-pointer`
- **OLED Bay Micro-Control**:
  `inline-flex items-center gap-1.5 rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] bg-[var(--bay-surface)] px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase text-[var(--bay-foreground)] hover:opacity-85 active:translate-y-[1px] cursor-pointer`
- **Destructive MUTE / Reset Actuator**:
  `inline-flex items-center justify-center gap-2 rounded-[var(--ch-keycap-radius)] bg-[var(--destructive)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[var(--destructive-foreground)] shadow-[var(--ch-detent-shadow)] hover:opacity-90 active:translate-y-[1px] cursor-pointer`

### Cards, Enclosures & OLED Bays
- **Sharp Spec Tile**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-5 text-[var(--card-foreground)] shadow-[var(--ch-emboss)]`
- **Milled Bezel Rack Module**: `rounded-[var(--ch-bezel-radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 text-[var(--foreground)] shadow-[var(--ch-emboss)]`
- **Recessed OLED Telemetry Strip**: `rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] bg-[var(--bay-bg)] px-4 py-3 font-mono text-xs text-[var(--bay-foreground)]`

### Inputs, Toggles & Status Badges
- **Sharp Parameter Input**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3 py-2 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Error Input Modifier**: `border-[var(--destructive)] bg-[var(--destructive-wash)]`
- **Status Badges**: Use `<StatusBadge label="..." tone="success" | "warning" | "error" | "neutral" />` from `templates/StatusBadge.tsx`.

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** apply `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or `shadow-2xl` to hardware panels, buttons, cards, or inputs.
- **NEVER** introduce purple, indigo, magenta, or cyan neon gradients (`bg-gradient-to-r from-indigo-500 ...`); Chassis's sole chromatic accent is safety orange (`#ff4d00`) alongside functional status LEDs.
- **NEVER** use `bg-slate-900` or `bg-zinc-950`; dark mode strictly binds to `--background` (`#111111`), `--surface` (`#1c1c1a`), and `--bay-bg` (`#000000`).
- **NEVER** omit `font-mono tabular-nums` on BPM, dB gain, Hz frequency, step counters, or firmware timestamps.
- **NEVER** include third-party trademarks or brand assets anywhere in documentation, copy, templates, or visual fixtures.
