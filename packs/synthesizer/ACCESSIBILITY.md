# ACCESSIBILITY.md — Synthesizer (`uikit-synthesizer` v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Verification

Every foreground/background pair in both Dark Cinematic Obsidian and Warm Studio Paper Light passes WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` UI components/graphics), with primary reading surfaces exceeding AAA (`>= 7:1`):

- **Dark Mode Canvas & Deck**: `#f5f5f7` on `#0c0c0e` (`18.63:1 AAA`), `#f5f5f7` on `#16161a` (`16.46:1 AAA`), `#9c9ca8` muted text on `#16161a` (`6.55:1 AA+`).
- **Dark Mode Primary & Highlight Fills**: `#0c0c0e` obsidian ink on `#f5f5f7` ivory pill (`18.63:1 AAA`); `#0c0c0e` obsidian ink on `#38bdf8` sky highlight (`9.75:1 AAA`).
- **Light Mode Canvas & Deck**: `#101014` on `#fafaf9` (`18.42:1 AAA`), `#101014` on `#ffffff` (`19.04:1 AAA`), `#555562` muted text on `#ffffff` (`7.36:1 AAA`).
- **Light Mode Primary & Highlight Fills**: `#ffffff` white ink on `#101014` pill (`19.04:1 AAA`); `#ffffff` white ink on `#0369a1` sky highlight (`5.93:1 AA`).

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Context | Action |
| :--- | :--- | :--- |
| `Tab` (first focus) | Global page | Reveals `Skip to content` link jumping directly to `<main id="main-content">` |
| `Cmd+K` / `Ctrl+K` | Global app | Opens Studio Command Palette (`role="dialog" aria-modal="true"`) |
| `ArrowUp` / `ArrowDown` | Command Palette & Custom Select | Moves active option with wrap-around and updates `aria-activedescendant` |
| `Home` / `End` | Custom Select & Range Sliders | Jumps to first/last language option or minimum/maximum timbre value |
| `Enter` / `Space` | Buttons, Voice Tabs, Options | Activates playback, selects persona, or commits dropdown selection |
| `Escape` | Nested Overlays | Closes open Select listbox first (capture phase `stopPropagation`), then clears Palette query, then closes Palette/Drawer and restores focus to trigger |

---

## 3. Screen Reader & Non-Visual Audio Equivalents

- **Procedural `<canvas>` Waveforms**: Always expose `role="img"` with a descriptive `aria-label` summarizing voice name, playback state, elapsed time, and sample rate (e.g., `"Clara Narrator audio waveform, playing at 00:04.2 of 00:08.4, 48 kHz"`), paired with accessible Play/Pause buttons and a tabular progress readout.
- **Range Sliders**: Every timbre slider (`Stability`, `Clarity`, `Pace`) binds an explicit `<label htmlFor>`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext` (e.g., `"78 percent"` or `"1.05x playback speed"`).
- **Live Regions**: Synthesis completion, copied API commands, and saved studio preferences announce via `role="status" aria-live="polite"`; synthesis errors announce via `role="alert"`.

---

## 4. Focus Rings, Reduced Motion & Forced Colors

- **Focus Indicators**: All interactive elements display a `2px solid var(--focus-ring)` outline with `2px` offset (`--sy-focus-glow`) on `:focus-visible`. Never suppress outlines without an equivalent high-contrast ring.
- **Touch Targets**: Primary pill buttons maintain `>= 40px` height; icon-only transport buttons maintain `>= 36px–40px` hit areas with generous spacing.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` freezes canvas oscillation into static harmonic bars and disables keyframe animations and scroll translations.
- **Forced Colors**: `@media (forced-colors: active)` restores `1px solid CanvasText` structural frames on decks/pills and `2px solid Highlight` focus outlines.
