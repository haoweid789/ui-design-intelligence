# CONTENT.md — Prism — Product Analytics Voice, Microcopy & Numeric Formatting (v2.2.0)

## 1. Editorial Voice & Analytical Tone

Prism speaks like a **senior staff product analyst**: crisp, empirical, calm, and actionable. Copy surfaces what changed, by how much, and what decision follows—without marketing hype, vague exclamation points, or decorative filler.

| Attribute | Preferred Prism Copy | Avoid |
| :--- | :--- | :--- |
| **Precise** | `"38.4% completed checkout within 14 days (+4.2 pp vs. prior window)"` | `"Awesome conversion growth this month!"` |
| **Diagnostic** | `"Largest drop-off between workspace_created and sdk_connected (-28.6%)"` | `"Users seem to be leaving halfway through."` |
| **Action-Oriented** | `"Inspect 1,420 dropped sessions"` | `"Click here to learn more"` |
| **Neutral Fixtures** | `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `example.com` | Any third-party company or product trademarks |

---

## 2. Tabular Numeral & Unit Formatting Rules

Every metric rendered inside a Prism card, funnel, cohort matrix, or table MUST follow consistent `JetBrains Mono` `.pr-tabular` conventions:

1. **Percentages & Deltas**:
   - Conversion rates: 1 decimal place (`64.8%`, `100.0%` or `100%` for Step 1 anchor).
   - Cohort retention cells: Whole integer percentages (`84%`, `62%`, `41%`) inside tight matrix cells so columns stay uniform; 1 decimal place in the detail inspector (`62.4%`).
   - Relative/point deltas: Always include explicit `+` or `-` prefix (`+6.4%`, `-11.2%`, `+3.1 pp`) so screen readers and colorblind analysts read direction immediately.
2. **Event & User Counts**:
   - Use comma grouping inside tables (`48,920`, `12,410`) and compact `K` / `M` notation in tight KPI headers (`48.9K`, `1.42M`) with exact figures in `title` / tooltip.
   - Always right-align numeric columns in tables (`text-right tabular-nums`).
3. **Time & Statistical Values**:
   - Median time-to-convert: concise units (`1m 42s`, `4h 18m`, `2.4d`).
   - Statistical significance: fixed precision (`p = 0.004`, `95% CI [+1.8%, +5.9%]`).
   - Event timestamps: ISO-style 24-hour UTC in live streams (`14:22:08.412 UTC`).
4. **Event Identifiers**:
   - Display canonical `snake_case` telemetry names in monospace (`signup_completed`, `funnel_step_viewed`, `billing_upgraded`) paired with human-readable step titles (`"Account Created"`, `"SDK Connected"`).

---

## 3. Microcopy Patterns for Controls & States

### Buttons & Actions
- Use Verb + Object labels: `"Run Query"`, `"Save Funnel"`, `"Export CSV"`, `"Compare Cohort"`, `"Reset Filters"`.
- Keep button labels to 2–3 words so compact `36px` studio toolbars never wrap onto two lines.

### Empty State Copy Formula
1. **State what happened**: `"No matching events in the last 7 days"`
2. **Explain why**: `"Current filters (plan = enterprise, platform = ios) returned zero sessions."`
3. **Offer direct recovery**: Primary button `"Clear Active Filters"` + secondary `"Expand to 30 Days"`.

### Error State Copy Formula
1. **Structured error code**: `QUERY_TIMEOUT_504` (in monospace badge)
2. **Clear cause**: `"Cohort aggregation exceeded the 15s interactive budget for 90-day raw scans."`
3. **Concrete fix**: `"Narrow the date window or switch to pre-aggregated weekly rollups."` + `"Retry Query"` button.

### Settings Confirmation Copy
- Name the downstream impact directly: `"Conversion window updated to 14 days — Funnel Explorer and Experiment Scorecards recalculated."`
