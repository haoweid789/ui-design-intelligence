# Changelog

## [2.2.0] - 2026-12-04

### Added
- Launched the commercial v2.2.0 `Skylight — Conversational AI` (`uikit-skylight`) UI Skill Pack with complete 27-file distribution registered in `meta.json`.
- Engineered dual-mode Light (`#f4f8ff` pale sky canvas, `#ffffff` translucent surfaces, `#f4f4f5` zinc shells, `#18181b` ink, `#2563eb` royal sky primary, `#0f172a` pill CTAs) and Dark (`#0d111a` midnight sky canvas, `#151c29` surface, `#f1f5f9` ink, `#60a5fa` accent) design tokens in `tokens.css`, `tokens/tokens.json` (72 W3C DTCG leaf tokens), `tokens/tailwind.css` (`@theme` bridge), and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, 22 Light/Dark variables).
- Authored 7 CSS-variable-first TypeScript templates with strict typing and `@phosphor-icons/react`:
  - `templates/ChatCompanionShell.tsx` (collapsible zinc conversation sidebar, mobile accessible dialog drawer with focus restoration, universal skip link, and `⌘K` search pill)
  - `templates/GlassPromptComposer.tsx` (frosted glass prompt box, Deep Reason & Web Search toggles, model switcher, live token estimate, circular royal blue send/stop button, streaming dot pulse, and interactive bubble feed with safe clipboard copy)
  - `templates/PersonaCardGrid.tsx` (searchable specialist persona directory with category filters, star pinning, starter prompt copy, empty state reset, and decisive near-black pill CTAs)
  - `templates/CommandPalette.tsx` (`⌘K` keyboard launcher with `↑`/`↓`/`Enter` navigation and nested `Escape` query-clear-then-close)
  - `templates/StatusBadge.tsx` (`ready`, `streaming`, `grounded`, `warning`, `error`, and `neutral` semantic pills)
  - `templates/ScrollReveal.tsx` (no-JS safe `html.js-ready` viewport reveal with mount check, reduced-motion guard, and passive scroll fallback)
  - `templates/Sparkline.tsx` (accessible SVG throughput and latency sparkline bound to `--chart-1`)
- Shipped full commercial specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, 11-screen `APP_PATTERNS.md`, `ASSETS.md` with 6 palette-locked prompt templates, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`, `CHECKLIST.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) and `lint.json` anti-vibecode rules.
