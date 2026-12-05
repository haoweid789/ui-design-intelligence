# ACCESSIBILITY.md — Skylight — Conversational AI WCAG 2.2 AA Contract (v2.2.0)

`Skylight — Conversational AI` enforces **WCAG 2.2 Level AA** across both Light (`[data-theme="light"]`, default) and Dark (`[data-theme="dark"]`) modes, ensuring high contrast across frosted glass surfaces, keyboard-first prompt composition, accessible streaming updates, and deterministic reduced-motion behavior.

---

## 1. Verified Contrast Audit Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#18181b`) on `--background` (`#f4f8ff`) | Light | `16.63:1` | AAA (Headings & Sky Canvas Copy) |
| `--foreground` (`#18181b`) on `--surface` (`#ffffff`) | Light | `17.72:1` | AAA (Assistant Bubbles & Persona Cards) |
| `--sk-body-secondary` (`#3f3f46`) on `--background` (`#f4f8ff`) | Light | `9.81:1` | AAA (Descriptions & Secondary Copy) |
| `--muted-foreground` (`#52525b`) on `--background` (`#f4f8ff`) | Light | `7.26:1` | AAA (Token Counts & Timestamps) |
| `--muted-foreground` (`#52525b`) on `--secondary` (`#eaf1fb`) | Light | `6.80:1` | AA (User Bubble Metadata & Inactive Chips) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#2563eb`) | Light | `5.17:1` | AA (Circular Send Button) |
| `--primary` (`#2563eb`) on `--sk-sky-tint` (`#eff6ff`) | Light | `4.75:1` | AA (Active Deep Reason / Search Chip) |
| `--highlight-foreground` (`#ffffff`) on `--highlight` (`#0f172a`) | Light | `17.85:1` | AAA (Decisive Near-Black Pill CTAs) |
| `--success` (`#047857`) on `--surface` (`#ffffff`) | Light | `5.48:1` | AA (Ready & Verified Status Badges) |
| `--warning` (`#b45309`) on `--surface` (`#ffffff`) | Light | `5.02:1` | AA (Quota & Rate-Limit Warnings) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#dc2626`) | Light | `4.83:1` | AA (Validation Errors & Guardrails) |
| `--foreground` (`#f1f5f9`) on `--background` (`#0d111a`) | Dark | `17.24:1` | AAA (Dark Sky Canvas Copy) |
| `--foreground` (`#f1f5f9`) on `--card` (`#151c29`) | Dark | `15.58:1` | AAA (Dark Assistant Cards) |
| `--muted-foreground` (`#94a3b8`) on `--card` (`#151c29`) | Dark | `6.66:1` | AA (Dark Timestamps & Axis Labels) |
| `--primary-foreground` (`#0d111a`) on `--primary` (`#60a5fa`) | Dark | `7.43:1` | AAA (Dark Luminous Sky Send Button) |
| `--destructive-foreground` (`#0d111a`) on `--destructive` (`#f87171`) | Dark | `6.83:1` | AA (Dark Error & Guardrail Actions) |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (First Press) | Any route | Reveals universal skip link `<a href="#main-content">Skip to content</a>` at top-left (`z-[100]`). |
| `Enter` | Prompt composer `<textarea>` | Submits the current prompt cleanly when non-empty and not streaming. |
| `Shift + Enter` | Prompt composer `<textarea>` | Inserts a newline without submitting the message. |
| `Cmd + K` / `Ctrl + K` | Global workspace | Opens `<CommandPalette />` and auto-focuses its search field. |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` | Moves highlight cleanly across filtered conversation, persona, and mode commands. |
| `Escape` (Nested) | Palette, inspector drawer, mobile nav | Calls `stopPropagation()` and dismisses only the topmost layer (in `<CommandPalette />`, clears non-empty search text first, then closes on the second press); restores focus to the triggering control. |

---

## 3. ARIA Landmarks, Streaming Live Regions & Focus Rings

1. **Landmarks**: Pair `<aside aria-label="Conversation history sidebar">`, `<header>`, `<nav aria-label="Recent conversations">`, and `<main id="main-content">`. Active conversation buttons set `aria-current="page"`.
2. **Streaming & Live Regions**:
   - Wrap the conversation message feed in `aria-live="polite"` so screen readers announce completed assistant responses without interrupting active typing.
   - Wrap streaming indicators (`Reasoning with Skylight-4.2...`), clipboard status fallbacks, and toast notifications in `role="status" aria-live="polite"`.
   - Use `role="alert"` exclusively for error banners and form validation messages.
3. **Interactive Control Semantics**:
   - `Deep Reason`, `Web Search`, category filter pills, and persona pin buttons use native `<button type="button">` with `aria-pressed={active}`.
   - Settings toggles use `role="switch"` and `aria-checked={enabled}`.
   - Icon-only buttons (`Send message`, `Stop response stream`, `Collapse conversation sidebar`, `Copy assistant response`) expose explicit `aria-label` strings.
4. **High-Visibility Focus Rings**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#2563eb` light / `#60a5fa` dark). Never remove `:focus-visible` outlines.

---

## 4. Motion, Forced Colors & No-JS Guarantees

- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Freezes `.sk-sky-halo-orb`, disables `.sk-bubble-in`, `.sk-composer-expand`, `.sk-persona-card` hover lifts, `.sk-stream-dot` pulsing, and `.sk-reveal` transforms; `<ScrollReveal>` reveals immediately on mount.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border`, `--sk-border`, and `--sk-border-strong` to `CanvasText`, and `--focus-ring`, `--accent`, and `--primary` to `Highlight` so Windows High Contrast preserves frosted composer outlines and active mode chips cleanly.
- **No-JS Visibility (`@media (scripting: none)`)**: Ensures `.sk-reveal` stays at `opacity: 1; transform: none;` when JavaScript is unavailable.
