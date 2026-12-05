# MOTION.md — Estate — Real Estate & Property Motion Choreography (v2.2.0)

**Mandate:** Every property portal, discovery grid, mortgage calculator, and brokerage console built with `uikit-estate` MUST ship with smooth, restrained, GPU-composited motion on the first pass. Estate motion evokes architectural clarity and effortless neighborhood exploration—subtle card lifts, crisp mode snaps, tactile heart bookmarks, map-pan viewport glides, and smooth affordability bar settles—with zero heavy blur thrash, zero WebGL overhead, and strict reduced-motion compliance.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Real-Estate Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Listing Card Spring** | `180ms`–`200ms` | `--ease-spring` (`cubic-bezier(0.175, 0.885, 0.35, 1.1)`) | `transform: translate3d`, `scale` | `.es-listing-card` hover `-2px` lift, `.es-arrow-cta` chevron nudge, primary button press |
| **Heart Bookmark Pop** | `220ms` | `--ease-spring` (`cubic-bezier(0.175, 0.885, 0.35, 1.1)`) | `transform: scale` | `.es-heart-pop` tactile bounce when saving a listing (`#ff385c` coral fill) |
| **Mode & Bar Snap** | `150ms`–`240ms` (`--duration-fast` / `--duration-base`) | `--ease-snap` (`cubic-bezier(0, 1, 0.5, 1)`) | `transform: scaleX`, `opacity`, `width` | `Buy`/`Rent` mode switcher, filter drawer settle, `.es-bar-settle` P&I vs. Tax+HOA bar |
| **Map Pan & Card Rise** | `420ms` (`--duration-slow`) | `--ease-pan` (`cubic-bezier(0.2, 0, 0, 1)`) | `transform: translate3d`, `opacity` | `<ScrollReveal />` (`.es-reveal`) listing grid entrance and neighborhood spotlight glide |
| **Shimmer Loading Sweep** | `1500ms` | `linear infinite` | `transform: translate3d` | `.es-shimmer-track::after` loading skeleton sweep matching final listing card geometry |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive (`tokens.css` / `templates/`) |
| :--- | :--- | :--- |
| **Below-the-Fold Listing Sections** | Smooth `10px -> 0` vertical settle (`420ms`) with `45ms`–`75ms` sibling stagger | `<ScrollReveal delayMs={idx * 60}>` (`.es-reveal` + `.is-in`) |
| **Horizontal Neighborhood Carousels** | Entire rail reveals together—never individual right-edge offscreen cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` container |
| **Property Listing Cards** | Tactile `-2px` hover elevation and hairline emphasis without layout shift | `.es-listing-card` (`transform: translate3d(0, -2px, 0)`) |
| **Wishlist Heart Toggle** | Brief `0.85 -> 1.18 -> 1.0` scale pop upon saving (`aria-pressed="true"`) | `.es-heart-pop` keyframe (`@keyframes esHeartPop`) |
| **Primary CTA & Arrow Links** | Subtle press scale (`0.985`) and `+3px` right-chevron slide on hover | `.es-btn-primary`, `.es-arrow-cta` |
| **Mortgage Breakdown Bar** | Smooth width transition (`240ms --ease-snap`) + entrance scale settle | `.es-bar-settle` + `transition-[width] duration-200` on P&I and Tax+HOA segments |
| **Loading Listing Skeletons** | Compositor-only horizontal mint-wash sheen inside card proportions | `.es-shimmer-track` (`@keyframes esShimmer`) |
| **Modals, Drawers & `⌘K` Palette** | Crisp dimmed twilight backdrop (`var(--backdrop)`) + instant keyboard focus | `CommandPalette.tsx` & `PropertyPortalShell.tsx` mobile dialog |
| **Offscreen Ambient Loops** | All looping shimmers or live pulse indicators pause automatically offscreen | `[data-offscreen="true"] *` CSS pause rule |

---

## 3. CSS Keyframes (`tokens.css`)

All four signature Estate keyframes animate exclusively GPU-composited `transform` and `opacity` properties:

```css
@keyframes esFadeRise {
  from { opacity: 0; transform: translate3d(0, 10px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes esHeartPop {
  0% { transform: scale(0.85); }
  60% { transform: scale(1.18); }
  100% { transform: scale(1); }
}

@keyframes esShimmer {
  0% { transform: translate3d(-100%, 0, 0); }
  100% { transform: translate3d(100%, 0, 0); }
}

@keyframes esBarSettle {
  from { opacity: 0.72; transform: scaleX(0.94); }
  to { opacity: 1; transform: scaleX(1); }
}
```

---

## 4. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (`templates/ScrollReveal.tsx`)
1. **Pre-Hydration & No-JS Safety**: `tokens.css` hides `.es-reveal` ONLY when `html.js-ready` is present, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Server-rendered HTML and JS-disabled browsers never show blank invisible property grids.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` inspects `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately sets `visible = true` for any above-the-fold or mid-page hash-scrolled content.
3. **Reduced-Motion & Observer Availability Guard**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` and `typeof IntersectionObserver === "undefined"` on mount, revealing immediately without delay when either condition holds.
4. **Trigger-Once Disconnect + Passive Scroll Fallback**: Calls `io.disconnect()` the instant a listing card intersects (or passes above the fold), backed by a passive `window.addEventListener("scroll", ..., { passive: true })` listener that cleans itself up on reveal or unmount.
5. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside an `overflow-x-auto` neighborhood carousel in `<ScrollReveal>`—cards off to the right edge will not intersect during vertical page scroll and would stay hidden at `opacity: 0`. Always wrap the **outer horizontal scroll container**.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
- Any container housing repeating `.es-shimmer-track` skeletons or subtle pulsing status dots MUST attach an `IntersectionObserver` that toggles `data-offscreen="true"` when outside the viewport.
- `tokens.css` enforces:
  ```css
  [data-offscreen="true"] *,
  [data-offscreen="true"] *::before,
  [data-offscreen="true"] *::after {
    animation-play-state: paused !important;
  }
  ```
- This guarantees zero wasted GPU/battery cycles on long listing feeds or multi-tab brokerage dashboards.

### C. Signature Estate Motion Choreography
- **Listing Card Rise (`listing-card-rise`)**: Stagger visible grid cards by `50ms`–`65ms` per column (`delayMs={(idx % 3) * 60}`) using `--ease-pan` (`420ms`) so rows flow upward like a calm editorial folio rather than a chaotic bounce.
- **Map Pan Glide (`map-pan-glide`)**: Synchronize split-view listing selection with smooth pan easing (`cubic-bezier(0.2, 0, 0, 1)`) and crisp mint ring highlighting on the corresponding map pin.
- **Heart Toggle Pop (`heart-toggle-pop`)**: Trigger `.es-heart-pop` only when transitioning from unsaved → saved (`aria-pressed="true"`) so removing a bookmark stays calm and immediate.
- **Mortgage Bar Settle (`mortgage-bar-settle`)**: Updating Home Price, Down Payment (`10%`/`20%`/`25%`), Term (`15 yr`/`30 yr`), or APR smoothly interpolates the P&I (`--chart-1`) and Tax+HOA (`--chart-2`) bar widths over `240ms` (`--ease-snap`) while keeping all numbers `tabular-nums`.

---

## 5. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks enforce reduced motion automatically without breaking interactive feedback:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` on `.es-reveal`, `.es-listing-card`, `.es-btn-primary`, `.es-arrow-cta svg`, `.es-fade-rise`, `.es-heart-pop`, `.es-bar-settle`, and `.es-shimmer-track::after`.
- **React (`ScrollReveal.tsx`)**: Immediately sets `visible = true` on mount when `prefers-reduced-motion: reduce` matches, preserving crisp color/focus state swaps with zero spatial motion.
