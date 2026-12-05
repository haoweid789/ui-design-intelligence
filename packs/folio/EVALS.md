# EVALS.md — Folio — Block Workspace Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to grade any landing page, knowledge workspace, preview, or full-stack app built with `uikit-folio`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Warm Paper Tokens, Tints & Radii** | `20 pts` | Exact warm paper/stone palette (`#ffffff`/`#f7f6f3`/`#f6f5f4`/`#191918`/`#2383e2` + `#f2f9ff`/`#fff5ed`/`#fbebf4`/`#dbeddb`), `--radius: 0.375rem` (`6px`) controls & `12px` cards, whisper `--fl-shadow-card` elevation, `Inter` (`"lnum", "ss01"`) + `JetBrains Mono` `tabular-nums`, and zero banned classes from `lint.json`. |
| **2. Compositor Motion & Reduced-Motion Engineering** | `20 pts` | Smooth `.fl-hero-enter`, `.fl-pop-in` on slash menus & `⌘K`, `.fl-arrow-cta` `+3px` slide, `<ScrollReveal>` with immediate mount viewport check + horizontal-track outer-wrapper safety (`0` stuck `opacity: 0` nodes), `[data-offscreen="true"]` ambient pause, and full `prefers-reduced-motion: reduce` parity. |
| **3. Interactive Block Editor & Database Parity** | `20 pts` | Working `<BlockSlashEditor>` (`/` insert callout/todo/code, toggle checkboxes with live count, `Esc` dismiss), working `<DatabaseRollupView>` (Table ↔ Board toggle, status filter, click-to-cycle status pill, inline row add updating `COUNT`/`SUM POINTS`), `<CommandPalette>` (`⌘K` + arrows + `Enter` + `Esc`), Settings persistence, and Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`) with zero hardcoded `#hex` utilities in non-canvas React templates, universal skip link (`#main-content`), `aria-current="page"`, mobile drawer `role="dialog"` + focus restore, `@media (forced-colors: active)`, and verified AA contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Semantic `--chart-1..5`, accessible `<Sparkline role="img">`, `@phosphor-icons/react` exclusively, verified local `<img>` assets (`naturalWidth > 0`) using `/media/folio-*` or `/generated/folio-*`, and zero third-party trademarks. |
| **6. Automated Build, Responsiveness & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check folio --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` succeeds cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Marketing & Document Studio Flow**: Scroll from the top hero (`.fl-hero-enter`, `.fl-arrow-cta`) through embedded `<BlockSlashEditor>`, `<DatabaseRollupView>`, feature sections, and footer. Confirm `0` stuck `.fl-reveal` nodes, `0` broken images, and `0px` horizontal overflow.
2. **Scenario B — Slash Editing & Live Checklist Rollup**: Click `/ Insert Block` in `<BlockSlashEditor>`, insert a `/callout`, `/todo`, and `/code` block, toggle checkboxes to verify the `tabular-nums` completion ratio updates, and confirm `Escape` closes the slash menu without dismissing parent overlays.
3. **Scenario C — Relational Table ↔ Board Sync**: Filter `<DatabaseRollupView>` by `In Progress`, cycle a status pill to `Done`, add a new item via inline form, toggle to `Board` view, and confirm identical rows plus live `COUNT` and `SUM POINTS` updates.
4. **Scenario D — Dual-Mode Light ↔ Dark Parity**: Toggle `data-theme="dark"` (or `.dark`) and confirm canvas switches to `#191918`, surfaces/cards to `#20201f`, ink to `#f4f4f2`, accents to `#4493f8`, and pastel status/callout tints shift cleanly to dark jewel tones (`#132132`, `#261c12`, `#281520`, `#163628`) with zero unstyled white surfaces left behind.
5. **Scenario E — Keyboard Navigation, Settings Propagation & Reduced Motion**: Hit skip link on first `Tab`; open `<CommandPalette>` via `⌘K` and execute an item with `ArrowDown` + `Enter`; open/close the mobile drawer at `390×844` via `Escape` verifying focus returns to the toggle; update workspace name in Settings and confirm it propagates to `<BlockWorkspaceShell>`; emulate `prefers-reduced-motion: reduce` and confirm zero motion.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any accessibility violation on focus/contrast/landmarks, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` `.fl-reveal` node, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check folio --dir .`.
