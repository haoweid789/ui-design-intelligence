# Changelog

## [2.2.0] - 2026-12-04

### Added
- Set `radius: "0.5rem"`, updated `metadata.author` to `"uikits.tech"`, expanded `motionProfile` to 5 kebab-case slugs (`schema-card-rise`, `query-stream`, `emerald-pulse`, `control-snap`, `bento-settle`), and registered `meta.json` in `meta.json` `files` for complete 27-file parity.
- Upgraded `lint.json` with `geometry: "rounded"`, Strata-specific anti-vibecode `bannedClasses` (`rounded-3xl`, `blur-3xl`, `bg-slate-900`, `bg-indigo-950`, indigo/purple/fuchsia gradients), and 8 `requiredTokens`.
- Added explicit `[data-theme="light"], .light` token scoping, SQL terminal surface variables (`--st-code-bg`, `--st-code-fg`, `--st-code-muted`, `--st-code-accent`, `--st-code-border`), status washes/borders (`--accent-wash`, `--warning`, `--warning-wash`, `--destructive-wash`), `[data-offscreen="true"]` ambient pause rules, `.st-accordion-body`, and two new compositor-only keyframes (`@keyframes stEmeraldPulse`, `@keyframes stSkeletonPulse`) in `tokens.css`.
- Expanded `tokens/tokens.json` to 53 W3C DTCG leaf tokens (Light/Dark palettes, 5-series charts, state tokens, typography, full radius ladder, motion durations & easing curves), upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 18 Light/Dark variables, and expanded `tokens/tailwind.css` `@theme` bridge.
- Added `StudioMetricCard` telemetry KPI helper alongside `StatusBadge` in `templates/StatusBadge.tsx`.

### Improved
- Refactored all 7 TSX templates (`CommandPalette.tsx`, `DatabaseStudioShell.tsx`, `RlsPolicyMatrix.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`, `SqlSchemaExplorer.tsx`, `StatusBadge.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` values, zero redundant fallbacks, and zero raw Tailwind palette classes while preserving all exported component and prop signatures.
- Upgraded `templates/SqlSchemaExplorer.tsx` with multi-table switching (`public.users`, `public.projects`, `public.api_keys`), **Rows ↔ Schema** inspection tabs, and `.st-query-sweep` execution feedback; enhanced `templates/RlsPolicyMatrix.tsx` with Postgres-accurate `USING` / `WITH CHECK` DDL clauses and `aria-pressed` / `aria-live` semantics.
- Enhanced `templates/DatabaseStudioShell.tsx` with mobile drawer focus trap, body scroll lock, and focus restoration; enhanced `templates/CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter` keyboard traversal and nested `Escape` handling; hardened `templates/ScrollReveal.tsx` with `js-ready` class guard, `window.innerHeight - 24` mount check, reduced-motion check, and `IntersectionObserver` fallback.
- Deepened all specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 Gold Standard with strict brand safety.

## [2.1.0] - 2026-12-03
- Added `templates/RlsPolicyMatrix.tsx` Postgres Row Level Security DDL generator alongside `templates/SqlSchemaExplorer.tsx`.
- Upgraded `tokens.css` (Light+Dark token bridge, `--st-inset-hairline`, `.st-dot-banner`), `tokens/tailwind.css` `@theme`, `tokens/tokens.json` (`Manrope` display), `ScrollReveal.tsx`, `Sparkline.tsx`, `DatabaseStudioShell.tsx`, and all 10 Markdown specs.

## [2.0.0] - 2026-12-02
- Initial v2.0.0 release with `@phosphor-icons/react` and metadata.
