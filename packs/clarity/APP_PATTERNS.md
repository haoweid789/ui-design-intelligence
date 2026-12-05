# APP_PATTERNS.md — Clarity — Answer Engine 11 Screen Blueprints (v2.2.0)

Every screen recipe below connects around one coherent sample research workflow (**Northstar Research** investigating municipal grid battery storage economics, inspecting primary regulatory citations, tuning retrieval freshness and citation density settings, and authoring custom source collections). All surfaces bind strictly to semantic CSS custom properties from `tokens.css`.

---

## 1. Marketing Landing Page
- **Structure**: `max-w-[1200px]` centered paper-white editorial layout over `--background` (`#fcfcfa` / `#14181a`) with a `64px` sticky hairline header (`--cl-topbar-bg` + `border-b var(--border)`), centered `Instrument Serif` `48px` hero headline above a live interactive `<FloatingPromptBar />` resting over subtle `.cl-prompt-backdrop`, 3 starter inquiry cards on `--surface`, a live grounded brief preview powered by `<CitationThreadPanel />`, an obsidian-slate `--cl-panel-dark` (`#0f172a`) grounding benchmark chapter, a 3-tier pricing overview, and a structured footer.
- **Hierarchy**: One `48px` `Instrument Serif` H1 (`-0.02em`), one primary `--accent` pill CTA (`"Start investigating"`), one secondary `--surface` pill CTA (`"Inspect citation API"`).
- **Motion**: Above-the-fold hero renders immediately (`opacity: 1`); `<FloatingPromptBar />` enters via `.cl-prompt-pill-lift`; below-fold chapters wrap in `<ScrollReveal />`.

## 2. Answer Engine Workspace (`AnswerEngineShell.tsx`)
- **Structure**: Full-height two-pane application frame (`max-w-[1400px]` inner content) with a persistent quiet `264px` left navigation rail (`--app-bg` separated by `1px solid var(--border)`, collapsing into a `role="dialog"` mobile drawer `< 768px`), sticky `52px` top utility bar with `⌘K` `<CommandPalette />` trigger and Light/Dark theme toggle, and independently scrollable main reading pane hosting either the centered inquiry home or an active `<CitationThreadPanel />` with anchored follow-up `<FloatingPromptBar />`.
- **Interactive Controls**: Collapsing the left rail hides the full sidebar horizontally, defaults closed on mobile, and preserves the active research inquiry and selected citation.

## 3. Research Library & Discovery List + Search & Filter
- **Structure**: Sticky `56px` feed header (`--cl-topbar-bg`) with search filter input, domain scope pills (`All Sources`, `Peer Reviewed`, `Regulatory`, `Market Filings`, `Technical Specs`), and hairline-ruled editorial rows separating saved briefs and discovery stories by `1px solid var(--border)` rules rather than heavy card walls.
- **Row Anatomy**: `Instrument Serif` `22px` brief headline, `JetBrains Mono` timestamp and source count (`"14 verified sources · 1.08s"`), 2-line `Inter` synthesis preview (`--cl-ink-secondary`), `<StatusBadge />` grounding status, and bookmark/share utility buttons.
- **Motion**: Filter selections snap cleanly via `.cl-focus-settle`; below-fold story blocks wrap in `<ScrollReveal />`.

## 4. Grounded Citation & Source Detail View (`CitationThreadPanel.tsx`)
- **Structure**: Split reading canvas (`64ch`–`68ch` primary synthesized brief column alongside or beneath a scannable source shelf, with an optional slide-over Source Inspector drawer showing full retrieved passage, SHA-256 snapshot timestamp, publisher domain `arbor.example.com`, and verification confidence).
- **Synchronized Grounding**: Clicking or keyboard-activating any inline `.cl-citation-pill` (`[1]`, `[2]`, `[3]`) highlights its linked `.cl-source-card` with a `--accent` ring and scrolls/focuses the excerpt smoothly; clicking `"Copy brief with citations"` confirms `"Copied"` in an `aria-live="polite"` region.
- **Keyboard**: Pressing `Escape` inside the Source Inspector invokes `e.stopPropagation()`, closes only the inspector, and restores focus to the triggering citation pill.

