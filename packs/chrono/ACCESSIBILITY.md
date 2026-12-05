# ACCESSIBILITY.md — Chrono Scheduling & Booking WCAG 2.2 AA Contract (v2.2.0)

`Chrono — Scheduling & Booking` targets **WCAG 2.2 Level AA** across both Light (`[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes, guaranteeing frictionless scheduling for keyboard-only, screen-reader, low-vision, and reduced-motion users.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#242424`) on `--background` (`#ffffff`) | Light | `15.2:1` | AAA (Body & Display) |
| `--foreground` (`#242424`) on `--app-bg` (`#fbfaf7`) | Light | `14.6:1` | AAA (Booking Backdrop) |
| `--muted-foreground` (`#676b75`) on `--background` (`#ffffff`) | Light | `5.3:1` | AA (Weekday & Timezone Metadata) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#18181b`) | Light | `17.7:1` | AAA (Primary CTAs & Selected Dates) |
| `--booked-ink` (`#15803d`) on `--background` (`#ffffff`) | Light | `5.1:1` | AA (Confirmed Booking Badges) |
| `--warning` (`#b45309`) on `--background` (`#ffffff`) | Light | `5.0:1` | AA (Pending & Buffer Notices) |
| `--destructive-ink` (`#b91c1c`) on `--background` (`#ffffff`) | Light | `6.4:1` | AA (Conflict Alerts & Validation) |
| `--foreground` (`#f5f5f5`) on `--background` (`#111111`) | Dark | `17.5:1` | AAA (Body & Display) |
| `--muted-foreground` (`#a1a1aa`) on `--card` (`#18181b`) | Dark | `6.9:1` | AA+ (Dark Metadata & Labels) |
| `--primary-foreground` (`#111111`) on `--primary` (`#f5f5f5`) | Dark | `17.5:1` | AAA (Dark Primary CTAs) |
| `--booked-ink` (`#4ade80`) on `--card` (`#18181b`) | Dark | `10.6:1` | AAA (Dark Confirmed Status) |
| `--destructive-foreground` (`#111111`) on `--destructive` (`#f87171`) | Dark | `7.1:1` | AAA (Dark Destructive CTAs) |

---

## 2. Landmarks, Skip Links & Interactive Control Semantics

1. **Universal Skip Link**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every route—including public booking links without `<BookingCalendarShell />`—targeting `<main id="main-content">`.
2. **Switch, Toggle & Active Nav Semantics**:
   - Weekday availability controls in `AvailabilityScheduleEditor.tsx` MUST use `role="switch"` + `aria-checked`.
   - Active navigation tabs in `BookingCalendarShell.tsx` MUST expose `aria-current="page"`.
   - Date buttons, `12h`/`24h` clock switches, time slots, and notice buffer pills MUST expose `aria-pressed`.
3. **Select & Input Labeling**: Every `<select>` control (`Booking timezone`, `Schedule timezone`, `{Day} start time`, `{Day} end time`) MUST provide a bound `<label>` or descriptive `aria-label`.
4. **Live Status Announcements**: Slot booking confirmations (`Confirmed for Dec 11, 10:30 AM`), `"Copied to M–F"` actions, and toast messages use `role="status"` or `aria-live="polite"`; inline conflict errors use `role="alert"`.
5. **Decorative Icon Hygiene**: Decorative `@phosphor-icons/react` icons paired with text carry `aria-hidden="true"`; icon-only buttons (`List`, `X`) include explicit `aria-label`.

---

## 3. Focus Management, Dialogs & Nested Escape Contract

- **Focus-Visible Indicator**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#18181b` in Light, `#22c55e` in Dark). Never remove outlines without a high-contrast `:focus-visible` ring.
- **Mobile Drawer, Modals & `CommandPalette`**:
  - Expose `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab`/`Shift+Tab` inside the mobile drawer (`BookingCalendarShell.tsx`), lock `document.body.style.overflow`, support `ArrowUp`/`ArrowDown`/`Enter` in `CommandPalette.tsx`, dismiss on `Escape` or backdrop click, and restore focus to the triggering element on close.
  - **Nested Escape Discipline**: When a confirmation modal opens on top of a detail drawer, `Escape` closes only the topmost layer first.

---

## 4. Motion, High Contrast & Data-Viz Accessibility

- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Disables `.cr-reveal`, `.cr-fade-rise`, `.cr-slot-pop`, `.cr-sweep`, `.cr-skeleton`, `.cr-sync-line`, and `.cr-accordion-body` animations and transitions in both CSS and `ScrollReveal.tsx`.
- **No-JS Safety (`@media (scripting: none)`)**: Ensures `.cr-reveal` renders immediately at `opacity: 1; transform: none;`.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight` across both Light and Dark selectors so high-contrast mode retains slot boundaries and active selection rings.
- **Accessible Sparklines**: `templates/Sparkline.tsx` exposes `role="img"` paired with a meaningful `aria-label`.
