# APP_PATTERNS.md — Letterpress 11-Screen Architecture Blueprints (v2.2.0)

Every screen in a Letterpress product centers around one calm workflow: **writing, annotating, sharing, and archiving long-form team letters and pastel check-ins** without notification noise.

---

## §1. Editorial Landing & Manifesto Hero

- **Structure**: Quiet sticky top bar (`60px`, warm `--background` with `1px solid var(--border)` bottom hairline), generous single-column opening statement paired beside or above a tactile **Hero Letter Sheet Card** (`HighlightLetterCard.tsx`), followed by a three-step workflow strip (`Draft on warm paper` → `Highlight what matters` → `Archive with clarity`), a bare-canvas customer quote grid with yellow `.lp-mark` emphasis, and a hairline FAQ accordion.
- **Hero Card Blueprint**:
  - Layered white sheet (`--card`, `rounded-[12px]`, `--lp-shadow-sheet`) with top specular hairline and two offset backing sheets.
  - Monospace edition header (`ISSUE NO. 042 · AUTUMN MEMO`) + live interactive controls inside the card (Toggle Highlights, Replay Signature, Switch Stationery Stock).
  - Prose constrained to `64ch` with animated yellow marker sweep (`#fde047` + `#1f1d1a` ink) and an inline SVG calligraphic signature (`lp-signature-path`).
  - Bottom edition telemetry footer (`tabular-nums`: readers, highlights, check-ins) with crisp badge backdrops and zero overlapping text.

---

## §2. Workspace — Letters & Pastel Check-in Feed

- **Layout**: `EditorialDocShell.tsx` featuring a collapsible left stationery rail (`240px` desktop, slide-over drawer on narrow screens) listing active studios (`Northstar Editorial`, `Kestrel Handbook`, `Arbor Field Notes`), paired with a centered reading and composing lane (`max-w-[64ch]` or `76ch` per Settings).
- **Primary Interactions**:
  - Toggle yellow marker annotations on/off across the live letter stream.
  - Switch stationery stock (`Cream`, `Mint`, `Lilac`, `Peach`, `Sky`) for newly posted check-ins.
  - Live `ProjectCheckinFeed.tsx` quick composer posting new dated entries immediately to the top of the feed with validation, optimistic feedback, and empty/reset controls.

---

## §3. Activity & Archive List

- **Purpose**: Searchable ledger of published memos, release letters, and weekly check-ins.
- **Controls**:
  - Instant search input matching letter ID (`LP-042`), title, author, or highlighted phrase.
  - Custom keyboard-accessible Topic Select (`All topics`, `Manifesto`, `Release Note`, `Check-in`, `Handbook`) supporting `ArrowUp`/`ArrowDown`, `Home`/`End`, `Enter`, and capture-phase `Escape`.
  - Live result counter (`tabular-nums`), hairline rows with `StatusBadge`, highlight count pill, and an empty state with a single **Reset filters** cobalt button.

---

## §4. Detail Reader (Modal / Slide-Over Sheet)

- **Behavior**: Selecting any Archive row opens an elevated `--card` full-letter modal or right slide-over sheet (`lp-drawer-slide`) while preserving scroll position and active Archive filters.
- **Contents**: Letter ID, issue date, author attribution, reading measure matching user Settings (`64ch` / `76ch`), yellow-marked thesis sentences, interactive **Copy permalink** action, and a **Open in Letters** CTA that jumps straight to the document workspace.

---

## §5. Settings Affecting Target Screens

- **Grouping**: Organized cleanly by target surface (`Reading & Letters`, `Archive Defaults`, `Appearance`).
- **Live Controls**:
  - **Show marker highlights** (boolean toggle) — updates both Hero Letter and Letters workspace immediately upon save.
  - **Reading measure** (`64ch Classic` / `76ch Wide`) — adjusts line length across Letters and Detail Reader.
  - **Default archive topic** (`All`, `Manifesto`, `Release Note`, `Check-in`, `Handbook`) — pre-applies to Archive view.
  - **Evening dark paper mode** — toggles Light `#fbf8f1` ↔ Evening Dark `#151412` (`#5b3e82` plum marker).
- **Draft & Persistence**: Displays explicit unsaved state, **Save preferences** cobalt button, **Restore defaults** quiet button, and a clear note stating preferences persist for the active session.

---

## §6. Docs & Style Reference

- **Contents**: Quickstart CLI commands (`npx uikits-md add letterpress`, `npx uikits-md check letterpress --dir .`) with copy buttons that surface fallback instructions if clipboard access is blocked, live swatch reference with WCAG contrast pairings, template inventory, and links back to the skill manifest.

---

## §7. Pricing — Split Radio Sheet

- **Pattern**: Instead of bloated gradient columns, arrange tiers inside a calm split stationery sheet: left column holds interactive selectable radio rows (`--lp-surface-selected` wash on active tier with printed ochre flag on Recommended), fused seamlessly into a tinted right detail panel (`--app-bg`) displaying flat transparent pricing, included seats, and a single cobalt primary CTA.

---

## §8. Auth & Editorial Sign-In

- **Layout**: Centered `max-w-[440px]` white letter sheet (`--card`, `--lp-shadow-sheet`) resting on warm rag paper (`#fbf8f1`) with an `Instrument Serif` heading, accessible `<label>` email and magic-link fields, inline `--destructive` validation, and a clear status banner indicating when authentication is simulated in preview environments.

---

## §9. Create / Edit Letter Composer

- **Fields**: Title input (`Instrument Serif` preview), Topic selector, Stationery Stock swatch picker (`Cream`, `Mint`, `Lilac`, `Peach`, `Sky`), highlighted quote field, and Markdown prose textarea with live character/word count (`tabular-nums`).
- **States**: Inline validation for empty titles, explicit saving state, cancel confirmation that restores clean draft state, and immediate insertion into the Letters feed.

---

## §10. Empty, Loading & Error States

- **Loading**: Soft warm parchment skeleton bars (`bg-[var(--muted)]`) mirroring actual letter headline and 3-line paragraph cadence—zero jarring spinners.
- **Empty**: Centered quiet paper card with a Phosphor `Notebook` icon, single plain sentence explaining why nothing matched, and a **Reset view** or **Write first letter** action.
- **Error**: Hairline `--lp-destructive-border` banner on `--lp-destructive-surface` with `--lp-destructive-ink` message and an explicit **Retry** button.

---

## §11. Site Index Footer

- **Structure**: Transparent footer resting directly on `--background` separated by a single `1px solid var(--border)` top hairline. Displays wordmark, pack version stamp (`v2.2.0`), operational status dot (`--lp-verified`), horizontal index links separated cleanly, back-to-top anchor, and neutral copyright notice (`Northstar Press · example.com`).
