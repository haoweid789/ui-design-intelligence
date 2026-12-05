# Register — Point of Sale — Automated & Visual Evals (v2.2.0)

Use this 100-point rubric and 6 acceptance assertions to evaluate any application or preview built with `uikit-register`.

---

## 1. 100-Point Scoring Rubric

| Dimension | Weight | Passing Bar |
| :--- | :---: | :--- |
| **Token & Dual-Mode Fidelity** | 20 pts | Zero hardcoded `#hex` in TSX; clean Light (`#ffffff`/`#f5f5f5`/`#005ad9`) & Dark (`#0e0e10`/`#18181c`/`#2563eb`) switching |
| **Dual-Voice Typography & Tabular Math** | 20 pts | `Cormorant Garamond` strictly `>= 36px`; `Plus Jakarta Sans` UI chrome; `JetBrains Mono` `tabular-nums` on every price/SKU/receipt |
| **Shape & Flat Elevation Craft** | 15 pts | Pill (`9999px`) primary CTAs, `5px` cobalt-outlined secondary controls, flat `1px` hairlines, `2px` cobalt-bordered featured pricing tier |
| **Interactive Checkout & Settings Propagation** | 20 pts | Live item tap + numeric keypad + tip presets + receipt issuance updating Sales; Settings tax/SKU/filter changes observable on Terminal & Sales |
| **Accessibility, Keyboard & Motion** | 15 pts | WCAG 2.2 AA (`>= 4.5:1`), capture-phase Select `Escape`, nested `⌘K` `Escape`, offscreen ambient pause, `prefers-reduced-motion` parity |
| **Brand Safety & Responsive Polish** | 10 pts | Zero third-party trademarks or placeholder URLs; `0px` horizontal overflow and zero header overlap at `390px`, `720px`, `960px`, `1280px` |

---

## 2. Six Mandatory Acceptance Assertions

1. **Assertion A1 — Static CLI & Schema Gate**:
   `runCheck({ kitId: "register", targetDir, registryDir })` exits with `errors === 0`, `meta.json` lists exact 27 UTF-8 files matching disk 1:1, `tokens/tokens.json` contains `>= 55` leaf `$value` tokens, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) exposes Light & Dark modes.
2. **Assertion A2 — Strict TypeScript Compilation**:
   Running `tsc --noEmit` across all 7 starter templates (`PosCommerceShell.tsx`, `RegisterKeypadPanel.tsx`, `HardwareBundleGrid.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`) returns exit code `0`.
3. **Assertion A3 — Live Checkout State Continuity**:
   Adding an item or custom keypad charge in `Terminal`, choosing a `20%` tip preset, and clicking `Charge` produces an approved numbered receipt (`#RG-xxxxx`) AND prepends that transaction into the `Sales` ledger with updated shift totals.
4. **Assertion A4 — Observable Settings Propagation**:
   Changing `Local Sales Tax Rate` from `8.5%` to `10.0%` and toggling `Show SKU Codes` off in `Settings`, then saving, immediately updates tax computation and SKU visibility across both `Terminal` and `Sales`.
5. **Assertion A5 — Nested Keyboard `Escape` & Focus Hygiene**:
   Pressing `Escape` inside an open custom payment Select closes only the dropdown (never the parent drawer/page); pressing `Escape` inside `⌘K` with text clears the query first and closes on the second press, returning focus to the trigger.
6. **Assertion A6 — Zero-Overlap Drawer & Reduced-Motion Integrity**:
   Across `390px`, `720px`, `960px`, and `1280px` container widths, header elements never overlap or clip, `document.documentElement.scrollWidth <= window.innerWidth`, Hero Card SVG callout pills never intersect lines, and `prefers-reduced-motion: reduce` keeps every reveal visible at `opacity: 1`.
