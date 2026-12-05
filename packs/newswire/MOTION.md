# MOTION.md — Newswire Broadcast & Editorial Motion System (v2.2.0)

Motion in Newswire follows **broadcast wire discipline**: brisk, legible, compositor-only transitions that signal live updates without distracting readers scanning dense headlines.

---

## 1. Motion Philosophy & Named Profile

`motionProfile`: `["live-dot-beacon", "headline-row-fade", "ticker-smooth-glide", "section-rule-draw", "reader-drawer-slide"]`

- **Compositor-Only**: Every animation runs exclusively on `transform` and `opacity`. Never animate `height`, `width`, `top`, `left`, or `filter: blur()`.
- **Immediate First-Fold Legibility**: Above-the-fold breaking leads and the hero telemetry card render immediately visible on mount (`opacity: 1`). Never hide the lead headline behind a delayed scroll observer.
- **Offscreen Conservation**: Ambient animations (the live crimson beacon and horizontal breaking ticker) pause automatically via `IntersectionObserver` when scrolled outside the viewport (`[data-offscreen="true"]`).

---

## 2. Easing Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--ease-wire` | `cubic-bezier(0.16, 1, 0.3, 1)` | Crisp exponential deceleration for headline entries, section rules, and modal opens |
| `--ease-press` | `cubic-bezier(0.2, 0, 0, 1)` | Fast tactile hover, tab switches, and bookmark toggles |
| `--ease-drawer` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth slide-over article reader and correspondent dossier drawers |
| `--duration-fast` | `140ms` | Pill hovers, desk chip toggles, save bookmark feedback |
| `--duration-base` | `260ms` | Headline row reveals, dropdown menus, reader drawer slide-in |
| `--duration-slow` | `420ms` | Top editorial rule draw (`nwRuleDraw`) and telemetry bar calibration |

---

## 3. Keyframe Choreography

| Keyframe | Class | Duration | Behavior |
| :--- | :--- | :--- | :--- |
| `nwLiveBeacon` | `.nw-live-dot` | `1600ms` infinite | Gentle opacity (`1 -> 0.35 -> 1`) and scale (`1 -> 0.84 -> 1`) broadcast pulse on active LIVE dots |
| `nwHeadlineFade` | `.nw-headline-enter` | `260ms` once | Vertical `8px -> 0` compositor entry with `0 -> 1` opacity for newly filtered wire dispatches |
| `nwTickerGlide` | `.nw-ticker-track` | `34s` linear infinite | Seamless `-50%` horizontal breaking-wire marquee (pauses on hover, focus-within, and offscreen) |
| `nwRuleDraw` | `.nw-rule-animate` | `420ms` once | Left-to-right `scaleX(0 -> 1)` ink rule sweep crowning newly opened broadsheet bands |
| `nwDrawerSlide` | `.nw-drawer-enter` | `260ms` once | Crisp `24px -> 0` horizontal slide + fade for the slide-over article reader and command palette |

---

## 4. Stagger Matrix

| Surface | Step Delay (`--nw-delay`) | Cap | Rationale |
| :--- | :--- | :--- | :--- |
| Broadsheet Secondary Stack | `45ms` per story | `180ms` | Keeps front-page columns scannable within half a second |
| Live Wire Feed Rows | `35ms` per dispatch | `210ms` | Emphasizes reverse-chronological broadcast cadence |
| Most Read Index (`01`–`05`) | `40ms` per row | `200ms` | Sequential visual scan without lagging below the fold |

---

## 5. Reduced Motion, Offscreen Pause & No-JS Fallback

1. **`prefers-reduced-motion: reduce`**: Disables all keyframe animations (`nwLiveBeacon`, `nwTickerGlide`, `nwHeadlineFade`, `nwRuleDraw`, `nwDrawerSlide`) and transitions. The breaking ticker switches to a static readable flex wrap or clipped headline row; LIVE dots remain solid high-contrast crimson circles.
2. **Offscreen Pause**: Attach an `IntersectionObserver` to the breaking wire strip and telemetry hero card that toggles `data-offscreen="true"` when `entry.isIntersecting === false`, triggering `animation-play-state: paused`.
3. **No-JS & Progressive Safety**: `.nw-reveal` stays `opacity: 1` unless `.js-ready` is applied on hydration, and `@media (scripting: none)` guarantees every element remains visible if JavaScript or `IntersectionObserver` is unavailable.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Newswire — Global News** motion profiles: `live-dot-beacon`, `headline-row-fade`, `ticker-smooth-glide`, `section-rule-draw`, `reader-drawer-slide`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 260ms;
  --duration-slow: 420ms;
  --ease-wire: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-press: cubic-bezier(0.2, 0, 0, 1);
  --ease-drawer: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out: var(--ease-wire);
}

@keyframes nwLiveBeacon {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.35;
    transform: scale(0.84);
  }
}

@keyframes nwHeadlineFade {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .nw-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--nw-delay, 0ms);
}

html.js-ready .nw-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .nw-live-dot,
[data-offscreen="true"] .nw-ticker-track {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .nw-live-dot,
  .nw-headline-enter,
  .nw-ticker-track,
  .nw-rule-animate,
  .nw-drawer-enter,
  .js-ready .nw-reveal,
  .nw-reveal {
    opacity: 1;
    transform: none;
    animation: none;
    transition: none;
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
      style={{ "--nw-delay": `${delayMs}ms` } as CSSProperties}
      className={`nw-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
