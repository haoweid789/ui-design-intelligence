# Changelog — Modelhub — Open ML Registry (`uikit-modelhub`)

All notable releases of `uikit-modelhub` are documented here using Semantic Versioning.

## [2.2.0] — 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of **Modelhub — Open ML Registry** (`ai-registry`), a developer-dense open-weight ML model hub, dataset catalog, and local runner CLI registry design system.
- Authored complete 6-file machine-readable token and governance suite:
  - Dual-mode `tokens.css` (`:root, [data-theme="light"], .light` pure white `#ffffff` / `#f7f8fa` default + `[data-theme="dark"], .dark` deep graphite `#0c0e12` / `#141820` override), full `--mh-*` system tokens, complete shadcn/Tailwind CSS v4 semantic bridge, 6 compositor-only `@keyframes`, `.mh-reveal` progressive scroll reveal (`html.js-ready` + `@media (scripting: none)`), offscreen animation pause (`[data-offscreen="true"]`), `prefers-reduced-motion: reduce`, and `forced-colors: active`.
  - W3C DTCG `tokens/tokens.json` with 79 documented leaf tokens across Light/Dark colors, 5-series registry charts, typography, spacing, radii, shadows, and motion curves.
  - Complete Tailwind CSS v4 `@theme` bridge in `tokens/tailwind.css` mapping semantic colors, fonts, radii, shadows, easing curves, and `--animate-*` utilities.
  - 22-variable dual-mode `tokens/figma-variables.json` (`Light` and `Dark` modes).
  - Strict `lint.json` enforcing rounded developer geometry (`0.375rem`), required semantic tokens, `@phosphor-icons/react`, and banning vibecode gradients and placeholder media.
  - Full 27-file `meta.json` manifest.
- Delivered 7 strict TypeScript, 100% CSS-variable-driven templates under `templates/`:
  - `RegistryHubShell.tsx` — 64px hub topbar with gliding amber tab rail, `⌘K` search trigger, Light/Dark polarity switcher, skip link, and collapsible task/format filter sidebar.
  - `ModelCardTable.tsx` — Developer-dense repository browser with `IBM Plex Mono` slugs, SHA-256 digests, quantization tags, live search/filter/sort, interactive likes (`mhTokenCounterTick`), and one-click CLI pull copy.
  - `InferenceSandboxPanel.tsx` — Interactive model inference playground with local CLI pull pill, parameter controls (`Temperature`, `Max Tokens`, `Quantization`), streaming token output, live `tok/s` / `TTFT` / `VRAM` telemetry, and `CLI` / `cURL` / `JSON` snippet switcher.
  - `CommandPalette.tsx` — Keyboard-first `⌘K` registry palette supporting `ArrowUp`/`ArrowDown`/`Enter`, grouped search across Models, Datasets, and CLI pulls, focus restoration, and nested `Escape`.
  - `StatusBadge.tsx` — Semantic ML registry taxonomy pills (`weights`, `verified`, `dataset`, `compute`, `gated`, `neutral`) plus compact `RegistryMetricCard` telemetry tiles.
  - `ScrollReveal.tsx` — Compositor-only progressive reveal with immediate above-the-fold mount check and reduced-motion/no-observer fallback.
  - `Sparkline.tsx` — Token-driven SVG sparkline for weekly pulls, inference throughput, and evaluation score curves.
- Completed 14 commercial specification and governance documents (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`, `CHANGELOG.md`).
