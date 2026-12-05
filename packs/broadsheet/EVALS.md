# EVALS.md — Broadsheet — Tech Editorial Acceptance Suite (v2.2.0)

Use these **6 deterministic automated and visual evaluation assertions** to grade any tech magazine, StoryStream newsroom, hardware review hub, or headless CMS storefront implemented with `uikit-broadsheet`.

---

## 1. Six Mandatory Evaluation Assertions

### Assertion 1 — Dark Canvas, Acid-Mint AAA Ink & Zero Soft Drop Shadows
- **Check**: Inspect root tokens and computed card styles in default Dark mode (`:root` / `[data-theme="dark"]`) and Paper Light mode (`[data-theme="light"]`).
- **Pass Criteria**:
  - Dark mode resolves `--background: #111114`, `--surface: #1c1c21`, `--foreground: #f4f4f6`, `--primary: #3cffd0`, `--primary-foreground: #0b0d0e`, and `--highlight: #6c2eff`.
  - Light mode resolves `--background: #fafaf9`, `--surface: #ffffff`, `--foreground: #111114`, and `--primary: #0f766e`.
  - Zero `#ffffff` text appears on `#3cffd0` acid-mint surfaces (`>= 15.22:1 AAA` dark ink enforced).
  - Zero cards, tiles, or dialogs apply blurred soft drop shadows (`shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`); all elevation uses `1px` crisp hairlines or solid color blocks.

### Assertion 2 — Nested Broadsheet Geometry & Dual-Register Typography
- **Check**: Audit computed `border-radius`, `font-family`, and `font-variant-numeric` across headlines, tiles, inputs, and mono metadata.
- **Pass Criteria**:
  - Standard StoryStream tiles resolve `20px` (`1.25rem`), feature blocks resolve `24px` (`1.5rem`), inputs/image frames resolve `4px` (`0.25rem`), and desk pills resolve `9999px` (`rounded-full`). Zero `rounded-2xl` or `rounded-3xl` classes exist.
  - Display headlines render in `Space Grotesk` with tight negative tracking (`-0.025em` to `-0.04em`), reading copy in `Inter`, and all timestamps/kickers/scores in UPPERCASE `JetBrains Mono` with `tabular-nums`.

### Assertion 3 — Chronological StoryStream Interactivity & State Completeness
- **Check**: Exercise `<StoryStreamTimeline />` and `<FeatureBlockCard />` interactively in a live browser.
- **Pass Criteria**:
  - Desk pills (`All`, `Hardware`, `AI`, `Reviews`, `Policy`) update `aria-pressed` and filter visible rows cleanly along the `1px` dashed `--bs-rail` vertical spine.
  - Toggling the bookmark star updates `aria-pressed`, increments `"Saved (N)"`, and triggers `.bs-bookmark-snap` on save.
  - Entering an unmatched search string renders the dashed Empty State with a working `"Reset Stream Filters"` CTA that restores the full stream.
  - Clicking copy-permalink swaps `Copy` → `Check` or announces a safe `role="status"` clipboard fallback without throwing uncaught exceptions.

### Assertion 4 — Motion Physics, Offscreen Pause & Reduced-Motion Safety
- **Check**: Scroll top-to-bottom at `1440×900` and `390×844`, test ticker pause, and emulate `prefers-reduced-motion: reduce`.
- **Pass Criteria**:
  - Zero `.bs-reveal` elements remain stuck at `opacity: 0` after scrolling.
  - Scrolling the live-wire ticker out of view sets `data-offscreen="true"` and pauses `.bs-ticker-track`; clicking the pause control toggles `aria-pressed` and halts motion immediately.
  - Under `prefers-reduced-motion: reduce`, all reveals appear immediately at `opacity: 1` with `transform: none` and `animation: none`.

### Assertion 5 — Keyboard Navigation, Skip Link & Nested Escape
- **Check**: Navigate exclusively via keyboard (`Tab`, `Cmd/Ctrl+K`, `ArrowDown`, `ArrowUp`, `Enter`, `Escape`).
- **Pass Criteria**:
  - First `Tab` reveals `<a href="#main-content">Skip to content</a>` linking to `<main id="main-content">`.
  - `Cmd/Ctrl+K` opens `<CommandPalette />` (`role="dialog" aria-modal="true"`), `ArrowDown`/`ArrowUp`/`Enter` selects items, and `Escape` closes only the topmost overlay (`stopPropagation`) while restoring focus when closing the mobile drawer.

### Assertion 6 — Brand Safety, CLI Anti-Vibecode Check & TypeScript Build
- **Check**: Run automated static checks on the target repository.
- **Pass Criteria**:
  - `npx uikits-md check broadsheet --dir .` exits `0` with `0` errors.
  - `tsc --noEmit` exits `0` with strict TypeScript enabled.
  - Zero broken `<img>` elements (`complete === true && naturalWidth > 0`), `0px` horizontal overflow at `390×844` and `1440×900`, `@phosphor-icons/react` icons exclusively, and zero third-party trademarks or placeholder media hosts.

---

## 2. Commercial Pass Threshold

- **Minimum Passing Score**: **>= 90 / 100** (100 points distributed evenly across Assertions 1–6: `20 / 15 / 20 / 15 / 15 / 15`).
- **Automatic Fail (0 Tolerance)**: White text on `#3cffd0` acid-mint, blurred drop shadows on cards, any stuck `opacity: 0` `.bs-reveal` element, unpaused ticker under reduced motion, third-party trademark leak, TypeScript error, or CLI check error.
