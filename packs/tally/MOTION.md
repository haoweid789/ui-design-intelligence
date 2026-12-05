# MOTION.md — Tally — Corporate Spend Choreography & Physics (v2.2.0)

## 1. Motion Philosophy

Corporate finance software should feel instantaneous, verifiable, and mechanically grounded — like a calibrated check-stamp or a crisp ledger sheet sliding into alignment. Tally motion eliminates decorative bounce and sluggish opacity fades in favor of **fast exponential deceleration** (`120ms`–`420ms`), strict **compositor-only properties** (`transform`, `opacity`), and deterministic arrival states.

---

## 2. Empirical Timing & Easing Token Matrix

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-instant` | `120ms` | Button press scale (`0.985`), tab pill switch, checkbox toggle |
| `--duration-fast` | `160ms` | Ledger row snap (`ledger-row-snap`), hairline border hover, arrow nudge |
| `--duration-base` | `260ms` | Command palette & detail sheet reveal (`sheet-crisp-reveal`), approval check pop (`approval-check-pop`) |
| `--duration-slow` | `420ms` | Policy utilization bar fill (`policy-bar-fill`), viewport section reveal |
| `--ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | Razor-fast snap with zero overshoot for filter pills and ledger rows |
| `--ease-crisp` | `cubic-bezier(0.16, 1, 0.3, 1)` | Exponential deceleration for modal sheets, drawers, and policy meters |
| `--ease-tilt` | `cubic-bezier(0.22, 1, 0.36, 1)` | Controlled damping for metallic virtual card tilt and specular sweep |
| `--ease-pop` | `cubic-bezier(0.28, 1.1, 0.74, 1)` | Brief `1.14x` tactile overshoot exclusively for approval confirmation checks |

---

## 3. Five Signature Motion Profiles

| Profile Slug | Keyframe / Mechanism | Duration & Curve | Properties Animated | Surface Application |
| :--- | :--- | :--- | :--- | :--- |
| **`ledger-row-snap`** | `@keyframes tlLedgerSnap` (`.tl-ledger-row`) | `160ms` `--ease-snap` | `opacity`, `transform: translate3d(0, 4px, 0)` | Newly filtered or freshly approved expense ledger rows |
| **`policy-bar-fill`** | `@keyframes tlPolicyFill` (`.tl-policy-bar`) | `420ms` `--ease-crisp` | `transform: scaleX(0 -> 1)` | Department spend-cap gauges and virtual card utilization tracks |
| **`card-metallic-tilt`** | Pointer tilt + `@keyframes tlCardSheen` (`.tl-card-sheen`) | `260ms` `--ease-tilt` (tilt) / `4.8s` ambient sweep | `transform: perspective(900px) rotateX/Y`, `translate3d` sheen | `<VirtualCardWidget />` metallic chassis micro-tilt (`±4deg` cap) and subtle diagonal sheen |
| **`sheet-crisp-reveal`** | `@keyframes tlSheetReveal` (`.tl-sheet-enter`, `.tl-reveal`) | `260ms`–`420ms` `--ease-crisp` | `opacity`, `transform: translate3d(0, 10px, 0)` | `<CommandPalette />`, mobile drawer, `<ScrollReveal />` bands |
| **`approval-check-pop`** | `@keyframes tlApprovalPop` (`.tl-approval-pop`) | `260ms` `--ease-pop` | `transform: scale(0.78 -> 1.14 -> 1)` | One-click expense approval checkmark badge confirmation |

---

## 4. Stagger Matrix

- **KPI Summary Strip (3 cards)**: `0ms`, `60ms`, `120ms` (`--tl-delay`). Cap total stagger span at `180ms`.
- **Ledger Filter Results**: `0ms`–`90ms` max (`20ms` per visible row, capped at first 5 rows so long ledgers never crawl).
- **Horizontal Tracks (`overflow-x-auto`)**: Wrap the outer rail in a single `<ScrollReveal>` (`0ms`) rather than individual off-screen cards so horizontal items never stall at `opacity: 0`.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Policies

### Offscreen Ambient Animation Pause
Any container hosting continuous ambient effects (such as `.tl-card-sheen`) MUST observe visibility via `IntersectionObserver` and toggle `data-offscreen="true"` when outside the viewport. `tokens.css` pauses all child and pseudo-element animations automatically:

```css
[data-offscreen="true"] *,
[data-offscreen="true"] *::before,
[data-offscreen="true"] *::after {
  animation-play-state: paused !important;
}
```

### Reduced Motion (`prefers-reduced-motion: reduce`)
Under `prefers-reduced-motion: reduce`:
- All `@keyframes` (`tlLedgerSnap`, `tlPolicyFill`, `tlCardSheen`, `tlSheetReveal`, `tlApprovalPop`) are disabled (`animation: none !important`).
- Pointer-driven 3D tilt on `<VirtualCardWidget />` is skipped in JS (`window.matchMedia("(prefers-reduced-motion: reduce)").matches`).
- `<ScrollReveal />` immediately sets `visible = true` with zero transform translation.
- State changes (approval status, card freeze, limit update) remain instant and clear via color, border, and icon changes.

### No-JS & Observer-Fallback Visibility
`.tl-reveal` defaults to `opacity: 1; transform: none;` until `ScrollReveal.tsx` adds `html.js-ready`. If JavaScript fails, executes late, or `IntersectionObserver` is unavailable, every section remains 100% readable. Additionally, `ScrollReveal.tsx` runs an immediate mount viewport check (`rect.top < window.innerHeight - 24`) and a passive `scroll` fallback listener, disconnecting both once revealed.
