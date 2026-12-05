# APP_PATTERNS.md — Chassis Industrial Hardware Application Blueprints (v2.2.0)

**Purpose:** Beyond hardware product showcases, `uikit-chassis` powers full-stack DSP consoles, embedded device fleets, firmware portals, auth flows, settings panels, and telemetry tables. Apply all **11 Industrial Hardware blueprints** below. Every utility class binds strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--destructive)`, `var(--bay-bg)`, `var(--bay-foreground)`, `var(--border)`) so Light Aluminum and Dark Obsidian Rig themes stay 100% consistent.

---

## 1. AppShell + Accessible Mobile Drawer (`templates/HardwareGridShell.tsx`)

Use drop-in `templates/HardwareGridShell.tsx` or match its exact anatomy:
- **Skip Link**: First focusable element inside the root wrapper (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-[var(--primary-foreground)]">Skip to content</a>`).
- **Outer Deck**: `min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]`.
- **Sticky Transport Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6`.
  - Left: Mobile toggle button (`sm:hidden`, sharp `rounded-[var(--radius)] border border-[var(--border)] p-1.5`) + uppercase `Space Mono` brand mark (`CHASSIS // FIELD-01`).
  - Center: Horizontal hardware module tabs (`rounded-[var(--radius)] px-3 py-1.5 font-mono text-xs font-bold uppercase`) with `aria-current="page"`; active tab uses `bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--ch-detent-shadow)]`, inactive uses `text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Right: `⌘K` search actuator (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px]`).
- **Accessible Mobile Drawer**: Mounts over `bg-[var(--backdrop)]` with `role="dialog" aria-modal="true" aria-label="Mobile hardware navigation"`, traps `Tab`/`Shift+Tab`, locks `document.body.style.overflow`, closes on `Escape` or backdrop click, and restores focus to the mobile menu toggle button on close.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`) (`templates/CommandPalette.tsx`)

Use drop-in `templates/CommandPalette.tsx`:
- **Keyboard Trigger**: Bind global `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` to toggle palette visibility.
- **Backdrop & Frame**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs`; inner frame `w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ch-overlay-shadow)]` (`role="dialog" aria-modal="true" aria-label="Command palette"`).
- **Search Strip**: Recessed top bar (`border-b border-[var(--border)] bg-[var(--bay-bg)] text-[var(--bay-foreground)]`) or crisp aluminum header with `MagnifyingGlass` icon, monospace input, and accessible close `X` button.
- **Keyboard Traversal**: `ArrowDown` / `ArrowUp` cycles highlighted command row (`bg-[var(--accent-wash)] text-[var(--foreground)] border-l-2 border-[var(--accent)]`), `Enter` executes and closes, `Escape` closes only the palette cleanly without dismissing underlying panels.

---

## 3. KPI & Telemetry Metric Strip

Compose with `templates/StatusBadge.tsx` and `templates/Sparkline.tsx`:
- **Responsive Rack Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **Standard Metric Tile**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--ch-emboss)]`.
- **OLED Highlight Telemetry Tile**: `rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] bg-[var(--bay-bg)] p-4 text-[var(--bay-foreground)]` for master clock / DSP load readouts.
- **Typography & Embedded Sparkline**:
  - Label: `font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--muted-foreground)]`.
  - Figure: `font-mono text-[28px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]`.
  - Status & Delta: Pair `<StatusBadge label="SYNC LOCKED" tone="success" />` alongside `<Sparkline data={dspSeries} label="DSP headroom telemetry" height={32} />`.

---

## 4. Filterable Data Table & Pagination (Firmware & Unit Fleet)

- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`.
  - Filter Tabs: `rounded-[var(--radius)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors cursor-pointer` — active `bg-[var(--primary)] text-[var(--primary-foreground)]`; inactive `text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)]`.
  - Search Input: `h-8 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] pl-8 pr-3 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Table Anatomy**:
  - Container: `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--ch-emboss)]`.
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted-foreground)]`.
  - `<tbody>`: `divide-y divide-[var(--border)]`; rows use `hover:bg-[var(--accent-wash)] transition-colors`.
  - Serial / Latency / Firmware Cells: `font-mono text-xs tabular-nums text-[var(--foreground)]` (e.g., `TX-01-4402`, `2.4 ms`, `v2.4.1`).
  - Status Column: `<StatusBadge tone="success" | "warning" | "error" | "neutral" />`.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]` with crisp `PREV` / `NEXT` keycap buttons (`rounded-[var(--ch-keycap-radius)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1`).

---

## 5. Forms, Inputs, Switches & Inline Validation

- **Field Label**: `block font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--foreground)] mb-1.5`.
- **Text / Numeric / Select Input**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3 py-2 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Inline Validation Error**:
  - Apply `border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"` and `aria-describedby`.
  - Error caption (`role="alert"`): `mt-1 font-mono text-[11px] text-[var(--destructive)]` (e.g., `GAIN_RANGE_ERR: Preamp gain must stay between -24 dB and +12 dB.`).
