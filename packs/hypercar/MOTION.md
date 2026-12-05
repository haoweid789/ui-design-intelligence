# MOTION.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. Motion Character: Heavy-Mass Architectural Precision

Motion in **Hypercar — Bespoke Cathedral** evokes machined carbon-titanium shutters and gallery stage lighting—measured, unhurried, and zero-bounce. Avoid playful springs or elastic overshoot; every transition decelerates cleanly into a rigid mechanical stop.

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Application |
| :--- | :--- | :--- |
| `--hc-ease-cathedral` | `cubic-bezier(0.16, 1, 0.3, 1)` | Monolith curtain rises, drawer entrances, hairline draws, aero curve traces |
| `--hc-ease-machined` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Button inversions, option detents, tab switches |
| `--hc-dur-fast` | `160ms` | Austere button inversion, focus ring snap, badge confirmation |
| `--hc-dur-base` | `320ms` | Select list reveal, provenance drawer slide, telemetry metric updates |
| `--hc-dur-slow` | `680ms` | Below-the-fold plinth reveals and SVG aerodynamic path tracing |

---

## 3. Named Motion Primitives (`motionProfile`)

1. **`monolith-curtain-rise`** (`hc-monolith-curtain-rise`): Vertical `18px` translation + opacity `0 -> 1` over `680ms` with `--hc-ease-cathedral`. Used on below-the-fold section plinths via `<ScrollReveal>` (`45ms`–`90ms` sibling stagger, capped at `270ms`).
2. **`gold-hairline-draw`** (`hc-gold-hairline-draw`): `scaleX(0 -> 1)` from `left center` over `520ms` illuminating chapter dividers and active header accents.
3. **`aero-curve-trace`** (`hc-aero-curve-trace`): `stroke-dashoffset: 620 -> 0` tracing wind-tunnel downforce curves when the aerodynamic card enters view or when the operator switches between `Vmax`, `Corsa`, and `Track` modes.
4. **`chassis-serial-reveal`** (`hc-chassis-serial-reveal`): Subtle tracking compression (`0.34em -> 0.18em`) on stamped chassis serial headers (`#VA-016`) over `420ms`.
5. **`cta-austere-invert`** (`hc-cta-austere-invert`): Crisp `160ms` surface/ink inversion on outline buttons without scaling or playful bounce.

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **Above-the-Fold Rule**: Hero headlines, primary photography, and primary CTAs render at `opacity: 1` immediately on initial paint—never hide LCP elements behind scroll observers.
- **No-JS Visibility**: `.hc-reveal` defaults to `opacity: 1; transform: none;`. Scroll hiding applies only when `document.documentElement.classList.contains("js-ready")`.
- **Offscreen Ambient Pause**: Attach an `IntersectionObserver` to any continuously pulsing telemetry marker or live SVG animation container and set `data-offscreen="true"` when `isIntersecting === false`. CSS halts playback via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, all durations collapse to `0.01ms`, reveal offsets flatten immediately to `opacity: 1; transform: none;`, and telemetry curves render statically in their final state.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Hypercar — Bespoke Cathedral** motion profiles: `monolith-curtain-rise`, `gold-hairline-draw`, `aero-curve-trace`, `chassis-serial-reveal`, `cta-austere-invert`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
@keyframes hc-monolith-curtain-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes hc-gold-hairline-draw {
  from {
    transform: scaleX(0);
    opacity: 0.4;
  }
  to {
    transform: scaleX(1);
    opacity: 1;
  }
}

html.js-ready .hc-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--reveal-delay, 0ms);
}

html.js-ready .hc-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] * {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .js-ready .hc-reveal,
  .js-ready .hc-reveal.is-in {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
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
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
      className={`hc-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
