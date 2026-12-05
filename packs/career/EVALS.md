# EVALS.md — Career — Tasks & Hiring Acceptance Suite (v2.2.0)

Use these **6 automated and visual assertions** alongside the 100-point rubric to grade any task manager, hiring pipeline, or career landing experience built with `uikit-career`.

---

## 1. Six Mandatory Agent & Visual Assertions

1. **Assertion 1 — Palette, Warm Paper Ground & Dual-Mode Token Purity (20 pts)**:
   - Light mode root `--background` resolves to `#faf8f5`, floating cards (`--card`) to `#ffffff`, ink (`--foreground`) to `#1c1917`, primary accent (`--primary`) to `#d93829`, and highlight (`--highlight`) to `#059669`.
   - Switching `[data-theme="dark"]` (or `.dark`) transitions canvas to `#141210`, cards to `#1f1c19`, ink to `#f5f3ef`, accent to `#f87171`, and highlight to `#34d399` with **zero** orphaned white cards or hardcoded `#hex` utilities in templates.
2. **Assertion 2 — WCAG 2.2 AA Contrast & Tabular Typography (15 pts)**:
   - `Plus Jakarta Sans` loads for headings/body and `JetBrains Mono` with `tabular-nums` (`.cr-tabular`) renders every match score (`94%`), salary band (`$165k–$195k`), priority flag (`P1`), and date.
   - Verify no small white text appears over `#059669` light emerald chips; `#ffffff` on `#d93829` (`4.62:1 AA`), `#047857` on `#ecfdf5` (`5.21:1 AA`), and `#141210` on `#f87171` (`6.76:1 AA`) hold cleanly.
3. **Assertion 3 — Interactive Task Capture, Filtering & Match-Score Actions (20 pts)**:
   - Adding a new task with `P1` priority in `PriorityTaskList.tsx` appends immediately, toggling its checkbox triggers `.cr-checkbox-pop` and increments the completion counter, filtering (`All` / `Today` / `Hiring` / `Completed`) updates visible rows, and empty search results restore via `"Reset Filters"`.
   - Clicking `"Save Role"` toggles `aria-pressed`, `"Track Application"` updates status cleanly, and `"Copy Link"` handles clipboard success and graceful permission errors.
4. **Assertion 4 — Motion Craft, Reduced-Motion & Zero Invisible Reveals (15 pts)**:
   - All 5 registered profiles (`checkbox-spring-pop`, `card-paper-lift`, `filter-pill-glide`, `progress-ring-ease`, `toast-slide-up`) animate strictly compositor/SVG-stroke properties.
   - Scrolling top-to-bottom leaves **0** `.cr-reveal` elements stuck at `opacity: 0`; emulating `prefers-reduced-motion: reduce` disables motion while keeping all content visible; `[data-offscreen="true"]` pauses `.cr-skeleton` sweeps.
5. **Assertion 5 — Keyboard Navigation, Nested Escape & Responsive Fit (15 pts)**:
   - First `Tab` exposes `<a href="#main-content">Skip to content</a>`.
   - `Cmd/Ctrl+K` opens `<CommandPalette />`, `ArrowDown`/`ArrowUp`/`Enter` selects actions, and `Escape` dismisses only the topmost layer (mobile drawer or command palette) while restoring focus to its trigger.
   - Zero horizontal overflow (`scrollWidth <= innerWidth`) at both `390×844` mobile and `1440×900` desktop.
6. **Assertion 6 — Brand Safety, Icon Discipline & Automated CLI/TS Gates (15 pts)**:
   - Exclusive `@phosphor-icons/react` usage, neutral sample organizations (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `example.com`), zero third-party trademarks, zero external stock placeholder URLs, `npx uikits-md check career --dir .` returns `0` errors, and `tsc --noEmit` exits `0`.

---

## 2. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (Zero Tolerance)**:
  - Any third-party brand or trademark leak.
  - Any hardcoded `#hex` color or banned class (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `bg-black`, `bg-zinc-950`, indigo/purple/fuchsia gradients) inside reusable templates.
  - Any broken `<img>` (`naturalWidth === 0`) or stuck `opacity: 0` `.cr-reveal` section.
  - Any TypeScript error or `uikits-md check career` error.
