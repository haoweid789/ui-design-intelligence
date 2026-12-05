# APP_PATTERNS.md — Whiteboard — Infinite Canvas (v2.2.0)

Eleven production screen blueprints organized around one cohesive workshop workflow: **running a live Q4 Product Discovery & Sprint Prioritization workshop (`Northstar Discovery Sprint`)**.

---

## 1. Landing Page (Marketing Studio & Live Workshop Hero)
- **Navigation**: Sticky clean white topbar (`60px`) with sunlit `#ffd02f` rounded-corner Whiteboard emblem (`#050038` ink), 6 view tabs (`Home`, `Canvas`, `Boards`, `Pricing`, `Settings`, `Docs`), `⌘K` palette button, and `"Open canvas"` cobalt pill CTA. Below `1160px` container width, collapse links cleanly into a toggleable mobile nav menu with zero overlapping controls.
- **Hero**: Two-column layout—left punchy `Plus Jakarta Sans` headline, concise workshop value copy, primary `#3b5bfd` pill + sunlit `#ffd02f` accent pill (`#050038` ink); right **Interactive Workshop Hero Board** with dot-grid background, floating tool dock, 3 connected pastel sticky notes (`Yellow`, `Mint`, `Coral`), live `+1` vote clicking, animated cobalt SVG Bezier connector with opaque pill label, and ambient collaborator presence tag (offscreen-paused).
- **Workflow Band**: 3 workshop phases (`01 Cluster stickies` -> `02 Vote top priorities` -> `03 Export sprint board`) connected to the same `Northstar Discovery Sprint` data.
- **Palette Swatch Strip & FAQ**: Click-to-copy color swatches with AAA contrast ratings + interactive FAQ accordion.

## 2. Workspace — Infinite Sticky Canvas (`Canvas`)
- **Top Canvas Utility Bar**: Active board title (`Northstar Discovery Sprint`), zoom selector (`75%`, `100%`, `125%`), `"Add sticky"` form/button with color swatch selector (`Yellow`, `Mint`, `Coral`, `Sky`), and live total vote readout (`tabular-nums`).
- **Floating Tool Dock**: Selectable tools (`Select`, `Sticky`, `Connector`, `Frame`, `Hand`) updating active tool hint live.
- **Dot-Grid Board Area**: Toggled via Settings (`Show dot grid`), displaying sticky clusters with live color switching on each card, interactive `+1` dot-vote chips (toggled via Settings `Show vote tallies`), inline note editing, and curved SVG cobalt connectors.

## 3. List / Activity Screen — Workshop Templates & Boards (`Boards`)
- Search input filtering by board ID (`BRD-101`), title, facilitator, or category.
- Custom keyboard `WhiteboardSelect` category filter (`All`, `Discovery`, `Retrospective`, `Architecture`, `Roadmap`) with capture-phase `Escape`.
- Live result count (`Showing 6 of 6 boards`), tabular sticky & participant counts, participation sparkline, Empty state with `"Reset filters"` CTA, and interactive **Board Preview Drawer**.

## 4. Detail Drawer — Workshop Board Preview
- Shows board ID, category badge, miniature pastel cluster schematic, participant/sticky/vote metrics (`tabular-nums`), facilitator notes, copy board link (`boards.example.com/b/BRD-101`) with clipboard error fallback, and `"Load into Canvas"` CTA.

## 5. Settings Screen (Propagates Live to Canvas & Boards)
- Grouped cleanly by target view with session persistence indicator (`Saved to preview session`):
  - **Canvas Dot Grid**: Show / Hide -> toggles `.wb-dot-grid` background directly in Canvas & Hero board.
  - **Sticky Vote Tallies**: Show / Hide -> toggles `+1` vote dot pills across every sticky note on Canvas.
  - **Default Boards Category**: Selects default category filter applied to the Boards directory on save.
  - **Studio Canvas Theme**: Light Studio (`#fbfbfa`) vs Midnight Dark (`#11121d`).
  - Includes Draft indicator, `"Save settings"` toast confirmation, and `"Restore defaults"`.

## 6. Docs & Token Reference (`Docs`)
- CLI install & check commands (`npx uikits-md add whiteboard --out .`) with working Copy button + clipboard error fallback, sticky contrast chart, 7 starter templates list, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing Screen
- Monthly / Annual pill toggle (`Save 20%` sunlit yellow badge with `#050038` ink), 3 plans (`Free`, `Team Studio` highlighted with cobalt border & lavender-tint header, `Enterprise`), tabular annual savings formatted with `.toLocaleString("en-US")`.

## 8. Auth Pattern (Workshop Sign In)
- Centered `420px` white card over subtle dot-grid background with labeled email/password inputs, inline validation errors (`aria-describedby`), explicit simulated auth notice, and accessible button hierarchy.

## 9. Create / Edit Sticky Form
- Accessible inline composer right above the Canvas: note text input, 4-color sticky picker (`Yellow`, `Mint`, `Coral`, `Sky`), cluster selector, validation for empty notes, and instant animated tilt insertion onto the board.

## 10. Empty, Loading & Error States
- **Loading**: Dot-grid skeleton cards matching sticky and template proportions (`CLS === 0`).
- **Empty**: Dashed board card explaining active filter with working `"Reset filters"` pill.
- **Error**: Accessible `var(--destructive)` banner with clear recovery text and `"Retry sync"` button.

## 11. Shared Footer
- Crisp midnight-ink or elevated border footer with sunlit `#ffd02f` Whiteboard mark (`#050038` ink), version pill, screen links, `uikits.md` pack links, and `"Back to top"` action.
