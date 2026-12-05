# MOTION.md — Career — Tasks & Hiring Motion Choreography (v2.2.0)

**Mandate:** Every productivity checklist, hiring pipeline, match-score dashboard, and landing page built with `uikit-career` MUST ship with calm, tactile, GPU-composited motion on the first pass. Motion reinforces everyday momentum—a rewarding checkbox pop, a paper card settling gently upward, crisp filter pill glides, smooth match-score ring fills, and quiet bottom-right toast confirmations—without distracting bounce loops or layout thrash.

---

## 1. Timing, Cubic-Bezier Curves & Physics

| Motion Profile (`meta.json`) | Keyframe / Utility | Duration Token | Cubic-Bezier Curve | Animated Properties | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`checkbox-spring-pop`** | `crCheckboxPop` / `.cr-checkbox-pop` | `220ms` (`--duration-base`) | `--ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) | `transform: scale` | Tactile spring overshoot (`0.80 -> 1.18 -> 1.0`) when checking off a task |
| **`card-paper-lift`** | `crCardPaperLift` / `.cr-card`, `.cr-card-lift` | `220ms`–`380ms` (`--duration-base` / `--duration-slow`) | `--ease-glide` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) & `--ease-paper` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`) | `transform: translate3d`, `opacity`, `box-shadow` | Task and role card hover `-2px` paper lift plus scroll reveal entrance |
| **`filter-pill-glide`** | `crFilterPillGlide` / `.cr-filter-pill` | `140ms` (`--duration-fast`) | `--ease-settle` (`cubic-bezier(0.3, 0.7, 0.3, 1)`) | `transform: translate3d`, `opacity` | Switching `All` / `Today` / `Hiring` / `Completed` filter tabs and priority chips |
| **`progress-ring-ease`** | `crProgressRingEase` / `.cr-ring-ease`, `.cr-ring-stroke` | `520ms` (`--duration-ring`) | `--ease-glide` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | `stroke-dashoffset`, `transform: scale`, `opacity` | Spring-emerald AI job-match circular gauge drawing cleanly to the role percentage |
| **`toast-slide-up`** | `crToastSlideUp` / `.cr-toast-up` | `220ms` (`--duration-base`) | `--ease-glide` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | `transform: translate3d`, `opacity` | Bottom-right `"Task completed · Undo"` and `"Link copied"` status toast entrance |
| **Skeleton Sweep** | `crShimmerSweep` / `.cr-skeleton::after` | `1500ms` | `ease-in-out infinite` | `transform: translate3d` | Calm mint-tinted sweep inside loading task rows and role cards |

---

## 2. Stagger Matrix & Choreography Rules

| Surface | Element Stagger | Max Cumulative Delay | Implementation |
| :--- | :--- | :--- | :--- |
| **Hero Headline + Primary Controls** | `0ms` → `60ms` → `110ms` | `110ms` | Immediate above-the-fold settle via `.cr-card-lift` (never hidden on initial paint) |
| **Match Score Card Grid (2–3 Columns)** | `55ms` per column (`(idx % 3) * 55`) | `165ms` | `<ScrollReveal delayMs={(idx % 3) * 55}>` |
| **Task Checklist Rows** | `0ms` on live add/toggle; `35ms` initial section reveal | `140ms` | Keep task additions and completions crisp and instantaneous (`<= 220ms`) |
| **Horizontal Role / Stage Rails** | `0ms` (whole rail reveals together) | `0ms` | Wrap outer `overflow-x-auto` container in `<ScrollReveal>`—never individual offscreen right cards |

---

## 3. Compositor-Only Keyframes (`tokens.css`)

```css
@keyframes crCheckboxPop {
  0% { transform: scale(0.80); }
  58% { transform: scale(1.18); }
  100% { transform: scale(1); }
}

@keyframes crCardPaperLift {
  from { opacity: 0; transform: translate3d(0, 10px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes crFilterPillGlide {
  from { opacity: 0.72; transform: translate3d(-4px, 0, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes crProgressRingEase {
  from { opacity: 0.65; transform: scale(0.94); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes crToastSlideUp {
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes crShimmerSweep {
  0% { transform: translate3d(-100%, 0, 0); }
  100% { transform: translate3d(100%, 0, 0); }
}
```

---

## 4. Technical Safeguards

### A. No-JS Visibility & Bulletproof `ScrollReveal` (`templates/ScrollReveal.tsx`)
1. **No-JS Visibility Guarantee**: `tokens.css` only sets `opacity: 0` on `.cr-reveal` when `html.js-ready` is attached, and `@media (scripting: none)` explicitly pins `.cr-reveal` to `opacity: 1; transform: none;`. Server-rendered pages and script-disabled environments never render blank invisible sections.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` checks `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately reveals any element already inside or above the viewport.
3. **Observer Fallback & Passive Scroll Guard**: If `IntersectionObserver` is unavailable or `prefers-reduced-motion: reduce` matches, `ScrollReveal` sets `visible = true` immediately. Otherwise it combines a trigger-once `IntersectionObserver` (`io.disconnect()` after reveal) with a passive `scroll` listener that cleans itself up upon reveal or unmount.
4. **Horizontal Track Rule**: Always wrap the outer `overflow-x-auto` track in `<ScrollReveal>`, never individual horizontally clipped cards.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
- Any container holding looping `.cr-skeleton` loading shimmers or live indicator pulses MUST observe viewport visibility and set `data-offscreen="true"` whenever scrolled away.
- `tokens.css` pauses every descendant animation automatically:
  ```css
  [data-offscreen="true"] *,
  [data-offscreen="true"] *::before,
  [data-offscreen="true"] *::after {
    animation-play-state: paused !important;
  }
  ```

### C. Reduced Motion (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: Forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across `.cr-reveal`, `.cr-card`, `.cr-btn-tactile`, `.cr-btn-pill`, `.cr-checkbox-pop`, `.cr-card-lift`, `.cr-filter-pill`, `.cr-ring-ease`, `.cr-ring-stroke`, `.cr-toast-up`, and `.cr-skeleton::after`.
- **React (`ScrollReveal.tsx`)**: Bypasses observer waits and reveals immediately on mount when `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is true, preserving crisp color and focus transitions without motion discomfort.
