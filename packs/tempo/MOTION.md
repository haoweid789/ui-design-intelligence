# MOTION.md — Tempo — Audio Studio Motion System (v2.2.0)

## 1. Motion Philosophy: Acoustic Precision, Zero Floaty Bloat

Tempo's motion mirrors physical studio consoles—crisp fader throws, springy transport buttons, rhythmic equalizer meters, and calm section settles. Every CSS animation runs exclusively on GPU-composited properties (`transform`, `opacity`), and `<canvas>` frequency rendering automatically pauses offscreen and freezes into static acoustic bars when reduced motion is preferred.

---

## 2. Easing Curves & Duration Matrix

| Token | Curve / Value | Acoustic Metaphor | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Motorized studio fader settle | Cover card hover lift, scroll reveals, panel arrivals |
| `--ease-spring` | `cubic-bezier(0.34, 1.36, 0.64, 1)` | Tactile hardware play switch | Circular `.tm-play-orb` press/hover, favorite heart pop |
| `--ease-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` | Fast console drawer glide | Command palette (`⌘K`), queue row entrance, mobile drawer |
| `--ease-snap` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Peak-hold meter response | Equalizer bar pulse, row hover highlights, mute toggle |
| `--duration-fast` | `140ms` | Instant switch feedback | Queue hover, mute toggle, play orb hover/active |
| `--duration-base` | `220ms` | Transport action settle | Cover card lift, command palette entrance, queue glide |
| `--duration-slow` | `420ms` | Listening-room scene reveal | Below-the-fold `<ScrollReveal />` sections |

---

## 3. Registered Motion Profiles (`meta.json` `motionProfile`)

Every kit preview and production app using `tempo` wires these 5 motion primitives:

| Motion Profile Slug | Keyframe / Mechanism | Duration & Curve | Visual Behavior |
| :--- | :--- | :--- | :--- |
| `equalizer-bar-pulse` | `@keyframes tmEqPulse` + `<AudioWaveformCanvas>` | `920ms` `--ease-snap` (staggered `0ms` / `180ms` / `340ms`) | 3-bar active track equalizer scales along `scaleY(0.28 -> 0.96 -> 0.54)` from `bottom center`; `<canvas>` renders 40–64 smooth harmonic frequency bars at 60fps while playing. |
| `cover-art-lift` | `.tm-cover-card:hover` + `@keyframes tmCoverLift` | `220ms` / `420ms` `--ease-out` | Cover cards rise `translate3d(0, -3px, 0)` with deck hover lightening (`#18181c` → `#24242b`) and play orb elevation. |
| `play-orb-spring` | `.tm-play-orb` + `@keyframes tmPlayOrbSpring` | `140ms`–`220ms` `--ease-spring` | Circular emerald play orb overshoots gently (`scale(1.06)` hover, `scale(0.95)` press, `0.88 -> 1.08 -> 1` state swap). |
| `queue-row-glide` | `.tm-queue-row` + `@keyframes tmQueueGlide` | `140ms`–`220ms` `--ease-expo` | Filtered queue items glide in horizontally `translate3d(-8px, 0, 0) -> 0` with `30ms` stagger capped at `180ms`. |
| `transport-progress-flow` | `@keyframes tmTransportFlow` + scrubber update | `2200ms` `cubic-bezier(0.4, 0, 0.6, 1)` | Subtle emerald sheen glides across active stem-rendering or live-streaming transport progress tracks. |

---

## 4. Stagger Cadence & Choreography Rules

- **Album Deck Grids**: Stagger `<ScrollReveal delayMs={idx * 55}>` across columns, capping total stagger delay at `220ms` so the final card finishes settling within `640ms`.
- **Track Queue Filtering**: Apply `30ms` per-row stagger only on initial section mount; live keystroke filtering updates rows instantaneously (`0ms` delay) so typing never feels sluggish.
- **Horizontal Scroll Tracks**: Always wrap the outer `overflow-x-auto` track container in `<ScrollReveal />` rather than individual horizontally clipped cards, preventing off-axis cards from remaining hidden.

---

## 5. Mandatory Offscreen Pause, Reduced Motion & No-JS Policies

1. **Offscreen Pause (`IntersectionObserver`)**:
   - `<AudioWaveformCanvas />` maintains an `IntersectionObserver` (`threshold: 0.05`) on its `<canvas>`. Whenever `entry.isIntersecting === false` OR `document.hidden === true`, the `requestAnimationFrame` loop cancels immediately and resumes only when visible and playing.
   - CSS ambient containers toggle `data-offscreen="true"` when outside the viewport so `tokens.css` sets `animation-play-state: paused !important` on `.tm-eq-bar`, `.tm-transport-sheen::after`, and `.tm-skeleton`.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - `tokens.css` removes all `animation`, `transition`, and `transform` offsets and locks `.tm-reveal` to `opacity: 1`.
   - `<AudioWaveformCanvas />` detects `window.matchMedia("(prefers-reduced-motion: reduce)")` (listening for live changes) and paints a deterministic, high-craft static bar spectrum representing the active stem's acoustic signature—zero loop frames, zero blank canvas.
3. **No-JS & Hydration Safety**:
   - `.tm-reveal` starts completely visible (`opacity: 1`) in raw HTML/CSS. Only after client JS appends `html.js-ready` does progressive hiding activate, and `@media (scripting: none)` explicitly enforces `opacity: 1; transform: none;`.
   - `<ScrollReveal />` checks `el.getBoundingClientRect().top < window.innerHeight - 24` synchronously on mount so above-the-fold hero content never flashes invisible.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Tempo — Audio Studio** motion profiles: `equalizer-bar-pulse`, `cover-art-lift`, `play-orb-spring`, `queue-row-glide`, `transport-progress-flow`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 420ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.36, 0.64, 1);
  --ease-expo: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snap: cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes tmEqPulse {
  0%, 100% {
    transform: scaleY(0.28);
  }
  45% {
    transform: scaleY(0.96);
  }
  70% {
    transform: scaleY(0.54);
  }
}

@keyframes tmCoverLift {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

html.js-ready .tm-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--tm-delay, 0ms);
}

html.js-ready .tm-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .tm-eq-bar,
[data-offscreen="true"] .tm-transport-sheen::after,
[data-offscreen="true"] .tm-skeleton,
.tm-eq-bar[data-offscreen="true"],
.tm-skeleton[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .tm-reveal,
  html.js-ready .tm-reveal.is-in,
  .tm-reveal,
  .tm-reveal.is-in,
  .tm-cover-card,
  .tm-play-orb,
  .tm-pill-btn,
  .tm-queue-row,
  .tm-eq-bar,
  .tm-cover-enter,
  .tm-orb-pop,
  .tm-queue-enter,
  .tm-transport-sheen::after,
  .tm-skeleton {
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
      style={{ "--tm-delay": `${delayMs}ms` } as CSSProperties}
      className={`tm-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
