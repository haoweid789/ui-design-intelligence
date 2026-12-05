# Retro96 — Motion Specification (v2.2.0)

Motion in **Retro96 — 1996 Web Catalog** feels mechanical, instantaneous, and printed—like flipping through a crisp hardware binder or clicking an early desktop toggle. Never use floaty parallax, slow elastic bounces, or sluggish 800ms fades.

---

## 1. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--r9-duration-snap` | `90ms` | Mechanical button press detent, link underline weight toggle, row highlight |
| `--r9-duration-fast` | `140ms` | Ribbon row snap-in, catalog tab content swap, select dropdown open |
| `--r9-duration-base` | `220ms` | Angled `NEW!` sticker burst pop, below-the-fold scroll reveal |
| `--r9-duration-slow` | `360ms` | Outer frame border confirmation flash when saving configuration or settings |
| `--r9-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | Decisive mechanical settle with zero mushy tail |
| `--r9-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Crisp deceleration for reveals and confirmation flashes |
| `--r9-ease-pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Controlled sticker stamp pop reserved strictly for `NEW!` badges |

---

## 2. Signature Motion Profile (`meta.json → motionProfile`)

| Motion Primitive | CSS Class / Keyframe | Behavior |
| :--- | :--- | :--- |
| **`sticker-badge-pop`** | `.r9-sticker-pop` / `@keyframes r9StickerPop` | Stamps `NEW!` stickers onto ribbon cards (`scale(0.76) rotate(-6deg)` → `scale(1) rotate(-3deg)` in `220ms`). |
| **`ribbon-row-snap`** | `.r9-ribbon-snap` / `@keyframes r9RibbonSnap` | Crisp horizontal `10px` snap-in for product ribbon cards and filtered catalog rows (`140ms`, `35ms` sibling stagger). |
| **`frame-border-flash`** | `.r9-frame-flash` / `@keyframes r9FrameFlash` | Brief `2px` inset crimson pulse around the active panel when a build is added to order or settings are saved (`360ms`). |
| **`link-underline-toggle`** | `.r9-hyperlink` | Instant `1px` → `2px` underline thickness shift (`90ms`) on hover/focus without shifting layout geometry. |
| **`catalog-tab-shift`** | `.r9-tab-shift` / `@keyframes r9TabShift` | Rapid `4px` vertical settle (`140ms`) when switching product families, screens, or benchmark presets. |

---

## 3. Stagger Matrix

| Group | Sibling Delay | Max Total Delay | Rule |
| :--- | :--- | :--- | :--- |
| Product ribbon stack (4 lines) | `40ms` | `160ms` | Use `--r9-reveal-delay` on `<ScrollReveal>` |
| Catalog SKU rows (visible fold) | `25ms` | `150ms` | Cap stagger at row 6 so deep tables feel instant |
| Benchmark bar updates | `0ms` | `180ms` | Animate bar `width` / `transform: scaleX()` together on preset switch |

---

## 4. Scroll Reveal, No-JS & Offscreen Discipline

1. **Above-the-Fold Immediate Visibility**: `<ScrollReveal>` inspects `getBoundingClientRect().top` on mount so hero ribbons and top controls render at `opacity: 1` immediately with zero flash of invisible content.
2. **Progressive `.js-ready` Gating**: `.r9-reveal` only starts at `opacity: 0` when `html.js-ready` is applied by client JavaScript. Under `@media (scripting: none)` or failed hydration, all catalog content remains `100%` visible.
3. **Offscreen Ambient Pause**: Any pulsing certification seal (`.r9-seal-pulse`) or stepped skeleton (`.r9-skeleton`) inside a container with `data-offscreen="true"` (tracked via `IntersectionObserver`) pauses immediately via `animation-play-state: paused`.
4. **Reduced-Motion Mandate**: Under `@media (prefers-reduced-motion: reduce)`, all keyframes, transitions, and transforms are disabled immediately (`animation: none !important; transition: none !important; transform: none !important;`) while preserving instant visual state feedback (border color and background highlight).

---

## 5. Reference CSS Primitives & ScrollReveal Contract

Registered **Retro96 — 1996 Web Catalog** motion profiles: `sticker-badge-pop`, `ribbon-row-snap`, `frame-border-flash`, `link-underline-toggle`, `catalog-tab-shift`. All primitives animate compositor-only properties (`transform`, `opacity`), pause ambient loops when `[data-offscreen="true"]`, and disable motion immediately under `prefers-reduced-motion: reduce`.

### A. Kit Motion Tokens, Keyframes & Reduced-Motion Guard (`tokens.css`)

```css
@keyframes r9StickerPop {
  0% {
    opacity: 0;
    transform: scale(0.76) rotate(-6deg);
  }
  70% {
    opacity: 1;
    transform: scale(1.06) rotate(-2deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(-3deg);
  }
}

@keyframes r9RibbonSnap {
  0% {
    opacity: 0;
    transform: translate3d(-10px, 0, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

html.js-ready .r9-reveal {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
  transition:
    opacity var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)),
    transform var(--duration-slow, 420ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  transition-delay: var(--reveal-delay, 0ms);
}

html.js-ready .r9-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

[data-offscreen="true"] .r9-seal-pulse,
[data-offscreen="true"] .r9-skeleton,
.r9-seal-pulse[data-offscreen="true"],
.r9-skeleton[data-offscreen="true"] {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .r9-sticker-pop,
  .r9-ribbon-snap,
  .r9-frame-flash,
  .r9-tab-shift,
  .r9-seal-pulse,
  .r9-skeleton {
    animation: none !important;
  }

  html.js-ready .r9-reveal,
  html.js-ready .r9-reveal.is-in {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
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
      className={`r9-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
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
