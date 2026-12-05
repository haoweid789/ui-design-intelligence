# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial v2.2.0 Release of `Gitforge — Code Platform` (`uikit-gitforge`)**:
  - Dual-mode `tokens.css` (`:root, [data-theme="light"], .light` crisp `#ffffff` / `#f6f8fa` engineering default + `[data-theme="dark"], .dark` `#0d1117` / `#161b22` dark mode with pure-black `--gf-void` showcase parity), complete `--gf-*` and shadcn/Tailwind CSS v4 semantic bridge, pull-request diff surface tokens (`--gf-diff-add-*`, `--gf-diff-del-*`, `--gf-diff-hunk-*`), subtle `24px` `.gf-graph-paper` backdrop, 6 compositor-only `@keyframes` (`gfDiffRowReveal`, `gfCheckBadgePop`, `gfBranchPillSnap`, `gfPanelHairlineFade`, `gfMergeBarFill`, `gfPulseCheck`), `.gf-reveal` progressive scroll reveal (`html.js-ready` + `@media (scripting: none)`), offscreen pause (`[data-offscreen="true"]`), `prefers-reduced-motion: reduce`, and `forced-colors: active`.
  - 81-token W3C DTCG specification in `tokens/tokens.json` covering light, dark, chart, state, typography, spacing, radius, and motion groups.
  - Complete Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css` mapping semantic colors, fonts, radii, shadows, easing curves, and `--animate-*` utilities.
  - 22-variable dual-mode `tokens/figma-variables.json` (`Light` and `Dark` modes).
  - Anti-vibecode validation manifest in `lint.json` (`geometry: "rounded"`, `@phosphor-icons/react`, required `--gf-*` and semantic tokens).
  - Full 27-file `meta.json` manifest with verified WCAG 2.2 AA contrast metadata.
  - **7 CSS-Variable-First Strict TypeScript Templates**:
    - `templates/CodeHostShell.tsx`: Repository shell with skip link, sticky header, `⌘K` search trigger, collapsible branch/file rail, mobile drawer with `Esc` focus restore, and `.gf-tab` navigation bar.
    - `templates/PullRequestDiffCard.tsx`: Interactive unified/split diff viewer with collapsible files, line-level review comment toggles, SHA/path clipboard feedback, and AAA gutter contrast.
    - `templates/PipelineChecksPanel.tsx`: Live CI/CD DevSecOps security check gate with animated `.gf-merge-bar`, status filters, expandable step logs, simulated failed-job rerun, and protected merge button.
    - `templates/CommandPalette.tsx`: Keyboard-first `⌘K` switcher with `ArrowUp`/`ArrowDown`/`Enter`, focus restoration, and nested `Escape`.
    - `templates/StatusBadge.tsx`: Colorblind-safe PR/check/security taxonomy pills (`open`, `merged`, `passed`, `running`, `failed`, `draft`, `neutral`) plus `VelocityMetricCard` KPI tile.
    - `templates/ScrollReveal.tsx`: Progressive compositor-only scroll reveal (`html.js-ready` + immediate above-the-fold mount check + `IntersectionObserver` fallback).
    - `templates/Sparkline.tsx`: Accessible SVG engineering velocity sparkline using `--chart-1..5` with `<title>` and `role="img"`.
  - Full commercial documentation suite (`SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`).
