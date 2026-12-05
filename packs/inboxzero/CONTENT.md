# CONTENT.md — Inboxzero Voice, Shortcut Microcopy & Fixtures (v2.2.0)

## 1. Editorial Voice & Tone

- **Crisp, Kinetic, Low-Noise**: Respect operator attention. Write clear, scannable UI phrases that communicate status and next keyboard action in seconds (`14m median reply`, `4 unread in Priority`, `01:42 async walkthrough`) without hollow marketing fluff (`revolutionary`, `effortless`, `synergy`).
- **Imperative Verb Actions**: Button and command labels begin with direct verbs in 1–3 words (`Compose`, `Archive`, `Snooze`, `Record clip`, `Copy clip link`, `Retry sync`, `Save preferences`).
- **Sentence Case Grammar**: Use sentence case for headlines, tabs, sidebar sections, badges, and buttons (`Priority inbox`, `Async clips`, `Inbox zero achieved`). Reserve uppercase strictly for `10px`–`11px` monospace `<kbd>` keycaps (`ESC`, `CMD`) and micro eyebrow headers.

---

## 2. Keyboard Shortcut Microcopy & Pairing

Whenever an action supports a primary shortcut, pair the label cleanly with a single monospace `<kbd>` chip:
- `Archive` + `E`
- `Snooze` + `H`
- `Reply` + `R`
- `Compose` + `C`
- `Command bar` + `⌘K`
- `Record clip` + `⇧⌘R`
- `Move focus` + `J` / `K`

Keep shortcut hints muted (`text-[var(--muted-foreground)]`) when resting and raise them smoothly via `.iz-kbd-fade` on hover or keyboard focus so lists stay visually quiet until acted upon.

---

## 3. Tabular Numerals & Formatting

Apply `font-mono tabular-nums` universally across all quantitative values so streaming updates and clip timers never jitter horizontally:
- **Clip Durations & Chapters**: `00:00`, `00:44`, `01:42`, `02:14`
- **Timestamps**: `2m`, `14m`, `09:42`, `Yesterday`, `Dec 04`
- **Velocity & SLA Telemetry**: `14 ms`, `99.4%`, `86 triaged`, `4 unread`
- **Pricing Figures**: `$0`, `$18`, `$32`

---

## 4. Canonical System State Copy

- **Empty Inbox**:
  - Title: `Inbox zero achieved`
  - Subtitle: `Every priority message and async clip has been triaged.`
  - Primary CTA: `Record async clip` · Secondary CTA: `Undo last archive`
- **Command Palette**:
  - Input placeholder: `Type a command, channel, or shortcut...`
  - Empty match: `No matching commands or channels.`
- **Sync / Network Error**:
  - Banner text: `Realtime inbox sync paused (HTTP 503). Queued drafts remain saved locally.`
  - Action: `Retry sync`
- **Clip Recording Permissions Error**:
  - Banner text: `Microphone access is blocked. Allow audio capture in browser settings to record a clip.`
  - Action: `Retry audio check`
- **Toast Confirmations**:
  - Archive: `Archived "Q4 latency review"` · Link `Undo`
  - Snooze: `Snoozed until tomorrow 09:00` · Link `Undo`
  - Link copied: `Clip link copied to clipboard`

---

## 5. Brand-Safety & Neutral Fixture Policy

- Use original fictional workspace and team names (`Northstar Labs`, `Kestrel Ops`, `Vesper Studio`, `Arbor Systems`, `Helios Cloud`, `Cinder Works`), realistic neutral names (`Maya Lin`, `Devon Park`, `Sora Takahashi`, `Nadia Okafor`, `Tomas Herrera`), and RFC 2606 domains (`example.com`, `northstar.example.com`, `ops@example.com`).
- Never include third-party trademarks, competitor product names, or external stock placeholder links in fixtures, templates, or docs.
