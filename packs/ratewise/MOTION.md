# Ratewise — Finance Compare Motion Specification (`MOTION.md`)

## 1. Kinetic Character

Ratewise's motion language is **analytical, steady, and editorial**: rows settle decisively when re-sorted, yield comparison bars glide smoothly as deposit sliders move, and mint panels reveal without theatrical bounce. Every keyframe runs exclusively on GPU-composited properties (`transform`, `opacity`).

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Category tab switches, compare checkboxes, 4px button presses |
| `--duration-base` | `220ms` | Comparison row ranking settle, yield bar glide, top-pick badge pop |
| `--duration-slow` | `360ms` | Mint section band fade, rate brief calculator drawer entrance |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Decelerated settle for ranked comparison rows |
| `--ease-decel` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Calm editorial reveal for mint panels and disclosures |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Immediate slider-linked bar rescale and filter snaps |
| `--ease-spring` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | Restrained pop when a new Top Pick ribbon assigns |

---

## 3. Registered Motion Profiles (5 Kit Primitives + Skeleton)

| Profile ID | CSS Class / Keyframe | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- |
| `rank-row-settle` | `.rw-rank-settle` / `rwRankRowSettle` | `210ms var(--ease-out)` | Crisp `8px` vertical settle when sorting or filtering comparison matrix rows (`40ms` stagger capped at `200ms`). |
| `slider-bar-glide` | `.rw-bar-glide` / `rwSliderBarGlide` | `240ms var(--ease-snappy)` | Left-anchored `scaleX` glide updating Top Pick vs National Average benchmark bars when deposit/term sliders move. |
| `mint-wash-fade` | `.rw-mint-fade` / `rwMintWashFade` | `320ms var(--ease-decel)` | Gentle `10px` editorial fade for mint-wash panels, drawers, and the `⌘K` rate lookup modal. |
| `badge-pick-pop` | `.rw-badge-pop` / `rwBadgePickPop` | `190ms var(--ease-spring)` | Crisp `0.92 → 1` scale pop highlighting the top-ranked institution ribbon after recalculation. |
| `filter-tab-snap` | `.rw-tab-snap` / `rwFilterTabSnap` | `170ms var(--ease-snappy)` | Instant subtle settle when switching between Savings, CDs, Mortgages, and Rewards tabs. |
| `skeleton-pulse` | `.rw-skeleton` / `rwSkeletonPulse` | `1.5s ease-in-out infinite` | Opacity-only (`0.45 ↔ 0.9`) pulse for rate-feed loading rows and live update dots (`.rw-live-dot`). |

---

## 4. Offscreen Pause, No-JS Safety & Reduced Motion

1. **Offscreen Pause**: Ambient rate-feed pulse dots and chart sweep indicators sit inside an `IntersectionObserver`-managed stage setting `data-offscreen="true"` when out of view, halting animations via `animation-play-state: paused !important;`.
2. **Immediate Above-the-Fold Visibility**: `<ScrollReveal />` inspects `getBoundingClientRect()` on mount so the hero banner and comparison header render visibly without waiting for scroll events.
3. **No-JS & Reduced Motion**: `tokens.css` preserves full opacity under `@media (scripting: none)` and disables all transitions and animations cleanly inside `@media (prefers-reduced-motion: reduce)`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Ratewise — Finance Compare** motion profiles: `rank-row-settle`, `slider-bar-glide`, `mint-wash-fade`, `badge-pick-pop`, `filter-tab-snap`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 360ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-decel: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.42, 0.64, 1);
}

@keyframes rwRankRowSettle {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes rwSliderBarGlide {
  from {
    opacity: 0.55;
    transform: scaleX(0.2);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

html.js-ready .rw-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--rw-delay, 0ms);
}

html.js-ready .rw-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .rw-skeleton,
[data-offscreen="true"] .rw-live-dot,
.rw-skeleton[data-offscreen="true"],
.rw-live-dot[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .rw-reveal,
  html.js-ready .rw-reveal.is-in,
  .rw-reveal,
  .rw-reveal.is-in,
  .rw-btn-primary,
  .rw-btn-outline,
  .rw-rank-settle,
  .rw-bar-glide,
  .rw-mint-fade,
  .rw-badge-pop,
  .rw-tab-snap,
  .rw-skeleton,
  .rw-live-dot {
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
      style={{ "--rw-delay": `${delayMs}ms` } as CSSProperties}
      className={`rw-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
