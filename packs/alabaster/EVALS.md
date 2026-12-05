# EVALS.md — Alabaster Warm Editorial Acceptance Suite (v2.2.0)

Validate every production build against these 6 automated and visual acceptance scenarios before handoff.

## Acceptance Scenarios & Weighted Rubric (100 Points)

1. **Editorial Landing & Publication Index (20 pts)**
   - Renders warm alabaster canvas (`#faf9f5`), `Newsreader` serif H1, `<EditorialCallout>`, `<ResearchSplitEditorial>`, and `<ScrollReveal>` with `0` elements stuck at `opacity: 0` after full-page scroll.
   - Editorial photography uses verified local assets (`/media/alabaster-editorial-desk.webp` or `/generated/alabaster-*.webp`) with `naturalWidth > 0`.
2. **Split Chat + Live Artifact + `⌘K` Command Palette (25 pts)**
   - `<ChatArtifactShell>` toggles the right-hand artifact panel (`al-drawer-slide`), copies artifact text (`"Copied"` feedback), and collapses into an accessible mobile drawer at `390×844`.
   - `<PromptComposer>` submits on `Enter` (`Shift+Enter` newline) and updates thread state.
   - `<CommandPalette>` opens on `Cmd/Ctrl+K`, filters live across `Quick Prompts`, `Artifacts`, and `Navigation`, navigates via `ArrowUp`/`ArrowDown`/`Enter`, and closes on `Escape` restoring focus.
3. **Warm Obsidian Dark Mode Parity (15 pts)**
   - Toggling `[data-theme="dark"]` / `.dark` switches every surface (`#1a1917` / `#242320`), text (`#f5f3ec`), terracotta accent (`#e08868`), callout variant, and `<Sparkline>` chart cleanly with zero leftover light-mode hex flashes.
4. **Data-Viz & App State Parity (15 pts)**
   - Evaluation KPI strip renders `<Sparkline>` (`var(--chart-1)`) with `<table className="sr-only">`, plus styled `.al-skeleton` loading, calm Empty Thread, and terracotta Retry error states.
5. **Keyboard & WCAG 2.2 AA Accessibility (15 pts)**
   - Skip link (`#main-content`) is first focusable element; `prefers-reduced-motion: reduce` disables animations; `:focus-visible` renders terracotta rings; `0` axe-core critical/serious violations.
6. **CLI Anti-Vibecode & TypeScript Gate (10 pts)**
   - `npx uikits-md check alabaster --dir .` exits `0` with `0` errors; `tsc --noEmit` exits `0`; `0px` horizontal overflow at `390×844` and `1440×900`.

**Pass Threshold**: **>= 90 / 100** with **0** accessibility, TypeScript, or CLI linter errors.
