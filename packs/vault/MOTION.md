# MOTION.md — Vault — Crypto Exchange Motion Choreography (v2.2.0)

Vault motion is engineered for **zero-latency institutional execution**: crisp, rapid, compositor-only feedback that confirms book updates, price ticks, tab shifts, and order fills without delaying order entry or inducing visual fatigue across multi-hour trading sessions.

---

## 1. Timing Curves & Duration Ladder

All easing curves use hardware-accelerated CSS `cubic-bezier(...)` functions defined in `tokens.css`:

| Token | Value | Duration Token | Milliseconds | Primary Application |
| :--- | :--- | :--- | :--- | :--- |
| `--ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | `--duration-instant` | `90ms` | Button active press, quick-percent chips, pair tab hover |
| `--ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | `--duration-fast` | `140ms` | Orderbook row snap (`book-row-snap`), ticket tab switch (`ticket-tab-shift`) |
| `--ease-toast` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | `--duration-fast` | `140ms` | Order fill confirmation toast arrival (`order-fill-toast`) |
| `--ease-depth` | `cubic-bezier(0.16, 1, 0.3, 1)` | `--duration-base` | `220ms` | Orderbook liquidity depth bar horizontal scale (`depth-bar-scale`) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--duration-slow` | `360ms` | Price tick flash decay (`price-tick-flash`) and section reveal (`.vt-reveal`) |

---

## 2. Five Signature Motion Profiles

Every Vault implementation MUST wire the 5 canonical profiles listed in `meta.json` `motionProfile`:

| Profile ID | CSS Class / Keyframe | Properties Animated | Trigger | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `depth-bar-scale` | `.vt-depth-bar` / `vtDepthBarScale` | `transform: scaleX(0 -> 1)` | Book mount, precision switch, or depth update | Anchors `transform-origin: right center` (or `left center` via `.vt-depth-bar-left`) and scales cumulative liquidity width cleanly without triggering layout reflow. |
| `price-tick-flash` | `.vt-tick-flash` / `vtPriceTickFlash` | `opacity: 0.78 -> 0` | Live price update or orderbook row click into ticket | Flashes a non-interactive wash overlay (`var(--vt-bid-wash)` uptick or `var(--vt-ask-wash)` downtick) over the updated price cell and fades smoothly over `360ms`. |
| `order-fill-toast` | `.vt-fill-toast` / `vtOrderFillToast` | `opacity`, `transform: translate3d(0, 8px, 0) scale(0.98)` | Submitting a valid spot/perp order ticket | Slides an execution receipt toast into place over `140ms` with order ID, fill price, side badge, and dismiss button. |
| `book-row-snap` | `.vt-book-row` / `vtBookRowSnap` | `opacity`, `transform: translate3d(0, 3px, 0)` | Filtering book side (`Both`/`Bids`/`Asks`), changing tick grouping, or new blotter fill | Snaps incoming price levels into position in `140ms` with tight `18ms` stagger capped at 6 rows (`<= 108ms` total wave). |
| `ticket-tab-shift` | `.vt-tab-shift` / `vtTicketTabShift` | `opacity`, `transform: translate3d(5px, 0, 0)` | Switching between `Limit`, `Market`, and `Stop-Limit` or `Buy`/`Sell` modes | Gives crisp `5px` horizontal confirmation when the ticket form surface reconfigures. |

### Ambient Telemetry Motion
- **Live Feed Beacon (`.vt-live-beacon` / `vtLiveBeacon`)**: Subtle `2.4s` opacity (`1 -> 0.45 -> 1`) and `scale(1 -> 0.84 -> 1)` pulse on the `6px` WebSocket status dot inside `<ExchangeTerminalShell />`. Never pulse large cards, text blocks, or price numbers continuously.

---

## 3. Stagger Matrix

Keep staggers ultra-tight so traders never wait for UI animations to finish before clicking:

| Surface | Element Count | Per-Item Delay (`--vt-delay`) | Total Cap |
| :--- | :--- | :--- | :--- |
| Marketing Hero & KPI Strip | 3–4 modules | `45ms` | `180ms` |
| Orderbook Depth Rows | 6 asks / 6 bids | `18ms` | `108ms` |
| Markets Watchlist Table | Up to 8 visible rows | `24ms` | `192ms` |
| Custody Reserve Cards | 3–4 cards | `40ms` | `160ms` |

---

## 4. Compositor-Only Discipline & Performance Budget

- **Strictly Allowed Properties**: `transform` (`translate3d`, `scale`, `scaleX`) and `opacity`, plus micro-transitions on `background-color` and `border-color` for immediate pointer hover states (`90ms`).
- **Strictly Forbidden**: Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow`, or `filter: blur()` on live orderbooks or market tables. Orderbook depth bars MUST scale with `transform: scaleX(...)` rather than transitioning CSS `width`.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Policies

1. **Offscreen Ambient Pause (`IntersectionObserver`)**:
   - Attach an `IntersectionObserver` to any container holding ambient animations (`.vt-live-beacon` or simulated tick feeds) and set `data-offscreen="true"` when `entry.isIntersecting === false`.
   - `tokens.css` pauses all child animations automatically via:
     ```css
     [data-offscreen="true"] *,
     [data-offscreen="true"] *::before,
     [data-offscreen="true"] *::after {
       animation-play-state: paused !important;
     }
     ```
2. **`prefers-reduced-motion: reduce`**:
   - Disables every keyframe (`vtDepthBarScale`, `vtPriceTickFlash`, `vtOrderFillToast`, `vtBookRowSnap`, `vtTicketTabShift`, `vtLiveBeacon`), sets `.vt-reveal` to `opacity: 1; transform: none`, hides transient tick flashes (`opacity: 0`), and removes all button press transforms.
   - `<ScrollReveal />` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and skips observation immediately.
3. **No-JS & Observer-Unavailable Visibility Safety**:
   - `.vt-reveal` renders fully visible (`opacity: 1`) by default in raw HTML.
   - Hidden initial state applies ONLY when `html.js-ready` is appended client-side inside `<ScrollReveal />`, backed by `@media (scripting: none)` and an immediate `getBoundingClientRect().top < window.innerHeight - 24` check so above-the-fold modules never stall invisible.
