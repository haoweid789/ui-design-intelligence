# MOTION.md — Microfeed — Social Stream Motion Choreography (v2.2.0)

**Mandate:** Every conversation rail, composer sheet, and mentions stream built with `uikit-microfeed` ships with crisp, restrained, GPU-composited motion on the first pass. Microfeed motion feels instantaneous and tactile—never sluggish or theatrical—using five calibrated primitives (`like-heart-pop`, `post-row-insert`, `repost-spin-snap`, `composer-sheet-rise`, `tab-underline-glide`) that honor `prefers-reduced-motion` and pause offscreen automatically.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Stream Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Like Heart Pop** (`like-heart-pop`) | `220ms` (`--duration-base`) | `--ease-spring` (`cubic-bezier(0.18, 0.9, 0.32, 1.18)`) | `transform: scale` | `.mf-heart-pop` tactile pulse (`0.82 -> 1.24 -> 1.0`) when liking a post |
| **Post Row Insert** (`post-row-insert`) | `260ms` | `--ease-glide` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: translate3d`, `opacity` | `.mf-row-insert` quiet downward settle when a new post or reply prepends |
| **Repost Spin Snap** (`repost-spin-snap`) | `260ms` | `--ease-snap` (`cubic-bezier(0.2, 0.85, 0.35, 1)`) | `transform: rotate`, `scale` | `.mf-repost-snap` crisp half-turn confirmation when reposting an entry |
| **Composer Sheet Rise** (`composer-sheet-rise`) | `220ms` (`--duration-base`) | `--ease-glide` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: translate3d`, `scale`, `opacity` | `.mf-sheet-rise` opening of reply composer modal, `⌘K` palette, and mobile drawer |
| **Tab Underline Glide** (`tab-underline-glide`) | `180ms` | `--ease-snap` (`cubic-bezier(0.2, 0.85, 0.35, 1)`) | `transform: scaleX`, `opacity` | `.mf-tab-indicator` crisp active bar shift between `Following`, `For You`, and `Media` |
| **Section Scroll Reveal** | `340ms` (`--duration-slow`) | `--ease-glide` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: translate3d`, `opacity` | `<ScrollReveal />` (`.mf-reveal` + `.is-in`) for secondary landing bands |

---

## 2. Element-to-Motion Mapping & Stagger Matrix

| UI Element | Required Behavior | Stagger Cap | Implementation Primitive |
| :--- | :--- | :--- | :--- |
| **Newly Published Post / Reply** | Immediate `translate3d(0, -10px, 0) -> 0` arrival at rail top | `0ms` (instant) | `.mf-row-insert` (`@keyframes mfPostRowInsert`) |
| **Heart Like Action** | Trigger pop ONLY on transition `false -> true` (`aria-pressed`) | `0ms` | `.mf-heart-pop` (`@keyframes mfLikeHeartPop`) |
| **Repost Toggle** | Trigger `180deg` snap ONLY on transition `false -> true` | `0ms` | `.mf-repost-snap` (`@keyframes mfRepostSpinSnap`) |
| **Feed Scope Tabs** | Scale-X underline glide (`0.35 -> 1.0`) under active tab | `0ms` | `.mf-tab-indicator` (`@keyframes mfTabUnderlineGlide`) |
| **Reply Sheet / `⌘K` Palette** | Crisp `14px` upward settle with `0.985 -> 1.0` scale | `0ms` | `.mf-sheet-rise` (`@keyframes mfComposerSheetRise`) |
| **Secondary Feature / Pricing Bands** | Calm `8px` vertical reveal below the fold | `40ms`–`60ms` (max `180ms`) | `<ScrollReveal delayMs={idx * 50}>` |
| **Live Stream Status Dot** | Soft `2.2s` opacity/scale pulse paused when offscreen | Continuous | `.mf-live-dot` + `[data-offscreen="true"]` |

---

## 3. Signature CSS Keyframes (`tokens.css`)

```css
@keyframes mfLikeHeartPop {
  0% { transform: scale(0.82); }
  55% { transform: scale(1.24); }
  100% { transform: scale(1); }
}

@keyframes mfPostRowInsert {
  from { opacity: 0; transform: translate3d(0, -10px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes mfRepostSpinSnap {
  0% { transform: rotate(0deg) scale(0.92); }
  65% { transform: rotate(195deg) scale(1.1); }
  100% { transform: rotate(180deg) scale(1); }
}

@keyframes mfComposerSheetRise {
  from { opacity: 0; transform: translate3d(0, 14px, 0) scale(0.985); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}

@keyframes mfTabUnderlineGlide {
  from { opacity: 0.4; transform: scaleX(0.35); }
  to { opacity: 1; transform: scaleX(1); }
}
```

---

## 4. Safety Contracts: Reduced Motion, Offscreen Pause & No-JS Visibility

1. **No-JS & Pre-Hydration Visibility**: `.mf-reveal` starts hidden ONLY when `html.js-ready` is attached, and `@media (scripting: none)` explicitly resets `opacity: 1; transform: none;`. Above-the-fold hero content and stream posts are ALWAYS visible immediately on first paint.
2. **Immediate Mount Viewport Check**: `ScrollReveal.tsx` checks `el.getBoundingClientRect().top < window.innerHeight - 20` on mount before subscribing to `IntersectionObserver`, backed by a passive `scroll` fallback that removes itself once revealed.
3. **Offscreen Ambient Pause**: Any container hosting `.mf-live-dot` or ambient SVG telemetry marks attaches an `IntersectionObserver` toggling `data-offscreen="true"`, which triggers `animation-play-state: paused !important;` across descendants.
4. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Both `tokens.css` and `ScrollReveal.tsx` disable all spatial transforms, keyframe pops, spin snaps, and ambient pulses while preserving instant color and border state changes.
