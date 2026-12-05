# CONTENT.md — Broadsheet — Tech Editorial Voice & Copy Guide (v2.2.0)

Broadsheet copywriting sounds like a razor-sharp technology desk staffed by hardware engineers and investigative editors—direct, verifiable, rhythmically paced, and completely free of marketing fluff or third-party trademarks.

---

## 1. Voice, Tone & Microcopy Rules

- **Lead With the Signal**: Put the concrete technical outcome or newsroom fact in the first six words of every headline (`"Kestrel M4 cuts local inference draw by 41 percent"` instead of `"A revolutionary new paradigm in next-generation compute"`).
- **Whisper-vs-Shout Hierarchy**:
  - **Cover / Feature Headline (`Space Grotesk`)**: Short, punchy, present-tense editorial claim (6–11 words).
  - **Kicker & Desk Label (`JetBrains Mono` UPPERCASE)**: 1–2 word beat classification (`SILICON BRIEF`, `FIELD REVIEW`, `DEEP DIVE`, `CMS DESK`, `POLICY`).
  - **Deck (`Inter`)**: One crisp explanatory sentence grounding the headline in lab data, timeline context, or editorial stakes.
- **Action-First Controls**: Use direct newsroom verbs (`"Read Dispatch"`, `"Open Feature"`, `"Reset Stream Filters"`, `"Pause Live Wire"`, `"Join Wire"`, `"Publish to StoryStream"`). Avoid generic `"Click Here"` or `"Submit"` buttons.

---

## 2. Tabular Numeric & Timestamp Formatting

Every quantitative metric, timestamp, review score, and telemetry counter MUST render in `font-mono tabular-nums`:
- **StoryStream Timestamps**: Fixed 24-hour UTC format (`14:42 UTC`, `09:05 UTC`) or concise date-time (`DEC 04 · 14:42 UTC`).
- **Hardware Review Scores**: One decimal place out of ten (`SCORE 9.2`, `8.7 / 10`), never ambiguous star-only graphics without numeric backup.
- **Benchmarks & Specs**: Explicit SI/engineering units (`118 tok/s`, `41.2 W`, `10 Gbps`, `3nm`, `14h 20m`).
- **Reading Time & Counts**: Uppercase mono duration (`4 MIN`, `7 MIN READ`) and comma-separated reader counts (`48,200 PRO READERS`, `12,840 LIVE`).
- **Subscription Pricing**: Whole currency + cadence (`$0/mo`, `$12/mo`, `$149/mo`).

---

## 3. UI State Copy Patterns

| UI State | Broadsheet Copy Pattern |
| :--- | :--- |
| **Empty Stream Filter** | Heading: `No dispatches match that filter.` · Subcopy: `Clear your search query or return to the full chronological StoryStream wire.` · CTA: `Reset Stream Filters` |
| **Clipboard Fallback** | `Clipboard blocked — copy URL manually: https://broadsheet.example.com/dispatches/...` |
| **Wire Sync Error** | `StoryStream sync timed out (504). Showing cached dispatches from 14:42 UTC.` · CTA: `Retry Sync` |
| **Newsletter Validation Error** | `Enter a valid email address (for example, reader@example.com) to receive the daily wire.` |
| **Correction / Update Banner** | `CORRECTION (15:10 UTC): An earlier version misstated peak thermal wattage as 46 W; lab logs confirm 41.2 W.` |
| **API Key Revoke Confirm** | `Revoking this publishing token immediately stops 4 active CMS webhooks. Type REVOKE KEYS to confirm.` |

---

## 4. Neutral Brand-Safe Sample Fixtures

- **Approved Sample Publication & Studio Names**: `Broadsheet`, `Northstar Press`, `Kestrel Silicon`, `Vesper Audio`, `Arbor Municipal Fiber`, `Helios Lab`, `Cinder Optics`.
- **Approved Sample Reporters & Editors**: `Mara Chen`, `Devon Alverez`, `Tessa Lindholm`, `Soren Patel`, `Nadia Okafor`.
- **Approved Sample Domains & Contacts**: `broadsheet.example.com`, `editor@example.com`, `reader@example.com`, `api.broadsheet.example.com` (RFC 2606 strictly).
- **Overflow Hygiene**: Pair `min-w-0` and `truncate` on masthead titles, command palette rows, and long permalinks so narrow `390px` screens hold `0px` horizontal overflow.