- **Tactile Rocker Switch (`role="switch"`)**:
  Sharp `h-5 w-10 rounded-[var(--radius)] border border-[var(--border)] p-0.5 transition-colors cursor-pointer` (`bg-[var(--primary)]` when `aria-checked="true"`, `bg-[var(--muted)]` when off) with recessed square actuator thumb (`h-3.5 w-4 rounded-[var(--radius)] bg-[var(--card)] shadow-[var(--ch-detent-shadow)]`).
- **Firmware Checksum / Serial Copy Row**:
  `flex items-center justify-between rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] bg-[var(--bay-bg)] px-3 py-2 font-mono text-xs tabular-nums text-[var(--bay-foreground)]` with safety-orange copy action (`text-[var(--accent)]`) confirming `"COPIED"` for `1.8s` via `aria-live="polite"`.

---

## 6. Modals & Slide-Over Detail Drawers

- **Hardware Confirmation Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-xs`.
  - Panel: `relative w-full max-w-md rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--ch-overlay-shadow)]` (`role="dialog" aria-modal="true" aria-labelledby`).
  - Top OLED strip inside header optional for firmware flash warnings; focus trapped, `Escape` closes only the topmost layer first, focus restored on close.
- **Slide-Over Spec / Patch Inspector Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--ch-overlay-shadow)]`.
  - Anatomy: Sticky OLED header (`bg-[var(--bay-bg)] text-[var(--bay-foreground)] px-5 py-3.5 flex items-center justify-between`), independently scrollable spec body (`flex-1 overflow-y-auto p-5 space-y-4`), and sticky aluminum action footer (`border-t border-[var(--border)] bg-[var(--card)] px-5 py-3.5`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Split Industrial Portal Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Pitch-Black Schematic Panel (`bg-[var(--bay-bg)] text-[var(--bay-foreground)]`)**: Displays `CHASSIS // HARDWARE PORTAL` engraved header, crisp orthogonal product visual (`/generated/chassis-hero-bg.webp`), live unit telemetry strip (`"24-BIT / 96KHZ · 1.4 MS ROUNDTRIP · 0 XRUNS"`), and safety-orange status LED.
  - **Right Aluminum Auth Enclosure**: Centered `max-w-sm w-full` embossed card (`rounded-[var(--ch-bezel-radius)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--ch-emboss)]`):
    - Monospace engraving (`FIELD CONSOLE ACCESS`) + H1 (`Sign in to Hardware Rig`).
    - SSO / Hardware Key buttons (`rounded-[var(--ch-keycap-radius)] border border-[var(--border)] bg-[var(--surface)] py-2.5 font-mono text-xs font-bold uppercase text-[var(--foreground)] hover:border-[var(--foreground)]`) with multi-path `<svg>` icons (`Continue with Hardware Passkey`, `Continue with Lab SSO`).
    - Solid `1px` `var(--border)` `OR` divider, email (`engineer@example.com`) + password/magic-link fields, and safety-orange primary submit button (`.ch-btn-primary w-full py-2.5`).

---

## 8. Settings, Calibration & Danger Zone Console

- **2-Column Rack Configuration Layout**:
  Sticky left section list (`w-52 shrink-0`, active row `bg-[var(--primary)] text-[var(--primary-foreground)]`) paired with embossed `.ch-bezel-tile` sections (`Audio Engine`, `Clock & MIDI Sync`, `Connected Units`, `Firmware & Telemetry`).
- **Live State Propagation Contract**:
  Saving a console setting (e.g., master sample rate `48KHZ` / `96KHZ`, rig display label, default tempo `BPM`, or Light Aluminum ↔ Dark Obsidian Rig theme mode) MUST immediately update the `<HardwareGridShell />` header, `<HardwareKnobGrid />` OLED telemetry bar, and active unit summary cards—never act as a dead form.
- **Factory Reset Danger Zone**:
  `rounded-[var(--radius)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-5` requiring exact unit code confirmation (`Type "TX-01-RESET" to confirm`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` `FLASH FACTORY IMAGE` actuator.

---

## 9. Domain-Signature Interactive Workspace (Rotary Console & 16-Step Sequencer)

Chassis's signature operational deck pairs live parameter modulation with tactile step sequencing:
- **Top Rotary Encoder Console (`templates/HardwareKnobGrid.tsx`)**:
  - Recessed pitch-black OLED readout bar (`bg-[var(--bay-bg)] text-[var(--bay-foreground)]`) with Play/Pause safety-orange actuator, live pulsing LED (`ch-led-pulse`), active parameter readout, and `60–200 BPM` stepper (`tabular-nums`).
  - Four embossed channel strips (`PREAMP GAIN`, `LP FILTER`, `TAPE DRIVE`, `WET / DRY`) rendering live SVG arc rings and rotating dial needles (`-135deg` to `+135deg`), keyboard-accessible `-`/`+` detents, and `MUTE`/`ON` red fault switches (`aria-pressed`).
- **Lower 16-Step Pattern Matrix (`templates/SequencerStepMatrix.tsx`)**:
  - Top OLED bar displaying `SEQ-16 MATRIX`, live cursor coordinate (`STEP 01/16`), `RANDOM`, and `CLEAR` micro-buttons.
  - Horizontal `overflow-x-auto` 16-step pad tracks (`KICK`, `SNARE`, `SYNTH`) with beat-1/5/9/13 quarter-note contrast, safety-orange armed pads (`aria-pressed`), active step outline ring, and footer count (`TRIGGER PULSES ARMED`).

---

## 10. Loading Skeletons, Empty Rack Bays & DSP Overload Error Banners

- **Loading Skeleton (`aria-busy="true"`)**:
  Never render soft circular or pill placeholders. Mirror exact rack enclosure geometry using sharp `rounded-[var(--radius)]` `.ch-skeleton` bars inside `.ch-bezel-tile` frames.
- **Empty Rack Bay State**:
  `rounded-[var(--ch-bezel-radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center flex flex-col items-center`:
  - `48×48` machined icon recess (`border border-[var(--border)] bg-[var(--card)] text-[var(--accent)]`) housing a `@phosphor-icons/react` `SlidersHorizontal` icon.
  - Uppercase monospace heading (`RACK BAY EMPTY — SLOT 04 UNASSIGNED`).
  - Single-sentence technical instruction + safety-orange `.ch-btn-primary` CTA (`MOUNT MODULE`).
- **DSP Overload Error Banner (`role="alert"`)**:
  `rounded-[var(--radius)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` displaying concrete fault code (`DSP_OVERLOAD (E-409): Buffer underrun on bus 02 at 96 kHz`), concise mitigation, and a `RESET ENGINE` actuator button.

---

## 11. OLED Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rounded-[var(--ch-keycap-radius)] border border-[var(--bay-border)] bg-[var(--bay-bg)] px-4 py-3 font-mono text-xs text-[var(--bay-foreground)] shadow-[var(--ch-overlay-shadow)] flex items-center gap-2.5`.
- **Status Pin LED**: `h-2 w-2 rounded-full` bound to `bg-[var(--chart-1)]` (action saved), `bg-[var(--chart-3)]` (clock synced), `bg-[var(--chart-4)]` (buffer warning), or `bg-[var(--chart-5)]` (DSP fault).
- **Lifecycle**: Auto-dismisses after `2.8s` (pausing on hover/focus) and exposes an accessible `X` dismiss button (`aria-label="Dismiss notification"`).
