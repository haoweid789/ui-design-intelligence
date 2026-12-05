# CONTENT.md — Canvas — Multiplayer Studio Voice & Sample Fixtures (v2.2.0)

Canvas copywriting speaks directly to product designers, design-systems engineers, and creative teams: clear, spatial, kinetic, and grounded in tangible craft rather than empty buzzwords.

---

## 1. Editorial Voice & Microcopy Rules

- **Spatial & Maker-Focused**: Lead with concrete studio outcomes (`"Design systems at full team velocity."`, `"Vector precision + live multiplayer tokens."`) instead of generic hyperbole (`"revolutionary"`, `"game-changing"`, `"all-in-one magic"`).
- **Direct Tool Verbs**: Action controls start with crisp studio commands (`New Frame`, `Publish Library`, `Sync Variables`, `Detach Instance`, `Export DTCG JSON`). Avoid vague `Submit` or `Click here` labels.
- **Editorial Scannability**:
  - Eyebrows: `14px` weight `400`, `+0.5px` tracking (`What you can do`, `Token Architecture`, `Live Multiplayer`).
  - Display headlines: 3–7 words rendered at weight `400` (`-0.02em`) so typography breathes cleanly above interactive artboards.
  - Descriptions: 1–2 concise sentences (`15px–16px`, `1.45` leading).

---

## 2. Coordinate, Dimension & Numeric Formatting

Every quantitative studio readout uses `font-mono tabular-nums`:
- **Coordinates & Bounds**: `X 120`, `Y 48`, `Frame 320 × 180`, `Zoom 100%`.
- **Auto-Layout & Radii**: `gap: 12px`, `radius: 16px`, `padding: 16px 20px`.
- **Library Telemetry**: Group thousands (`14,820 instances`, `48 tokens`) and prefix signed deltas (`+18.4%`, `-2 detached`).
- **Shortcuts**: Display compact keycaps in `JetBrains Mono` (`⌘K`, `V`, `F`, `P`, `C`, `⇧A`).

---

## 3. UI State Copy Templates

| UI State | Canvas Studio Copy Pattern |
| :--- | :--- |
| **Empty Layer Tree** | Title: `No layers on page` · Body: `Draw a frame or insert a library component to start composing this artboard.` · CTA: `+ New Frame` |
| **Validation Error** | `Token name must use lowercase kebab-case (for example, surface-stage or radius-md).` |
| **Sync Conflict Banner** | `SYNC_CONFLICT_409: Library v2.2 has 3 newer variable edits on branch main.` · Action: `Retry sync` |
| **Destructive Confirm** | `Archiving Canvas / Core UI detaches 1,420 active instances across 6 team files. Type "Canvas / Core UI" to confirm.` |
| **Copy Confirmation** | Inline toggle `Copy CSS` → `Copied` for `1.8s` + toast `Copied var(--accent) to clipboard.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Names & Teams**: `Canvas`, `Northstar`, `Meridian`, `Marcus`, `Maya`, `Hero Artboard`, `Design System / v2.2`, `Core UI Library`.
- **Approved Sample Domains**: `studio.example.com`, `maya@example.com`, `tokens@example.com` (RFC 2606 domains only).
- **Strict Brand Safety**: Never include third-party trademarks or brand assets in UI copy, templates, or documentation.
- **Overflow Hygiene**: Apply `truncate` and `min-w-0` on breadcrumb paths, file titles, and layer names so long titles never trigger horizontal scroll on `390px` mobile screens.
