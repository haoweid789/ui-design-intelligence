# Changelog

## [2.2.0] - 2026-12-04

### Added
- **Initial Commercial Release of `Edgehost — Web Edge Cloud` (`uikit-edgehost` v2.2.0)**:
  - **Dual-Mode Token Architecture (`tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`)**:
    - Cool mist canvas (`#f3f7f8`), pure white `1rem` (`16px`) rounded deployment stages (`#ffffff`), deep teal-slate contrast cards (`#0f2228`), accessible cyan-teal primary pills (`#0e7490` with `#ffffff` ink at `5.36:1 AA`), electric teal `#14b8a6` live beacons, and electric cyan `#22d3ee` contrast actions (`#071317` ink at `10.43:1 AAA`).
    - Complete abyssal-teal Dark mode (`[data-theme="dark"], .dark`: `#071317` canvas, `#0f2127` stage surface, `#edf7f9` porcelain ink, `#22d3ee` primary with `#071317` ink).
    - 71 W3C DTCG leaf `$value` tokens in `tokens/tokens.json`, CSS v4 `@theme` bridge in `tokens/tailwind.css`, and 22 dual-mode Light/Dark variables in `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`).
  - **5 Compositor-Only Motion Profiles**:
    - Implemented `stage-card-glide` (`ehStageCardGlide`), `cyan-pill-spring` (`ehCyanPillSpring`), `deploy-progress-sweep` (`ehDeployProgressSweep`), `region-dot-pulse` (`ehRegionDotPulse`), and `tab-rail-shift` (`ehTabRailShift`) with `[data-offscreen="true"]` pausing, `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)`.
  - **7 CSS-Variable-First TypeScript Templates**:
    - `templates/EdgeDeployShell.tsx`: Sticky frosted cloud header, pill nav with `aria-current="page"`, live PoP beacon, `⌘K` trigger, skip link, and focus-restoring mobile dialog drawer.
    - `templates/AtomicPreviewList.tsx`: Interactive atomic deployment stage with environment tabs, search, live build progress sweep simulation, clipboard URL copy with fallback, promote/rollback actions, and empty state reset.
    - `templates/EdgeFunctionInspector.tsx`: Deep teal-slate contrast card paired with route selector, multi-region PoP switcher (`iad1`, `fra1`, `sin1`, `hnd1`, `sfo1`), P95 cold/warm readouts, sparkline throughput chart, and live invocation log runner.
    - `templates/CommandPalette.tsx`: Keyboard-navigable `⌘K` dialog with `ArrowUp`/`ArrowDown`/`Enter` traversal and nested `Escape` stopPropagation.
    - `templates/StatusBadge.tsx`: Semantic pill badges (`ready`, `building`, `queued`, `failed`, `preview`, `neutral`) with `@phosphor-icons/react` icons.
    - `templates/ScrollReveal.tsx`: No-JS safe `html.js-ready` scroll reveal with immediate mount viewport check, `IntersectionObserver` guard, and passive scroll fallback.
    - `templates/Sparkline.tsx`: Accessible SVG edge telemetry sparkline bound to `--chart-1..4`.
  - **14 Commercial Specification & Governance Docs**:
    - Authored `SKILL.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md` (11 complete screens), `ASSETS.md` (6 palette-locked image prompts), `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md` (6 assertions + 100-point rubric), `CHECKLIST.md`, `lint.json`, and `meta.json`.
