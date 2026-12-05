# MOTION.md — Meridian — Enterprise Ops Motion Specification (v2.2.0)

Meridian motion feels like **precision telemetry instrumentation**: mechanical, fast-settling, zero bounce, and strictly compositor-only (`transform` and `opacity`). Every animation communicates system liveness, topology focus, or drawer state without slowing operators down.

---

## 1. Empirical Easing Curves & Duration Tokens

| Token | Value | Character & Role |
| :--- | :--- | :--- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Exponential deceleration for `<ScrollReveal>` entrances and panel settles |
| `--ease-snap` | `cubic-bezier(0.19, 1, 0.22, 1)` | Ultra-crisp mechanical snap for `.mr-panel-snap`, `⌘K` command dialogs, and hover borders |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Controlled deceleration for `.mr-drawer-slide` navigation drawers and `.mr-accordion-body` trace expansions |
| `--ease-telemetry` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth continuous progression for `.mr-scan-stage` scan lines and `.mr-node-pulse` beacons |
| `--duration-fast` | `120ms` | Button hover, row hover, active `1px` press feedback, severity filter swaps |
| `--duration-base` | `220ms` | Command palette pop, console drawer slide, expandable trace accordion |
| `--duration-slow` | `420ms` | Below-the-fold scroll reveal entrance |

---

## 2. Motion Profile Inventory (5 Signature Primitives + Skeleton)

Every slug in `meta.json` `motionProfile` maps 1:1 to a CSS keyframe and utility class in `tokens.css`:

| Motion Profile Slug | Keyframe & Class | Duration & Curve | GPU Properties | Operational Surface |
| :--- | :--- | :--- | :--- | :--- |
| `telemetry-scan-line` | `@keyframes mrScanLine` / `.mr-scan-stage::after` | `3600ms` `--ease-telemetry` infinite | `transform: translate3d`, `opacity` | Top hairline ice-blue sweep across `<OntologyGraphPanel>` and live query stages |
| `node-link-pulse` | `@keyframes mrNodePulse` / `.mr-node-pulse` | `2400ms` `--ease-telemetry` infinite | `transform: scale`, `opacity` | Active ontology node halo indicating live telemetry ingest |
| `grid-panel-snap` | `@keyframes mrPanelSnap` / `.mr-panel-snap` | `180ms` `--ease-snap` both | `transform: translate3d + scale`, `opacity` | `<CommandPalette>` modal mount, alert inspector pop, toast arrival |
| `severity-beacon-blink` | `@keyframes mrBeaconBlink` / `.mr-beacon-blink` | `1800ms` `ease-in-out` infinite | `opacity` | Active `SEV-1` crimson and `SEV-2` amber status dots in `<StatusBadge>` |
| `console-drawer-slide` | `@keyframes mrDrawerSlide` / `.mr-drawer-slide` | `220ms` `--ease-drawer` both | `transform: translate3d`, `opacity` | Mobile navigation drawer in `<OperationsShell>` and detail inspector drawers |
| *(Loading State)* | `@keyframes mrSkeletonPulse` / `.mr-skeleton` | `1500ms` `ease-in-out` infinite | `opacity` | Async table rows and KPI skeleton blocks matching final geometry |

---

## 3. Stagger Matrix & Scroll Reveal Discipline

Use `<ScrollReveal delayMs={...}>` on below-the-fold sections and grid cards:

| Surface Pattern | Stagger Step | Max Total Delay | Rule |
| :--- | :--- | :--- | :--- |
| **KPI Instrument Strip (4-up)** | `45ms` (`0`, `45`, `90`, `135`) | `180ms` | Keeps initial dashboard reveal brisk under `600ms` total |
| **Feature / Bento Modules (3-up)** | `60ms` (`0`, `60`, `120`) | `240ms` | Wrap each card column individually; reset per visual row |
| **Horizontal Scroll Tracks (`overflow-x-auto`)** | `0ms` (single wrapper) | `0ms` | **CRITICAL**: Wrap the outer track container—never individual off-screen right cards—so horizontally scrolled cards never stall at `opacity: 0` |
| **Incident Table Rows** | `0ms` (no per-row reveal) | `0ms` | Never wrap individual `<tr>` rows in scroll reveals; animate only the outer table panel |

---

