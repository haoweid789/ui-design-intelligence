# ACCESSIBILITY.md — Gitforge WCAG 2.2 AA Accessibility Contract (v2.2.0)

Every repository workspace, pull-request diff viewer, pipeline check panel, documentation hub, and marketing page built with `uikit-gitforge` MUST satisfy **WCAG 2.2 Level AA** across both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) modes.

---

## 1. Verified WCAG 2.2 AA/AAA Contrast Audit

### Light Mode
- `#1f2328` on `#ffffff` (`--foreground` / `--background`): **15.80:1 AAA**
- `#1f2328` on `#f6f8fa` (`--foreground` / `--surface`): **14.84:1 AAA**
- `#59636e` on `#ffffff` (`--muted-foreground` / `--background`): **6.11:1 AA** (`5.74:1 AA` on `#f6f8fa`)
- `#656d76` on `#ffffff` (`--gf-faint` / `--background`): **5.25:1 AA** (`4.93:1 AA` on `#f6f8fa`)
- `#ffffff` on `#0969da` (`--primary-foreground` / `--primary`): **5.19:1 AA**
- `#0969da` on `#ddf4ff` (`--gf-diff-hunk-ink` / `--gf-diff-hunk-bg`): **4.56:1 AA**
- `#ffffff` on `#1a7f37` (`--highlight-foreground` / `--highlight`): **5.08:1 AA**
- `#1a7f37` on `#dafbe1` (`--success` / `--success-wash`): **4.56:1 AA**
- `#ffffff` on `#cf222e` (`--destructive-foreground` / `--destructive`): **5.36:1 AA**
- `#cf222e` on `#ffebe9` (`--destructive` / `--destructive-wash`): **4.67:1 AA**
- `#9a6700` on `#fff8c5` (`--warning` / `--warning-wash`): **4.52:1 AA**
- `#8250df` on `#fbefff` (`--gf-purple` / `--purple-wash`): **4.54:1 AA**
- `#1f2328` on `#e6ffec` / `#ffebe9` (diff add / del lines): **14.95:1 / 13.78:1 AAA**

### Dark Mode
- `#e6edf3` on `#0d1117` (`--foreground` / `--background`): **16.02:1 AAA**
- `#e6edf3` on `#000000` (`--gf-void-ink` / `--gf-void`): **17.77:1 AAA**
- `#e6edf3` on `#161b22` (`--foreground` / `--surface`): **14.64:1 AAA**
- `#8b949e` on `#0d1117` (`--muted-foreground` / `--background`): **6.15:1 AA** (`5.62:1 AA` on `#161b22`)
- `#0d1117` on `#2f81f7` (`--primary-foreground` / `--primary`): **5.05:1 AA** (NEVER pair white text on `#2f81f7`, which drops to `3.75:1`)
- `#58a6ff` on `#0d1117` (`--gf-link` / `--background`): **7.49:1 AAA** (`6.85:1 AA` on `#161b22`)
- `#ffffff` on `#238636` (`--highlight-foreground` / `--highlight`): **4.63:1 AA**
- `#3fb950` on `#12261e` (`--success` / `--success-wash`): **6.25:1 AA**
- `#ff7b72` on `#2c1619` (`--destructive` / `--destructive-wash`): **6.74:1 AA**
- `#e3b341` on `#2b2111` (`--warning` / `--warning-wash`): **8.12:1 AAA**
- `#bc8cff` on `#211936` (`--gf-purple` / `--purple-wash`): **6.63:1 AA**
- `#e6edf3` on `#12261e` / `#2c1619` (dark diff add / del lines): **13.45:1 / 14.38:1 AAA**

---

## 2. Skip Link, Landmarks & Heading Hierarchy

- Every page (including standalone landing pages without `<CodeHostShell />`) MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to repository content</a>` as the first focusable element.
- Wrap primary workspace or landing content inside `<main id="main-content">` with semantic `<header>`, `<nav aria-label="...">`, `<aside>`, and `<footer>` landmarks and unbroken `h1 → h2 → h3` headings.

---

## 3. Complete Keyboard Navigation Map

| Shortcut / Key | Scope | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through skip link, repo tabs, branch pills, diff actions, and check rows with visible `2px solid var(--focus-ring)` (`2px` offset) |
| `⌘K` / `Ctrl+K` | Global workspace | Opens `<CommandPalette />` and focuses search input |
| `ArrowUp` / `ArrowDown` | `CommandPalette` | Moves active `role="option"` highlight (`aria-selected="true"`) |
| `Enter` | `CommandPalette` / Controls | Executes highlighted repository action or opens selected file/PR |
| `Escape` (Nested) | `CommandPalette` / Drawers | First press clears a non-empty filter query; second press closes the topmost dialog and restores focus to the triggering element |
| `Space` / `Enter` | Diff File Header / Check Row | Toggles file collapse (`aria-expanded`) or opens pipeline job log drawer |

---

## 4. Non-Color Semantics, Live Regions & Forced Colors

- **Colorblind-Safe Diff & Pipeline Indicators**: Never encode diff additions/deletions or CI check results with color alone. Always include explicit `+` / `-` gutter symbols, distinct `@phosphor-icons/react` icons (`CheckCircle`, `XCircle`, `Clock`, `GitMerge`), and explicit text labels (`Passed`, `Failed`, `Running`, `Merged`).
- **Live Announcements**: Clipboard copy actions (`Copy SHA`, `Copy file path`), pipeline reruns, and merge status changes announce concise updates inside `aria-live="polite"` regions; fatal errors render in `role="alert"`.
- **High-Contrast / Forced Colors & Reduced Motion**: `tokens.css` includes `@media (forced-colors: active)` mapping `--border`, `--input`, `--focus-ring`, `--primary`, `--accent`, and `--highlight` to system `CanvasText` and `Highlight`, plus `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
