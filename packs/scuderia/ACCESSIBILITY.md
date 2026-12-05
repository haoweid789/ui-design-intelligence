# ACCESSIBILITY.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Compliance

Both Chiaroscuro Dark and Gallery White polarities exceed WCAG 2.2 AA thresholds across body text, headlines, controls, and crimson focal points:

- **Chiaroscuro Dark Mode**:
  - White `#ffffff` on `#0a0a0a` canvas: **19.8:1 (AAA)**
  - White `#ffffff` on `#151515` plinth: **18.2:1 (AAA)**
  - Muted `#a8a8a8` on `#151515` plinth: **7.6:1 (AAA)**
  - White `#ffffff` on `#d61f1f` racing crimson CTA: **5.3:1 (AA)**
- **Gallery White Light Mode**:
  - Obsidian `#0a0a0a` on `#ffffff` gallery floor: **19.8:1 (AAA)**
  - Muted `#525252` on `#f5f5f3` plinth: **7.1:1 (AAA)**
  - White `#ffffff` on `#c41818` gallery crimson CTA: **5.9:1 (AA)**

---

## 2. Keyboard Map & Capture-Phase Escape Order

| Shortcut / Key | Context | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Traverses skip link, masthead tabs, era buttons, custom selects, and open drawers with `2px solid var(--ring)` (`offset: 2px`) focus indicator |
| `Cmd+K` / `Ctrl+K` | Global | Opens the Editorial Index Command Palette (`role="dialog" aria-modal="true"`) and places keyboard focus inside search |
| `ArrowUp` / `ArrowDown` / `Home` / `End` | `ScuderiaSelect` & Palette | Cycles through options smoothly without scrolling parent document |
| `Enter` / `Space` | `ScuderiaSelect` & Controls | Activates selection and returns focus cleanly to trigger button |
| `Escape` (Capture Phase) | Nested Overlays | Dismisses an open `ScuderiaSelect` popover first (`stopPropagation` + `stopImmediatePropagation`) before closing the Command Palette or Chassis Dossier Drawer |

---

## 3. Landmarks, Screen Readers & Forced Colors

- **Skip Link**: First focusable link on every page (`Skip to editorial content`), targeting `<main id="sd-main">`.
- **Telemetry Accessibility**: Every SVG lap trace exposes `role="img"`, full metric `aria-label`, and parallel structured KPI cells so assistive technologies read identical sector times and speeds.
- **Status Announcements**: Saved settings and archive requests announce inside `role="status" aria-live="polite"`.
- **Forced Colors**: `@media (forced-colors: active)` maintains crisp `CanvasText` hairline framing and `Highlight` focus outlines across all `0px` buttons and dossiers.
- **Touch Targets**: All buttons, era selectors, and select triggers maintain `>= 38px–44px` height for comfortable touch and pointer accuracy.
