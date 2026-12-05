# Arena — Console Store Motion Choreography (`MOTION.md` v2.2.0)

Arena's motion vocabulary channels console launch hardware responsiveness: crisp **cyan-ring hover detents**, deliberate **channel-band glides**, subtle **theater backdrop fades**, and restrained **live network pulses**. Every animation animates strictly GPU-composited properties (`transform`, `opacity`, and subtle border/shadow focus rings).

---

## 1. Easing Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--ar-ease-glide` | `cubic-bezier(0.22, 1, 0.36, 1)` | Channel band entrances, modal fades, and smooth panel transitions |
| `--ar-ease-ring` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | Tactile game tile hover-scale lift and genre tab pill detent |
| `--ar-ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Header navigation states, checkbox toggles, and dropdown menus |
| `--ar-dur-snap` | `160ms` | Tab pill selection, wishlist heart bounce, and border color shifts |
| `--ar-dur-tile` | `220ms` | `.ar-tile` cyan-ring scale (`1 -> 1.015`) and elevation settle |
| `--ar-dur-reveal` | `420ms` | Below-the-fold `.ar-reveal` vertical entrance (`12px -> 0`) |

---

## 2. Motion Profile (`meta.json → motionProfile`)

1. **`tile-cyan-ring-scale`**: On pointer hover or `:focus-within`, `.ar-tile` lifts `translate3d(0, -3px, 0) scale(1.015)` over `220ms` (`--ar-ease-ring`) while lighting a crisp `2px` `#38bdf8` cyan perimeter ring.
2. **`channel-band-glide`**: Major chapter sections enter along the Y-axis (`14px -> 0`, opacity `0 -> 1`) using `@keyframes arChannelBandGlide` (`420ms`, `--ar-ease-glide`).
3. **`hero-backdrop-fade`**: The studio hero image settles from `scale(1.03)` to `1.0` (`@keyframes arHeroBackdropFade`, `520ms`) without causing layout shift inside its locked `16 / 9` stage frame.
4. **`badge-live-pulse`**: Network status dots (`Arena Network Online · 99.98%`) breathe smoothly on a `2.4s` loop (`@keyframes arBadgeLivePulse`), automatically paused whenever the host section is offscreen.
5. **`tab-pill-shift`**: Genre filter pills and controller profile buttons trigger a tactile `0.96 -> 1.0` scale spring (`@keyframes arTabPillShift`, `160ms`).

---

## 3. Stagger Matrix

| Surface | Element Group | Stagger Step | Cap | Trigger |
| :--- | :--- | :---: | :---: | :--- |
| Hero Theater | Eyebrow → H1 → Lead → CTAs | `60ms` | `240ms` | Mount (immediate above-fold) |
| Game Tile Rail | Outer rail wrapper (`ScrollReveal`) | `0ms` (wrap track, not tiles) | `0ms` | Viewport (`threshold: 0.08`) |
| Hardware Specs | 2×2 telemetry cells on profile change | `40ms` | `120ms` | Profile tab selection |
| Release Calendar | Filtered release rows | `30ms` | `180ms` | Initial mount / filter reset |

> **Carousel Safety Rule**: Never wrap individual cards inside a horizontally scrollable track with `IntersectionObserver` scroll-reveal wrappers—always wrap the outer carousel section so off-screen right-hand tiles never remain stuck invisible when scrolling sideways.

---

## 4. Offscreen Pause, Reduced Motion & No-JS Safety

- **Offscreen Ambient Pause**: Attach an `IntersectionObserver` to hero and telemetry sections setting `data-offscreen="true"` when outside the viewport. CSS automatically halts looping animations:
  ```css
  [data-offscreen="true"] .ar-live-pulse,
  [data-offscreen="true"] .ar-skeleton {
    animation-play-state: paused;
  }
  ```
- **Reduced Motion Compliance**: Under `@media (prefers-reduced-motion: reduce)`, all `@keyframes` animations are disabled (`animation: none !important`), tile hover scales stay flat (`transform: none`), and `.ar-reveal` elements render immediately at `opacity: 1`.
- **No-JS & Hydration Resilience**: `.ar-reveal` starts visible by default unless `html.js-ready` is applied by `ScrollReveal.tsx` (which also checks `getBoundingClientRect().top < window.innerHeight - 24` synchronously on mount). Under `@media (scripting: none)`, content stays `opacity: 1; transform: none;`.
