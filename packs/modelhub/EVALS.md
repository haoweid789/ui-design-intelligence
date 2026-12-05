# EVALS.md — Modelhub — Open ML Registry Agent Verification Assertions (v2.2.0)

Run all 6 automated and visual assertions whenever an AI coding agent builds or updates an application using `uikit-modelhub`.

---

## Eval 1 — Dual-Mode Semantic Token Fidelity & Zero Hardcoded Hexes
- **Goal**: Confirm every template and app view switches seamlessly between pure-white Light Mode (`#ffffff` / `#f7f8fa` / `#111827` / `#d97706`) and deep-graphite Dark Mode (`#0c0e12` / `#141820` / `#f3f4f6` / `#f59e0b`).
- **Automated Check**:
  1. Grep `templates/*.tsx` and app components for raw hex colors (`#[0-9a-fA-F]{3,8}`) or banned static palette classes (`bg-indigo-600`, `bg-purple-600`). Expect **0 matches**.
  2. Run `npx uikits-md check modelhub --dir .` and confirm `summary.errors === 0`.
- **Visual Assertion**: Toggle `data-theme="light"` and `data-theme="dark"` on the root element and verify canvas, card headers, repo rows, badges, CLI pills, and inference controls maintain full contrast and zero stale light-only surfaces.

## Eval 2 — Warm Amber Contrast & `IBM Plex Mono` Technical Typography Gate
- **Goal**: Verify accessible contrast on warm amber surfaces and strict monospace discipline on copyable ML artifacts.
- **Automated Check**:
  1. Confirm solid amber buttons/fills pair `var(--accent)` (`#d97706` light / `#f59e0b` dark) strictly with `var(--accent-foreground)` (`#111827` / `#0c0e12`), never white text, and amber tag pills on `--accent-wash` use `var(--mh-amber-ink)`.
  2. Confirm every `org/model` slug, `sha256:` digest, CLI pull command, quantization label, and download/throughput metric applies `font-mono tabular-nums` (`IBM Plex Mono`).
- **Visual Assertion**: Inspect `<ModelCardTable />` and `<StatusBadge />` in both Light and Dark modes plus grayscale preview; repo slugs, tags, and numeric columns remain crisp and aligned.

## Eval 3 — Interactive Model Catalog Filtering, Likes & CLI Copy
- **Goal**: Confirm `<ModelCardTable />` controls mutate observable state cleanly rather than rendering static rows.
- **Functional Check**:
  1. Type a repository slug or SHA prefix (`kestrel` or `9f4a2e1`) into the search input and toggle a task/format chip (`GGUF`); verify matching rows filter immediately with `.mh-repo-row-enter` and live count updates.
  2. Click the Like button on a model row; verify the count increments/decrements with `.mh-counter-tick` and `aria-pressed` updates.
  3. Click `Copy pull` on a row; verify confirmation state (`Copied`) renders and announces via `aria-live="polite"`.

## Eval 4 — Live Inference Sandbox Streaming, Snippets & Offscreen Pause
- **Goal**: Confirm `<InferenceSandboxPanel />` executes interactive prompt runs, switches code formats, and pauses ambient indicators offscreen.
- **Functional Check**:
  1. Switch active checkpoint (`northstar/kestrel-7b-instruct` → `vesper/helios-14b-code`) and verify the inline `modelhub run ...` pull pill, quantization spec, and `CLI` / `cURL` / `JSON` tabs update immediately with `.mh-terminal-fade`.
  2. Submit a prompt via `Run inference`; verify tokens stream cleanly into the output pane with updating `tok/s` and `TTFT ms` counters, and `Stop` cancels active streaming cleanly.
  3. Scroll the panel offscreen and verify `data-offscreen="true"` pauses `.mh-stream-pulse`; enable `prefers-reduced-motion: reduce` and verify animations disable cleanly.

## Eval 5 — Global `⌘K` Command Palette & Nested `Escape`
- **Goal**: Verify keyboard-first navigation and deterministic focus restoration across overlays.
- **Functional Check**:
  1. Press `Cmd+K` / `Ctrl+K` (or activate the topbar search trigger) to open `<CommandPalette />`.
  2. Type a query (`helios`), move selection with `ArrowDown` / `ArrowUp`, then press `Escape` once: confirm the query clears while the palette remains open.
  3. Press `Escape` a second time: confirm the palette closes and focus returns to the triggering control.

## Eval 6 — Geometry, Brand Safety & Responsive Zero-Overflow Gate
- **Goal**: Ensure zero generic vibecode artifacts, zero brand leaks, clean TypeScript compilation, and mobile stability.
- **Automated Check**:
  1. Run brand-safety grep across the project verifying zero third-party competitor trademarks and zero placeholder media URLs.
  2. Run `tsc --noEmit` across all TSX templates confirming exit code `0`.
  3. Verify `document.documentElement.scrollWidth <= window.innerWidth` at `1440×900` desktop and `390×844` mobile, with `<RegistryHubShell />`'s filter sidebar defaulting closed on mobile and opening as an accessible slide-over drawer.

---

## 100-Point Grading Rubric (Modelhub — Open ML Registry)

Ship only at **>= 90 / 100** with **0** P0 disqualifiers (contrast failure, broken media, undefined CSS variables, third-party brand leak, or CLI/TypeScript error).

| Dimension | Max Score | Passing Criteria |
| :--- | :---: | :--- |
| **Tokens** | **25** | Exact Light (`#ffffff` / `#f7f8fa` / `#111827` / `#111827`) & Dark (`#0c0e12` / `#141820` / `#f3f4f6` / `#f3f4f6`) semantic parity; full Backbone Bridge Tokens (`--surface-muted`, `--border-strong`, `--success`, `--warning`, `--focus-ring`, `--disabled-opacity`, `--chart-1..5`, `--chart-grid`, `--chart-axis`); zero undefined `var(--*)` references; exact `0.375rem` (`rounded`) geometry. |
| **Accessibility** | **25** | `0` `@axe-core/playwright` WCAG 2.2 AA violations across Light & Dark modes; verified `>= 4.5:1` body contrast; keyboard skip link (`#main-content`); visible `2px` `--focus-ring` outlines; nested `Escape` dismissal & focus restoration on overlays; `@media (forced-colors: active)` support. |
| **Motion** | **15** | Compositor-only animations matching registered profiles (`repo-row-highlight`, `token-counter-tick`, `tab-rail-slide`, `badge-snap-in`, `terminal-pull-fade`); `ScrollReveal` (`.mh-reveal`) leaves `0` stuck `opacity: 0` elements after scrolling; `[data-offscreen="true"]` pauses repeating ambient keyframes; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` verified. |
| **Hygiene** | **20** | `npx uikits-md check modelhub --dir .` exits `0`; `tsc --noEmit` exits `0`; `100%` `@phosphor-icons/react` icons (zero `lucide-react`); zero banned classes (`rounded-3xl`, `rounded-2xl`, `bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`); zero hardcoded `#hex` UI overrides; zero third-party trademarks, preview links, or external placeholder URLs. |
| **Craft** | **15** | Authentic **Modelhub — Open ML Registry** visual hierarchy (`Inter` display, `Inter` UI, `IBM Plex Mono` `tabular-nums`); zero horizontal overflow at `390px`, `768px`, and `1440px`; DOM-first dense tables/metric rails or verified local `.webp` photography (`naturalWidth > 0`, `CLS === 0`) with zero clipart SVGs. |
| **Total** | **100** | **Minimum Passing Score: 90 / 100** |
