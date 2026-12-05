# EVALS.md — Forge — AI Code IDE Agent Verification Assertions (v2.2.0)

Run these 6 automated and visual evaluation assertions whenever an AI coding agent builds or updates an interface with `uikit-forge`.

---

## Eval 1 — Dual-Mode Semantic Token Fidelity & Zero Hardcoded Hexes
- **Goal**: Confirm every template and app component switches seamlessly between Dark (`#111113` / `#18181c` / `#f59e0b`) and Light (`#f7f7f5` / `#ffffff` / `#b45309`) modes without dark-stuck surfaces.
- **Automated Check**:
  1. Grep `templates/*.tsx` and app components for raw hex colors (`#[0-9a-fA-F]{3,8}`) or banned dark-only classes (`bg-slate-900`, `bg-indigo-600`). Expect **0 matches**.
  2. Run `npx uikits-md check forge --dir .` and verify `errors === 0`.
- **Visual Assertion**: Toggle `data-theme="dark"` and `data-theme="light"` on the root element and confirm workbench canvas, gutter, panes, diff lines, terminal blocks, and buttons invert polarity cleanly with readable ink.

## Eval 2 — High-Contrast Warm Amber & Diff Accessibility Gate
- **Goal**: Ensure warm amber focal controls and semantic diff washes pass WCAG 2.2 AA/AAA contrast and remain colorblind-safe.
- **Automated Check**:
  1. Verify dark primary buttons use `var(--primary)` (`#f59e0b`) with `var(--primary-foreground)` (`#111113`, `8.78:1 AAA`), never white text.
  2. Verify every added/removed diff line renders explicit `+` / `-` character prefixes alongside `--diff-add-wash` / `--diff-remove-wash`.
- **Visual Assertion**: Inspect `<PatchDiffViewer />` in both Dark and Light themes plus grayscale simulation; added vs. removed hunks remain unmistakable.

## Eval 3 — Interactive Patch Diff Queue Behavior
- **Goal**: Confirm patch controls mutate observable state rather than rendering static fake diffs.
- **Functional Check**:
  1. Click `Accept` on Hunk 1 and `Reject` on Hunk 2; verify per-hunk status pills update (`Accepted`, `Rejected`) and summary counters (`1 accepted · 1 rejected · 1 pending`) recalculate immediately.
  2. Toggle `Hide Context` / `Show Context` and confirm unchanged context rows collapse/expand cleanly.
  3. Trigger `Accept All` and `Reset` and confirm queue state updates deterministically.

## Eval 4 — Block Command Terminal Execution & Caret Hygiene
- **Goal**: Confirm `<BlockTerminalPanel />` behaves like a real block terminal and pauses ambient motion offscreen.
- **Functional Check**:
  1. Submit a new command in the prompt input (e.g., `git status`) and verify a new terminal block appends with `.fg-terminal-block-enter`, exit badge, duration (`tabular-nums`), and copy/rerun triggers.
  2. Click `Rerun` on an existing block and confirm a fresh execution block appends.
  3. Scroll the terminal offscreen and verify `data-offscreen="true"` pauses `.fg-agent-caret` animation; enable `prefers-reduced-motion: reduce` and confirm `.fg-agent-caret` renders steady without blinking.

## Eval 5 — Global `⌘K` Command Palette & Nested `Escape`
- **Goal**: Verify keyboard-first navigation and focus restoration.
- **Functional Check**:
  1. Press `Cmd+K` / `Ctrl+K` (or click the topbar command button) to open `<CommandPalette />` with `.fg-palette-open`.
  2. Type a query (`diff`), press `ArrowDown` / `ArrowUp`, then press `Escape` once: confirm the query clears while the palette remains open.
  3. Press `Escape` a second time: confirm the palette closes and keyboard focus returns to the triggering control.

## Eval 6 — Geometry, Brand Safety & Responsive Zero-Overflow Gate
- **Goal**: Ensure zero generic vibecode artifacts, zero brand leaks, and responsive stability.
- **Automated Check**:
  1. Run brand-safety grep across the workspace confirming zero third-party competitor names and zero placeholder URLs.
  2. Run `tsc --noEmit` on all TSX files confirming exit code `0`.
  3. Verify `document.documentElement.scrollWidth <= window.innerWidth` at both `1440×900` desktop and `390×844` mobile viewports, with the mobile file explorer defaulting closed and toggling cleanly as an accessible drawer.

---

## 100-Point Grading Rubric (Forge — AI Code IDE)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f7f7f5` / `#ffffff` / `#141416` / `#b45309`) & Dark (`#111113` / `#18181c` / `#ededf0` / `#f59e0b`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.5rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`diff-hunk-highlight`, `terminal-block-append`, `tab-indicator-glide`, `agent-cursor-blink`, `palette-crisp-open`); `ScrollReveal` (`.fg-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check forge --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Forge — AI Code IDE** visual hierarchy (`Inter` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
