# Changelog

## [2.2.0] - 2026-12-04

### Added
- Added `"radius": "0.5rem"`, registered `meta.json` in `files`, converted `motionProfile` to 5 clean kebab-case slugs (`message-stream-in`, `workflow-pill-pop`, `typing-dot-pulse`, `copilot-drawer-slide`, `source-card-lift`), and updated `metadata.author` to `uikits.tech` in `meta.json`.
- Populated `lint.json` with `geometry: "rounded"`, 6 kit-specific `bannedClasses` (`rounded-3xl`, `shadow-xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`, `bg-zinc-950`, `bg-neutral-950`), and 7 `requiredTokens`.
- Expanded `tokens.css` with explicit `[data-theme="light"], .light` scope, semantic escalation/status/overlay variables (`--rl-navy-*`, `--rl-success-*`, `--rl-warning-*`, `--rl-danger-*`, `--topbar-bg`, `--backdrop`, `--rl-shadow-overlay`), dark-mode `.rl-sky-backdrop` override, and 6 compositor-only `@keyframes` (`rlMsgLeft`, `rlMsgRight`, `rlPillPop`, `rlTypingPulse`, `rlDrawerSlide`, `rlSkeletonPulse`).
- Expanded `tokens/tokens.json` to 54 W3C DTCG leaf tokens (`color.light`, `color.dark`, `color.chart`, `color.state`, `typography`, `radius`, `motion.duration`, `motion.easing`), upgraded `tokens/figma-variables.json` to `schemaVersion: "1.0.0"` with 19 Light/Dark typed variables, and expanded `tokens/tailwind.css` `@theme` bridge.

### Improved
- Refactored all 7 TSX templates (`AiSupportCopilotThread.tsx`, `ChatbotInboxShell.tsx`, `CommandPalette.tsx`, `KnowledgeBaseSources.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`, `StatusBadge.tsx`) to 100% pure semantic CSS custom properties with zero hardcoded `#hex` utilities or redundant fallbacks while preserving all exported component and prop signatures.
- Upgraded `ChatbotInboxShell.tsx` mobile drawer with `Tab` focus trapping, body scroll lock, focus restoration on close, and `.rl-drawer-slide` animation; hardened `CommandPalette.tsx` with `role="listbox"` / `aria-selected` and nested `Escape` handling; hardened `ScrollReveal.tsx` with `js-ready` scoping, immediate mount viewport check (`< window.innerHeight - 24`), `IntersectionObserver` fallback, and passive scroll safety.
- Upgraded all markdown specifications (`SKILL.md`, `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `ASSETS.md`, `CHECKLIST.md`, `ACCESSIBILITY.md`, `DATA_VIZ.md`, `CONTENT.md`, `EVALS.md`, `README.md`, `LICENSE.md`, `NOTICE.md`) to Commercial v2.2.0 depth with strict brand safety and 6 brand-locked image-generation prompt templates.

## [2.1.1] - 2026-12-03
- Reconciled `DESIGN.md`, `MOTION.md`, `APP_PATTERNS.md`, `tokens.css`, `tokens/figma-variables.json`, and `lint.json` against empirical 8-page multi-site live audit findings.
- Upgraded `templates/ScrollReveal.tsx` with passive scroll listener fallback, and hardened semantic CSS variable fallbacks and `aria-pressed` states across `ChatbotInboxShell.tsx`, `AiSupportCopilotThread.tsx`, `KnowledgeBaseSources.tsx`, `CommandPalette.tsx`, and `StatusBadge.tsx`.

## [2.1.0] - 2026-12-02
- Added `templates/KnowledgeBaseSources.tsx` AI grounding manager alongside `templates/AiSupportCopilotThread.tsx`.
- Upgraded starter templates (`ChatbotInboxShell.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, `Sparkline.tsx`), `tokens.css` Light+Dark bridge, `tokens/tailwind.css` `@theme`, `tokens/tokens.json`, and all 10 companion specs.

## [2.0.0] - 2026-12-01
- Initial v2.0.0 release with `@phosphor-icons/react` and metadata.
