# Payflow — Motion Specification (v2.2.0)

Payflow's motion language is **orbital, kinetic, and crisp** — inspired by the physical feel of fanning metallic cards, sliding a payment capsule to confirm, and snapping cleanly between monochrome color bands.

---

## 1. Motion Curves & Timing Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Capsule button press, contact chip selection, segmented toggle swap |
| `--duration-base` | `260ms` | Orbital pill slide, wallet card fan swap, instant send confirmation pop |
| `--duration-slow` | `420ms` | Colossal weight-800 headline bold rise and full-bleed band reveal |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary smooth settle for orbital cards and fanned wallet deck |
| `--ease-decel` | `cubic-bezier(0.19, 1, 0.22, 1)` | Authoritative deceleration for poster-scale headlines |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp segmented pill transitions and focus rings |
| `--ease-spring` | `cubic-bezier(0.34, 1.48, 0.64, 1)` | Lively tactile confirmation pop when a peer-to-peer payment clears |

---

## 2. The 5 Registered Motion Primitives

All animations operate exclusively on compositor-friendly properties (`transform`, `opacity`):

| Profile Name | CSS Class | Keyframe | Duration & Curve | Trigger & Role |
| :--- | :--- | :--- | :--- | :--- |
| `orbital-pill-slide` | `.pf-orbital-slide` | `pfOrbitalPillSlide` | `240ms var(--ease-out)` | Slides recipient split chips and filter pills cleanly into track |
| `headline-bold-rise` | `.pf-headline-rise` | `pfHeadlineBoldRise` | `380ms var(--ease-decel)` | Raises colossal weight-800 display copy on initial route mount |
| `wallet-card-fan` | `.pf-wallet-fan` | `pfWalletCardFan` | `280ms var(--ease-out)` | Fans and settles payment cards (`50ms` stagger) when switching active wallet cards |
| `send-confirm-pop` | `.pf-send-pop` | `pfSendConfirmPop` | `260ms var(--ease-spring)` | Tactile scale confirmation (`0.92 -> 1.02 -> 1`) upon posting P2P send or group split |
| `band-color-reveal` | `.pf-band-reveal` | `pfBandColorReveal` | `360ms var(--ease-decel)` | Reveals alternating warm-sand and obsidian-black sections cleanly on scroll |

Plus a calm ambient orbital telemetry indicator (`.pf-orbit-dot` / `.pf-skeleton`, `pfOrbitalPulse`) reserved strictly for active settlement hub beacons and loading skeletons.

---

## 3. Stagger & Scroll Reveal Rules

- **Wallet Card Deck (3 cards)**: `50ms` stagger (`0ms`, `50ms`, `100ms`), capped at `150ms`.
- **Recipient Split Chips**: Instant response (`<= 150ms`) with zero blocking stagger so rapid tapping feels effortless.
- **Mount-Safe Viewport Inspection**: `ScrollReveal.tsx` reveals any section already within the viewport on mount (`rect.top < window.innerHeight - 24`) so above-the-fold hero typography is immediately visible.

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

1. **`prefers-reduced-motion: reduce`**: Disables every keyframe, card fan transition, hover scale, and ambient orbital pulse while forcing `.pf-reveal` opacity to `1` and transform to `none`.
2. **Offscreen Pause**: Any hero or network-map section housing `.pf-orbit-dot` or repeating SVG telemetry tracks visibility via `IntersectionObserver`, setting `data-offscreen="true"` to pause animations offscreen (`animation-play-state: paused !important`).
3. **No-JS Visibility Guarantee**: `.pf-reveal` stays fully visible unless `html.js-ready` is set, and `@media (scripting: none)` explicitly ensures `opacity: 1; transform: none;`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Payflow — Global Payments** motion profiles: `orbital-pill-slide`, `headline-bold-rise`, `wallet-card-fan`, `send-confirm-pop`, `band-color-reveal`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 260ms;
  --duration-slow: 420ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-decel: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.48, 0.64, 1);
}

@keyframes pfOrbitalPillSlide {
  from {
    opacity: 0;
    transform: translate3d(-10px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes pfHeadlineBoldRise {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .pf-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--pf-delay, 0ms);
}

html.js-ready .pf-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .pf-skeleton,
[data-offscreen="true"] .pf-orbit-dot,
.pf-skeleton[data-offscreen="true"],
.pf-orbit-dot[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .pf-reveal,
  html.js-ready .pf-reveal.is-in,
  .pf-reveal,
  .pf-reveal.is-in,
  .pf-btn-pill,
  .pf-btn-ring,
  .pf-satellite-btn,
  .pf-orbital-slide,
  .pf-headline-rise,
  .pf-wallet-fan,
  .pf-send-pop,
  .pf-band-reveal,
  .pf-skeleton,
  .pf-orbit-dot {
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
      style={{ "--pf-delay": `${delayMs}ms` } as CSSProperties}
      className={`pf-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
