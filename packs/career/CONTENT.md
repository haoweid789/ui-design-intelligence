# CONTENT.md — Career — Tasks & Hiring Voice, Microcopy & Formatting Guide (v2.2.0)

Career copywriting sounds like an organized, encouraging chief of staff: concise, warm, plain-spoken, and grounded in concrete dates, skill overlap, and actionable next steps.

---

## 1. Voice & Microcopy Principles

- **Calm Action Verbs Over Hustle Clichés**: Write crisp task and hiring actions (`"Add Task"`, `"Track Application"`, `"Prep Panel Notes"`, `"Clear Filters"`, `"Schedule Mock Review"`). Avoid exaggerated productivity hype (`"10x your dream career overnight"`, `"crush every goal"`).
- **Evidence-First Match Summaries**: Explain *why* a role matches in concrete skill terms (`"Matches 5 of 6 core requirements: TypeScript, Design Systems, WCAG 2.2, Next.js, GraphQL"`) instead of opaque labels (`"Great fit!"`).
- **Brief, Scannable Labels**:
  - Task rows: Verb + specific artifact (`"Send portfolio case study to Kestrel"`, `"Draft system architecture notes for Arbor"`).
  - Section headings: Short plain statements (`"Today's Focus"`, `"Top Role Matches"`, `"Upcoming Interviews"`).
  - Helper text: One sentence clarifying defaults (`"Match scores weight required skills 65%, seniority 20%, and work model 15%."`).

---

## 2. Tabular Figures & Data Formatting (`font-mono cr-tabular`)

Lock every number, range, and code in `font-mono cr-tabular`:
- **Match Scores**: Whole percentage (`94%`, `88%`, `79%`) paired with short descriptor (`94% Strong Fit`, `84% Good Fit`).
- **Compensation Ranges**: Abbreviated thousands with en-dash (`$165k–$195k`, `$140k–$165k`) and optional equity tag (`+ 0.15%`).
- **Priority Flags**: Explicit `P1` (Urgent), `P2` (Focus), `P3` (Later) — never bare color dots without the code.
- **Task Ratios & Counts**: Compact slash or count format (`4/7 done`, `12 open`, `3 interviews`).
- **Dates & Deadlines**: Short human-readable tokens (`Today · 14:00`, `Tomorrow`, `Dec 08`, `2d left`).

---

## 3. UI State Copy Templates

| UI State | Approved Career Copy Pattern |
| :--- | :--- |
| **Empty Task List (All Complete)** | Heading: `Today's list is clear.` · Subcopy: `Add a quick task above or review your top role matches.` |
| **Empty Filtered View** | Heading: `No tasks match this filter.` · Action: `Reset Filters` |
| **Empty Hiring Shortlist** | Heading: `No saved roles yet.` · Action: `Browse Matched Roles` |
| **Task Validation Error** | `Enter a short task title before adding it to your list.` |
| **Clipboard Fallback** | `Clipboard permission is blocked in this browser window.` |
| **Sync Unavailable Banner** | `Workspace sync paused (503). Your checklist edits remain saved locally.` · Action: `Retry Sync` |
| **Task Completed Toast** | `Completed "Finalize portfolio architecture slides."` · Action: `Undo` |
| **Role Link Copied Toast** | `Role summary link copied to clipboard.` |
| **Archive Confirmation** | `Archiving removes 8 closed applications from your active tracker. Type ARCHIVE PIPELINE to confirm.` |

---

## 4. Brand-Safe Entities & Overflow Hygiene

- **Approved Synthetic Organizations**: `Northstar`, `Kestrel Labs`, `Vesper Health`, `Arbor Robotics`, `Helios Energy`, `Cinder Studio`, `Alder Cloud`.
- **Approved Synthetic Domains & Emails**: `jobs.example.com`, `workspace.example.com`, `hiring@example.com`, `alex@example.com` (RFC 2606 exclusively).
- **Strict Brand Hygiene**: Never cite third-party job boards, task apps, or real employers in sample data, prompts, or documentation.
- **Truncation Safety**: Apply `min-w-0` and `truncate` to long task titles, organization names, and sidebar project rows so narrow `390px` viewports stay completely free of horizontal scrolling.
