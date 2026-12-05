# Changelog — Mint — Developer Docs (`uikit-mint`)

All notable releases for the **Mint — Developer Docs** UI Skill Pack are documented in this file.

## [2.2.0] — 2026-12-04

### Added
- Initial commercial-grade v2.2.0 release of **Mint — Developer Docs** (`mint`, category `docs-portal`, Light default drafting sheet with full Dark pine-slate parity).
- Authored complete machine-readable token suite:
  - Dual-mode `tokens.css` (`--mt-*` drafting sheet palette, full shadcn/Tailwind CSS v4 semantic bridge, persistent dark pine-charcoal `#0f1716` syntax code slab tokens, 6 compositor-only `@keyframes`, progressive `html.js-ready` + `@media (scripting: none)` scroll reveal, offscreen `[data-offscreen="true"]` animation pause, `prefers-reduced-motion: reduce`, and `forced-colors: active` rules).
  - W3C DTCG `tokens/tokens.json` with 70+ structured design tokens covering Light/Dark colors, 5-series chart telemetry, typography, spacing, radius, shadows, and motion physics.
  - Tailwind CSS v4 `tokens/tailwind.css` `@theme` bridge exposing every color, font, radius, shadow, easing, and `--animate-*` utility.
  - 22-variable dual-mode `tokens/figma-variables.json` (`Light` / `Dark`).
  - `lint.json` anti-vibecode guardrail manifest and `meta.json` 27-file UTF-8 registry manifest.
- Shipped 7 strict TypeScript, 100% CSS-variable-driven templates under `templates/`:
  - `DocsPortalShell.tsx` (3-column portal with skip link, sticky drafting topbar, version listbox, horizontally collapsible sidebar preserving active document, `68ch` reading column, and sticky TOC + playground rail).
  - `ApiPlaygroundPanel.tsx` (live interactive Try-It REST console with editable path/query/JSON fields, `cURL`/`TS`/`Python`/`Go` tabs, spring-confirmed copy feedback, and animated JSON response reveal).
  - `CalloutCodeCard.tsx` (semantic note/tip/warning/danger callout box + multi-tab syntax slab with line numbers and line highlighting).
  - `CommandPalette.tsx` (`⌘K` keyboard documentation search with `ArrowUp`/`ArrowDown`/`Enter` and nested `Escape`).
  - `StatusBadge.tsx` (HTTP method pills `GET`/`POST`/`PUT`/`PATCH`/`DELETE`, lifecycle badges, and `EndpointMetricCard`).
  - `ScrollReveal.tsx` (no-JS safe, reduced-motion compliant progressive reveal with passive scroll fallback).
  - `Sparkline.tsx` (token-driven SVG API latency & throughput sparkline using `--chart-1`..`--chart-5`).
- Authored complete 10-document engineering, design, motion, 11-screen app patterns, assets, WCAG 2.2 AA accessibility audit, content, data-viz, agent evals, and pre-flight checklist suite.
