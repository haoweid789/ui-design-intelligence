# ACCESSIBILITY.md — Chassis Industrial Hardware WCAG 2.2 AA Contract (v2.2.0)

`Chassis — Industrial Hardware` enforces **WCAG 2.2 Level AA** across both Matte Aluminum Light (`[data-theme="light"]`) and Obsidian Rig Dark (`[data-theme="dark"]`) modes, pairing high-contrast schematic readouts with complete keyboard parity for rotary encoders, sequencers, drawers, and command palettes.

---

## 1. Verified Contrast Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#000000`) on `--background` (`#d3d4d7`) | Light | `14.2:1` | AAA (Body & Display) |
| `--foreground` (`#000000`) on `--surface` (`#e5e5e5`) / `--card` (`#eaeae8`) | Light | `16.7:1` / `17.4:1` | AAA (Headers & Encoders) |
| `--muted-foreground` (`#555552`) on `--background` (`#d3d4d7`) / `--card` (`#eaeae8`) | Light | `5.05:1` / `6.22:1` | AA (Units & Labels) |
| `--bay-foreground` (`#f1f2f2`) on `--bay-bg` (`#000000`) | Both | `18.7:1` | AAA (OLED Readouts) |
| `--bay-muted` (`#a1a19c`) on `--bay-bg` (`#000000`) | Both | `8.09:1` | AAA (OLED Sub-Labels) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#d92d20`) | Light | `4.83:1` | AA (MUTE & Alerts) |
| `--success` (`#166534`) / `--warning` (`#92400e`) on `--surface` (`#e5e5e5`) | Light | `5.67:1` / `5.63:1` | AA (Status Badges) |
| `--foreground` (`#f1f2f2`) on `--background` (`#111111`) / `--card` (`#1c1c1a`) | Dark | `16.8:1` / `15.2:1` | AAA (Body & Display) |
| `--muted-foreground` (`#a1a19c`) on `--card` (`#1c1c1a`) | Dark | `6.58:1` | AA (Dark Units & Axes) |
| `--destructive-foreground` (`#111111`) on `--destructive` (`#f87171`) | Dark | `6.83:1` | AA (Dark MUTE & Alerts) |

> **Safety-Orange `#ff4d00` Contrast Rule**: `#ffffff` on `#ff4d00` measures `3.33:1` (passes WCAG AA for graphical controls, icons, and large/bold actuators `>= 14px bold` / `18px`). Whenever rendering small body prose directly over `#ff4d00`, use `#000000` ink (`6.31:1` AA). On `#000000` OLED and `#111111` dark decks, `#ff4d00` achieves `6.31:1` and `5.68:1` AA respectively.

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: First focusable child in `<HardwareGridShell />` (and every standalone marketing page) MUST be `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Active Route & Tab State**: Current module navigation buttons MUST expose `aria-current="page"`.
3. **Icon Labeling**: Decorative `@phosphor-icons/react` icons beside visible labels MUST carry `aria-hidden="true"`. Icon-only controls (`Play`, `Pause`, `Minus`, `Plus`, `List`, `X`) MUST include explicit `aria-label` strings.

---

## 3. Rotary Encoder, Sequencer & Overlay Keyboard Contracts

- **Rotary Encoder Keyboard Parity (`HardwareKnobGrid.tsx`)**: Never make rotary dials mouse-drag-only. Pair every visual SVG encoder with focusable `-` and `+` step buttons (`aria-label="Decrease PREAMP GAIN"`, `aria-label="Increase PREAMP GAIN"`) and explicit `aria-pressed` on `MUTE` / `ON` channel toggles.
- **16-Step Sequencer Semantics (`SequencerStepMatrix.tsx`)**: Every pad button carries an explicit `aria-label` (`KICK step 1`) and `aria-pressed={on}` so screen readers announce exact beat coordinates and armed state.
- **Mobile Drawer, Modals & `<CommandPalette />`**:
  - Expose `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab` and `Shift+Tab` inside the open drawer or palette, lock `document.body.style.overflow` while open, close on `Escape` and backdrop click, and restore focus to the triggering element on close.
  - **Nested Escape Discipline**: Pressing `Escape` inside `<CommandPalette />` or a confirmation modal closes only the topmost layer (`e.stopPropagation()`).

---

## 4. Motion, Forced Colors & Data-Viz Semantics

- **Focus-Visible Indicator**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#ff4d00`). Never remove focus outlines without providing a visible equivalent.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Automatically disables `.ch-reveal` slides, `.ch-btn-primary` travel, `.ch-detent-bulge`, `.ch-led-pulse`, `.ch-sweep-bar`, and `.ch-skeleton` animations in both CSS and `ScrollReveal.tsx`.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring`, `--accent`, `--primary` to `Highlight` so Windows High Contrast preserves every seam and active actuator.
- **No-JS Visibility (`@media (scripting: none)`)**: Forces `.ch-reveal` to `opacity: 1; transform: none;`.
- **DSP Telemetry (`Sparkline.tsx`)**: Sets `role="img"` with a descriptive `aria-label`; complex multi-channel meters pair with an `sr-only` data summary table.
