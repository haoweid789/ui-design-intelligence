# EVALS.md — Chrono Scheduling & Booking Acceptance Suite (v2.2.0)

Use this deterministic 100-point rubric to grade any landing page, public booking flow, or full-stack scheduling console built with `uikit-chrono`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Surface Triad & Geometry** | `20 pts` | Crisp `#ffffff` / `#f3f4f6` / `#fbfaf7` triad + `#242424` contrast band, `Inter` `700`-weight tight-tracked headings + `JetBrains Mono` `tabular-nums`, `--radius: 0.5rem` buttons/slots & `14px` cards, `--cr-inset-bevel` primary buttons, zero banned classes from `lint.json`. |
| **2. Interactive Scheduling Flows** | `20 pts` | Fully wired 3-pane `<BookingSlotPicker />` (date select, `12h`/`24h` sync, timezone select, `Confirmed for ...` readout), `<AvailabilityScheduleEditor />` (weekday `role="switch"`, time bounds, `"Copy Mon to M–F"`, `0m`/`15m`/`30m` buffers), `<CommandPalette />`, and Settings propagation. |
| **3. Motion & Reduced-Motion Rigor** | `20 pts` | Compositor-only `.cr-reveal` (`cubic-bezier(0.16, 1, 0.3, 1)`, zero `blur()`), `0` stuck `opacity: 0` elements, horizontal-track outer-wrapper rule, `.cr-slot-pop` confirmations, `[data-offscreen="true"]` ambient pause, and full `prefers-reduced-motion: reduce` support. |
| **4. Dual-Mode Parity & WCAG 2.2 AA** | `20 pts` | 100% semantic CSS variable binding across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`) with zero hardcoded hexes in TSX templates, skip link (`#main-content`), drawer focus trap + restore, nested `Esc`, `aria-current="page"`, `@media (forced-colors: active)`, and `>= 4.5:1` contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Semantic `--chart-1..5` `<Sparkline />` with `role="img"`, `@phosphor-icons/react` exclusively, multi-path OAuth SVGs, verified local `<img>` assets (`naturalWidth > 0`), and zero third-party trademarks or brand assets. |
| **6. Build, Responsive & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check chrono --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` succeeds cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — 3-Pane Booking Flow**: Select date `Dec 16`, switch time format from `12h` to `24h` (confirming selected slot updates cleanly to `24h` time), change timezone to `Europe/London`, click `Confirm Slot`, and verify the `role="status"` confirmation pill appears with `.cr-slot-pop`.
2. **Scenario B — Weekly Availability & Buffer Flow**: Toggle `Saturday` `role="switch"` on, adjust `Monday` end time to `18:00`, click `"Copy Mon to M–F"`, verify weekdays update and button announces `"Copied to M–F"`, then switch minimum notice buffer from `15m` to `30m`.
3. **Scenario C — Keyboard Command Palette & Mobile Drawer**: Press `Cmd+K`/`Ctrl+K` to open `<CommandPalette />`, traverse commands with `ArrowDown`/`ArrowUp`, execute with `Enter`, and test `Escape` close + focus restore. At `390×844`, open `<BookingCalendarShell />` mobile drawer, verify `Tab` traps focus inside `role="dialog"`, press `Escape`, and confirm focus returns to the toggle button.
4. **Scenario D — Dual-Mode Light ↔ Dark Switch**: Toggle `[data-theme="dark"]` / `.dark` across all 7 templates and verify every surface shifts cleanly to `#111111` / `#0d0d0f` / `#18181b` / `#1c1c1c` with `#f5f5f5` ink and `#22c55e` highlights—zero orphaned white boxes or low-contrast `text-white` buttons.
5. **Scenario E — State Parity & Reduced Motion**: Verify Loading (`.cr-skeleton`), Empty (`"No open slots on this date"`), Error (`CALENDAR_SYNC_409` + `Retry`), and Toast states render cleanly, and confirm `prefers-reduced-motion: reduce` reveals all sections instantaneously.

---

## 3. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any hardcoded light-only color breaking `.dark`, any stuck `opacity: 0` `.cr-reveal` element, any broken `<img>` (`naturalWidth === 0`), any WCAG focus/landmark failure, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check chrono --dir .`.
