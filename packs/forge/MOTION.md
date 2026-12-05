# MOTION.md — Forge — AI Code IDE Motion System (v2.2.0)

## 1. Motion Philosophy: Mechanical Keystroke Crispness

An IDE must feel instantaneous under a developer's fingers. Forge's motion language draws from mechanical switches, rapid terminal output, and crisp diff selection—short durations (`140ms`–`260ms`), exponential deceleration curves without bouncy overshoot, and strict GPU-composited properties (`transform`, `opacity`) so 60fps scrolling over 1,000-line diffs never drops a frame.

---

## 2. Easing Curves & Duration Matrix

| Token | Curve / Value | Tactile Metaphor | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Precision detent settle | Diff hunk highlight entrance, scroll reveals, split expansion |
| `--ease-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Instantaneous terminal flush | `⌘K` command palette open, new terminal block append |
| `--ease-glide` | `cubic-bezier(0.25, 1, 0.5, 1)` | Smooth rail slide | Active editor tab amber indicator glide, button active press |
| `--ease-snap` | `cubic-bezier(0.4, 0, 0.2, 1)` | Mechanical keycap feedback | File tree row hover, hunk accept/reject state toggle |
| `--duration-fast` | `140ms` | Keystroke response | Hover tints, tab focus swaps, diff accept/reject buttons |
| `--duration-base` | `220ms` | Pane transition | Terminal block append, mobile explorer drawer settle |
| `--duration-slow` | `400ms` | Editorial section entrance | Below-the-fold marketing `<ScrollReveal />` bands |

---

## 3. Registered Motion Profiles (`meta.json` `motionProfile`)

Every kit preview and production app implementing `forge` wires these 5 motion primitives:

| Motion Profile Slug | Keyframe / CSS Hook | Duration & Curve | Visual Behavior |
| :--- | :--- | :--- | :--- |
| `diff-hunk-highlight` | `@keyframes fgDiffHunkHighlight` (`.fg-diff-hunk-enter`) | `260ms` `--ease-out` | Newly focused or toggled patch diff hunks settle cleanly along `translate3d(-4px, 0, 0) -> 0` and `opacity: 0.55 -> 1`, drawing the reviewer's eye without shifting line numbers. |
| `terminal-block-append` | `@keyframes fgTerminalBlockAppend` (`.fg-terminal-block-enter`) | `220ms` `--ease-expo` | Appended terminal command blocks glide upward `translate3d(0, 8px, 0) -> 0` and fade in smoothly as stdout completes. |
| `tab-indicator-glide` | `@keyframes fgTabIndicatorGlide` (`.fg-tab[data-active="true"]::after`) | `180ms` `--ease-glide` | The `2px` warm amber bottom rule beneath the active editor tab expands along `scaleX(0.35 -> 1)` from `left center`. |
| `agent-cursor-blink` | `@keyframes fgAgentCaretBlink` (`.fg-agent-caret`) | `1060ms` `steps(1, end)` infinite | Crisp vertical amber agent prompt caret alternates `opacity: 1` / `0` with zero soft fade blur; pauses offscreen and locks solid under reduced motion. |
| `palette-crisp-open` | `@keyframes fgPaletteCrispOpen` (`.fg-palette-open`) | `160ms` `--ease-expo` | `⌘K` command palette snaps cleanly into place from `translate3d(0, -6px, 0) scale(0.98)` to `scale(1)` with immediate input focus. |

---

## 4. Stagger Matrix & Choreography Rules

- **Marketing Showcase Grids**: Apply `<ScrollReveal delayMs={idx * 50}>` across bento/feature cards, capping cumulative stagger at `200ms` so the final card settles within `600ms`.
- **Interactive Diff & Terminal Lists**: Apply `0ms` stagger on live filtering, tab switching, hunk accept/reject, and command submission—developer workflows must never feel artificially throttled.
- **Horizontal Tab / Code Overflow Tracks**: Wrap the outer container in `<ScrollReveal />` rather than individual horizontally clipped panes so no element remains stuck invisible.

---

## 5. Reduced Motion, Offscreen Pause & No-JS Safety

1. **`prefers-reduced-motion: reduce`**:
   - `tokens.css` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` on `.fg-reveal`, `.fg-diff-hunk-enter`, `.fg-terminal-block-enter`, `.fg-tab[data-active="true"]::after`, `.fg-agent-caret`, `.fg-palette-open`, and `.fg-skeleton`.
   - The blinking agent caret (`.fg-agent-caret`) freezes to a steady solid amber bar (`opacity: 1`) so prompt focus remains unmistakable without flashing.
2. **Offscreen Ambient Pause (`IntersectionObserver`)**:
   - `<BlockTerminalPanel />` observes visibility of its container and sets `data-offscreen="true"` when outside the viewport (`!entry.isIntersecting`) or when `document.hidden === true`.
   - `tokens.css` pauses all infinite ambient loops inside `[data-offscreen="true"]` via `animation-play-state: paused !important`, ensuring zero background GPU wakeups.
3. **No-JS & Hydration Visibility**:
   - `.fg-reveal` renders at full `opacity: 1` without JavaScript. Progressive reveal hiding activates only under `html.js-ready` and is bypassed by `@media (scripting: none)`.
   - `<ScrollReveal />` performs an immediate mount check (`rect.top < window.innerHeight - 24`) and falls back to visible if `IntersectionObserver` is unavailable.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Forge — AI Code IDE** motion profiles: `diff-hunk-highlight`, `terminal-block-append`, `tab-indicator-glide`, `agent-cursor-blink`, `palette-crisp-open`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-glide: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-snap: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes fgDiffHunkHighlight {
  0% {
    opacity: 0.55;
    transform: translate3d(-4px, 0, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes fgTerminalBlockAppend {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .fg-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--fg-delay, 0ms);
}

html.js-ready .fg-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .fg-agent-caret,
[data-offscreen="true"] .fg-skeleton,
.fg-agent-caret[data-offscreen="true"],
.fg-skeleton[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .fg-reveal,
  html.js-ready .fg-reveal.is-in,
  .fg-reveal,
  .fg-reveal.is-in,
  .fg-btn-primary,
  .fg-btn-secondary,
  .fg-tab,
  .fg-tab[data-active="true"]::after,
  .fg-diff-hunk-enter,
  .fg-terminal-block-enter,
  .fg-agent-caret,
  .fg-palette-open,
  .fg-skeleton {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
    animation: none !important;
  }
}
```

### B. Progressive `ScrollReveal` & Offscreen Pause (`IntersectionObserver`)

```tsx
"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function ScrollReveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // Reveal immediately if already inside or above the initial viewport
    if (el.getBoundingClientRect().top < window.innerHeight - 24) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--fg-delay": `${delayMs}ms` } as CSSProperties}
      className={`fg-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
```

```tsx
// Toggle data-offscreen="true" on ambient containers to pause repeating keyframes offscreen
useEffect(() => {
  const el = ambientRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```
