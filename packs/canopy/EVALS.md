# EVALS.md — Canopy Forest Technical Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to grade any generated page, preview, or full-stack application built with `uikit-canopy`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Palette & Geometry** | `20 pts` | Exact Forest Technical palette (`#ffffff`/`#fafbf9`/`#f6fbf8`/`#062314`/`#118d4f`/`#4dea9c`/`#b3402a`), sharp `0–2px` corners (`--radius: 0.125rem`), dashed borders, L-shaped corner brackets, `Geist` + `Geist Mono` + `tabular-nums`, zero banned classes from `lint.json`. |
| **2. Motion & Reduced-Motion Engineering** | `20 pts` | Hero `.hero-line-enter`, zero-CLS `<TypewriterHeading>` + `.h2-glitch`, `<ScrollReveal>` with horizontal-track safety and `0` stuck `opacity: 0` nodes, CSS Grid `.accordion-body`, offscreen `[data-offscreen="true"]` / `WireframeCanvas` pause, and full `prefers-reduced-motion: reduce` support. |
| **3. Full-Stack App Pattern Parity** | `20 pts` | Authentic `<AppShell>`, `⌘K` palette, KPI strip, filterable table + pagination, validated forms, modals/drawers with nested `Esc`, auth/settings flows where saved preferences propagate to target screens, plus Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`), universal skip link (`#main-content`), drawer/modal focus trap + restore, `TypewriterHeading` `sr-only`, `@media (forced-colors: active)`, and `>= 4.5:1` contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Colorblind-safe `--chart-1..5`, keyboard-navigable `<NodeGraph>` with `sr-only` table, `<Sparkline>`, `@phosphor-icons/react` exclusively, real verified local `<img>` assets (`naturalWidth > 0`), and zero third-party trademarks. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check canopy --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` passes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Marketing Landing Flow**: Scroll from top hero (`.hero-bg-layer`, `.hero-line-enter`) through `<TypewriterHeading>`, asymmetric bento grid (`.fgrid`), `<WireframeCanvas>`, horizontal cards, FAQ accordion, and footer. Confirm `0` stuck `.scroll-reveal` nodes and `0` console/image errors.
2. **Scenario B — Developer Console & Graph Explorer**: Open `<AppShell>`, trigger `⌘K` command palette, filter table rows, inspect a dependency node in `<NodeGraph>` via keyboard `Tab` + `ArrowRight` + `Enter`, and toggle Loading, Empty, and Error banner states.
3. **Scenario C — Settings Persistence & Auth Parity**: Update workspace name or alert threshold in Settings and verify the updated value propagates live to the AppShell sidebar card and header breadcrumb. Verify form validation triggers `var(--destructive)` inline messages.
4. **Scenario D — Dual-Mode Light ↔ Dark Parity**: Toggle `data-theme="dark"` (or `.dark`) and verify canvas switches to `#062314`, cards to `#0a311d`, text to `#f0fdf4`, accents/brackets to `#4dea9c`, and `<WireframeCanvas>` redraws with luminous strokes—zero unstyled white surfaces left behind.
5. **Scenario E — Keyboard-Only & Reduced-Motion Audit**: Tab from document top to hit the skip link first; open/close the mobile drawer at `390×844` with `Escape` and verify focus returns to the menu toggle; emulate `prefers-reduced-motion: reduce` and confirm all content renders immediately static.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any accessibility violation on focus/contrast/landmarks, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` scroll-reveal element, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check canopy --dir .`.
