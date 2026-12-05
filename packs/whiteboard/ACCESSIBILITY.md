# ACCESSIBILITY.md — Whiteboard — Infinite Canvas (v2.2.0)

Whiteboard is engineered for **WCAG 2.2 AA** compliance across both Light Studio and Midnight Dark modes, guaranteeing AAA ink contrast on every sunlit yellow badge and pastel sticky note.

---

## 1. Verified Contrast Audit

- **Light Mode Primary Ink**: `#050038` on `#fbfbfa` = `19.07:1` (AAA); on `#ffffff` = `19.75:1` (AAA).
- **Light Mode Muted Ink**: `#4c516d` on `#ffffff` = `7.76:1` (AAA).
- **Light Mode Primary Cobalt CTA**: `#ffffff` on `#3b5bfd` = `5.12:1` (AA).
- **Sunlit Yellow & Pastel Sticky Notes**: `#050038` ink on `#ffd02f` yellow (`13.46:1` AAA), `#bff5e4` mint (`16.36:1` AAA), `#ffd1cc` coral (`14.33:1` AAA), `#cde6ff` sky (`15.38:1` AAA).
- **Dark Mode Primary Ink**: `#f5f6fc` on `#11121d` = `17.26:1` (AAA); `#081226` ink on `#60a5fa` cobalt CTA = `7.34:1` (AAA).

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Global | Reveals `"Skip to content"` anchor jumping focus to `#main-content` |
| `Cmd+K` / `Ctrl+K` | Global | Opens or closes the Whiteboard Command Palette (`role="dialog" aria-modal="true"`) |
| `ArrowUp` / `ArrowDown` | Custom Select listbox & Command Palette | Navigates options smoothly with active focus highlight |
| `Home` / `End` | Custom Select listbox | Jumps immediately to first or last category option |
| `Enter` / `Space` | Dock tools, `+1` vote chips, Select options | Activates tool, casts vote, or commits selected option |
| `Escape` | Capture-phase nested layers | Closes open `WhiteboardSelect` menu first (stopping propagation), then Command Palette or Board Preview drawer |

---

## 3. Focus, ARIA & System Preferences

- **Focus Rings**: Every focusable button, input, tool slot, and sticky control displays a `2px solid var(--focus-ring)` outline with `2px` offset on `:focus-visible`.
- **Touch Targets**: Primary pill buttons maintain `>= 36px–44px` height; mobile nav button and dock icons provide comfortable hit areas.
- **Live Announcements**: Adding a sticky note, casting a vote, copying a board link, or saving Settings updates an accessible `role="status" aria-live="polite"` toast.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` halts sticky tilts, collaborator presence glides, and connector draws while keeping all notes and panels visible.
- **High Contrast (`forced-colors: active`)**: Remaps `--border`, `--input`, `--focus-ring`, `--accent`, and `--primary` to `CanvasText` and `Highlight`.
