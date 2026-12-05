# Mint — Developer Docs — Motion Choreography Specification (`v2.2.0`)

Documentation interfaces reward precision, speed, and zero reading fatigue. Mint's motion grammar is strictly **compositor-only** (`transform` and `opacity` exclusively—never animating `width`, `height`, `top`, `left`, `margin`, or `filter: blur()`), keeping every interaction crisp between `140ms` and `360ms` while ensuring long-form reading surfaces remain calm.

---

## 1. Timing Curves & Duration Tokens

| Token | Value | Role |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Sidebar hover tint, TOC heading activation, HTTP tab switching |
| `--duration-base` | `200ms` | Emerald active rail slide, live JSON response reveal, copy badge confirmation |
| `--duration-slow` | `360ms` | Callout subtle rise and `<ScrollReveal />` documentation card entrance |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Decisive exponential deceleration for active rails, callouts, and scroll reveals |
| `--ease-spring` | `cubic-bezier(0.34, 1.36, 0.64, 1)` | Subtle tactile overshoot reserved exclusively for copy confirmation pop and CTA press recovery |
| `--ease-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp vertical arrival for live Try-It REST JSON responses |
| `--ease-snap` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Snappy TOC heading highlight, sidebar row hover, and code language tab transitions |

---

## 2. Signature Motion Profile (5 Named Primitives + Utility)

| Motion ID | CSS Class / Keyframe | Duration & Curve | Composited Properties | Trigger & Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`rail-indicator-slide`** | `.mt-rail-indicator` / `@keyframes mtRailSlide` | `200ms var(--ease-out)` | `opacity`, `transform: scaleY(0.35 -> 1)` | Fires when selecting a new document in the left sidebar rail; anchors the `2.5px` leaf-emerald active bar without layout reflow. |
| **`response-json-reveal`** | `.mt-json-reveal` / `@keyframes mtJsonReveal` | `200ms var(--ease-expo)` | `opacity`, `transform: translate3d(0, 6px, 0) -> 0` | Fires on every `Send Request` execution in `ApiPlaygroundPanel.tsx` (keyed by request sequence) so the new HTTP status and JSON body visibly refresh. |
| **`callout-subtle-rise`** | `.mt-callout-enter` / `@keyframes mtCalloutRise` | `360ms var(--ease-out)` | `opacity`, `transform: translate3d(0, 8px, 0) -> 0` | Gently settles callout boxes, multi-tab code slabs, and the `⌘K` command dialog onto the drafting sheet. |
| **`copy-badge-confirm`** | `.mt-copy-pop` / `@keyframes mtCopyConfirm` | `200ms var(--ease-spring)` | `opacity`, `transform: scale(0.84 -> 1.06 -> 1)` | Confirms clipboard copy with a crisp emerald checkmark pop inside `ApiPlaygroundPanel` and `CalloutCodeCard` for `2000ms`. |
| **`toc-heading-fade`** | `.mt-toc-active` / `@keyframes mtTocFade` | `140ms var(--ease-snap)` | `opacity`, `transform: translate3d(-4px, 0, 0) -> 0` | Signals the active On-This-Page heading in the sticky right rail as the reader scrolls or jumps between anchors. |
| *Loading Skeleton (Utility)* | `.mt-skeleton` / `@keyframes mtSkeletonPulse` | `1600ms cubic-bezier(0.4, 0, 0.6, 1) infinite` | `opacity: 0.45 -> 0.85 -> 0.45` | Gentle placeholder pulse while fetching OpenAPI specs or live sandbox responses. |

---

## 3. Stagger Matrix

Keep staggers restrained so documentation portals never feel sluggish:

| Surface | Element Group | Base Delay | Step Increment | Max Total Stagger |
| :--- | :--- | :--- | :--- | :--- |
| **Portal Landing Grid** | Quickstart / SDK cards (`ScrollReveal`) | `0ms` | `+55ms` per card | `220ms` (cap at 4 cards) |
| **Telemetry Strip** | `EndpointMetricCard` row | `0ms` | `+45ms` per card | `180ms` |
| **Schema Property Table** | Parameter rows | `0ms` (no stagger) | `0ms` | Immediate visibility for fast scanning |
| **Code Tabs / Playground** | Tab switch & JSON reveal | `0ms` | `0ms` | Instant response (`140ms–200ms`) |

> **Horizontal Track Safety Rule**: When wrapping horizontally scrolling carousels or tab tracks (`overflow-x-auto`), place `<ScrollReveal>` on the **outer container**—never on individual off-screen cards to the right—so horizontal items never remain stranded at `opacity: 0`.

---

## 4. `prefers-reduced-motion` Policy

Mint honors `prefers-reduced-motion: reduce` at both the CSS and JavaScript levels:

1. **CSS Layer (`tokens.css`)**: Under `@media (prefers-reduced-motion: reduce)`, `.mt-reveal`, `.mt-rail-indicator`, `.mt-json-reveal`, `.mt-callout-enter`, `.mt-copy-pop`, `.mt-toc-active`, `.mt-sheet-card`, `.mt-primary-btn`, and `.mt-skeleton` force `opacity: 1 !important`, `transform: none !important`, `transition: none !important`, and `animation: none !important`.
2. **JS Layer (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` without attaching observers.
3. **Functional Feedback Preserved**: Color state transitions (active emerald sidebar pill, `"Copied"` text label, HTTP status badge updates) still update instantaneously so reduced-motion users receive identical functional feedback.

---

## 5. Offscreen Animation Pause Policy

Ambient/repeating animations (such as `.mt-skeleton` loaders or any custom animated telemetry indicator) MUST pause whenever their section leaves the viewport:

- Attach an `IntersectionObserver` to any section hosting repeating ambient motion and toggle `data-offscreen="true"` when `!entry.isIntersecting`.
- `tokens.css` enforces:
  ```css
  [data-offscreen="true"] .mt-skeleton,
  .mt-skeleton[data-offscreen="true"] {
    animation-play-state: paused !important;
  }
  ```
- Additionally, pause timers or polling loops on `document.visibilityState === "hidden"`.

---

## 6. No-JS & Observer-Fallback Visibility Policy

Content MUST remain 100% readable if JavaScript fails, hydrates late, or runs in a browser without `IntersectionObserver`:

1. `.mt-reveal` is **visible by default** (`opacity: 1`). Initial hidden state applies ONLY when `html.js-ready .mt-reveal` is active.
2. `@media (scripting: none)` explicitly pins `.mt-reveal` to `opacity: 1; transform: none;`.
3. `ScrollReveal.tsx` checks `typeof IntersectionObserver === "undefined"`, evaluates `getBoundingClientRect()` immediately on mount for above-the-fold sections, and attaches a passive `scroll` fallback listener so zero content can ever stall invisible.
