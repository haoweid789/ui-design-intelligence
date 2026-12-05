# EVALS.md — Synthesizer (`uikit-synthesizer` v2.2.0)

Run these 6 automated and visual verification assertions whenever building or modifying a `uikit-synthesizer` application:

1. **Pack Schema & Token Integrity**:
   - Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary entries in `meta.json` `files`.
   - Parse `meta.json`, `lint.json`, `tokens/tokens.json` (`>= 55` leaf `$value` tokens), and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, `modes: ["Light", "Dark"]`, `>= 18` variables).
2. **CLI Anti-Vibecode Gate**:
   - Run `npx uikits-md check synthesizer --dir .` and verify `0` errors and `0` warnings (no `rounded-2xl`/`rounded-3xl`, no purple/pink vibecode gradients, no placeholder media patterns, `@phosphor-icons/react` verified).
3. **Dual-Mode WCAG 2.2 AA/AAA Contrast**:
   - Inspect both Dark Cinematic Obsidian (`#0c0c0e` / `#16161a` / `#f5f5f7` pill with `#0c0c0e` ink; `#38bdf8` fill with `#0c0c0e` ink) and Warm Studio Paper Light (`#fafaf9` / `#ffffff` / `#101014` pill with `#ffffff` ink; `#0369a1` with `#ffffff` ink). Verify every text/UI pair achieves `>= 4.5:1`.
4. **Procedural Waveform Canvas Lifecycle**:
   - Confirm `<WaveformSynthesisCanvas />` scales cleanly to `window.devicePixelRatio`, animates smoothly while playing and visible, pauses `requestAnimationFrame` when scrolled offscreen (`[data-offscreen="true"]`), and renders crisp static harmonic bars under `prefers-reduced-motion: reduce`.
5. **End-to-End Voice Lab → Generations → Settings Workflow**:
   - Adjust `Stability`, `Clarity`, and `Pace` sliders in Voice Lab, click `Generate Speech`, and verify the new render appears in `Generations` with matching persona, script, and calculated latency.
   - Change `Sample rate` (`44.1 kHz` ↔ `48 kHz`), `Show waveform canvas`, and `Light studio mode` in `Settings`, save, and verify observable updates across `Home`, `Voice Lab`, and `Generations`.
6. **Responsive Drawer & Keyboard Audit (`390px`, `768px`, `1440px`)**:
   - Verify `0px` horizontal overflow and zero overlapping header controls across `390px`, `768px`, `1024px`, and `1440px`.
   - Test `Tab` skip link, `Cmd/Ctrl+K` palette with nested `Escape`, and capture-phase `Escape` inside custom Language Select dropdown.

---

## 100-Point Grading Rubric (Synthesizer — AI Voice Lab)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#fafaf9` / `#ffffff` / `#101014` / `#101014`) & Dark (`#0c0c0e` / `#16161a` / `#f5f5f7` / `#f5f5f7`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.75rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`waveform-oscillate`, `playhead-smooth-flow`, `slider-detent-snap`, `voice-card-lift`, `pill-invert-press`); `ScrollReveal` (`.sy-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check synthesizer --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Synthesizer — AI Voice Lab** visual hierarchy (`Instrument Serif` display, `Plus Jakarta Sans` UI, `JetBrains Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
