# ACCESSIBILITY.md — Relay — AI Chatbot & Support WCAG 2.2 AA Contract (v2.2.0)

`Relay — AI Chatbot & Support` targets **WCAG 2.2 Level AA** across both Light (`[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes, ensuring high-throughput support consoles stay legible, keyboard-efficient, and screen-reader transparent.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#242f47`) on `--background` (`#ffffff`) | Light | `13.4:1` | AAA (Body & Thread Copy) |
| `--muted-foreground` (`#5b677d`) on `--surface` (`#fcfcfd`) | Light | `5.7:1` | AA (Timestamps & URLs) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#0d66e9`) | Light | `5.1:1` | AA (Agent Bubbles & Pills) |
| `--rl-navy-foreground` (`#ffffff`) on `--rl-surface-navy` (`#030d26`) | Light | `19.2:1` | AAA (Ticket Escalation Bar) |
| `--rl-success-solid-fg` (`#030d26`) on `--rl-success-solid` (`#22c55e`) | Light | `9.2:1` | AAA (Resolved Toggle) |
| `--rl-success` (`#15803d`) on `--rl-success-bg` | Light | `4.6:1` | AA (Indexed Badges) |
| `--warning` (`#9d4b0f`) on `--rl-warning-bg` | Light | `5.3:1` | AA (Needs Review Badges) |
| `--rl-danger-text` (`#b91c1c`) on `--background` (`#ffffff`) | Light | `6.5:1` | AA (Delivery Errors) |
| `--foreground` (`#f1f5f9`) on `--background` (`#0b1120`) | Dark | `16.9:1` | AAA (Dark Thread Copy) |
| `--muted-foreground` (`#94a3b8`) on `--card` (`#131b2e`) | Dark | `6.6:1` | AA (Dark Metadata & Axes) |
| `--rl-success-solid-fg` (`#030d26`) on `--rl-success-solid` (`#34d399`) | Dark | `10.9:1` | AAA (Dark Resolved Toggle) |
| `--destructive-foreground` (`#0b1120`) on `--destructive` (`#f87171`) | Dark | `7.1:1` | AA (Dark Error CTAs) |

> **Resolution Emerald Guardrail**: Never place `#ffffff` text over `#22c55e` or `#34d399` fills. Pair solid resolution badges strictly with `#030d26` (`--rl-success-solid-fg`) and soft-wash badges with `--rl-success`.

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: Every page—including marketing and documentation views outside `<ChatbotInboxShell />`—MUST place `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as its first focusable element targeting `<main id="main-content">`.
2. **Active Navigation State**: Active workspace pills and drawer buttons MUST set `aria-current="page"` (`ChatbotInboxShell.tsx` wires this automatically).
3. **Message Sender Clarity**: Every bubble inside `<AiSupportCopilotThread />` pairs directional alignment and tint with explicit uppercase `CUSTOMER` / `AI` / `AGENT` headers and timestamps inside a `role="log" aria-live="polite"` stream so color is never the sole indicator of speaker identity.
4. **Control & Slider Labeling**: `<KnowledgeBaseSources />` wraps `<input type="range">` inside an explicit `<label>` showing `Min Confidence {n}%`. Icon-only controls (`Toggle support navigation`, `Close palette`) carry explicit `aria-label` strings, while decorative `@phosphor-icons/react` icons set `aria-hidden="true"`.

---

## 3. Focus Management, Drawers & Nested Escape Contract

- **Focus-Visible Ring**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#0d66e9` Light, `#60a5fa` Dark). Never strip focus outlines without an equally visible `:focus-visible` indicator.
- **Mobile Drawer & `⌘K` Command Palette**:
  - Expose `role="dialog"`, `aria-modal="true"`, and a descriptive `aria-label`.
  - `<ChatbotInboxShell />` locks `document.body.style.overflow`, traps `Tab` / `Shift+Tab`, closes on `Escape` or backdrop click, and restores focus to the triggering menu button.
  - `<CommandPalette />` exposes `role="listbox"` / `role="option"` / `aria-selected`, supports `↑`/`↓`/`Enter`/`Esc`, and calls `e.stopPropagation()` on `Escape` so nested overlays dismiss one layer at a time.

---

## 4. Motion, Forced Colors & No-JS Safety

- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables `.rl-msg-left`, `.rl-msg-right`, `.rl-pill-pop`, `.rl-typing-dot`, `.rl-drawer-slide`, `.rl-skeleton`, `.rl-source-card`, and `<ScrollReveal />` translations immediately.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight` so Windows High Contrast preserves bubble boundaries and focus outlines.
- **No-JS Visibility (`@media (scripting: none)`)**: Forces `.rl-reveal` to `opacity: 1; transform: none;` so content remains immediately legible without scripts.
