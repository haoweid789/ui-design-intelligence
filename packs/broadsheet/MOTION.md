# MOTION.md — Broadsheet — Tech Editorial Motion Choreography (v2.2.0)

**Mandate:** Every magazine front page, chronological StoryStream feed, hardware review deck, and headless CMS workspace built with `uikit-broadsheet` MUST ship with crisp, editorial, GPU-composited motion on the first pass. Broadsheet motion feels like a high-speed press line paired with a live newsroom wire—decisive headline slam-ins, crisp `1px` border pops, steady ticker glides, snappy bookmark confirmations, and taut category-pill shifts—with zero floaty blur lag, zero soft drop-shadow blooms, automatic offscreen pausing, and strict reduced-motion compliance.

---

## 1. Timing & Empirical Easing Curves

| Motion Profile Slug | Duration / Token | Easing Curve (`cubic-bezier`) | Compositor Properties | Broadsheet Editorial Usage |
| :--- | :--- | :--- | :--- | :--- |
| **`headline-slam-in`** | `380ms` (`--duration-slow`) | `--ease-slam` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d, scale`, `opacity` | Cover headlines & section entrances via `<ScrollReveal variant="headline">` and `.bs-headline-slam` |
| **`story-tile-border-pop`** | `140ms`–`220ms` (`--duration-fast` / `--duration-base`) | `--ease-snap` (`cubic-bezier(0.32, 0.72, 0, 1)`) | `transform: scale`, `border-color` | Active/selected StoryStream tile perimeter pop (`.bs-tile-pop`) and `1px` hover border lock (`.bs-story-tile`) |
| **`stream-ticker-glide`** | `28s` (`--duration-ticker`) | `linear infinite` | `transform: translate3d` | Live breaking-wire ticker strip (`.bs-ticker-track`) with pause-on-hover, toggle control, & offscreen pause |
| **`bookmark-snap`** | `220ms` (`--duration-base`) | `--ease-snap` (`cubic-bezier(0.32, 0.72, 0, 1)`) | `transform: scale` | Tactile `0.84 -> 1.18 -> 1.0` scale pop (`.bs-bookmark-snap`) when starring/saving a dispatch |
| **`category-pill-shift`** | `140ms` (`--duration-fast`) | `--ease-snap` (`cubic-bezier(0.32, 0.72, 0, 1)`) | `transform: translate3d`, `opacity`, `background-color` | Active section & StoryStream desk filter pill activation (`.bs-pill-shift`) |

---

## 2. Stagger Matrix & Element-to-Motion Mapping

| UI Element | Stagger Cadence | Required Motion Behavior | Implementation Primitive (`tokens.css` / `templates/`) |
| :--- | :--- | :--- | :--- |
| **Masthead Cover Headline** | `0ms` (immediate) | Crisp `18px -> 0` slam-in (`380ms --ease-slam`) on initial paint | `.bs-headline-slam` or `<ScrollReveal variant="headline">` |
| **Feature Color-Block Pair** | `60ms` per card (`0ms`, `60ms`) | Decisive vertical entrance without overshooting | `<ScrollReveal delayMs={idx * 60}>` wrapping `<FeatureBlockCard>` |
| **StoryStream Timeline Rows** | `45ms` per row (capped at `180ms`) | Progressive reveal along the dashed ultraviolet rail | `<ScrollReveal delayMs={Math.min(idx * 45, 180)}>` |
| **Horizontal Review Rails** | `0ms` (rail-level only) | Entire horizontal track enters together—never wrap off-screen cards | `<ScrollReveal>` on outer `overflow-x-auto` container only |
| **Live Wire Ticker Strip** | Continuous (`28s` loop) | Smooth horizontal marquee pausing on hover, click, & offscreen | `.bs-ticker-track` + `data-paused` + `data-offscreen` in `EditorialStreamShell.tsx` |
| **Bookmark Star Button** | Instant on save | Fires `bsBookmarkSnap` only when transitioning unsaved -> saved | `.bs-bookmark-snap` in `StoryStreamTimeline.tsx` & `FeatureBlockCard.tsx` |
| **Desk Category Pills** | Instant on click | Crisp `-2px -> 0` snap settle on newly activated pill | `.bs-category-pill` + `.bs-pill-shift` |
| **Story Headlines & Arrow CTAs** | `140ms --ease-glide` | Headline shifts to `--bs-link-hover`; arrow nudges `+3px` right | `.bs-story-headline`, `.bs-arrow-cta svg` |
| **Loading Feed Skeletons** | `1500ms` ambient loop | Flat opacity pulse (`0.44 -> 0.86`) matching tile layout | `.bs-skeleton` paused automatically under `[data-offscreen="true"]` |

---

## 3. CSS Keyframes (`tokens.css`)

All Broadsheet keyframes stay compositor-friendly (`transform` and `opacity`, plus crisp `1px` border state snap):

```css
@keyframes bsHeadlineSlam {
  from { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.985); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes bsTileBorderPop {
  0% { transform: scale(0.992); border-color: var(--border); }
  55% { transform: scale(1.004); border-color: var(--primary); }
  100% { transform: scale(1); border-color: var(--primary); }
}

@keyframes bsStreamTicker {
  0% { transform: translate3d(0%, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}

@keyframes bsBookmarkSnap {
  0% { transform: scale(0.84); }
  58% { transform: scale(1.18); }
  100% { transform: scale(1); }
}

@keyframes bsPillShift {
  0% { opacity: 0.72; transform: translate3d(0, -2px, 0); }
  100% { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes bsSkeletonPulse {
  0%, 100% { opacity: 0.44; }
  50% { opacity: 0.86; }
}
```

---

## 4. Technical Contracts & Edge-Case Guards

### A. No-JS Visibility & Bulletproof `ScrollReveal` (`templates/ScrollReveal.tsx`)
1. **No-JS & Pre-Hydration Safety**: `tokens.css` only sets `opacity: 0` on `.bs-reveal` when `html.js-ready` is present, and `@media (scripting: none)` explicitly guarantees `opacity: 1; transform: none;`. Server-rendered HTML and JavaScript-disabled readers always see complete headlines and stories immediately.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` tests `el.getBoundingClientRect().top < window.innerHeight - 24` and reveals immediately so above-the-fold cover stories or deep-linked hash sections never flash invisible.
3. **Reduced-Motion & Observer Guard**: Immediately reveals when `prefers-reduced-motion: reduce` matches or when `IntersectionObserver` is unavailable.
4. **Trigger-Once Disconnect + Passive Scroll Fallback**: Calls `io.disconnect()` upon first intersection and backs it with a passive `scroll` listener cleaned up on reveal or unmount.
5. **Horizontal-Rail Outer-Wrapper Rule**: Wrap the outer `overflow-x-auto` track in `<ScrollReveal>`, NEVER individual cards scrolled past the right viewport edge.

### B. Offscreen Ambient Animation Pause (`IntersectionObserver`)
- `EditorialStreamShell.tsx` attaches an `IntersectionObserver` to the live-wire ticker strip and toggles `data-offscreen="true"` whenever the ticker scrolls out of view.
- `tokens.css` enforces:
  ```css
  [data-offscreen="true"] *,
  [data-offscreen="true"] *::before,
  [data-offscreen="true"] *::after {
    animation-play-state: paused !important;
  }
  ```
- Any container rendering `.bs-ticker-track` or `.bs-skeleton` MUST apply `data-offscreen="true"` when outside the viewport so long editorial sessions consume zero idle GPU budget.

---

## 5. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React respect reduced-motion preferences unconditionally:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across `.bs-reveal`, `.bs-headline-slam`, `.bs-tile-pop`, `.bs-ticker-track`, `.bs-bookmark-snap`, `.bs-pill-shift`, `.bs-skeleton`, `.bs-story-tile`, `.bs-category-pill`, `.bs-btn-primary`, and `.bs-arrow-cta svg`.
- **Interactive Ticker Control**: Even when reduced motion is off, readers can pause the live-wire ticker at any moment using the explicit `Pause` / `Play` button (`aria-pressed`) or by hovering over the strip.
- **Photography Discipline**: Never apply scale-zoom hover transforms on article photographs inside story tiles—static framing prevents motion fatigue during rapid StoryStream scanning.
