# MOTION.md — Prism — Product Analytics Motion Choreography (v2.2.0)

## 1. Motion Philosophy

Analytical motion communicates **computation completing and telemetry updating**—never theatrical bounce or sluggish blur fades. Every Prism transition is compositor-only (`transform` and `opacity`), arrives quickly (`120ms–420ms`), and settles on crisp exponential or cubic deceleration curves empirically distilled for data-dense studio chrome.

---

## 2. Easing Curves & Duration Tokens

| Token | Value | Character | Primary Surfaces |
| :--- | :--- | :--- | :--- |
| `--ease-expo` (`--ease-out`) | `cubic-bezier(0.19, 1, 0.22, 1)` | Fast launch, long calm settle | Conversion funnel bar growth (`prFunnelBarGrow`), section scroll reveals (`prFadeRise`) |
| `--ease-snap` | `cubic-bezier(0.22, 0.61, 0.36, 1)` | Decisive analytical snap | Filter chip toggles (`prFilterChipSnap`), metric card hover lift, live event row flash (`prEventRowFlash`) |
| `--ease-glide` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Even cubic deceleration | Cohort heatmap cell cascades (`prCohortCellCascade`), mobile nav drawer transitions, live pulse dots |
| `--ease-in-soft` | `cubic-bezier(0.12, 0, 0.39, 0)` | Clean acceleration exit | Dismissed popovers, closed filter chips, command palette exit |

| Duration Token | Value | Usage |
| :--- | :--- | :--- |
| `--duration-instant` | `120ms` | Button active press (`scale(0.985)`), tooltip hide |
| `--duration-fast` | `160ms` | Filter chip snap, tab color shift, border focus transition |
| `--duration-base` | `260ms` | Cohort cell cascade, live event row arrival, metric card lift |
| `--duration-slow` | `420ms` | Funnel step bar horizontal grow, `<ScrollReveal />` viewport entry |

---

## 3. Signature Motion Profile (`motionProfile`)

All 5 signature Prism behaviors map directly to CSS classes and keyframes in `tokens.css` and `tokens/tailwind.css`:

1. **`funnel-bar-grow` (`.pr-funnel-bar` / `@keyframes prFunnelBarGrow`)**
   - **Physics**: `transform-origin: left center`, `scaleX(0.06)` + `opacity: 0.4` → `scaleX(1)` + `opacity: 1` over `420ms var(--ease-expo)`.
   - **Stagger**: `55ms` per funnel step (`--pr-delay: calc(stepIndex * 55ms)`), capped at `275ms` for 6+ steps so deep funnels never lag.
   - **Trigger**: Runs on mount and re-triggers cleanly via keyed wrapper when the analyst switches date range or comparison segment.
2. **`cohort-cell-cascade` (`.pr-cohort-cell` / `@keyframes prCohortCellCascade`)**
   - **Physics**: `scale(0.92)` + `opacity: 0` → `scale(1)` + `opacity: 1` over `260ms var(--ease-glide)`.
   - **Stagger**: Diagonal wave delay `(rowIndex * 28ms + colIndex * 18ms)`, capped at `240ms`, giving retention matrices an orderly sheet-fill cadence without delaying legibility.
3. **`metric-card-lift` (`.pr-metric-card`)**
   - **Physics**: Hover translates `translate3d(0, -2px, 0)`, strengthens border to `--pr-hairline-strong`, and steps shadow from `--pr-shadow-card` to `--pr-shadow-elevated` in `260ms var(--ease-snap)`.
4. **`event-row-flash` (`.pr-event-flash` / `@keyframes prEventRowFlash`)**
   - **Physics**: Newly ingested telemetry rows slide `translate3d(-6px, 0, 0)` → `translate3d(0, 0, 0)` with `opacity: 0.45 → 1` over `260ms var(--ease-snap)`.
   - **Rate-Limit Rule**: In high-throughput live streams, batch incoming events to at most 1 visual flush per `600ms` and provide a visible Pause/Resume toggle.
5. **`filter-chip-snap` (`.pr-chip-snap` / `@keyframes prFilterChipSnap`)**
   - **Physics**: Selecting a segment chip or timeframe pill pulses `scale(0.95) → scale(1.03) → scale(1)` over `160ms var(--ease-snap)` while swapping fill to `--primary` or `--accent-wash`.

---

## 4. Scroll Reveal, Offscreen Pausing & Progressive Enhancement

### No-JS Visibility Policy
- `tokens.css` gates hidden initial states behind `html.js-ready .pr-reveal`.
- If JavaScript has not hydrated, fails, or `@media (scripting: none)` is active, every `.pr-reveal` block renders immediately at `opacity: 1; transform: none;`.
- `<ScrollReveal />` (`templates/ScrollReveal.tsx`) adds `js-ready` on mount, immediately reveals elements already within `window.innerHeight - 24`, observes below-fold nodes with `IntersectionObserver`, attaches a passive scroll fallback, and disconnects after triggering once.
- **Horizontal Track Rule**: Never wrap individual horizontally scrolling cards inside `<ScrollReveal />`; wrap the outer scroll container so off-right cards never stall at `opacity: 0`.

### Offscreen Ambient Pausing
- Any container running ambient pulses (such as `.pr-live-dot` on a live telemetry badge) MUST attach an `IntersectionObserver` that toggles `data-offscreen="true"` when outside the viewport.
- `tokens.css` globally pauses all descendant animations inside `[data-offscreen="true"]` (`animation-play-state: paused !important`) so background tabs and scrolled-away dashboards consume zero GPU frames.

---

## 5. `prefers-reduced-motion` Policy

Under `@media (prefers-reduced-motion: reduce)`:
- All keyframe animations (`.pr-funnel-bar`, `.pr-cohort-cell`, `.pr-event-flash`, `.pr-chip-snap`, `.pr-fade-rise`, `.pr-live-dot`) disable immediately (`animation: none !important`).
- All `.pr-reveal` wrappers snap to `opacity: 1 !important; transform: none !important; transition: none !important;`.
- Hover card lifts (`.pr-metric-card`) remove vertical translation while retaining crisp border-color focus feedback.
- `<ScrollReveal />` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately commits `visible = true`.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Prism — Product Analytics** motion profiles: `funnel-bar-grow`, `cohort-cell-cascade`, `metric-card-lift`, `event-row-flash`, `filter-chip-snap`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-instant: 120ms;
  --duration-fast: 160ms;
  --duration-base: 260ms;
  --duration-slow: 420ms;
  --ease-snap: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ease-expo: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-glide: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-in-soft: cubic-bezier(0.12, 0, 0.39, 0);
  --ease-out: var(--ease-expo);
}

@keyframes prFunnelBarGrow {
  from {
    opacity: 0.4;
    transform: scaleX(0.06);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

@keyframes prCohortCellCascade {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

html.js-ready .pr-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--pr-delay, 0ms);
}

html.js-ready .pr-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .pr-reveal,
  html.js-ready .pr-reveal.is-in,
  .pr-reveal,
  .pr-reveal.is-in,
  .pr-metric-card,
  .pr-btn-primary,
  .pr-filter-chip,
  .pr-funnel-bar,
  .pr-cohort-cell,
  .pr-event-flash,
  .pr-chip-snap,
  .pr-fade-rise,
  .pr-live-dot {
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
      style={{ "--pr-delay": `${delayMs}ms` } as CSSProperties}
      className={`pr-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
