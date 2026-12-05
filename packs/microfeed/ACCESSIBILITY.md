# ACCESSIBILITY.md — Microfeed — Social Stream Accessibility Audit (v2.2.0)

**Compliance Standard:** WCAG 2.2 Level AA across both Light (`:root`, `[data-theme="light"]`) and Dark (`[data-theme="dark"]`, `.dark`) modes, verified for keyboard-only users, screen readers, reduced motion, and Windows High Contrast (`forced-colors`).

---

## 1. Verified Contrast Audit Matrix

| Pairing | Foreground | Background | Ratio | WCAG 2.2 Grade |
| :--- | :--- | :--- | :--- | :--- |
| **Light Primary Copy** | `#0a0a0a` | `#ffffff` | **19.8:1** | AAA |
| **Light Composer Input Text** | `#0a0a0a` | `#fafafa` | **19.0:1** | AAA |
| **Light Primary Pill CTA** | `#ffffff` | `#0a0a0a` | **19.8:1** | AAA |
| **Light Action Counts** | `#404040` | `#ffffff` | **10.4:1** | AAA |
| **Light Timestamps / Handles** | `#666666` | `#ffffff` | **5.74:1** | AA |
| **Light Muted on Composer** | `#666666` | `#fafafa` | **5.48:1** | AA |
| **Light Verified Cobalt Link & Badge** | `#2563eb` / `#ffffff` | `#ffffff` / `#2563eb` | **5.17:1** | AA |
| **Light Trending Marker** | `#14330c` | `#fef08a` | **12.8:1** | AAA |
| **Light Like Active** | `#e11d48` | `#ffffff` | **4.70:1** | AA |
| **Light Repost Active** | `#047857` | `#ffffff` | **5.48:1** | AA |
| **Light Destructive Validation** | `#dc2626` | `#ffffff` | **4.83:1** | AA |
| **Dark Primary Copy** | `#f5f5f5` | `#101010` | **17.5:1** | AAA |
| **Dark Inverted Pill CTA** | `#101010` | `#f5f5f5` | **17.5:1** | AAA |
| **Dark Muted Timestamps** | `#a3a3a3` | `#101010` | **7.30:1** | AAA |
| **Dark Cobalt Mentions** | `#60a5fa` | `#101010` | **7.90:1** | AAA |

---

## 2. Keyboard Navigation & Nested Escape Map

| Key / Shortcut | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (First Focus) | Any route | Reveals `<a href="#main-content">` skip link styled as a solid pill CTA |
| `Cmd+K` / `Ctrl+K` | Global stream shell | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and focuses search input |
| `ArrowDown` / `ArrowUp` | Custom `<MicrofeedSelect />` or `⌘K` palette | Moves active option highlight with `aria-activedescendant` tracking |
| `Home` / `End` | Custom `<MicrofeedSelect />` listbox | Jumps directly to first or last filter option |
| `Enter` / `Space` | Buttons, tabs, listbox options, post toggles | Activates control or commits dropdown selection and restores focus to trigger |
| `Escape` (Nested Layering) | Open Select → Composer Modal → `⌘K` Palette → Mobile Drawer | Closes ONLY the topmost overlay in capture phase (`stopPropagation()`), never dismissing parent panels simultaneously |

---

## 3. ARIA Semantics & Live Regions

- **Feed Semantics**: Wrap the post list in `role="feed"` with `aria-label="Conversation stream"` and render each post inside a semantic `<article>`.
- **Stateful Post Actions**: Toggle buttons (`Like`, `Repost`, `Audience Policy`, `Compact Density`, `Dark Mode`) MUST expose `aria-pressed="true" | "false"` and explicit `aria-label` text.
- **Form Validation & Status Toasts**: Render empty/over-limit composer warnings with `role="alert"` and non-intrusive feedback (`"Post published"`, `"Preferences saved"`, `"Link copied"`) inside `aria-live="polite" role="status"`.
- **Focus Visibility**: Every interactive control displays a `2px solid var(--focus-ring)` outline (`2px` offset) on `:focus-visible`, never stripped with `outline: none` without a visible replacement.

---

## 4. High Contrast (`forced-colors: active`) & Reduced Motion

- `tokens.css` remaps `--border`, `--mf-border-column`, `--focus-ring`, `--highlight`, `--primary`, and `--primary-foreground` to CSS system keywords (`CanvasText`, `Highlight`, `ButtonText`, `ButtonFace`) inside `@media (forced-colors: active)`.
- `@media (prefers-reduced-motion: reduce)` immediately neutralizes `.mf-heart-pop`, `.mf-row-insert`, `.mf-repost-snap`, `.mf-sheet-rise`, `.mf-tab-indicator`, `.mf-live-dot`, and `.mf-reveal` transitions while preserving crisp state updates.
