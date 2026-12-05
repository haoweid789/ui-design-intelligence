# EVALS.md — Chassis Industrial Hardware Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to grade any generated showcase, hardware configurator, or full-stack DSP console built with `uikit-chassis`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Aluminum/OLED Palette & Geometry** | `20 pts` | Exact Matte Aluminum Light (`#d3d4d7`/`#e5e5e5`/`#eaeae8`/`#000000`/`#ff4d00`) & Obsidian Rig Dark (`#111111`/`#1c1c1a`/`#f1f2f2`) parity, pitch-black OLED bays (`#000000`), sharp `0px` default geometry (`--radius: 0px`) with `4px` keycaps and `8.67px` bezels, `--ch-emboss`, `Space Grotesk` + `Space Mono` `tabular-nums`, zero banned classes from `lint.json`. |
| **2. Mechanical Motion & Offscreen Engineering** | `20 pts` | Crisp `120ms` physical `translateY(1px)` keycap travel, smooth rotary SVG dial angle rotation (`-135deg`..`+135deg`), compositor-only `<ScrollReveal>` with horizontal-track safety and `0` stuck `opacity: 0` elements, `[data-offscreen="true"]` ambient animation pause, and full `prefers-reduced-motion: reduce` support. |
| **3. Hardware Console & App Pattern Parity** | `20 pts` | Complete `<HardwareGridShell>`, `<HardwareKnobGrid>` (Play/Pause, BPM stepper, `+`/`-` encoders, `MUTE`), `<SequencerStepMatrix>` (16-step `aria-pressed` pads, `RANDOM`, `CLEAR`), `<CommandPalette>` (`⌘K` + arrows + Enter + `Esc`), tables, forms, drawers, auth/settings propagation, plus Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light & Dark modes, universal skip link (`#main-content`), drawer/palette focus trap + restore, nested `Esc` handling, keyboard rotary `-`/`+` parity, `@media (forced-colors: active)`, and verified AA/AAA contrast ratios. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Color-coded `--chart-1..5` metering, `<Sparkline>` with `role="img"` + `aria-label`, `@phosphor-icons/react` exclusively, verified local `<img>` renders (`naturalWidth > 0`), and original unit codes (`TX-01`, `OP-04`, `SEQ-16`) with zero third-party trademarks. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check chassis --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` passes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Hardware Showcase & Spec Landing**: Scroll from top overhead hero through `<ScrollReveal>` module grids, horizontal track specs, interactive `<HardwareKnobGrid>`, and footer. Verify `0` stuck `.ch-reveal` nodes and `0` broken images.
2. **Scenario B — Live Rotary Mixer & 16-Step Sequencer**: Step BPM up/down, toggle Play/Pause transport, adjust `+`/`-` detents on `PREAMP GAIN` and `LP FILTER` confirming SVG dial arc rotation, toggle channel `MUTE`, toggle step cells (`aria-pressed`), and run `RANDOM` and `CLEAR` verifying armed trigger count updates.
3. **Scenario C — Command Palette & Settings Propagation**: Trigger `Cmd/Ctrl+K`, navigate actions via `ArrowDown`/`ArrowUp` + `Enter`, close with `Escape`, update master sample rate or rig label in Settings, and verify updates propagate live to `<HardwareGridShell>` and telemetry cards.
4. **Scenario D — Light Aluminum ↔ Dark Obsidian Rig Parity**: Toggle `data-theme="dark"` (or `.dark`) and verify canvas switches to `#111111`, embossed bays to `#1c1c1a`, text to `#f1f2f2`, safety-orange detents stay `#ff4d00`, and OLED screens remain `#000000` with `#f1f2f2` ink—zero orphaned light boxes.
5. **Scenario E — Keyboard-Only, Mobile Drawer & Reduced Motion**: Tab from document top to hit the skip link first; open/close the mobile drawer at `390×844` with `Escape` and verify focus restores to the menu toggle; enable `prefers-reduced-motion: reduce` and verify immediate static rendering.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any accessibility violation on focus/contrast/landmarks, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` `.ch-reveal` element, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check chassis --dir .`.
