# MOTION.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. Motion Character: Editorial Silk & Chronometer Precision

Motion in **Scuderia — Chiaroscuro Auto** pairs two deliberate tempos: measured gallery silk (`620ms`) for chapter reveals and dossier drawers, and crisp chronometer snaps (`150ms`) for telemetry ticks and era selectors. Zero spring overshoot; every movement settles cleanly into place.

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Application |
| :--- | :--- | :--- |
| `--sd-ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Chiaroscuro fades, crimson rule sweeps, archive plate rises, dossier drawer slides |
| `--sd-ease-tick` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Era tab switches, button inversions, metric bar updates |
| `--sd-dur-fast` | `150ms` | Button hover, badge feedback, tab detent |
| `--sd-dur-base` | `300ms` | Silk dossier drawer open, custom select reveal |
| `--sd-dur-slow` | `620ms` | Chapter fade, crimson chapter rule sweep, SVG sector trace |

---

## 3. Named Motion Primitives (`motionProfile`)

1. **`chiaroscuro-fade`** (`sd-chiaroscuro-fade`): Pure opacity emergence (`0 -> 1`, `420ms`) between monochrome editorial chapters without jarring bounce.
2. **`crimson-rule-sweep`** (`sd-crimson-rule-sweep`): `scaleX(0 -> 1)` horizontal sweep from `left center` over `520ms` drawing the signature `2px` racing crimson chapter rule.
3. **`archive-plate-rise`** (`sd-archive-plate-rise`): Subtle `16px` upward settle with `opacity: 0 -> 1` over `620ms` via `<ScrollReveal>` (`45ms`–`80ms` sibling stagger).
4. **`telemetry-tick`** (`sd-telemetry-tick`): Quiet chronometer pulse on the active sector apex node (`2.4s`), automatically paused offscreen via `[data-offscreen="true"]`.
5. **`drawer-silk-open`** (`sd-drawer-silk-open`): Measured `24px` horizontal glide + fade (`300ms`) when inspecting a restoration or endurance dossier.

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **Immediate Hero Paint**: Hero photography, `Cormorant Garamond` headline, and primary CTA mount immediately at `opacity: 1` for instant LCP with zero scroll-observer delay.
- **No-JS Visibility**: `.sd-reveal` defaults to visible (`opacity: 1; transform: none;`) unless `.js-ready` is present on `<html>`.
- **Offscreen Pause**: Wrap live ambient SVG telemetry cards in an `IntersectionObserver` toggling `data-offscreen="true"` when outside the viewport so CSS halts animations cleanly.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, all animations and transitions collapse to `0.01ms`, keeping every plate and telemetry curve static and readable.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Scuderia — Chiaroscuro Auto** motion profiles: `chiaroscuro-fade`, `crimson-rule-sweep`, `archive-plate-rise`, `telemetry-tick`, `drawer-silk-open`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
@keyframes sd-chiaroscuro-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes sd-crimson-rule-sweep {
  from {
    transform: scaleX(0);
    opacity: 0.4;
  }
  to {
    transform: scaleX(1);
    opacity: 1;
  }
}

html.js-ready .sd-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--reveal-delay, 0ms);
}

html.js-ready .sd-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"],
[data-offscreen="true"] * {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .js-ready .sd-reveal,
  .js-ready .sd-reveal.is-in {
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
      className={`sd-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
