# EVALS.md — Obsidian Precision Acceptance Suite (v2.2.0)

Use this weighted 100-point rubric to evaluate any implementation built with `uikit-obsidian`. A release passes only at **>= 90 / 100** with **0** accessibility, TypeScript, or CLI linter errors.

## 1. Weighted Acceptance Scenarios

| # | Scenario | Weight | Verification Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Marketing Landing, Pricing & Editorial Grid** | `20 pts` | Obsidian `#08090a` stage with `.ob-stage-glow`, `Inter` `510` `-0.022em` H1, `<PricingColumns />` `Billed yearly` toggle updating `tabular-nums` prices, `<CustomerEditorialGrid />` category tab filtering + `.ob-arrow-cta` chevron slide, and verified `/media/obsidian-glass-stage.webp` (`naturalWidth > 0`). |
| **2** | **3-Pane Workspace & `⌘K` Command Palette** | `20 pts` | `<WorkspaceShell />` (`232px` rail, `44px` header, single `var(--accent)` CTA), `<CommandPalette />` opening on `Cmd/Ctrl+K` with `.ob-cmdk-pop`, keyboard `ArrowUp`/`ArrowDown`/`Enter`/`Esc`, KPI strip with `<Sparkline />`, `<IssueBadge />` rows, and styled Loading / Empty / Error / Toast states. |
| **3** | **Dual-Mode Theme Parity (Dark ↔ Light)** | `15 pts` | Toggling `[data-theme="light"]` / `.light` and `[data-theme="dark"]` / `.dark` switches every shell, modal, badge, card, and chart seamlessly with zero hardcoded `#hex` overrides and >= 4.5:1 body contrast in both modes. |
| **4** | **Compositor Motion & Reduced-Motion Safety** | `15 pts` | `obReveal`, `obCmdkPop`, and `obBeamSweep` run compositor-only; scroll `0 -> bottom -> 0` leaves `0` stuck `.ob-reveal:not(.is-in)` elements; offscreen ambient beams pause via `[data-offscreen="true"]`; `prefers-reduced-motion: reduce` disables all animations. |
| **5** | **WCAG 2.2 AA & Keyboard Flow** | `15 pts` | Skip-to-content link works on landing and app pages; `aria-current="page"`, `role="dialog"`, `aria-modal="true"`, `Esc` close + focus restore verified on mobile drawer and `⌘K` palette; `0px` horizontal overflow at `1440×900` and `390×844`. |
| **6** | **CLI Anti-Vibecode Gate & Clean Build** | `15 pts` | `npx uikits-md check obsidian --dir .` exits `0` with `0` errors; `tsc --noEmit` and production build exit `0`; zero console errors and zero third-party brand leaks. |

## 2. Hard Failure Disqualifiers (Automatic Fail)
- Any hardcoded dark hex blocking Light mode inside a reusable template.
- Any broken `<img>` (`naturalWidth === 0`), placeholder domain (`placeholder.com`), or missing `@phosphor-icons/react` icon import.
- Any stuck `opacity: 0` scroll reveal element or broken keyboard trap in `<CommandPalette />` / mobile drawer.
- Any third-party trademark or brand name appearing in generated code or copy.
