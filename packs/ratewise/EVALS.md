# Ratewise — Finance Compare Evaluation & Acceptance Rubric (`EVALS.md`)

## 1. 100-Point Automated & Visual Scoring Rubric

| Dimension | Weight | Passing Criterion |
| :--- | :---: | :--- |
| **Token & Dual-Mode Fidelity** | 20 pts | Editorial Light (`#ffffff` / `#eef6f2` / `#102820` / `#0c6b48`) and Spruce Dark (`#0b1411` / `#13221d` / `#edf7f2` / `#34d399` + `#0b1411` ink) switch cleanly with zero hardcoded `#hex` in templates. |
| **Hero Card & Visual Craft** | 20 pts | Spruce hero banner paired with layered-hairline pure-white Interactive Rate Selector Card, category switcher, live deposit slider, and collision-free benchmark SVG with opaque `rx="4"` label pills. |
| **Interactive Workflow Integrity** | 20 pts | Deposit & term sliders recalculate projected earnings and re-sort comparison matrix live; Settings (`Show effective APR breakdown`, `Default deposit`, `Default topic`, `Theme`) propagate visibly across screens; custom Select & `⌘K` Palette honor nested `Escape`. |
| **Motion & Reduced-Motion Safety** | 15 pts | All 5 motion profiles implemented, ambient pulses paused offscreen via `IntersectionObserver`, immediate hero visibility, and `@media (prefers-reduced-motion: reduce)` compliant. |
| **WCAG 2.2 AA & Responsive Layout** | 15 pts | All text >= `4.5:1` (`#0c6b48` + `#ffffff` = `6.34:1 AA+`; `#34d399` + `#0b1411` = `10.64:1 AAA`), `0px` horizontal overflow across `390px`, `720px–1120px` drawer widths, and `1440px` desktop with zero overlapping header controls. |
| **Brand Safety & Lint Cleanliness** | 10 pts | `uikits-md check ratewise` reports `0` errors, `tsc --noEmit` exits `0`, zero third-party brand trademarks or placeholder URLs. |

---

## 2. Six Automated & Visual Acceptance Assertions

1. **Pack Completeness**: Exactly 27 UTF-8 files match `meta.json` `files` 1:1; `tokens/tokens.json` exposes >= 55 leaf `$value` tokens; `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) exposes >= 18 dual-mode variables.
2. **CLI Anti-Slop Check**: `runCheck({ kitId: "ratewise" })` returns `summary.errors === 0` with zero banned radii (`rounded-2xl`, `rounded-3xl`), zero vibecode gradients, and `@phosphor-icons/react` exclusive icons.
3. **Strict TypeScript Compilation**: `tsc --noEmit` compiles all 7 templates and standalone preview files with `0` diagnostics.
4. **Live Deposit & Effective APR Propagation**: Moving the deposit or term slider recalculates dollar earnings across every matrix row; saving Settings updates default deposit, toggles effective APR breakdown rows, and presets the Guides topic filter.
5. **Nested Escape Isolation**: Opening a `<RatewiseSelect />` in Compare, Guides, or Settings and pressing `Escape` closes ONLY the listbox without dismissing the preview drawer or `⌘K` palette.
6. **Drawer-Width Zero-Overlap Header**: Measuring header children at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` confirms `0` overlapping bounding boxes and `0px` horizontal document overflow.
