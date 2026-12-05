# EVALS.md — Canvas — Multiplayer Studio Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to verify any marketing showcase, multiplayer design workspace, or component-library console built with `uikit-canvas`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Studio Palette & Geometry** | `20 pts` | Exact Light (`#ffffff`/`#fafafa`/`#f5f5f5`/`#111111`) ↔ Dark (`#1e1e1e`/`#181818`/`#252526`/`#2c2c2c`/`#ffffff`) studio duality, `--cv-mesh-ambient` wash, `--accent` (`#0d99ff`), `--highlight` (`#a259ff`), `--success` (`#14ae5c`/`#34d399`), `--destructive` (`#f24e1e`/`#ff6b4a`), weight `400` `-0.02em` hero headings, `Inter` + `JetBrains Mono` `tabular-nums`, and zero banned classes from `lint.json`. |
| **2. Compositor Motion & Offscreen Pause** | `20 pts` | `<ScrollReveal>` with immediate viewport check, horizontal-track outer-wrapper safety, and `0` stuck `.cv-reveal` nodes; `.cv-cursor-float`, `.cv-prompt-pop`, `.cv-selection-march`, and `.cv-skeleton-shimmer` honoring `[data-offscreen="true"]` and `prefers-reduced-motion: reduce`. |
| **3. Interactive Studio & Full-Stack Patterns** | `20 pts` | Wired `<StudioCanvasShell>`, `<MultiplayerStage>` (tool/artboard/radius live updates), `<TokenInspectorPanel>` (Row/Column, gap, radius, semantic swatch live updates), `⌘K` `<CommandPalette>` (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), tables, validated forms, settings propagation, plus Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light & Dark modes (zero hardcoded `#hex` utilities in non-canvas React UI), universal skip link (`#main-content`), mobile `role="dialog"` drawer with focus restore, accessible range/swatch labels, `@media (forced-colors: active)`, and `>= 4.5:1` text contrast via `--*-ink` tokens. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Semantic `--chart-1..5` `<Sparkline />` with `role="img"` + `aria-label`, `@phosphor-icons/react` exclusively, verified local `<img>` assets (`naturalWidth > 0`) or bounded DOM artboards, and zero third-party trademarks or stock placeholders. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check canvas --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` succeeds cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Light ↔ Dark Studio Parity**: Toggle `[data-theme="dark"]` (or `.dark`) and confirm `<StudioCanvasShell>`, `<MultiplayerStage>`, `<TokenInspectorPanel>`, `<CommandPalette>`, and `<StatusBadge>` switch seamlessly between `#ffffff`/`#fafafa`/`#f5f5f5` and `#1e1e1e`/`#181818`/`#252526`/`#2c2c2c` with zero orphaned light surfaces.
2. **Scenario B — Multiplayer Stage Interaction**: Switch active vector tools (`Move`, `Frame`, `Pen`, `Comment`), cycle artboard presets (`Hero Frame`, `Pricing Card`, `Token Sheet`), and drag the corner-radius slider while verifying live `tabular-nums` updates and `data-offscreen` pause when scrolled out of view.
3. **Scenario C — Auto-Layout & Token Inspector**: Toggle Row/Column direction, drag Item Gap (`4px–24px`) and Corner Radius (`0px–24px`), and click all 4 semantic fill swatches (`--accent`, `--highlight`, `--success`, `--destructive`) inside `<TokenInspectorPanel>` confirming immediate frame updates.
4. **Scenario D — Command Palette & Nested Keyboard Discipline**: Open `<CommandPalette>` via `⌘K` / `Ctrl+K`, filter actions, traverse with `ArrowDown`/`ArrowUp`, execute via `Enter`, and confirm `Escape` dismisses mobile drawers (restoring focus to the menu button) and topmost dialogs cleanly.
5. **Scenario E — Settings Propagation & Reduced Motion**: Save workspace preferences in Settings and verify target shell headers/artboards reflect the change; emulate `prefers-reduced-motion: reduce` and verify instant static rendering.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any hardcoded `#hex` breaking Dark mode parity, any broken `<img>` (`naturalWidth === 0`), any element stuck at `opacity: 0`, any accessibility violation on contrast/landmarks/focus, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check canvas --dir .`.
