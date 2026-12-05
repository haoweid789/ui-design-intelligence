# EVALS.md — Agentops (`uikit-agentops` v2.2.0)

Run these 6 automated and visual verification assertions whenever building or updating a `uikit-agentops` application:

1. **Pack Schema & Token Integrity**:
   - Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary entries in `meta.json` `files`.
   - Parse `meta.json`, `lint.json`, `tokens/tokens.json` (`>= 55` leaf `$value` tokens), and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, `modes: ["Light", "Dark"]`, `>= 18` variables).
2. **CLI Anti-Vibecode Gate**:
   - Run `npx uikits-md check agentops --dir .` and verify `0` errors and `0` warnings (no `rounded-2xl`/`rounded-3xl`, no purple/pink vibecode gradients, no placeholder media references, `@phosphor-icons/react` verified).
3. **Strict Emerald Contrast Audit (Dark & Light)**:
   - Verify Dark `#10b981` primary buttons and `#34d399` highlight pills ALWAYS use `#041b12` dark ink (`>= 8.5:1 AAA`), never white ink.
   - Verify Light mode primary buttons shift to `#047857` with `#ffffff` ink (`5.48:1 AA`).
4. **Hero Cockpit & Collision-Free SVG Verification**:
   - Confirm Hero Cockpit features specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), interactive `Run / Pause / Step / Reset` terminal controls, tabular latency strip (`.toLocaleString("en-US")`), and SVG latency sparkline with opaque `rx="4"` pills having zero text-on-line or text-on-text collisions.
5. **End-to-End Supervisor → Traces → Settings Workflow**:
   - Click `Run Task`, `Step`, `Kill`, and `Retry` in `Supervisor` and verify live stepping through `Plan -> Tool Call -> Guardrail -> Output` with inspectable JSON logs and appended `Traces` entries.
   - Toggle `Compact / Verbose logs`, `Show token budget bar`, and `Light mode` in `Settings`, save, and confirm observable updates across `Home`, `Supervisor`, and `Traces`.
6. **Responsive Drawer & Keyboard Audit (`390px`, `768px`, `1440px`)**:
   - Confirm `0px` horizontal overflow and zero overlapping header buttons across `390px`, `768px`, `1024px`, and `1440px`.
   - Test `Tab` skip link, `Cmd/Ctrl+K` palette nested `Escape`, and capture-phase `Escape` inside the custom Traces Status Select dropdown.

---

## 100-Point Grading Rubric (Agentops — Terminal Agents)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#f5f8f6` / `#ffffff` / `#0c1713` / `#047857`) & Dark (`#070a09` / `#0f1513` / `#ecf5f0` / `#10b981`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.25rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`terminal-line-append`, `emerald-cursor-blink`, `tool-node-pulse`, `pane-crisp-reveal`, `log-filter-snap`); `ScrollReveal` (`.ao-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check agentops --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Agentops — Terminal Agents** visual hierarchy (`JetBrains Mono` display, `Inter` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
