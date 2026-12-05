# MOTION.md — Monograph — Plain-Text DB (v2.2.0)

## 1. Mechanical Manual Motion Philosophy

Monograph motion behaves like a precision teletype and command-line pager: crisp, fast (`110ms–300ms`), zero elastic bounce, and 100% compositor-only (`transform` and `opacity`). Motion confirms state changes—drawing section rules, snapping specification rows into place, shifting active tab underlines, and pulsing the active terminal block caret—without ever delaying operator reading speed.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use |
| :--- | :--- | :--- |
| `--duration-fast` | `110ms` | Button hover/press, active node selection, radio check |
| `--duration-base` | `180ms` | Tab underline shift, specification row snap, dropdown open |
| `--duration-slow` | `300ms` | Horizontal rule draw and scroll section settle |
| `--ease-out` | `cubic-bezier(0.2, 0.9, 0.25, 1)` | Crisp deceleration for rules, ASCII lines, and reveals |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Zero-overshoot state transitions for tabs and table rows |
| `--ease-step` | `steps(2, end)` | Authentic discrete on/off blink for terminal block cursors |

---

## 3. Registered Motion Primitives (5 Keyframes)

All 5 motion primitives are defined in `tokens.css` and bridged in `tokens/tailwind.css`:

1. **`rule-draw-horizontal` (`mgRuleDrawHorizontal` / `.mg-rule-draw`)**:
   - `scaleX(0)` -> `scaleX(1)` (`transform-origin: left center`, `260ms var(--ease-out)`).
   - Used when major manual sections or hero title underlines mount.
2. **`ascii-line-fade` (`mgAsciiLineFade` / `.mg-ascii-line`)**:
   - `opacity: 0; translate3d(-4px, 0, 0)` -> `opacity: 1; translate3d(0, 0, 0)` (`200ms var(--ease-out)`).
   - Staggered at `28ms` per line (`--mg-stagger`) on ASCII topology failover or shard switching.
3. **`spec-row-snap` (`mgSpecRowSnap` / `.mg-spec-snap`)**:
   - `opacity: 0; translate3d(0, 4px, 0)` -> `opacity: 1; translate3d(0, 0, 0)` (`160ms var(--ease-snappy)`).
   - Used when filtering DDL revisions or inserting a new branch deploy row.
4. **`cursor-block-blink` (`mgCursorBlockBlink` / `.mg-cursor-blink`)**:
   - Discrete `opacity: 1` / `opacity: 0` step cycle (`1.05s steps(2, end) infinite`).
   - Marks the active terminal prompt in the topology header and CLI docs block.
5. **`tab-underline-shift` (`mgTabUnderlineShift` / `.mg-tab-shift`)**:
   - `scaleX(0.35)` -> `scaleX(1)` (`180ms var(--ease-snappy)`).
   - Confirms branch view tab or pricing engine switch.

---

## 4. Stagger Matrix

| Pattern | Delay per Item | Max Stagger Cap | Notes |
| :--- | :--- | :--- | :--- |
| ASCII topology rows | `24ms` | `192ms` | Triggers cleanly on cluster mode switch |
| DDL diff statements | `18ms` | `180ms` | Immediate readability; never hides above-fold diff |
| Revision ledger rows | `20ms` | `140ms` | Capped to keep filtered lists instant |

---

## 5. Offscreen Pause, Reduced Motion & No-JS Visibility

- **Offscreen Pause**: Any container wrapping `.mg-cursor-blink` or ambient SVG telemetry MUST attach an `IntersectionObserver` toggling `data-offscreen="true"` when outside the viewport so `animation-play-state: paused !important;` halts GPU wakeups.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately disables every transition, transform, blink, and stagger while locking `opacity: 1 !important`.
- **No-JS Visibility**: `.mg-reveal` defaults to visible (`opacity: 1; transform: none;`) unless `html.js-ready` is applied, and `@media (scripting: none)` explicitly forces full visibility. Above-fold hero sections MUST render immediately without waiting for scroll events.

---

## 6. Reference CSS Primitives & ScrollReveal Contract

Registered **Monograph — Plain-Text DB** motion profiles: `rule-draw-horizontal`, `ascii-line-fade`, `spec-row-snap`, `cursor-block-blink`, `tab-underline-shift`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
:root {
  --duration-fast: 110ms;
  --duration-base: 180ms;
  --duration-slow: 300ms;
  --ease-out: cubic-bezier(0.2, 0.9, 0.25, 1);
  --ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-step: steps(2, end);
}

@keyframes mgRuleDrawHorizontal {
  from {
    opacity: 0.35;
    transform: scaleX(0);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

@keyframes mgAsciiLineFade {
  from {
    opacity: 0;
    transform: translate3d(-4px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .mg-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--mg-delay, 0ms);
}

html.js-ready .mg-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .mg-cursor-blink,
.mg-cursor-blink[data-offscreen="true"] {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  html.js-ready .mg-reveal,
  html.js-ready .mg-reveal.is-in,
  .mg-reveal,
  .mg-reveal.is-in,
  .mg-btn-primary,
  .mg-btn-outline,
  .mg-btn-inverted,
  .mg-rule-draw,
  .mg-ascii-line,
  .mg-spec-snap,
  .mg-cursor-blink,
  .mg-tab-shift {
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
      style={{ "--mg-delay": `${delayMs}ms` } as CSSProperties}
      className={`mg-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
