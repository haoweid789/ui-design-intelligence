# APP_PATTERNS.md — Slidecraft — AI Decks (v2.2.0)

Eleven production screen blueprints centered on one end-to-end storytelling workflow: **drafting, styling, presenting, and measuring an AI-assisted pitch deck (`Northstar Q4 Expansion`)**.

---

## 1. Landing Page (Marketing Studio & Live Hero Stage)
- **Navigation**: Sticky twilight translucent topbar (`56px–64px`) with Slidecraft brand emblem, 6 screen links (`Home`, `Editor`, `Decks`, `Pricing`, `Settings`, `Docs`), `⌘K` palette button, and `"Start deck"` sky pill CTA. Below `1160px` container width, collapse links into a clean keyboard-accessible drawer or 2-row scrollable rail with zero overlapping buttons.
- **Hero**: Two-column layout—left narrative headline (`Plus Jakarta Sans` `-0.03em`), concise subcopy, primary `#38bdf8` pill CTA (`#081521` ink) + secondary outline pill; right interactive **Live Deck Stage Hero Card** with 4 live theme switches (`Twilight`, `Dawn`, `Nebula`, `Ice`) and zero-collision audience engagement SVG curve.
- **Workflow Band**: 3 numbered steps (`01 Outline prompt` -> `02 Style with live themes` -> `03 Share & track dwell`) bound to the same `Northstar Q4 Expansion` sample deck.
- **Design Token Strip & FAQ**: Live palette swatch rail with contrast badges + expandable FAQ accordion.

## 2. Workspace — Slide Outline Editor (`Editor`)
- **3-Zone Studio Frame**:
  - Left **Slide Outline Rail** (5 interactive slides: `01 Cover`, `02 Market Shift`, `03 Core Metrics`, `04 Delivery Timeline`, `05 Customer Voice`) with click/keyboard selection and slide reorder controls.
  - Center **Live Slide Stage** rendering the active slide in `16:9` or `4:3` ratio (driven by Settings), featuring an inline editable slide title `<input>`, 4 layout switcher pills (`Hero`, `Split Metrics`, `Timeline`, `Quote`), and optional speaker notes panel.
  - Right/Top **Theme Gradient Picker** switching between `Twilight`, `Dawn`, `Nebula`, and `Ice` palettes instantly.

## 3. List / Activity Screen — Deck Library (`Decks`)
- Search input filtering by deck ID (`DECK-204`), title, owner, or tag.
- Custom keyboard `SlidecraftSelect` tag filter (`All tags`, `Investor`, `Product`, `Launch`, `Internal`) with capture-phase `Escape`.
- Live result counter (`Showing 5 of 6 decks`), tabular viewer & completion columns, mini completion sparklines, and Empty state with working `"Reset filters"` button.

## 4. Detail Drawer — Share & Viewer Analytics
- Clicking any deck opens a right detail panel showing deck ID, status badge, share link copy button (with clipboard error fallback), slide-by-slide average dwell table (`tabular-nums`), viewer sparkline, and `"Open in Editor"` deep link.

## 5. Settings Screen (Propagates Live to Editor & Library)
- Grouped cleanly by target screen with explicit session persistence note (`Saved to preview session`):
  - **Slide Stage Ratio**: `16:9 Widescreen` vs `4:3 Classic` -> updates Editor canvas aspect frame immediately.
  - **Speaker Notes Drawer**: `Show` vs `Hide` -> shows/hides speaker notes below the Editor stage.
  - **Studio Reading Theme**: `Twilight Dark` vs `Light Paper` -> switches the entire studio between `#0c1024` twilight and `#f7f9ff` sky-paper mode.
  - Includes Draft change indicator, `"Save settings"` confirmation toast, and `"Restore defaults"`.

## 6. Docs & Token Reference (`Docs`)
- CLI install snippet (`npx uikits-md add slidecraft --out .`) with working Copy button + clipboard fallback notice, interactive token table, template inventory, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing Screen
- Monthly / Annual pill toggle (`Save 24%` green badge), 3 clear plan cards (`Starter`, `Studio Pro` highlighted with sky border & `"Most popular"` badge, `Team Enterprise`), tabular annual savings math formatted with `.toLocaleString("en-US")`, and concise feature checklist.

## 8. Auth Pattern (Sign In / Workspace Access)
- Centered `420px` specular deck card on twilight horizon with email + password inputs, explicit `<label>` associations, inline validation errors (`aria-describedby`), simulated sign-in notice, and accessible OAuth button row.

## 9. Create / Edit Deck Form
- Structured modal or inline drawer for creating a new deck: Title, Target Audience select, Slide Count (`5–15`), Theme Gradient picker, inline validation, Save/Cancel controls, and immediate insertion into the Deck Library.

## 10. Empty, Loading & Error States
- **Loading**: Pulsing `16:9` twilight skeleton cards matching exact card aspect ratio (`CLS === 0`).
- **Empty**: Dashed hairline stage card with icon, explanation of active filter, and `"Reset filters"` CTA.
- **Error**: Accessible `var(--destructive)` alert banner with error summary and `"Retry sync"` button.

## 11. Shared Footer
- Dusk twilight top border, Slidecraft emblem + version pill, quick screen navigation links, resource links back to `uikits.md`, and `"Back to top"` action.
