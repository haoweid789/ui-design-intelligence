# ACCESSIBILITY.md — Solis — Biometric Wellness Accessibility Specification (v2.2.0)

Solis targets **WCAG 2.2 Level AA** across every light and dark surface, with Level AAA contrast achieved across primary editorial and biometric reading surfaces.

---

## 1. Verified WCAG 2.2 Contrast Audit Matrix

| Surface Context | Foreground Color | Background Color | Measured Ratio | Level |
| :--- | :--- | :--- | :--- | :--- |
| Light — Primary Headline & Body | `#2f241f` (`--foreground`) | `#f7f1e8` (`--background`) | **13.43:1** | AAA |
| Light — Card Title & Metric Value | `#2f241f` (`--foreground`) | `#ffffff` (`--card`) | **15.08:1** | AAA |
| Light — Editorial Prose | `#4a413b` (`--sl-ink-soft`) | `#f7f1e8` (`--background`) | **8.86:1** | AAA |
| Light — Stone Metadata & Captions | `#5d554d` (`--muted-foreground`) | `#f7f1e8` (`--background`) | **6.51:1** | AA |
| Light — Primary Cobalt Pill CTA | `#ffffff` (`--primary-foreground`) | `#2a72de` (`--primary`) | **4.61:1** | AA |
| Light — Inline Cobalt Link on Parchment | `#1f57b0` (`--sl-cobalt-link`) | `#f7f1e8` (`--background`) | **6.19:1** | AA |
| Light — Botanical Highlight Band | `#f5efe6` (`--highlight-foreground`) | `#224228` (`--highlight`) | **9.78:1** | AAA |
| Light — Attention Badge Ink | `#7c5514` (`--warning`) | `#f7f1e8` (`--background`) | **5.91:1** | AA |
| Light — Clay Strain Emphasis | `#6b443d` (`--strain-ink`) | `#f7f1e8` (`--background`) | **7.42:1** | AAA |
| Light — Validation & Alert Copy | `#c93722` (`--destructive`) | `#f7f1e8` (`--background`) | **4.61:1** | AA |
| Light — Espresso Footer Bookend | `#f5efe6` (`--sl-dark-band-ink`) | `#1b1815` (`--sl-dark-band`) | **15.46:1** | AAA |
| Dark — Primary Canvas Text | `#f5efe6` (`--foreground`) | `#141210` (`--background`) | **16.35:1** | AAA |
| Dark — Card Title & Metric Value | `#f5efe6` (`--foreground`) | `#1e1b18` (`--card`) | **15.00:1** | AAA |
| Dark — Muted Metadata & Axis | `#aca398` (`--muted-foreground`) | `#1e1b18` (`--card`) | **6.89:1** | AA |
| Dark — Night Cobalt Pill CTA | `#141210` (`--primary-foreground`) | `#5c9dff` (`--primary`) | **6.87:1** | AA |
| Dark — Optimal Forest Status Ink | `#8fc99a` (`--success`) | `#1e1b18` (`--card`) | **8.97:1** | AAA |
| Dark — Ochre Attention Ink | `#e0b56a` (`--warning`) | `#1e1b18` (`--card`) | **8.97:1** | AAA |
| Dark — Validation Alert Ink | `#f47a69` (`--destructive`) | `#1e1b18` (`--card`) | **6.39:1** | AA |

---

## 2. Keyboard Interaction Map & Nested Escape Rules

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves focus strictly in DOM visual order; first focusable control is always the skip link (`Skip to biometric overview` -> `#main-content`). |
| `Cmd+K` / `Ctrl+K` | Global | Opens or closes `CommandPalette.tsx`, capturing prior `document.activeElement` for focus restoration upon dismissal. |
| `ArrowDown` / `ArrowUp` | `CommandPalette` listbox | Cycles highlighted action seamlessly and updates `aria-activedescendant`. |
| `Enter` / `Space` | Buttons, stage filters, palette options | Activates focused biometric stage filter, check-in button, or command option. |
| `Escape` (Nested Safe) | Topmost dialog / palette / mobile drawer | Closes **only** the topmost active overlay (`event.stopPropagation()`), preventing a nested command palette from accidentally dismissing an underlying settings sheet or drawer, and restores focus to the trigger control. |

---

## 3. Semantic ARIA, Focus Rings & Touch Targets

1. **Skip Link Contract**: `<WellnessAppShell>` renders `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] ...">Skip to biometric overview</a>` as the first interactive element.
2. **Focus Visibility**: Every interactive control inherits `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` — `3:1+` non-text contrast in both Light (`#2a72de`) and Dark (`#5c9dff`) modes. Never remove `:focus-visible` without supplying an equivalent high-contrast focus ring.
3. **Biometric Meters & Data Tables**:
   - `<BiometricScoreRing>` exposes `role="meter"`, `aria-valuenow`, `aria-valuemin={0}`, `aria-valuemax={100}`, and an explicit human-readable `aria-label` (e.g., `"Readiness score 88 out of 100, Optimal"`).
   - `<SleepStagesPanel>` and `<Sparkline>` each include a semantic `<table className="sr-only">` exposing exact durations, percentages, and time-series data points to screen readers.
4. **Minimum Touch Target Discipline (WCAG 2.5.8)**: All pill buttons, stage selector pills, icon toggles, and navigation links maintain at least `36px`–`44px` interactive height on desktop and `>= 44×44px` on touch viewports.
5. **Color-Independent Status Encoding**: Never rely on hue alone to communicate biometric states. `<StatusBadge>` pairs color washes with distinct `@phosphor-icons/react` glyphs (`CheckCircle`, `Sparkle`, `Lightning`, `Warning`, `Pulse`) and clear textual labels.

---

## 4. High Contrast (`forced-colors: active`) & Reduced Motion

- **Windows High Contrast / Forced Colors**: `tokens.css` includes `@media (forced-colors: active)` mapping `--border: CanvasText`, `--focus-ring: Highlight`, `--accent: Highlight`, and `--primary: Highlight` so cards, rings, and buttons never disappear when system colors override theme fills.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables all spatial transitions, ring sweeps, and ambient breathing halos while preserving clear focus outlines, active stage borders, and tabular score updates.
