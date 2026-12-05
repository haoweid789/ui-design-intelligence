# ACCESSIBILITY.md — Modelhub — Open ML Registry Accessibility Standard (v2.2.0)

Modelhub targets **WCAG 2.2 Level AA** across every Light (`#ffffff`) and Dark (`#0c0e12`) screen, surpassing **AAA** (`>= 7:1`) on primary headings, `IBM Plex Mono` repository slugs, metadata counters, and primary jet-black action pills.

---

## 1. Verified WCAG 2.2 Contrast Audit Matrix

| Surface Pair | Mode | Foreground | Background | Ratio | Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary ink & repo slugs on canvas | Light | `#111827` | `#ffffff` | **17.74:1** | AAA |
| Primary ink on `#f7f8fa` card header | Light | `#111827` | `#f7f8fa` | **16.69:1** | AAA |
| Secondary prose ink on canvas | Light | `#374151` | `#ffffff` | **10.31:1** | AAA |
| Muted metrics on canvas | Light | `#4b5563` | `#ffffff` | **7.56:1** | AAA |
| Muted metrics on `#f7f8fa` surface | Light | `#4b5563` | `#f7f8fa` | **7.11:1** | AAA |
| Subtle placeholder / SHA prefix on canvas | Light | `#6b7280` | `#ffffff` | **4.83:1** | AA |
| Primary pill ink on jet `#111827` | Light | `#ffffff` | `#111827` | **17.74:1** | AAA |
| Dark ink on warm amber `#d97706` button | Light | `#111827` | `#d97706` | **5.57:1** | AA |
| Amber tag text on `#fffbeb` amber wash | Light | `#92400e` | `#fffbeb` | **6.84:1** | AA |
| Dataset blue tag on `#eff6ff` wash | Light | `#1d4ed8` | `#eff6ff` | **6.16:1** | AA |
| Verified emerald on `#ecfdf5` wash | Light | `#047857` | `#ecfdf5` | **5.21:1** | AA |
| Compute violet on `#f5f3ff` wash | Light | `#6d28d9` | `#f5f3ff` | **6.48:1** | AA |
| Destructive white ink on `#be123c` | Light | `#ffffff` | `#be123c` | **6.29:1** | AA |
| Night hero primary ink on `#0b0f19` | Light | `#f3f4f6` | `#0b0f19` | **17.40:1** | AAA |
| Primary ink on `#0c0e12` dark canvas | Dark | `#f3f4f6` | `#0c0e12` | **17.55:1** | AAA |
| Primary ink on `#141820` dark card | Dark | `#f3f4f6` | `#141820` | **16.15:1** | AAA |
| Muted metrics on `#141820` dark card | Dark | `#9ca3af` | `#141820` | **7.00:1** | AAA |
| Inverted primary pill ink on `#f3f4f6` | Dark | `#0c0e12` | `#f3f4f6` | **17.55:1** | AAA |
| Dark graphite ink on `#f59e0b` amber | Dark | `#0c0e12` | `#f59e0b` | **8.99:1** | AAA |
| Luminous amber `#f59e0b` on `#141820` | Dark | `#f59e0b` | `#141820` | **8.28:1** | AAA |
| Dark dataset blue on `#141820` | Dark | `#60a5fa` | `#141820` | **6.99:1** | AA |
| Dark verified emerald on `#141820` | Dark | `#34d399` | `#141820` | **9.25:1** | AAA |
| Dark rose text `#fb7185` on `#141820` | Dark | `#fb7185` | `#141820` | **6.61:1** | AA |

---

## 2. Keyboard Navigation Map

Every Modelhub workflow is fully operable via keyboard without focus traps:

| Key / Shortcut | Context | Observable Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Steps predictably through skip link, top nav tabs, `⌘K` search trigger, filter chips, repository row actions, and inference sandbox inputs with `2px solid var(--focus-ring)` (`#d97706` light / `#f59e0b` dark) and `2px` offset. |
| `⌘K` / `Ctrl+K` | Global (outside active text fields unless explicitly bound) | Opens `<CommandPalette />`, stores `document.activeElement`, and focuses the registry search input. |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` listbox | Moves `aria-selected` highlight across matching models, datasets, and CLI actions with boundary clamping. |
| `Enter` | Command Palette / Filter Chips / Sandbox Prompt | Executes the highlighted palette item, toggles the focused filter chip, or submits an inference prompt (`⌘+Enter` / `Ctrl+Enter` inside multi-line prompt composer). |
| `Escape` (Nested) | `<CommandPalette />` / Mobile Filter Drawer | **Level 1**: Clears non-empty search text inside `<CommandPalette />` while keeping the palette open. **Level 2**: Closes the dialog or mobile filter drawer and restores focus to its trigger button. |

---

## 3. Skip Link, Landmarks & ARIA Semantics

- **Skip Link**: `<RegistryHubShell />` renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to catalog</a>` as the very first focusable element, bypassing header navigation straight into `<main id="main-content">`.
- **Tab & Filter Semantics**: Primary hub tabs (`Models`, `Datasets`, `Docs`, `Pricing`) and sandbox snippet tabs (`CLI`, `cURL`, `JSON`) use `role="tablist"`, `role="tab"`, and `aria-selected`. Toggleable filter chips expose `aria-pressed={active}`.
- **Colorblind-Safe Badges**: `<StatusBadge />` pairs tinted background washes with distinct Phosphor icons (`CheckCircle`, `Cube`, `Database`, `Cpu`, `Warning`) and explicit text labels so status never relies on hue alone.
- **Live Regions**: Copy confirmations (`Copied pull command`), inference stream status (`Streaming 84.6 tok/s`), and preference saves announce via `aria-live="polite"` (`role="status"`). Checksum and network failures use `role="alert"`.
- **Touch Target Ergonomics**: Desktop filter chips maintain crisp `28px`–`32px` density while mobile drawer controls, auth inputs, and primary CTAs maintain `>= 40px`–`44px` hit areas.

---

## 4. Forced-Colors & Reduced-Motion Support

- **Windows High Contrast (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight`, preserving crisp card boundaries, active tab rails, and focus outlines.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables slide, scale, and tick animations across `.mh-reveal`, `.mh-repo-row-enter`, `.mh-counter-tick`, `.mh-tab[data-active="true"]::after`, `.mh-badge-snap`, `.mh-terminal-fade`, `.mh-skeleton`, and `.mh-stream-pulse` while keeping all text and metrics immediately visible.
