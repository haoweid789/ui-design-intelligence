# MOTION.md — Chrono Motion Choreography Specification (v2.2.0)

**Mandate:** Every scheduling landing page, 3-pane booking flow, and calendar console built with `uikit-chrono` MUST ship with crisp, compositor-only motion wired on the first pass. Chrono motion communicates mechanical timepiece precision—instant tactile slot snaps, crisp expo decelerations, gentle confirmation pops, and zero sluggish blur lag.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Curve | Compositor Properties | Approved Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Micro-Press & Hover** | `150ms` (`--duration-fast`) | `var(--ease-expo)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `opacity`, `transform` | `.cr-btn-primary` hover & `active:scale(0.985)` bevel press |
| **Slot Snap & Chevron** | `160ms`–`200ms` | `var(--ease-slot)` (`cubic-bezier(0.19, 1, 0.22, 1)`) | `transform` (`translate3d`) | Time slot selection, `12h`/`24h` switch, `.cr-arrow-cta` `+3px` shift |
| **Booking Confirmation Pop** | `220ms` | `var(--ease-bounce)` (`cubic-bezier(0.2, 0.9, 0.25, 1.15)`) | `opacity`, `transform` (`scale3d`) | `crSlotPop` inline booked chip & confirmation banner |
| **Drawer, Palette & Accordion** | `260ms` (`--duration-base`) | `var(--ease-expo)` | `grid-template-rows`, `opacity`, `transform` | Mobile nav drawer, `⌘K` palette, `.cr-accordion-body` FAQ/details |
| **Scroll Reveal Settle** | `420ms` (`--duration-slow`) | `var(--ease-expo)` | `opacity`, `transform` (`translate3d`) | `.cr-reveal` & `crFadeRise` section headings, cards, & pricing bands |
| **Confirmation Sweep** | `1800ms` | `var(--ease-expo)` | `opacity`, `transform` (`translate3d`) | `crSweep` subtle sheen across confirmed booking cards |
| **Skeleton Pulse** | `1500ms` | `ease-in-out infinite` | `opacity` (`0.45` ↔ `0.90`) | `crSkeletonPulse` calendar slot & table loading skeletons |
| **Calendar Sync Contour** | `1100ms` | `linear infinite` | `stroke-dashoffset` | `crSyncDash` live CalDAV/timezone sync connector line |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Hero Headline & Booking Widget** | Immediate crisp upward settle (`10px -> 0`) on initial mount (`0ms`–`90ms` stagger) | `.cr-fade-rise` / `<ScrollReveal delayMs={0..90}>` |
| **Inline Hero Booked Chip** | Subtle tactile scale settle (`0.96 -> 1.02 -> 1.0`) when confirmed | `.cr-slot-pop` (`@keyframes crSlotPop`) |
| **Primary Bevel CTAs** | Subtle `0.92` hover opacity + `scale(0.985)` press + `+3px` arrow glide | `.cr-btn-primary` + `.cr-arrow-cta` |
| **3-Pane Slot Selection** | Instant border/surface transition (`160ms`) + `cr-slot-pop` status readout | `templates/BookingSlotPicker.tsx` |
| **Weekly Day Toggles (`role="switch"`)** | Smooth thumb slide (`translate-x-0.5` ↔ `translate-x-4`) | `templates/AvailabilityScheduleEditor.tsx` |
| **Below-the-Fold Cards & Pricing** | Compositor-only vertical settle (`+45ms` to `+75ms` sibling stagger) | `<ScrollReveal delayMs={idx * 60}>` |
| **Horizontal Integration / Slot Rails** | Entire rail reveals together—never individual right-edge cards | `<ScrollReveal>` wrapping outer `overflow-x-auto` wrapper |
| **Collapsible Routing Rules / FAQs** | Smooth CSS Grid height + opacity expansion without layout snap | `.cr-accordion-body[data-open="true"]` |
| **Loading Calendar Grids** | Compositor-only opacity pulse paused automatically when offscreen | `.cr-skeleton` + `[data-offscreen="true"]` |
| **Live Calendar Sync Connectors** | Subtle dashed SVG stroke flow paused automatically when offscreen | `.cr-sync-line` (`@keyframes crSyncDash`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (`templates/ScrollReveal.tsx`)
1. **No-JS & SSR Visibility Guarantee**: `tokens.css` hides `.cr-reveal` ONLY under `html.js-ready .cr-reveal`, and `@media (scripting: none)` explicitly enforces `opacity: 1; transform: none;`. Content never stays invisible if JavaScript or observers fail.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, verify `el.getBoundingClientRect().top < window.innerHeight - 24`. If the section is already visible or above the fold (such as after reloading mid-page or clicking a hash anchor), immediately mark `visible = true`.
3. **Observer Fallback & One-Shot Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }` and call `io.disconnect()` the moment the element enters or sits above the viewport.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontal scroll rail (`overflow-x-auto`) in `<ScrollReveal>`—cards positioned beyond the right edge of the viewport will not trigger vertical intersection and can stall at `opacity: 0`. Always wrap the **outer rail container**.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
Any container housing looping `.cr-sweep`, `.cr-skeleton`, or `.cr-sync-line` animations MUST attach an `IntersectionObserver` toggling `data-offscreen="true"` when out of view. `tokens.css` automatically pauses those ambient loops via:

```css
[data-offscreen="true"] .cr-sweep,
[data-offscreen="true"] .cr-skeleton,
[data-offscreen="true"] .cr-sync-line {
  animation-play-state: paused;
}
```

### C. Zero Blur-Lag Rule
Never animate `filter: blur(...)`, `box-shadow`, `width`, or `top`/`left` on scroll reveals or slot cards. Every Chrono `@keyframes` block (`crFadeRise`, `crSweep`, `crSlotPop`, `crSkeletonPulse`, `crSyncDash`) is strictly restricted to GPU-composited `transform`, `opacity`, and SVG `stroke-dashoffset`.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` clears `animation`, `transition`, and `transform` across `.cr-reveal`, `.cr-btn-primary`, `.cr-arrow-cta`, `.cr-accordion-body`, `.cr-fade-rise`, `.cr-slot-pop`, `.cr-sweep`, `.cr-skeleton`, and `.cr-sync-line`, keeping all elements at `opacity: 1`.
- **React (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` with zero entrance delay while preserving instant button, toggle, and focus-ring feedback.
