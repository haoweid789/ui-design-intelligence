# MOTION.md — Inboxzero Velocity Motion Specification (v2.2.0)

**Mandate:** Every inbox surface, triage list, async video-thread clip card, command palette, and marketing band built with `uikit-inboxzero` MUST ship with crisp, zero-latency motion enabled on the first pass. Inboxzero motion feels tactile and keyboard-immediate—strictly **compositor-only** (`transform`, `opacity`, `background-color`) with zero layout thrashing and zero `filter: blur()` lag.

---

## 1. Timing, Curves & Stagger Matrix

| Motion Token / Primitive | Duration | Cubic-Bezier Curve | Target Surface & Behavior |
| :--- | :--- | :--- | :--- |
| `--duration-instant` | `120ms` | `var(--ease-snap)` (`cubic-bezier(0.25, 1, 0.5, 1)`) | Row hover highlights, keycap press feedback, badge transitions |
| `@keyframes izKbdHintFade` (`.iz-kbd-fade`) | `140ms` | `var(--ease-snap)` (`cubic-bezier(0.25, 1, 0.5, 1)`) | Hover/selected `E` / `H` / `R` shortcut chips fade & rise `2px -> 0` |
| `@keyframes izTriageSwipeSnap` (`.iz-triage-snap`) | `160ms` | `var(--ease-swift)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Archiving (`E`) or snoozing (`H`) snaps triage feedback & next row settle |
| `@keyframes izCmdkPop` (`.iz-cmdk-pop`) | `160ms` | `var(--ease-swift)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `⌘K` command palette & compose modal entrance (`translateY(-6px) scale(0.98)` -> `1`) |
| `@keyframes izThreadPaneSlide` (`.iz-pane-slide`) | `220ms` | `var(--ease-swift)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Opening or switching a conversation detail split slides `translateX(12px) -> 0` |
| `--duration-base` | `220ms` | `var(--ease-smooth)` (`cubic-bezier(0.4, 0, 0.2, 1)`) | Split-inbox tab switches, settings toggles, sidebar collapse |
| `@keyframes izReveal` (`.iz-reveal`) | `380ms` | `var(--ease-out)` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Below-the-fold marketing & docs reveals (`translateY(10px) -> 0`, `opacity: 0 -> 1`) |
| `@keyframes izClipWavePulse` (`.iz-clip-wave`) | `1100ms` | `ease-in-out infinite` | 12-bar audio/video waveform `scaleY(0.35 <-> 1)` while recording or playing clips |
| `@keyframes izSkeletonPulse` (`.iz-skeleton`) | `1500ms` | `ease-in-out infinite` | Quiet opacity shimmer (`0.42 <-> 0.84`) for `44px` loading inbox rows |
| `@keyframes izVioletCrownBreathe` (`.iz-crown-breathe`) | `6400ms` | `ease-in-out infinite` | Ultra-subtle overhead violet crown luminance breath (`opacity: 0.72 <-> 1`, `scale(1 <-> 1.03)`) |

### Sibling Stagger Cadence
- **Triage & Feature Card Siblings**: `45ms`–`60ms` per item, capped at `240ms` total delay (`Math.min(idx * 50, 240)`).
- **Clip Waveform Bars**: `75ms` phase offsets (`0ms` through `825ms`) across 12 bars so playback ripples organically without jitter.
- **Toast & Confirmation Feedback**: Instant `160ms` `.iz-cmdk-pop` rise from bottom-right; auto-dismiss after `3200ms` (paused on hover or keyboard focus).

---

## 2. Five Signature Motion Profile Mapping

Every entry in `meta.json` `motionProfile` maps directly to a concrete CSS class and template behavior:

| Motion Profile Slug | CSS Class & Keyframe | Primary Template / Element |
| :--- | :--- | :--- |
| `triage-swipe-snap` | `.iz-triage-snap` / `izTriageSwipeSnap` | `templates/TriageMessageList.tsx` — crisp horizontal snap confirmation when pressing `E` (Archive) or `H` (Snooze) |
| `kbd-hint-fade` | `.iz-kbd-fade` / `izKbdHintFade` | `templates/TriageMessageList.tsx` & `templates/VelocityInboxShell.tsx` — subtle reveal of inline `E`, `H`, `R` keycap chips on row hover/focus |
| `violet-crown-breathe` | `.iz-crown-breathe` / `izVioletCrownBreathe` | `templates/VelocityInboxShell.tsx` & Landing hero stage — slow overhead radial violet glow breath (pauses offscreen) |
| `thread-pane-slide` | `.iz-pane-slide` / `izThreadPaneSlide` | Conversation detail split pane & right inspector — `220ms` horizontal settle whenever active message ID changes |
| `clip-wave-pulse` | `.iz-clip-wave` / `izClipWavePulse` | `templates/AsyncClipRecorderCard.tsx` — live vertical `scaleY` waveform bars active strictly while recording or playing |

---

## 3. Progressive Enhancement, Offscreen Pause & Zero Stuck Reveals

### A. `ScrollReveal` Safety Contract (`templates/ScrollReveal.tsx`)
1. **No-JS Visibility (`html.js-ready` + `@media (scripting: none)`)**: Elements render at `opacity: 1; transform: none` by default. Only after React hydrates and appends `js-ready` to `<html>` do unrevealed below-the-fold nodes start at `opacity: 0; transform: translateY(10px)`.
2. **Immediate Mount Viewport Check**: On mount, `ScrollReveal` evaluates `el.getBoundingClientRect().top < window.innerHeight - 24` and immediately reveals elements already inside or above the viewport (eliminating invisible anchors on reload or deep link).
3. **Observer Fallback & Cleanup**: If `IntersectionObserver` is unavailable, `ScrollReveal` reveals synchronously. Otherwise it triggers once (`threshold: 0.08`, `rootMargin: "0px 0px -24px 0px"`) and calls `io.disconnect()` immediately.
4. **Horizontal Track Rule**: Never wrap individual items inside horizontal `overflow-x-auto` containers in `<ScrollReveal />`; always wrap the outer track container instead.

### B. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Ambient infinite animations (`.iz-crown-breathe`, `.iz-clip-wave`, and `.iz-skeleton`) MUST pause whenever their container leaves the viewport so offscreen panels consume zero compositor frames:

```tsx
useEffect(() => {
  const node = stageRef.current;
  if (!node || typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver(
    ([entry]) => node.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true"),
    { threshold: 0 }
  );
  io.observe(node);
  return () => io.disconnect();
}, []);
```

In `tokens.css`, `[data-offscreen="true"]` immediately sets `animation-play-state: paused` on every ambient class.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React respect user motion settings unconditionally:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `.iz-reveal` to `opacity: 1; transform: none; animation: none; transition: none;`, disables `.iz-triage-snap`, `.iz-kbd-fade`, `.iz-crown-breathe`, `.iz-pane-slide`, `.iz-clip-wave`, `.iz-cmdk-pop`, and `.iz-skeleton`, and removes hover transition durations.
- **React (`ScrollReveal.tsx` & `AsyncClipRecorderCard.tsx`)**: Detect `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount so scroll reveals settle immediately and active clip waveforms switch to a calm static level indicator.
