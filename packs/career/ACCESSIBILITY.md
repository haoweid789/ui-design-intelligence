# ACCESSIBILITY.md — Career — Tasks & Hiring WCAG 2.2 AA Contract (v2.2.0)

`Career — Tasks & Hiring` meets **WCAG 2.2 Level AA** across both Light (`[data-theme="light"]`, default) and Dark (`[data-theme="dark"]`) modes. Every checklist control, match-score ring, filter pill, command dialog, and status indicator is engineered for full keyboard operation, screen-reader clarity, high-contrast legibility, and reduced-motion comfort.

---

## 1. Verified WCAG 2.2 Contrast Audit

| Foreground & Surface Pairing | Mode | Ratio | WCAG 2.2 Level |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#1c1917`) on `--background` (`#faf8f5`) | Light | `16.50:1` | AAA (Headings, Tasks, Nav) |
| `--foreground` (`#1c1917`) on `--card` (`#ffffff`) | Light | `17.49:1` | AAA (Card Titles & Checklist Items) |
| `--cr-ink-secondary` (`#44403c`) on `--background` (`#faf8f5`) | Light | `9.69:1` | AAA (Editorial Prose & Notes) |
| `--muted-foreground` (`#66605a`) on `--background` (`#faf8f5`) | Light | `5.85:1` | AA (Dates, Projects, Captions) |
| `--muted-foreground` (`#66605a`) on `--secondary` (`#f3efe9`) | Light | `5.42:1` | AA (Filter Bar & Table Headers) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#d93829`) | Light | `4.62:1` | AA (Tactile Coral Primary CTAs) |
| `--cr-accent-ink` (`#b91c1c`) on `--cr-accent-wash` (`#fff1ed`) | Light | `5.87:1` | AA (P1 Priority Chips) |
| `--highlight-foreground` (`#1c1917`) on `--highlight` (`#059669`) | Light | `4.64:1` | AA (Solid Emerald Badges) |
| `--cr-highlight-ink` (`#047857`) on `--cr-highlight-wash` (`#ecfdf5`) | Light | `5.21:1` | AA (Match Score & Skill Pills) |
| `--cr-pill-fg` (`#faf8f5`) on `--cr-pill-ink` (`#1c1917`) | Light | `16.50:1` | AAA (Committed Dark Action Pills) |
| `--cr-marker-ink` (`#1c1917`) on `--cr-marker` (`#fde68a`) | Light | `14.04:1` | AAA (Highlighted Notes & Quotes) |
| `--cr-link` (`#1d5fa7`) on `--background` (`#faf8f5`) | Light | `6.10:1` | AA (Inline Reference Links) |
| `--warning` (`#9a4a06`) on `--cr-warning-wash` (`#fef3c7`) | Light | `5.62:1` | AA (Follow-Up Warnings) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#be123c`) | Light | `6.29:1` | AA (Validation Errors & Danger CTA) |
| `--foreground` (`#f5f3ef`) on `--background` (`#141210`) | Dark | `16.86:1` | AAA (Dark Headings & Body) |
| `--foreground` (`#f5f3ef`) on `--card` (`#1f1c19`) | Dark | `15.30:1` | AAA (Dark Task & Match Cards) |
| `--muted-foreground` (`#a8a29e`) on `--card` (`#1f1c19`) | Dark | `6.72:1` | AA (Dark Metadata & Axis Labels) |
| `--primary-foreground` (`#141210`) on `--primary` (`#f87171`) | Dark | `6.76:1` | AA (Dark Coral Primary CTAs) |
| `--highlight-foreground` (`#141210`) on `--highlight` (`#34d399`) | Dark | `9.72:1` | AAA (Dark Match Badges & Rings) |
| `--cr-marker-ink` (`#fde68a`) on `--cr-marker` (`#3b2f16`) | Dark | `10.51:1` | AAA (Dark Highlighted Notes) |

> **Match-Score Color Rule**: In Light mode, `#059669` over `#ffffff` achieves `3.77:1` (passing WCAG 2.2 AA for UI graphics such as progress rings and bold `24px+` numerals). For `11px–14px` text badges, ALWAYS use `var(--cr-highlight-ink)` (`#047857`, `5.21:1` on `#ecfdf5` / `5.48:1` on `#ffffff`) or pair `#059669` solid fills with `#1c1917` charcoal ink (`4.64:1 AA`).

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Target Component | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (First Stop) | Universal Skip Link | Reveals `<a href="#main-content">Skip to content</a>` at `z-[100]`; `Enter` moves focus directly to `<main id="main-content">` |
| `Cmd+K` / `Ctrl+K` | `CommandPalette.tsx` | Opens task & hiring launcher (suppressed only when focused inside multiline `<textarea>` or `contenteditable`) |
| `ArrowDown` / `ArrowUp` | `CommandPalette.tsx` | Steps active command selection with visible focus highlight (`bg-[var(--cr-highlight-wash)]`) |
| `Enter` | Quick-Add Input / Palette | Submits new task in `PriorityTaskList` or executes active command in `CommandPalette` |
| `Space` / `Enter` | Task Checkboxes & Pills | Toggles task completion (`role="checkbox"` / `aria-checked`) or toggles `aria-pressed` filter/bookmark controls |
| `Escape` | Nested Overlays | Calls `e.stopPropagation()` to close ONLY the topmost open layer (`CommandPalette` → Mobile Nav Drawer → Detail Drawer) and restores keyboard focus to the trigger control |

---

## 3. Landmarks, Focus Rings & Assistive Semantics

1. **Semantic Landmarks**: Structure every view with `<header>`, `<aside aria-label="Workspace navigation">` (or `<nav>`), `<main id="main-content">`, and `<footer>`. Mark active navigation links with `aria-current="page"`.
2. **Focus-Visible Outlines**: `tokens.css` sets `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#d93829` light / `#f87171` dark). Never suppress outlines with `outline-none` unless paired with an equivalent `focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]` style.
3. **Interactive Control Semantics**:
   - Task toggles use native `<button type="button" role="checkbox" aria-checked={completed} aria-label={...}>` so screen readers announce exact completion state.
   - Priority pills, filter tabs, and role bookmark controls use `<button type="button" aria-pressed={active}>`.
   - Status updates (`"Task completed"`, `"Link copied"`, clipboard fallback errors) announce politely via `role="status" aria-live="polite"`; blocking validation or network errors announce via `role="alert"`.
4. **Target Size (WCAG 2.5.8)**: Interactive controls provide comfortable click/tap areas (`>= 32px` compact desktop pills, `>= 40px` primary CTAs and mobile navigation rows).

---

## 4. Reduced Motion, Forced Colors & No-JS Support

- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Eliminates checkbox spring overshoot, card lift transforms, ring scale transitions, toast slides, and skeleton shimmer sweeps while maintaining instant color and border state changes.
- **Forced Colors (`@media (forced-colors: active)`)**: Remaps `--border` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` so Windows High Contrast preserves every task divider, checkbox border, and focus outline.
- **Scripting Disabled (`@media (scripting: none)`)**: Keeps `.cr-reveal` fully visible (`opacity: 1; transform: none;`) so checklists and role cards never vanish without client JavaScript.