## 4. Progressive Enhancement & No-JS Visibility Contract

Content MUST remain 100% visible if JavaScript fails, is disabled, or executes slowly:
1. By default, `.mr-reveal` renders at `opacity: 1; transform: none;`.
2. Hidden pre-reveal transforms apply ONLY under `html.js-ready .mr-reveal:not(.is-in)` after `ScrollReveal.tsx` mounts on the client.
3. On mount, `ScrollReveal.tsx` runs an immediate viewport check (`getBoundingClientRect().top < window.innerHeight - 24`), attaches an `IntersectionObserver` (`rootMargin: "0px 0px -36px 0px"`), disconnects once revealed (`triggerOnce`), and binds a passive scroll safety fallback so fast scrolling never strands nodes at `opacity: 0`.
4. `@media (scripting: none)` explicitly locks `.mr-reveal` to `opacity: 1; transform: none;`.

---

## 5. Offscreen Animation Pause Policy

Continuous ambient animations (`.mr-scan-stage::after`, `.mr-node-pulse`, `.mr-beacon-blink`, `.mr-skeleton`) MUST pause when scrolled offscreen or inside background tabs to preserve CPU/GPU budgets on large NOC displays:

- Attach an `IntersectionObserver` on ambient containers (built into `OntologyGraphPanel.tsx`) that sets `data-offscreen="true"` whenever `entry.isIntersecting === false`.
- `tokens.css` pauses every ambient animation under `[data-offscreen="true"]` via `animation-play-state: paused;`.
- If a feature adds a `<canvas>` telemetry plot, pause its `requestAnimationFrame` loop on both `IntersectionObserver` exit and `document.visibilityState === "hidden"`.

---

## 6. `prefers-reduced-motion: reduce` Guarantee

When `@media (prefers-reduced-motion: reduce)` matches:
- All `.mr-reveal` blocks render immediately at `opacity: 1` with `transform: none` and `transition: none`.
- `.mr-scan-stage::after`, `.mr-node-pulse`, `.mr-panel-snap`, `.mr-beacon-blink`, `.mr-drawer-slide`, and `.mr-skeleton` set `animation: none`.
- Hover border transitions, button press offsets, and `.mr-accordion-body` height transitions drop to `transition: none`.
- `ScrollReveal.tsx` short-circuits immediately to `shown = true` without subscribing observers.

---

## 7. Reference CSS Primitives & ScrollReveal Contract

Registered **Meridian — Enterprise Ops** motion profiles: `telemetry-scan-line`, `node-link-pulse`, `grid-panel-snap`, `severity-beacon-blink`, `console-drawer-slide`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 120ms;
  --duration-base: 220ms;
  --duration-slow: 420ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-snap: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-telemetry: cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes mrScanLine {
  0% {
    transform: translate3d(-100%, 0, 0);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  85% {
    opacity: 1;
  }
  100% {
    transform: translate3d(260%, 0, 0);
    opacity: 0;
  }
}

@keyframes mrNodePulse {
  0%,
  100% {
    opacity: 0.92;
    transform: scale(1);
  }
  50% {
    opacity: 0.42;
    transform: scale(1.24);
  }
}

html.js-ready .mr-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--mr-delay, 0ms);
}

html.js-ready .mr-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .mr-scan-stage::after,
.mr-scan-stage[data-offscreen="true"]::after,
[data-offscreen="true"] .mr-node-pulse,
.mr-node-pulse[data-offscreen="true"],
[data-offscreen="true"] .mr-beacon-blink,
.mr-beacon-blink[data-offscreen="true"],
[data-offscreen="true"] .mr-skeleton,
.mr-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .mr-reveal,
  html.js-ready .mr-reveal,
  html.js-ready .mr-reveal:not(.is-in),
  html.js-ready .mr-reveal.is-in {
    opacity: 1;
    transform: none;
    transition: none;
    animation: none;
  }

  .mr-scan-stage::after,
  .mr-node-pulse,
  .mr-panel-snap,
  .mr-beacon-blink,
  .mr-drawer-slide,
  .mr-skeleton {
    animation: none;
  }

  .mr-panel,
  .mr-btn-primary,
  .mr-btn-secondary,
  .mr-accordion-body {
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
      style={{ "--mr-delay": `${delayMs}ms` } as CSSProperties}
      className={`mr-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
