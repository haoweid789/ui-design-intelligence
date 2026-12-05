# Bankline — Motion Specification (v2.2.0)

Bankline's motion language is **composed, reassuring, and decisive**. Banking users expect precision and settlement certainty — never bouncy novelty or distracting loops.

---

## 1. Motion Curves & Timing Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Button press compression, focus ring reveal, underline input focus |
| `--duration-base` | `220ms` | Balance count settle, card hover lift, transfer confirmation pop |
| `--duration-slow` | `340ms` | Section scroll reveals and statement receipt drawer entry |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for balance updates and alert banners |
| `--ease-decel` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | Measured glide for account cards entering viewport |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Persona tab underline sweep and toggle transitions |
| `--ease-spring` | `cubic-bezier(0.34, 1.38, 0.64, 1)` | Restrained confirmation pop on posted domestic transfers |

---

## 2. The 5 Registered Motion Primitives

All animations use compositor-only properties (`transform`, `opacity`) to maintain 60fps with zero layout thrash:

| Profile Name | CSS Class | Keyframe | Duration & Curve | Trigger & Role |
| :--- | :--- | :--- | :--- | :--- |
| `balance-count-settle` | `.bk-balance-settle` | `bkBalanceCountSettle` | `260ms var(--ease-out)` | Settles tabular balances when switching accounts, currency, or privacy masking |
| `card-hover-elevate` | `.bk-card-elevate` | `bkCardHoverElevate` | `240ms var(--ease-decel)` | Staggered account card entrance (`45ms` step) + `-2px` hover lift |
| `transfer-confirm-pop` | `.bk-transfer-pop` | `bkTransferConfirmPop` | `240ms var(--ease-spring)` | Tactile scale-settle (`0.94 -> 1.015 -> 1`) when a domestic transfer posts |
| `tab-bar-glide` | `.bk-tab-glide` | `bkTabBarGlide` | `180ms var(--ease-snappy)` | Scales the `2px` trust-blue active underline under persona and view tabs |
| `alert-slide-in` | `.bk-alert-slide` | `bkAlertSlideIn` | `220ms var(--ease-out)` | Slides validation notices, transfer alerts, and toast receipts cleanly into view |

Plus a restrained ambient status pulse (`.bk-live-dot` / `.bk-skeleton`, `bkStatusPulse`) reserved strictly for live rail settlement indicators and loading placeholders.

---

## 3. Stagger Matrix

- **Account Balance Deck (3–4 tiles)**: `45ms` stagger (`--bk-stagger: 0ms, 45ms, 90ms, 135ms`), capped at `180ms`.
- **Statement Ledger Rows**: Render immediately without stagger on filter/search changes so financial records feel instantaneous.
- **Scroll Reveals (`ScrollReveal.tsx`)**: Maximum `60ms` delay between adjacent sections; elements already in the initial viewport reveal immediately on mount (`rect.top < window.innerHeight - 24`).

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

1. **`prefers-reduced-motion: reduce`**: Disables all keyframes, transitions, hover transforms, and skeleton/live-dot pulses while forcing `.bk-reveal` opacity to `1` and transform to `none`.
2. **Offscreen Pause**: Any section containing repeating ambient pulses (`.bk-live-dot`, `.bk-skeleton`, or animated SVG cashflow curves) sets `data-offscreen="true"` via `IntersectionObserver` when scrolled out of view, triggering `animation-play-state: paused !important`.
3. **No-JS Visibility Guarantee**: `html.js-ready` is required before `.bk-reveal` sets `opacity: 0`, and `@media (scripting: none)` explicitly locks `.bk-reveal` to `opacity: 1; transform: none;`.

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Bankline — Consumer Bank** motion profiles: `balance-count-settle`, `card-hover-elevate`, `transfer-confirm-pop`, `tab-bar-glide`, `alert-slide-in`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 340ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-decel: cubic-bezier(0.2, 0.7, 0.3, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.38, 0.64, 1);
}

@keyframes bkBalanceCountSettle {
  from {
    opacity: 0;
    transform: translate3d(0, 6px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes bkCardHoverElevate {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .bk-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--bk-delay, 0ms);
}

html.js-ready .bk-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .bk-skeleton,
[data-offscreen="true"] .bk-live-dot,
.bk-skeleton[data-offscreen="true"],
.bk-live-dot[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .bk-reveal,
  html.js-ready .bk-reveal.is-in,
  .bk-reveal,
  .bk-reveal.is-in,
  .bk-card,
  .bk-card-elevate,
  .bk-card-elevate:hover,
  .bk-btn-primary,
  .bk-btn-open,
  .bk-btn-outline,
  .bk-balance-settle,
  .bk-transfer-pop,
  .bk-tab-glide,
  .bk-alert-slide,
  .bk-skeleton,
  .bk-live-dot {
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
      style={{ "--bk-delay": `${delayMs}ms` } as CSSProperties}
      className={`bk-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
