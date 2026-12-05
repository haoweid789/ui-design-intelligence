# MOTION.md — Haven — Hospitality & Stays Motion Choreography (v2.2.0)

**Mandate:** Every hospitality marketplace, stay discovery grid, pill search bar, reservation rail, and host console built with `uikit-haven` MUST ship with calm, tactile, GPU-composited motion on the first pass. Haven's motion language mirrors boutique hospitality—warm responsive feedback without gimmicky bounce, heavy blur thrash, or layout-shifting transitions—while strictly honoring `prefers-reduced-motion`, offscreen animation pause, and no-JS visibility.

---

## 1. Timing Curves, Durations & Stagger Matrix

Derived from empirical marketplace motion physics, Haven standardizes on three easing curves and three durations:

| Motion Primitive | Profile Slug | Duration / Token | Easing Function | Compositor Properties | Hospitality Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Stay Card Lift** | `stay-card-lift` | `240ms` (`--duration-base`) | `--ease-spring` (`cubic-bezier(0.175, 0.885, 0.35, 1.1)`) | `transform: translate3d`, `box-shadow` | `.hv-stay-card:hover` gentle `-3px` float on pointer hover |
| **Pill Search Expand** | `pill-search-expand` | `240ms` (`--duration-base`) | `--ease-expand` (`cubic-bezier(0.1, 0.9, 0.2, 1)`) | `box-shadow`, `transform`, `opacity` | `.hv-search-pill:focus-within` elevation bloom & search orb `"Search"` expansion |
| **Wishlist Heart Pop** | `wishlist-heart-pop` | `240ms` (`--duration-base`) | `--ease-spring` (`cubic-bezier(0.175, 0.885, 0.35, 1.1)`) | `transform: scale` | `.hv-heart-pop` (`0.84 -> 1.22 -> 1.0`) when saving a stay to wishlist |
| **Gallery Crossfade** | `gallery-crossfade` | `260ms` | `--ease-glide` (`cubic-bezier(0.2, 0, 0, 1)`) | `opacity`, `transform: scale` | `.hv-gallery-fade` smooth photo-plate slide transition on dot/arrow click |
| **Sheet Glide Up** | `sheet-glide-up` | `240ms` (`--duration-base`) | `--ease-expand` (`cubic-bezier(0.1, 0.9, 0.2, 1)`) | `opacity`, `transform: translate3d` | `.hv-sheet-glide` search popovers, mobile drawer, command palette, filter modals |
| **Section Reveal** | — | `400ms` (`--duration-slow`) | `--ease-glide` (`cubic-bezier(0.2, 0, 0, 1)`) | `opacity`, `transform: translate3d` | `<ScrollReveal />` (`.hv-reveal`) marketplace grid entrances |
| **Skeleton Shimmer** | — | `1500ms` | `cubic-bezier(0, 0, 1, 1) infinite` | `transform: translate3d` | `.hv-shimmer-track::after` loading stay card placeholders |

### Stagger Matrix
- **Stay Card Grid (Desktop 4-up / Tablet 2-up)**: Stagger siblings by column index (`delayMs={(idx % 4) * 50}`) capped at `150ms` so the first visible row finishes settling in `<= 550ms`.
- **Category Ribbon / Horizontal Carousels**: NEVER stagger individual offscreen cards inside an `overflow-x-auto` track—reveal the outer container cleanly as one unit (`delayMs={0}`).
- **Modal & Popover Sheets**: `0ms` delay (instant response to user click or `⌘K` keystroke).

---

## 2. Signature Compositor-Only Keyframes (`tokens.css`)

All five keyframes animate strictly `transform` and `opacity` on the compositor thread:

```css
@keyframes hvCardReveal {
  from { opacity: 0; transform: translate3d(0, 10px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes hvHeartPop {
  0% { transform: scale(0.84); }
  55% { transform: scale(1.22); }
  100% { transform: scale(1); }
}

@keyframes hvGalleryFade {
  from { opacity: 0.45; transform: scale(1.015); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes hvSheetGlide {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@keyframes hvShimmer {
  0% { transform: translate3d(-100%, 0, 0); }
  100% { transform: translate3d(100%, 0, 0); }
}
```

---

## 3. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Stay Listing Cards** | Gentle `-3px` lift on pointer hover without shifting adjacent cards | `.hv-stay-card` (`tokens.css`) |
| **Stay Photo Gallery Slides** | Smooth `260ms` fade + `1.015 -> 1.0` settle on pagination dot click | `.hv-gallery-fade` (`StayListingCard.tsx`) |
| **Wishlist Heart Toggle** | Tactile `.hv-heart-pop` ONLY on unsaved → saved transition (`aria-pressed="true"`) | `.hv-heart-pop` (`StayListingCard.tsx`) |
| **Global Pill Search Bar** | Shadow bloom on `:focus-within`; popovers arrive via `.hv-sheet-glide` | `.hv-search-pill`, `.hv-sheet-glide` (`PillSearchBar.tsx`) |
| **Primary Coral CTAs** | Instant hover darkening (`#e63956` → `#cc2945`) + subtle `0.985` active press scale | `.hv-btn-primary` (`tokens.css`) |
| **Below-the-Fold Bands** | Calm `10px -> 0` vertical settle (`400ms --ease-glide`) with column stagger | `<ScrollReveal delayMs={(idx % 4) * 50}>` (`ScrollReveal.tsx`) |
| **Command Palette & Mobile Nav** | `14px -> 0` upward sheet arrival over `var(--backdrop)` scrim | `.hv-sheet-glide` (`CommandPalette.tsx`, `StayMarketplaceShell.tsx`) |
| **Loading Stay Skeletons** | Soft horizontal translucent coral wash sweep matching final card aspect ratio | `.hv-shimmer-track` (`tokens.css`) |

---

## 4. Technical Safeguards: Offscreen Pause, No-JS & Reduced Motion

### A. No-JS & Pre-Hydration Visibility Policy
1. `tokens.css` hides `.hv-reveal` **only** when `html.js-ready` is set by `<ScrollReveal />` on client hydration.
2. `@media (scripting: none)` explicitly guarantees `.hv-reveal { opacity: 1; transform: none; }`.
3. On mount, `ScrollReveal.tsx` immediately checks `el.getBoundingClientRect().top < window.innerHeight - 24` so above-the-fold and hash-linked stays reveal synchronously without waiting for an observer tick.
4. A passive `scroll` fallback accompanies `IntersectionObserver`, and both disconnect immediately once revealed—ensuring zero stay cards ever stay stuck at `opacity: 0`.

### B. Offscreen Ambient Animation Pause (`IntersectionObserver`)
Any container rendering looping ambient animations (such as `.hv-shimmer-track` skeleton grids or live host availability pulses) MUST attach an `IntersectionObserver` toggling `data-offscreen="true"` when outside the viewport. `tokens.css` enforces:

```css
[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after {
  animation-play-state: paused !important;
}
```

### C. `prefers-reduced-motion: reduce` Policy
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` zeroes out `transition`, `animation`, and `transform` while forcing `opacity: 1 !important` across `.hv-reveal`, `.hv-stay-card`, `.hv-search-pill`, `.hv-btn-primary`, `.hv-card-reveal`, `.hv-heart-pop`, `.hv-gallery-fade`, `.hv-sheet-glide`, and `.hv-shimmer-track::after`.
- **React (`ScrollReveal.tsx`)**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` so state changes remain crisp and accessible with zero spatial travel.
