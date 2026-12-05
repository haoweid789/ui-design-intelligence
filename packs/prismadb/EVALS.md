# EVALS.md — Prismadb — TypeScript ORM Agent Acceptance Suite (v2.2.0)

Run these 6 automated and visual assertions before approving any application or marketing page authored with `uikit-prismadb`.

---

## 1. Six Deterministic Acceptance Assertions (100-Point Rubric)

| # | Assertion Gate | Weight | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Drafting-Grain Palette, Pill Hierarchy & Rounded Geometry** | `20 pts` | Exact Light (`#f9fafb` canvas + `.pm-drafting-grain`, `#ffffff` `12px` `.pm-card`, `#111827` near-black `.pm-btn-pill`, `#0f766e` teal primary, `#4f46e5` indigo highlight) and Dark (`#0c1017` / `#151b26` / `#f3f6fa` / `#2dd4bf` with `#0c1017` ink) parity; `Space Grotesk` + `Inter` + `JetBrains Mono` (`tabular-nums`); zero `lint.json` banned classes (`rounded-3xl`, `shadow-2xl`, `blur-3xl`, `bg-zinc-950`, vibecode gradients). |
| **2** | **Interactive Schema Graph & Typed Query Studio** | `20 pts` | `<SchemaRelationDiagram />` renders a DOM-first Active Relation Graph Bar + linked model cards (zero `<svg><rect><text>` boxes or colliding curves), filters models (`All`/`1:N`/`1:1`/`Indexed`), highlights source/target models and exact emerald `PK` & indigo `FK` field rows on chip or card click, and copies `schema.pmdb`; `<TypedQueryEditor />` switches presets, executes queries on click and `Cmd/Ctrl+Enter`, and switches `Typed Output` / `Generated SQL` / `Explain Plan` tabs cleanly. |
| **3** | **Compositor Motion, Offscreen Pause & No-JS Safety** | `20 pts` | All 5 motion profiles (`relation-edge-trace`, `card-soft-settle`, `pill-crisp-press`, `migration-step-fade`, `badge-snap`) animate visibly without layout thrash; `<ScrollReveal />` yields `0` stuck `opacity: 0` elements after full scroll and renders opaque under `@media (scripting: none)`; `[data-offscreen="true"]` pauses `.pm-pulse-dot` / `.pm-skeleton`; `prefers-reduced-motion: reduce` flattens all transforms cleanly. |
| **4** | **Keyboard Traversal, Nested Escape & Cross-Screen Settings** | `15 pts` | First `Tab` reveals `<a href="#main-content">Skip to studio workspace</a>`; `Cmd/Ctrl+K` opens `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter`; first `Escape` clears non-empty search text and second closes + restores focus; mobile drawer (`390×844`) closes on `Escape` and restores focus; saved Settings visibly mutate `<OrmStudioShell />` and `<TypedQueryEditor />`. |
| **5** | **Semantic CSS Variables, WCAG 2.2 AA & Media Hygiene** | `15 pts` | Zero hardcoded `#hex` fills in reusable TSX templates; `>= 5.4:1` light teal and `>= 10.2:1` dark teal contrast (`#0c1017` ink on `#2dd4bf`); `@phosphor-icons/react` exclusively; `<Sparkline />` sets `role="img"` + `aria-label`; all `<img>` elements have `complete === true && naturalWidth > 0`; zero third-party trademarks or external placeholder URLs. |
| **6** | **CLI Check, Strict TypeScript & Responsive Layout** | `10 pts` | `0px` horizontal overflow at `390×844` and `1440×900`; `npx uikits-md check prismadb --dir .` returns `0` errors; `tsc --noEmit` exits `0`; production build passes cleanly. |

---

## 2. Visual & Interactive Verification Walkthrough

1. **Schema Relation Inspection**: Click a relation chip (e.g., `Workspace 1:N → Invoice · workspaceId`) and then click `Invoice` inside `<SchemaRelationDiagram />`; confirm both `PK SOURCE` and `FK TARGET` cards plus exact `PK` and `FK → Workspace` field rows highlight with zero colliding SVG lines, and clicking `Copy schema.pmdb` toggles `"Copied model"` with polite screen-reader announcement.
2. **Typed Query Execution**: Focus the `#0c1017` editor inside `<TypedQueryEditor />`, press `Cmd/Ctrl+Enter`, confirm status badge transitions `Running -> Pooled` with incremented run counter, and inspect `Generated SQL` and `Explain Plan` tabs.
3. **Dual-Mode Theme Flip**: Toggle `data-theme="dark"` on `<html>`; confirm background flips to `#0c1017`, cards to `#151b26`, near-black pills to `#f3f6fa` (`#0c1017` ink), teal accents to `#2dd4bf` (`#0c1017` ink), and indigo relation chips/FK badges to `#818cf8` with zero orphaned white patches.
4. **Reduced Motion & Mobile Drawer**: Enable `prefers-reduced-motion: reduce` at `390×844`, open the studio navigation drawer, verify `0px` horizontal overflow, press `Escape`, and verify focus returns directly to the menu button.

---

## 3. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Zero-Tolerance Automatic Fails**: White ink on `#2dd4bf` dark teal buttons, hardcoded hex utilities breaking Dark mode, any stuck `opacity: 0` `.pm-reveal` node, any broken `<img>`, any third-party brand leak, any `tsc` error, or any error from `npx uikits-md check prismadb --dir .`.
