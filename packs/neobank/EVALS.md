# Neobank — Metal Banking Evaluation & Acceptance Rubric (`EVALS.md`)

## 1. 100-Point Automated & Visual Scoring Rubric

| Dimension | Weight | Passing Criterion |
| :--- | :---: | :--- |
| **Token & Dual-Mode Fidelity** | 20 pts | Dark (`#0b0d12` / `#151923` / `#2563eb` / `#10b981`) and Light (`#f5f7fa` / `#ffffff` / `#1d4ed8` / `#047857`) modes switch cleanly with zero hardcoded `#hex` in templates. |
| **Hero Card & Visual Craft** | 20 pts | Specular top hairline (`inset 0 1px 0 rgba(255,255,255,0.14)`), interactive brushed-metal card + Freeze switch + live USD/EUR/GBP/JPY FX converter + collision-free SVG curve with opaque `rx="4"` pill badges. |
| **Interactive Workflow Integrity** | 20 pts | Currency conversions update real vault balances & append to Transfers; Settings changes visibly propagate to Home, Vaults & Transfers; custom Select & `⌘K` Palette honor nested `Escape`. |
| **Motion & Reduced-Motion Safety** | 15 pts | All 5 motion profiles wired in CSS/TSX, offscreen ambient animations paused via `IntersectionObserver`, immediate hero visibility, and `@media (prefers-reduced-motion: reduce)` compliant. |
| **WCAG 2.2 AA & Responsive Layout** | 15 pts | All text >= `4.5:1` (`#2563eb` + `#ffffff` = `5.17:1`), `0px` horizontal overflow across `390px`, `720px–1120px` drawer widths, and `1440px` desktop with zero overlapping header controls. |
| **Brand Safety & Lint Cleanliness** | 10 pts | `uikits-md check neobank` reports `0` errors, `tsc --noEmit` exits `0`, zero third-party brand trademarks or placeholder URLs. |

---

## 2. Six Automated & Visual Acceptance Assertions

1. **Pack Completeness**: Exactly 27 UTF-8 files match `meta.json` `files` 1:1; `tokens/tokens.json` exposes >= 55 leaf `$value` tokens; `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) exposes >= 18 dual-mode variables.
2. **CLI Anti-Slop Check**: `runCheck({ kitId: "neobank" })` returns `summary.errors === 0` with zero banned radii (`rounded-2xl`, `rounded-3xl`), zero vibecode gradients, and `@phosphor-icons/react` exclusive icons.
3. **Strict TypeScript Compilation**: `tsc --noEmit` compiles all 7 templates and standalone preview files with `0` diagnostics.
4. **Freeze & FX State Propagation**: Toggling `Freeze Card` visibly switches card status badge (`Active` → `Frozen`) and lock overlay; submitting a Vault conversion deducts source currency, credits target currency, and prepends a traceable transfer row.
5. **Nested Escape Isolation**: Opening a currency `<NeobankSelect />` inside Settings or Transfers and pressing `Escape` closes ONLY the listbox without dismissing the preview drawer or `⌘K` modal.
6. **Drawer-Width Zero-Overlap Header**: Measuring header children at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` confirms `0` overlapping bounding boxes and `0px` horizontal document overflow.
