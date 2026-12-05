# Erpgrid — Enterprise Suite — Motion & Choreography Specification (v2.2.0)

## 1. Motion Philosophy

Enterprise accounting and procurement operators repeat actions hundreds of times per shift. Erpgrid motion is therefore **crisp, swift, and zero-overshoot**: short `130ms–210ms` frame snaps confirm state changes immediately without delaying keyboard input or table scanning. Every keyframe runs exclusively on GPU-composited `transform` and `opacity` (plus subtle background focus fades on mutated ledger rows).

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `130ms` | Row hover highlights, approve/hold presses, density toggles, checkbox changes |
| `--duration-base` | `210ms` | Frame panel snaps, KPI tile settles, audit drawer opens, gauge fills |
| `--duration-slow` | `340ms` | Progressive scroll reveals and multi-entity telemetry transitions |
| `--ease-frame` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Decisive zero-overshoot settle for application frames and KPI tiles |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fast interactive controls, tab bars, and ledger row state confirmations |
| `--ease-steady` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Smooth lateral opening for right-hand audit trail inspection drawers |

---

## 3. The 5 Registered Motion Profiles

| Profile ID | Keyframe / Mechanism | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- |
| `frame-panel-snap` | `epFramePanelSnap` (`translate3d(0, 8px, 0) -> 0`, `opacity: 0 -> 1`) | `210ms var(--ease-frame)` | Snaps application frames and switched entity views crisply into place with zero spring overshoot. |
| `row-focus-glide` | `epRowFocusGlide` (subtle cobalt wash fade on updated row) | `320ms var(--ease-snappy)` | Visually confirms a newly approved, held, or created purchase-order row inside the procurement ledger. |
| `kpi-tile-settle` | `epKpiTileSettle` (`translate3d(0, 5px, 0) -> 0`, `opacity: 0 -> 1`) | `210ms var(--ease-frame)` | Subtle micro-settle when entity switches or PO approvals recalculate Committed Spend and Close Readiness. |
| `tab-bar-shift` | `epTabBarShift` (`scaleX(0.35 -> 1)`, `opacity: 0.6 -> 1`) | `180ms var(--ease-snappy)` | Draws the 2px enterprise cobalt active indicator bar beneath navigation tabs and entity switches. |
| `drawer-steady-open` | `epDrawerSteadyOpen` (`translate3d(20px, 0, 0) -> 0`, `opacity: 0 -> 1`) | `210ms var(--ease-steady)` | Slides SOX audit trail and journal entry drawers cleanly from the right edge with Escape focus restoration. |

---

## 4. Stagger Matrix

| Pattern | Step Delay | Maximum Cap | Notes |
| :--- | :--- | :--- | :--- |
| KPI Strip (4 tiles) | `30ms` | `90ms` | Above-fold hero gauges mount visible immediately without delaying LCP. |
| Ledger Rows | `0ms` (instant) | `0ms` | Dense tables never stagger row entrance; only mutated rows glide briefly. |
| Cost-Center Utilization Bars | `35ms` | `140ms` | Smooth width updates (`210ms var(--ease-frame)`) when approving or holding POs. |

---

## 5. Ambient Motion, Offscreen Pausing & Progressive Safety

1. **Close-Period Live Pulse (`.ep-live-dot`)**: A quiet `2.4s` opacity pulse indicates active real-time ledger synchronization inside the Hero Frame. An `IntersectionObserver` sets `data-offscreen="true"` when the frame leaves the viewport, pausing animations automatically.
2. **No-JS Visibility Guarantee**: `.ep-reveal` defaults to visible (`opacity: 1; transform: none;`) and `@media (scripting: none)` enforces visibility if JavaScript is unavailable.
3. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses all animation and transition durations to `0.01ms`, pauses `.ep-live-dot`, and locks gauges and frames to final positions immediately.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Erpgrid — Enterprise Suite** motion profiles: `frame-panel-snap`, `row-focus-glide`, `kpi-tile-settle`, `tab-bar-shift`, `drawer-steady-open`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 130ms;
  --duration-base: 210ms;
  --duration-slow: 340ms;
  --ease-frame: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-steady: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@keyframes epFramePanelSnap {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes epRowFocusGlide {
  from {
    background-color: var(--ep-cobalt-wash);
  }
  to {
    background-color: transparent;
  }
}

html.js-ready .ep-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--reveal-delay, 0ms);
}

html.js-ready .ep-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .ep-live-dot {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .ep-reveal,
  .js-ready .ep-reveal {
    opacity: 1 !important;
    transform: none !important;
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
      className={`ep-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
