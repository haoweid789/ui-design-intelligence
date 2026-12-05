# Changelog

## [2.2.0] - 2026-12-04

### Added
- Registered `lint.json` in `meta.json` `files` and expanded `lint.json` with full anti-vibecode guards (`forbidVibecodeGradients`, `forbidPlaceholders`, `requireIconLibrary: "@phosphor-icons/react"`, 7 required CSS custom properties, and sharp-geometry banned class rules).
- Added explicit `[data-theme="light"], .light` token scope, `[data-offscreen="true"]` ambient animation pause rules, and semantic wash/topbar/backdrop tokens (`--warning`, `--warning-wash`, `--destructive-wash`, `--topbar-bg`, `--backdrop`) in `tokens.css`.
- Expanded `tokens/tokens.json` to 49 W3C DTCG leaf tokens (including `radius.md`, `radius.lg`, and `motion.easing` curves), expanded `tokens/figma-variables.json` to 16 Light/Dark variables (adding `color/muted-ink` and `color/border`), and expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all non-canvas TSX templates (`AppShell.tsx`, `NodeGraph.tsx`, `StatusBadge.tsx`, `TypewriterHeading.tsx`, `Sparkline.tsx`) to 100% semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant fallbacks while preserving all exported component and prop signatures.
- Enhanced `templates/NodeGraph.tsx` with arrow-key node traversal (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`), `aria-pressed`, and focus-ring framing; updated `templates/WireframeCanvas.tsx` to read computed theme tokens (`--accent`, `--ink-rgb`) and emit `data-offscreen` pause state.
- Upgraded `@keyframes skeletonPulse` in `tokens.css` to compositor-only `opacity` animation and made `.dashed-box`, `.dashed-border-*`, `.corner-brackets-*`, `.cta-rule`, `.hero-bg-layer`, and `.bento-mesh` fully dual-mode aware.
- Upgraded all markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`) to Commercial v2.2.0 depth with strict brand safety and updated `metadata.author` to `uikits.tech`.

## [2.1.0] - 2026-12-03

### Improved
- `templates/AppShell.tsx`: Replaced hardcoded light-mode hexes (`#062314`, `#fafbf9`, `#f6fbf8`, `#118d4f`) with semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--border)`, `var(--foreground)`, `var(--accent)`) for seamless `[data-theme="dark"]` / `.dark` parity.
- `tokens.css`: Removed `filter: blur(10px)` from `.scroll-reveal` transitions in favor of crisp compositor-only `520ms` translate + opacity settle (preserving atmospheric `.bento-mesh` ambient glow).

## [2.0.0] - 2026-12-02

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- Forest Technical data-viz templates: `templates/NodeGraph.tsx` and `templates/Sparkline.tsx`.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/AppShell.tsx`: Added skip-to-content link, `aria-current="page"`, mobile drawer `role="dialog"` + `aria-modal="true"` + `Esc` close + focus trap + scroll lock + focus restore, and brand-neutral default `"Canopy"`.
- `templates/TypewriterHeading.tsx`: Removed invalid `aria-label` from `<span>`; added `<span className="sr-only">` full text and `aria-hidden="true"` on visual overlay.
- `templates/WireframeCanvas.tsx`: Pauses `requestAnimationFrame` when offscreen (`IntersectionObserver`) or tab hidden (`visibilitychange`), and redraws on `ResizeObserver`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.1.0] - 2026-11-15
- Initial Forest Technical UI Skill Pack.
