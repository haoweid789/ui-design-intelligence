# EVALS.md — Strata — Database Studio Acceptance Suite (v2.2.0)

Use this deterministic 100-point rubric to evaluate any marketing site, preview, or full-stack database studio built with `uikit-strata`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Dual-Luminance Tokens & Studio Geometry** | `20 pts` | Exact Light (`#fcfcfc`/`#f4f5f4`/`#171717`/`#168053`) & Obsidian Dark (`#121212`/`#1c1c1c`/`#ededed`/`#3ecf8e`) parity via 100% semantic CSS vars, `--radius: 0.5rem` & `10.67px` cards, `--st-inset-hairline`, `.st-dot-banner`, `Manrope` + `Inter` + `JetBrains Mono tabular-nums`, and zero banned classes from `lint.json`. |
| **2. Compositor Motion & Reduced-Motion Rigor** | `20 pts` | `<ScrollReveal>` (`.st-db-reveal`, zero `blur()`) with mount viewport check, outer-rail wrapping on horizontal tracks, and `0` stuck `opacity: 0` nodes; `.st-query-sweep`, `.st-emerald-pulse`, `.st-skeleton-shimmer`, `.st-accordion-body`, `[data-offscreen="true"]` pause, and full `prefers-reduced-motion: reduce` support. |
| **3. Interactive SQL, RLS & Full App Patterns** | `20 pts` | Working `<DatabaseStudioShell>`, `<SqlSchemaExplorer>` (table switching, Rows ↔ Schema toggle, live SQL run), `<RlsPolicyMatrix>` (role/op/owner-guard DDL generation + copy), `<CommandPalette>` (`⌘K` + arrow traversal), settings propagation, and Loading/Empty/Error/Toast states. |
| **4. WCAG 2.2 AA Accessibility & Keyboard Nav** | `20 pts` | Contrast-safe emerald buttons (`#ffffff` on `#168053` Light, `#091811` on `#3ecf8e` Dark—never white on `#3ecf8e`), universal `#main-content` skip link, focus-trapped mobile drawer with focus restore, nested `Escape` handling, `aria-current="page"`, semantic `<th>`, and `@media (forced-colors: active)`. |
| **5. Telemetry Data-Viz, Real Media & Brand Safety** | `10 pts` | Colorblind-safe `--chart-1..5`, accessible `<Sparkline>`, `@phosphor-icons/react` exclusively, real verified local `<img>` assets (`naturalWidth > 0`), and zero third-party trademarks or stock placeholder URLs. |
| **6. Automated CLI & Build Verification** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check strata --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` completes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Light ↔ Obsidian Dark Parity**: Toggle `[data-theme="dark"]` / `.dark` across `<DatabaseStudioShell>`, `<SqlSchemaExplorer>`, `<RlsPolicyMatrix>`, `<CommandPalette>`, and `<StatusBadge>`. Verify zero orphaned white boxes, zero hardcoded hex leaks, and `#091811` text on `#3ecf8e` primary buttons.
2. **Scenario B — Interactive SQL Schema Exploration**: Switch between `public.users`, `public.projects`, and `public.api_keys` inside `<SqlSchemaExplorer>`, toggle **Rows ↔ Schema** to inspect `PRIMARY KEY` / column types, edit the SQL textarea, and click `Run SQL` to trigger `.st-query-sweep` and updated execution timing.
3. **Scenario C — Postgres RLS Policy Generation**: Inside `<RlsPolicyMatrix>`, toggle `authenticated` / `anon` / `service_role`, switch between `SELECT`, `INSERT`, `UPDATE`, and `DELETE`, toggle `auth.uid() = owner_id`, confirm valid `USING` / `WITH CHECK` DDL updates immediately, and verify `Copy SQL` switches to `Copied`.
4. **Scenario D — Keyboard & Drawer Accessibility**: Tab from page top to hit the skip link first; press `Cmd/Ctrl+K` to open `<CommandPalette>`, navigate with `ArrowDown` and close with `Escape`; test the `390×844` mobile drawer focus trap and focus return on `Escape`.
5. **Scenario E — Scroll, Settings Propagation & Reduced Motion**: Scroll full marketing/docs views and verify `0` stuck `.st-db-reveal` nodes; edit cluster name in Settings and confirm live propagation to `<DatabaseStudioShell>`; enable `prefers-reduced-motion: reduce` and confirm all motion settles immediately.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: White text placed on `#3ecf8e`, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` reveal element, any third-party trademark leak, any TypeScript error, or any error reported by `npx uikits-md check strata --dir .`.
