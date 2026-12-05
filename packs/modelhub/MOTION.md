# MOTION.md — Modelhub — Open ML Registry Motion System (v2.2.0)

## 1. Motion Philosophy: Crisp Registry Precision

An open-weight ML hub feels like a fast local CLI coupled to a live index. Modelhub eliminates slow marketing fades and bouncy springs in favor of empirically calibrated deceleration (`cubic-bezier(0.2, 0, 0, 1)` and `cubic-bezier(0.4, 0, 0.2, 1)`), short `140ms`–`220ms` interaction responses, and strictly GPU-composited properties (`transform`, `opacity`) so filtering 100+ model rows and streaming live inference tokens remains locked at 60fps.

---

## 2. Easing Curves & Duration Matrix

| Token | Curve / Value | Tactile Metaphor | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp index settle | Repo row entrance, tab rail glide, terminal pull confirmation |
| `--ease-snap` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instantaneous switch | Filter chip toggles, hover borders, jet action pill press |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Precision counter detent | Token counter tick updates, below-the-fold scroll reveals |
| `--ease-crisp` | `cubic-bezier(0.16, 1, 0.3, 1)` | Rapid overlay launch | `⌘K` command palette opening, taxonomy badge snap-in |
| `--duration-fast` | `140ms` | Click / keystroke response | Hover tints, like toggle, chip activation, copy icon swap |
| `--duration-base` | `220ms` | Structural settle | Terminal pull fade, mobile filter drawer slide, tab underline |
| `--duration-slow` | `360ms` | Editorial reveal | Progressive `<ScrollReveal />` bands on landing & pricing pages |

---

## 3. Registered Motion Profiles (`meta.json` `motionProfile`)

Every kit preview and production app built with `modelhub` implements these 5 motion primitives:

| Motion Profile Slug | Keyframe / CSS Hook | Duration & Curve | Visual Behavior |
| :--- | :--- | :--- | :--- |
| `repo-row-highlight` | `@keyframes mhRepoRowHighlight` (`.mh-repo-row-enter`) | `200ms` `--ease-standard` | Newly filtered or highlighted repository rows settle horizontally `translate3d(-4px, 0, 0) -> 0` with `opacity: 0.65 -> 1`, preserving vertical row geometry. |
| `token-counter-tick` | `@keyframes mhTokenCounterTick` (`.mh-counter-tick`) | `160ms` `--ease-out` | Updated download totals, like counts, and live `tok/s` inference counters tick upward `translate3d(0, 4px, 0) -> 0` and `opacity: 0.5 -> 1` on state mutation. |
| `tab-rail-slide` | `@keyframes mhTabRailSlide` (`.mh-tab[data-active="true"]::after`) | `180ms` `--ease-standard` | The `2px` warm amber bottom underline beneath active hub tabs (`Models`, `Datasets`, `CLI`, `cURL`, `JSON`) sweeps cleanly along `scaleX(0.32 -> 1)` from `left center`. |
| `badge-snap-in` | `@keyframes mhBadgeSnapIn` (`.mh-badge-snap`) | `150ms` `--ease-crisp` | Active filter pills, quantization tags, and `⌘K` palette cards snap briskly into place via `translate3d(0, -4px, 0) scale(0.96) -> scale(1)`. |
| `terminal-pull-fade` | `@keyframes mhTerminalPullFade` (`.mh-terminal-fade`) | `220ms` `--ease-standard` | CLI pull command updates, copy confirmations, and newly emitted inference output lines glide in softly along `translate3d(0, 6px, 0) -> 0` and `opacity: 0 -> 1`. |

---

## 4. Stagger Matrix & Choreography Rules

- **Landing & Compute Grids**: Apply `<ScrollReveal delayMs={idx * 45}>` across feature cards and pricing columns, capping cumulative delay at `180ms` so every band resolves within `540ms`.
- **Interactive Catalog Filtering & Inference**: Apply `0ms` stagger on search keystrokes, task filter toggles, sort switches, and streaming token updates so power users never wait on decorative choreography.
- **Horizontal Scroll Tracks**: Always wrap the outer overflow container in `<ScrollReveal />` — never individual horizontally scrolled cards — so off-edge elements never remain invisible.

---

## 5. Reduced Motion, Offscreen Pause & No-JS Safety

1. **`@media (prefers-reduced-motion: reduce)`**:
   - `tokens.css` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across `.mh-reveal`, `.mh-repo-row-enter`, `.mh-counter-tick`, `.mh-tab[data-active="true"]::after`, `.mh-badge-snap`, `.mh-terminal-fade`, `.mh-skeleton`, and `.mh-stream-pulse`.
   - Interactive inference streaming updates output directly without jitter or flashing indicators.
2. **Offscreen Ambient Pause (`IntersectionObserver`)**:
   - `<InferenceSandboxPanel />` attaches an `IntersectionObserver` and `visibilitychange` listener that stamps `data-offscreen="true"` on the panel whenever it scrolls out of view or the tab loses visibility.
   - `tokens.css` applies `animation-play-state: paused !important` to `[data-offscreen="true"] .mh-stream-pulse` and `[data-offscreen="true"] .mh-skeleton`, preventing idle background repaints.
3. **No-JS & Hydration Visibility**:
   - `.mh-reveal` defaults to `opacity: 1` when JavaScript is unavailable. Progressive hiding activates strictly under `html.js-ready` and is bypassed automatically under `@media (scripting: none)`.
   - `<ScrollReveal />` verifies above-the-fold elements immediately on mount (`rect.top < window.innerHeight - 24`) and reveals unconditionally if `IntersectionObserver` is unsupported.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Modelhub — Open ML Registry** motion profiles: `repo-row-highlight`, `token-counter-tick`, `tab-rail-slide`, `badge-snap-in`, `terminal-pull-fade`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 360ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-snap: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-crisp: cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes mhRepoRowHighlight {
  from {
    opacity: 0.65;
    transform: translate3d(-4px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes mhTokenCounterTick {
  0% {
    opacity: 0.5;
    transform: translate3d(0, 4px, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .mh-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--mh-delay, 0ms);
}

html.js-ready .mh-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .mh-skeleton,
[data-offscreen="true"] .mh-stream-pulse,
.mh-skeleton[data-offscreen="true"],
.mh-stream-pulse[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .mh-reveal,
  html.js-ready .mh-reveal.is-in,
  .mh-reveal,
  .mh-reveal.is-in,
  .mh-btn-primary,
  .mh-btn-amber,
  .mh-btn-secondary,
  .mh-tab,
  .mh-tab[data-active="true"]::after,
  .mh-repo-row-enter,
  .mh-counter-tick,
  .mh-badge-snap,
  .mh-terminal-fade,
  .mh-skeleton,
  .mh-stream-pulse {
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
      style={{ "--mh-delay": `${delayMs}ms` } as CSSProperties}
      className={`mh-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
