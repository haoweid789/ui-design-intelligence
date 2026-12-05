# MOTION.md — Searchly Search API Motion Specification (v2.2.0)

**Mandate:** Searchly motion communicates **sub-10ms edge responsiveness**. Every keystroke in the search playground, facet chip toggle, latency gauge reading, and relevance formula re-sort must feel instantaneous, sharp, and compositor-only (`transform` and `opacity`). Never slow down query filtering with artificial debounce or gelatinous bounce, always pause repeating ambient indicators offscreen, keep all content visible without JavaScript, and honor `prefers-reduced-motion: reduce`.

---

## 1. Empirically Calibrated Easing Curves & Durations

Derived from live search-platform motion telemetry and tuned for high-frequency developer consoles:

| Token | Value | Role |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Button hover/active feedback, search-pill focus halo, tab swaps |
| `--duration-base` | `220ms` | `.sr-latency-snap` gauge bar lock, `.sr-hit-cascade` hit entry, palette mount |
| `--duration-slow` | `380ms` | `.sr-stage-fade` alternating stage entrances & `<ScrollReveal />` settles |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary swift deceleration for hit row cascades and score meter fills |
| `--ease-decel` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Measured deceleration for full-width midnight and light stage bands |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp control transitions and sub-10ms latency gauge locks |
| `--ease-spring` | `cubic-bezier(0.34, 1.45, 0.64, 1)` | Subtle tactile pop for newly activated removable facet filter chips |

---

## 2. Registered Motion Profile & Keyframes (`tokens.css`)

All 5 registered motion profile slugs plus loading shimmer are declared via 6 compositor-only `@keyframes` in `tokens.css` and bridged into `tokens/tailwind.css`:

| Profile Slug | CSS Class & Keyframe | Duration & Curve | Compositor Behavior |
| :--- | :--- | :--- | :--- |
| `hit-row-cascade` | `.sr-hit-cascade` (`@keyframes srHitRowCascade`) | `200ms var(--ease-out) both` | Staggered hit result entrance (`translate3d(0, 7px, 0)` → `0`, `opacity: 0` → `1`) via `--sr-stagger` (`35ms` steps, capped `175ms`) |
| `latency-bar-snap` | `.sr-latency-snap` (`@keyframes srLatencyBarSnap`) | `220ms var(--ease-snappy) both` | Sub-10ms latency gauge fill locking from `left center` (`scaleX(0.18)` → `1`, `opacity: 0.45` → `1`) on every query or mode update |
| `facet-chip-pop` | `.sr-facet-pop` (`@keyframes srFacetChipPop`) | `170ms var(--ease-spring) both` | Removable facet chip tactile pop (`scale(0.92)` → `1`, `opacity: 0.6` → `1`) when a facet filter activates |
| `stage-band-fade` | `.sr-stage-fade` (`@keyframes srStageBandFade`) | `340ms var(--ease-decel) both` | Playground frame, command palette dialog, and hero band entrance (`translate3d(0, 10px, 0)` → `0`, `opacity: 0` → `1`) |
| `score-meter-fill` | `.sr-score-fill` (`@keyframes srScoreMeterFill`) | `280ms var(--ease-out) both` | Horizontal relevance score bar reveal (`scaleX(0)` → `1` from `left center`) on hit rows and live ranking previews |
| *(Loading & Live Dot)* | `.sr-skeleton` / `.sr-telemetry-dot` (`@keyframes srSkeletonPulse`) | `1500ms` / `1900ms ease-in-out infinite` | Opacity-only pulse (`0.44 ↔ 0.88`) for loading hit skeletons and live edge status icons |

---

## 3. Stagger Matrix & Reveal Choreography

| Surface Pattern | Stagger Budget | Implementation Rule |
| :--- | :--- | :--- |
| **Above-the-Fold Hero & Console Header** | `0ms` (immediate paint) | Never hide hero headlines, search-pill inputs, or console chrome behind `opacity: 0`. |
| **Search Hit Rows (`InstantSearchPlayground`)** | `35ms` per hit (cap `175ms`) | Set `--sr-stagger: ${Math.min(idx * 35, 175)}ms` on `.sr-hit-cascade` rows so results feel instant, never sluggish. |
| **Below-the-Fold Landing Bands** | `0ms` – `60ms` | Wrap sections in `<ScrollReveal delayMs={0..60}>`. |
| **Feature & Pricing Card Grids** | `50ms` per card (cap `200ms`) | Pass `delayMs={Math.min(idx * 50, 200)}` to `<ScrollReveal>`. |
| **Horizontal Carousels (`overflow-x-auto`)** | Single outer container | NEVER wrap individual off-screen horizontal tiles in `<ScrollReveal>`; wrap the outer track container once. |

---

## 4. Safety, Offscreen Pause & Accessibility Contracts

### A. Offscreen Repeating Animation Pause (`[data-offscreen="true"]`)
Attach an `IntersectionObserver` to every container hosting repeating `.sr-skeleton` or `.sr-telemetry-dot` indicators (implemented directly in `templates/InstantSearchPlayground.tsx`):

```tsx
useEffect(() => {
  const el = stageRef.current;
  if (!el || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(el);
  return () => io.disconnect();
}, []);
```

`tokens.css` pauses all offscreen repeating animations automatically via `[data-offscreen="true"] .sr-skeleton, [data-offscreen="true"] .sr-telemetry-dot { animation-play-state: paused !important; }`.

### B. No-JS Visibility & Zero Stuck Reveals
1. `.sr-reveal` defaults to `opacity: 1; transform: none`. Pre-reveal hidden styles activate ONLY when `ScrollReveal.tsx` attaches `html.js-ready` during client hydration.
2. `@media (scripting: none)` explicitly pins `.sr-reveal` to `opacity: 1; transform: none`.
3. On mount, `ScrollReveal.tsx` evaluates `el.getBoundingClientRect().top < window.innerHeight - 24` immediately so above-the-fold and `#hash`-jumped sections reveal synchronously with zero flash, and disconnects its observer after a single trigger.

### C. Reduced-Motion Enforcement (`prefers-reduced-motion: reduce`)
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important` across every `.sr-*` animation and transition class.
- **React (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` synchronously in `useEffect` and renders visible immediately.
