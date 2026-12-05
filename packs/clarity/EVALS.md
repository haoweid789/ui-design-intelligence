# EVALS.md — Clarity — Answer Engine Acceptance Suite (v2.2.0)

Validate every production implementation built with `uikit-clarity` against these 6 automated and visual acceptance assertions before handoff.

---

## Weighted Acceptance Rubric (100 Points)

1. **Paper Canvas, Teal-Navy Ink & Typography Fidelity (20 pts)**
   - Renders `#fcfcfa` light canvas (`#14181a` dark), `#f3f3ee` tonal surfaces (`#1d2326` dark), `#13343b` deep teal-navy ink (`#eef3f4` dark), and `#20808d` primary teal (`#38b2c2` dark) strictly via CSS custom properties with zero hardcoded `#hex` in TSX.
   - Loads `Instrument Serif` for editorial headlines, `Inter` for controls and `<= 68ch` prose, and `JetBrains Mono` `.cl-tabular` for numbered citation pills and telemetry figures.
2. **Floating Prompt Pill & Grounded Citation Interaction (25 pts)**
   - `<FloatingPromptBar />` switches between `Search`, `Deep Brief`, and `Academic` modes via click and arrow keys, submits on `Enter` (`Shift+Enter` newline), and displays the calm `.cl-prompt-shell:focus-within` teal halo.
   - `<CitationThreadPanel />` renders inline `[1]..[n]` `.cl-citation-pill` buttons linked to `.cl-source-card` items; selecting a citation highlights its matching source card and updates the live inspection details; copying the brief announces confirmation.
3. **Quiet Left Rail, `⌘K` Command Palette & Nested `Escape` (15 pts)**
   - `<AnswerEngineShell />` collapses the left rail cleanly into an accessible mobile `role="dialog"` drawer at `390×844` without losing current inquiry state.
   - `<CommandPalette />` opens on `Cmd/Ctrl+K`, filters live across research briefs, sources, and workspace actions, supports `ArrowUp`/`ArrowDown`/`Enter`, and closes on `Escape` (`e.stopPropagation()`) restoring focus to its trigger.
4. **Motion Choreography, Offscreen Pause & No-JS Visibility (15 pts)**
   - Wires `clPromptPillLift`, `clCitationChipFade`, `clAnswerStreamReveal`, `clSourceCardGlide`, and `clFocusRingSettle` strictly on `transform`/`opacity`.
   - Zero `.cl-reveal` elements remain stuck at `opacity: 0` after scrolling; `html.js-ready` + `@media (scripting: none)` keep content visible without JS; `[data-offscreen="true"]` pauses ambient pulses; `prefers-reduced-motion: reduce` disables all motion.
5. **Dual-Mode WCAG 2.2 AA Accessibility & Data-Viz Parity (15 pts)**
   - Skip link (`#main-content`) is the first focusable element; all Light and Dark contrast pairs meet `>= 4.6:1 AA`; `<Sparkline />` renders with `aria-label` and `<table className="sr-only">`; `0` axe-core critical or serious violations.
6. **Brand Safety, CLI Linter & TypeScript Clean Gate (10 pts)**
   - `npx uikits-md check clarity --dir .` exits `0` with `0` errors; `tsc --noEmit` exits `0`; `0` third-party brand leaks or placeholder media references; `0px` horizontal overflow at `390×844` and `1440×900`.

**Pass Threshold**: **>= 90 / 100** with **0** accessibility, brand-safety, TypeScript, or CLI check errors.
