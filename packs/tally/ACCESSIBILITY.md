# ACCESSIBILITY.md — WCAG 2.2 AA/AAA Governance for Tally — Corporate Spend (v2.2.0)

## 1. Audited Contrast Matrix (Light & Dark)

Every text, status, chart, and interactive pairing in `tokens.css` has been verified mathematically against WCAG 2.2 Level AA (`>= 4.5:1` normal text, `>= 3.0:1` large text & non-text UI):

| Foreground | Background | Ratio | Standard | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `#0c0a08` (`--foreground`) | `#ffffff` (`--background`) | `19.76:1` | AAA | Primary copy, headlines, table cells |
| `#0c0a08` (`--foreground`) | `#f4f2f0` (`--surface`) | `17.70:1` | AAA | Warm stone card titles & body |
| `#0c0a08` (`--primary-foreground`) | `#d9f018` (`--primary`) | `15.46:1` | AAA | Light-mode acid-lime CTA buttons |
| `#0c0a08` (`--primary-foreground`) | `#c8de12` (`--tl-lime-hover`) | `13.09:1` | AAA | Light-mode acid-lime CTA hover |
| `#ffffff` (`--secondary-foreground`) | `#1a1919` (`--secondary`) | `17.54:1` | AAA | Charcoal secondary pills & footer heads |
| `#b5b3af` (`--tl-on-charcoal-muted`) | `#1a1919` (`--secondary`) | `8.38:1` | AAA | Footer secondary links & legal text |
| `#686663` (`--muted-foreground`) | `#ffffff` (`--background`) | `5.72:1` | AA | Two-tone continuations, descriptions |
| `#686663` (`--muted-foreground`) | `#f4f2f0` (`--surface`) | `5.13:1` | AA | Muted metadata on warm stone panels |
| `#596e00` (`--tl-olive-ink`) | `#ffffff` / `#f4f2f0` | `5.75:1` / `5.15:1` | AA | Accessible olive-lime inline icons/text |
| `#146c43` (`--success`) | `#ffffff` | `6.45:1` | AA | Approved policy & settled status |
| `#9a5504` (`--warning`) | `#ffffff` | `5.71:1` | AA | Missing receipt & budget warning |
| `#b91c1c` (`--destructive`) | `#ffffff` | `6.47:1` | AA | Flagged spend & frozen card alerts |
| `#f5f4f1` (Dark `--foreground`) | `#0e0e0d` / `#181816` | `17.56:1` / `16.17:1` | AAA | Dark-mode primary ink |
| `#a8a5a0` (Dark `--muted-foreground`) | `#0e0e0d` / `#181816` | `7.87:1` / `7.24:1` | AAA | Dark-mode secondary ink |
| `#0c0a08` (Dark `--primary-foreground`) | `#e4f222` (Dark `--primary`) | `16.02:1` | AAA | Dark-mode acid-lime CTA buttons |

---

## 2. Keyboard Navigation Map

| Key / Chord | Scope | Mandatory Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Sequential focus across skip link, header nav, filters, table actions, card switches, and footer links with zero focus traps outside open modals |
| `Cmd+K` / `Ctrl+K` | AppShell | Opens `<CommandPalette />` and focuses search input immediately |
| `ArrowDown` / `ArrowUp` | Command Palette & Filter Menus | Moves active highlight without scrolling background page (`preventDefault`) |
| `Enter` / `Space` | Buttons, Tabs, Palette Options | Executes selected action, approves transaction, toggles card freeze, or selects palette route |
| `Escape` (Nested) | Overlays (`CommandPalette`, Detail Sheet, Mobile Drawer) | Closes **only** the topmost open overlay (`e.stopPropagation()`) and restores focus to the launching button |

---

## 3. Skip Link & Landmarks

Every standalone marketing page and workspace shell MUST include:
1. First focusable element: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` styled with `var(--primary)` background and `var(--primary-foreground)` (`#0c0a08`) ink.
2. Semantic landmarks: `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, and `<footer>` (plus `<aside>` when secondary rails are present).
3. Live announcements: Approval toggles, copy-to-clipboard confirmations, and card freeze state changes MUST publish succinct updates inside an `aria-live="polite"` region (`role="status"`).

---

## 4. Focus Rings & Target Sizing

- **Visible Focus Ring**: `:focus-visible` renders `2px solid var(--focus-ring)` (`#1a1919` on light canvas for `17.54:1` contrast, `#e4f222` on dark canvas for `15.66:1` contrast) with `outline-offset: 2px`. Never use low-contrast `#d9f018` as a focus ring directly over `#ffffff`.
- **Touch & Pointer Targets**: Primary buttons (`42px`–`52px`), inputs (`44px`–`52px`), and mobile menu rows (`>= 44px` hit height) comfortably exceed WCAG 2.2 Level AA Target Size (`24px` minimum) and meet mobile ergonomics (`44px`).

---

## 5. Forced Colors & Reduced Motion

- **`@media (forced-colors: active)`**: `tokens.css` maps `--border: CanvasText`, `--focus-ring: Highlight`, `--accent: Highlight`, and `--primary: Highlight` so Windows High Contrast preserves every hairline boundary, active tab, and focus indicator.
- **`@media (prefers-reduced-motion: reduce)`**: Disables all 5 signature keyframe profiles, turns off 3D pointer tilt on `<VirtualCardWidget />`, and renders `<ScrollReveal />` sections visible immediately on mount.
- **Color Independence**: Status badges (`StatusBadge.tsx`) always combine a semantic icon (`CheckCircle`, `Warning`, `LockSimple`, `Pulse`), an explicit text label, and border/wash styling — never color alone.
