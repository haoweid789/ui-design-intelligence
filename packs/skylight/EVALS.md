# EVALS.md — Skylight — Conversational AI Acceptance Suite (v2.2.0)

Use these 6 deterministic automated & visual assertions and the 100-point rubric to validate every conversational assistant, hero prompt page, persona directory, and workspace generated with `uikit-skylight`.

---

## 1. Six Mandatory Automated & Visual Assertions

1. **Assertion 1 — Dual-Mode Palette & Glass Token Fidelity (`20 pts`)**:
   - Light mode renders `#f4f8ff` pale sky canvas (`--background`), `#ffffff` translucent surfaces (`--surface`), `#f4f4f5` zinc sidebar (`--app-bg`), `#18181b` ink, `#2563eb` royal sky blue send/active chip (`5.17:1` AA with white), and `#0f172a` decisive pill CTAs (`17.85:1` AAA).
   - Toggling `[data-theme="dark"]` / `.dark` switches cleanly to `#0d111a` canvas, `#151c29` cards, `#f1f5f9` ink, and `#60a5fa` sky accent (`7.43:1` AAA with `#0d111a` ink) with zero orphaned light surfaces or hardcoded `#hex` template classes.
2. **Assertion 2 — Rounded Shell Geometry & Anti-Vibecode Lint (`15 pts`)**:
   - Cards and bubbles use `1rem` (`16px`, `--radius`), frosted prompt box uses `1.5rem` (`24px`, `--radius-composer`) with `12px` backdrop blur, pills use `9999px`, and `npx uikits-md check skylight --dir .` exits `0` with zero banned classes (`rounded-3xl`, `rounded-2xl`, `bg-black`, `bg-zinc-950`, `shadow-2xl`, purple/indigo/fuchsia gradients).
3. **Assertion 3 — Interactive Frosted Composer & Persona Workflows (`20 pts`)**:
   - `<GlassPromptComposer>` toggles `Deep Reason` and `Web Search` (`aria-pressed`), updates live `tabular-nums` token counts, submits on `Enter` (`Shift+Enter` inserts newline), renders `.sk-bubble-in` replies with citations and safe clipboard copy, and shows `.sk-stream-dot` + stop button when streaming.
   - `<PersonaCardGrid>` filters by search and category pills (`All` / `Research` / `Writing` / `Engineering` / `Strategy`), pins favorites (`aria-pressed`), copies starter prompts safely, and resets cleanly via `"Reset Persona Filters"`.
4. **Assertion 4 — Motion, Offscreen Pause & No-JS Visibility (`15 pts`)**:
   - All 5 named motion behaviors (`sky-halo-drift`, `bubble-pop-in`, `composer-focus-expand`, `persona-hover-lift`, `stream-dot-pulse`) animate compositor-only properties (`transform`, `opacity`).
   - Zero `.sk-reveal` nodes remain stuck at `opacity: 0` after scrolling top-to-bottom; `[data-offscreen="true"]` pauses ambient loops; `prefers-reduced-motion: reduce` disables transforms and infinite pulses cleanly.
5. **Assertion 5 — Keyboard Navigation, Nested Escape & WCAG 2.2 AA (`15 pts`)**:
   - Universal skip link (`#main-content`) is the first Tab target; `Cmd/Ctrl+K` opens `<CommandPalette>` (`↑`/`↓`/`Enter`); nested `Escape` clears palette search before closing and closes mobile drawer while restoring focus to the menu button; `@media (forced-colors: active)` and `aria-live="polite"` work cleanly.
6. **Assertion 6 — Media Integrity, Responsive Layout & Brand Safety (`15 pts`)**:
   - Zero broken `<img>` elements (`complete === true && naturalWidth > 0`), `0px` horizontal overflow at `390×844` and `1440×900`, `@phosphor-icons/react` used exclusively, zero third-party trademarks or external placeholder URLs, and `tsc --noEmit` exits `0`.

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Prompt Lobby to Multi-Turn Stream**: Focus `.sk-glass-composer`, toggle `Deep Reason` on, click a frosted starter pill or press `Enter`, confirm `.sk-bubble-in` user and assistant messages appear with citation chips and copy button (`Copy` → `Check`).
2. **Scenario B — Persona Discovery & Empty Filter Recovery**: Filter `<PersonaCardGrid>` by `"Engineering"`, pin `"Vesper Architect"`, enter `"zzz"` to trigger the dashed empty state, and click `"Reset Persona Filters"` to restore all four starter personas.
3. **Scenario C — Sidebar Collapse & Nested Escape**: Collapse the desktop zinc rail (`SidebarSimple`), verify the active conversation stays visible without losing state; at `390×844`, open the mobile conversation drawer, open `⌘K` palette, press `Escape` to clear query, press `Escape` to close palette, then press `Escape` to close mobile drawer with focus returned to the toggle button.
4. **Scenario D — Settings Propagation**: Change default model to `Skylight-Reason` and enable `Deep Reason` in Settings; navigate back to Workspace and verify `<GlassPromptComposer>` reflects the saved defaults immediately.
5. **Scenario E — Dual-Mode & Reduced-Motion Verification**: Switch to `data-theme="dark"` and emulate `prefers-reduced-motion: reduce`; confirm midnight-sky surfaces (`#0d111a` / `#151c29` / `#60a5fa`) render crisply and all reveals and streaming dots stay static and legible.

---

## 3. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any third-party brand trademark or placeholder URL leak, any hardcoded `#hex` breaking Dark mode inside reusable templates, any stuck `opacity: 0` `.sk-reveal` element, any broken `<img>`, any TypeScript error, or any error reported by `npx uikits-md check skylight --dir .`.
