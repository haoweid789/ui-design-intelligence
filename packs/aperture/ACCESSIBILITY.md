# ACCESSIBILITY.md — Aperture WCAG 2.2 AA Compliance Contract (v2.2.0)

Every interface built with `uikit-aperture` MUST meet **WCAG 2.2 Level AA** across both **Theater Dark** (`#0a0c14`) and **Editorial Paper Light** (`#fafafa`) themes, with full keyboard operation across prompt composition, storyboard scrubbing, and command palette navigation.

---

## 1. Verified Contrast Audit Matrix

| Context | Foreground Token | Background Token | Dark Ratio | Light Ratio | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Primary Page Copy** | `--foreground` | `--background` | `18.25:1` | `17.77:1` | AAA |
| **Card & Deck Body** | `--foreground` | `--card` | `16.66:1` | `18.55:1` | AAA |
| **Secondary Metadata** | `--muted-foreground` | `--background` | `7.87:1` | `6.99:1` | AAA / AA+ |
| **Deck Metadata** | `--muted-foreground` | `--card` | `7.18:1` | `7.29:1` | AAA |
| **Timecodes & Hints** | `--ap-ink-faint` | `--card` | `4.93:1` | `5.24:1` | AA |
| **Primary Action Pill** | `--primary-foreground` | `--primary` | `6.55:1` | `6.29:1` | AA+ |
| **Cinema Rose Badge** | `--ap-rose` | `--card` | `6.73:1` | `6.04:1` | AA+ |
| **Rendered Status** | `--ap-emerald` | `--card` | `9.27:1` | `5.48:1` | AAA / AA |
| **Queued Status** | `--ap-amber` | `--card` | `10.68:1` | `5.02:1` | AAA / AA |
| **Motion Pass Status** | `--ap-sky` | `--card` | `8.32:1` | `5.93:1` | AAA / AA |
| **Render Error Alert** | `--destructive` | `--card` | `6.62:1` | `6.29:1` | AA+ |

---

## 2. Universal Skip Link & Landmark Discipline

- Place `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the **very first focusable element** inside `<CinemaStudioShell />` and on every standalone landing or auth page.
- Pair it with exactly one `<main id="main-content" tabIndex={-1}>` landmark, `<header>`, `<nav aria-label="Studio navigation">`, and `<footer>`.
- Maintain strict heading hierarchy (`<h1>` once per route, followed sequentially by `<h2>` and `<h3>` without skipping levels).

---

## 3. Complete Keyboard Navigation Map

| Shortcut / Key | Target Component | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift + Tab` | Global | Moves predictably across skip link, topbar actions, prompt deck inputs, and storyboard controls |
| `⌘ K` / `Ctrl + K` | `<CommandPalette />` | Opens global command palette and moves focus immediately into the search input |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` | Cycles through filtered studio actions and models with `aria-activedescendant` tracking |
| `Enter` | `<CommandPalette />` | Executes highlighted command, announces result, and restores focus to trigger |
| `Escape` (Stage 1 -> 2) | `<CommandPalette />` & Filters | First `Escape` clears non-empty search query; second `Escape` closes the dialog and restores opener focus |
| `Space` | `<StoryboardTimelineRail />` | Toggles storyboard playback (`Play` / `Pause`) when focus is inside the timeline rail |
| `ArrowLeft` / `ArrowRight` | `<StoryboardTimelineRail />` | Steps playhead backward/forward across clips or frames (`Shift + Arrow` jumps by clip) |
| `Home` / `End` | `<StoryboardTimelineRail />` | Jumps playhead immediately to first (`00:00:00`) or final frame of the sequence |

---

## 4. Focus Rings, Live Regions & Touch Targets

- **Focus Indicators**: `tokens.css` enforces `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#818cf8` dark / `#4f46e5` light). Never strip outlines with `outline-none` unless a matching `focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]` replacement is present.
- **Live Render Announcements**: Render queue completions, seed shuffles, and failure banners announce cleanly via `role="status"` (`aria-live="polite"`) or `role="alert"` (`aria-live="assertive"` for failed GPU jobs).
- **Minimum Target Size**: All buttons, glass pills, aspect chips, and timeline clip handles meet WCAG 2.2 Target Size (`>= 24×24px` desktop, `>= 40px` touch height on mobile viewports).

---

## 5. Forced Colors & Reduced Motion

- **`@media (forced-colors: active)`**: `tokens.css` remaps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight`, ensuring translucent glass decks retain crisp visible frames in Windows High Contrast mode.
- **`@media (prefers-reduced-motion: reduce)`**: Stops all 5 cinema `@keyframes` (`apShutterReveal`, `apScrubGlide`, `apPillGlow`, `apRenderSweep`, `apSkeletonPulse`), disables hover lifts, and renders `<ScrollReveal />` immediately at `opacity: 1`.