## 5. Workspace Settings (Affecting Target Screens)
- **Structure**: Two-column layout (`220px` category nav: `Retrieval Mode`, `Citation Display`, `Source Corpus`, `Appearance`, `API Access` + `max-w-[740px]` hairline-ruled `--card` sections).
- **Observable Cross-Screen Effects**:
  - Changing **Default Research Mode** (`Search` / `Deep Brief` / `Academic`) updates the active segmented toggle inside `<FloatingPromptBar />` on the Workspace Home.
  - Changing **Citation Density** (`Inline Compact [1]` vs. `Inline Domain [arbor.example.com]`) immediately updates `.cl-citation-pill` rendering inside `<CitationThreadPanel />`.
  - Toggling **Require Primary Sources Only** filters secondary commentary out of the Research Library and displays a `<StatusBadge tone="verified" />` lock in the workspace topbar.
- **Feedback**: Inline `"Preferences saved — active workspace updated"` confirmation banner with `aria-live="polite"`.

## 6. Grounding API Docs & Retrieval Workbench
- **Structure**: Three-column documentation surface (`240px` sticky section nav + `720px` paper reading column on `--background` + `200px` right on-page anchor TOC).
- **Content**: Tabbed retrieval SDK snippets (`TypeScript`, `Python`, `cURL`, `JSON Schema`) presented inside obsidian-slate `--cl-panel-dark` (`#0f172a`) with `role="tablist"` / `role="tab"`, one-click Copy button announcing `"Code copied"`, structured parameter tables (`font-mono` keys + `required` badges), and calm `--cl-accent-soft` / `--cl-warning-wash` callout boxes.

## 7. Pricing & Research Seat Estimator
- **Structure**: Rounded `16px` `--surface` section band framing 3 comparison tiers (`Individual`, `Research Pro`, `Enterprise Lab`) on `--card` surfaces with `1px solid var(--border)` hairlines and a tabular monthly/annual billing switch (`JetBrains Mono` prices).
- **Visual Anchor**: The featured `Research Pro` column carries a `1px solid var(--accent)` border, subtle `--cl-accent-soft` `"Recommended"` badge, and `--accent` CTA; `Enterprise Lab` uses `--highlight` (`#0f172a` light / `#e2ecee` dark) contrast for dedicated corpus indexing and zero-retention guarantees.

## 8. Authentication & Workspace Sign-In
- **Structure**: Centered `400px` `--card` (`--radius-lg`, `1px solid var(--border)`, `--cl-shadow-elevated`) over `--background` with the Clarity emblem, `Instrument Serif` `28px` title (`"Sign in to Northstar Research"`), email input (`42px` height, `--radius-sm`), SSO domain option, and single primary `--accent` pill CTA.
- **Validation**: Inline field validation rendered below inputs in `--destructive` with `WarningCircle` icon and `aria-describedby` linking—zero browser alert popups.

## 9. Create / Edit Source Collection Form
- **Structure**: Two-column split (`58%` collection configuration form / `42%` live grounded preview card updating as domains and rules change).
- **Controls**: Collection name input, research instruction textarea (`max 400 chars` tabular counter), allowlisted domain pills (`helios.example.com`, `kestrel.example.com`) with keyboard-removable chips, freshness window selector (`Last 30 days`, `Last 12 months`, `All archive`), and explicit Cancel / Save Collection buttons with unsaved-changes confirmation.

## 10. Empty, Loading, Error & Coverage Warning States
- **Loading Skeleton**: `.cl-skeleton` bars matching the exact height of the 3-card source shelf and 4-line answer prose block to prevent cumulative layout shift (paused offscreen via `[data-offscreen="true"]`).
- **Empty Inquiry State**: Quiet `Compass` or `BookOpen` icon inside a `44px` `--cl-accent-soft` circle, `Instrument Serif` prompt (`"Begin a grounded investigation"`), short scope explanation, and 3 clickable starter inquiry cards on `--surface`.
- **Retrieval Error State**: `--cl-destructive-wash` panel with `1px solid var(--cl-destructive-border)`, monospace error code (`ERR_SOURCE_TIMEOUT`), plain-language explanation, and `"Retry Retrieval"` button.
- **Partial Coverage Caution**: `--cl-warning-wash` notice banner explaining when fewer than 3 primary sources matched and offering `"Expand Date Window"`.

## 11. Structured Footer
- **Structure**: Full-width `1px solid var(--border)` top hairline over `--background` (or compact single-line legal bar beneath the centered app prompt). Marketing views render a 5-column link grid (`Engine`, `Research`, `Developers`, `Trust`, `Organization`) with `11px` uppercase `JetBrains Mono` column headers, index freshness indicator (`"Corpus Synced · 2m ago"` with `--success` dot), and RFC 2606 contact row (`research@northstar.example.com`).
