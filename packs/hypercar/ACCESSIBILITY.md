# ACCESSIBILITY.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Compliance

Every text, CTA, badge, and telemetry label meets or exceeds WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` large display and UI boundaries):

- **Cinema-Black Dark Mode**:
  - Ivory `#f6f5f0` on `#050506` canvas: **19.1:1 (AAA)**
  - Ivory `#f6f5f0` on `#101013` plinth: **17.5:1 (AAA)**
  - Muted `#a5a299` on `#101013` plinth: **7.1:1 (AAA)**
  - Cinema-black `#050506` ink on `#d4af37` champagne-gold CTA: **10.1:1 (AAA)**
- **Limestone Gallery Light Mode**:
  - Obsidian `#09090b` on `#f7f6f2` limestone: **18.4:1 (AAA)**
  - Muted `#55534d` on `#f7f6f2` limestone: **7.1:1 (AAA)**
  - White `#ffffff` ink on `#7c6112` burnished-gold CTA: **5.7:1 (AA)**

Never place light ivory text onto `#d4af37` gold surfaces (fails contrast at `1.9:1`); always bind gold button ink to `var(--primary-foreground)`.

---

## 2. Keyboard Navigation & Nested Escape Hierarchy

| Shortcut / Key | Context | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through skip link, header tabs, interactive controls, and open dialogs with `2px solid var(--ring)` (`offset: 2px`) focus indicator |
| `Cmd+K` / `Ctrl+K` | Global | Opens the Cathedral Command Palette (`role="dialog" aria-modal="true"`) and focuses the search input |
| `ArrowUp` / `ArrowDown` / `Home` / `End` | Custom Select & Palette | Navigates listbox options without scrolling background page |
| `Enter` / `Space` | Custom Select & Buttons | Commits active selection and restores focus to trigger |
| `Escape` (Capture Phase) | Nested Overlays | Closes an open `HypercarSelect` listbox first (calling `stopPropagation()` + `stopImmediatePropagation()`), leaving parent drawer or modal intact; second `Escape` closes Command Palette or Provenance Drawer |

---

## 3. Landmarks, Screen Readers & Forced Colors

- **Skip Link**: First focusable DOM element on every page (`Skip to main showroom`), moving focus directly to `<main id="main-content">`.
- **Charts & Telemetry**: Every SVG chart includes `role="img"`, descriptive `aria-label`, and paired semantic text/table summaries so aerodynamic downforce values remain accessible to assistive technology.
- **Live Announcements**: Settings confirmation toasts and chassis reservation feedback render inside `role="status" aria-live="polite"`.
- **High Contrast / Forced Colors**: `@media (forced-colors: active)` preserves explicit hairline boundaries (`CanvasText`) and system `Highlight` focus rings on all `0px` buttons and plinths.
- **Touch Targets**: All primary buttons, nav items, and select triggers maintain a minimum `40px–44px` hit height.
