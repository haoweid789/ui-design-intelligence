# CONTENT.md — Agentops (`uikit-agentops` v2.2.0)

## 1. Documentation-First Engineering Voice

Agentops writes like a crisp CLI manpage paired with an engineering runbook: exact, declarative, jargon-accurate, and completely free of marketing exaggeration.

- **Concrete & Verifiable**: Write `"Run Task"`, `"Step Stage"`, `"Kill Run"`, `"Retry Guardrail"`, `"p50 42 ms"`, and `"14,280 / 64,000 tok"` instead of vague claims like `"Autonomous AI magic"`.
- **ASCII Bracket Markers**: Use literal monospace prefixes `[+]` (enabled/passed), `[~]` (running/pending), and `[x]` (blocked/killed) in feature checklists and CLI logs.
- **Neutral Original Entities**: Use fictional services and workspaces (`Agentops`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`cli.agentops.example.com`). Never reference external frameworks, models, or commercial brands.

---

## 2. Tabular Numerals & Formatting Rules

Apply `.ao-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`) to every number:

- **Latency**: Integer milliseconds (`42 ms`, `118 ms p95`).
- **Token Counters & Spans**: Always format with `.toLocaleString("en-US")` (`14,280 tok`, `64,000 tok`, `500,000 spans/mo`). Never render unformatted strings like `14280tok`.
- **Session IDs**: Consistent hash prefix (`#AO-742`, `#AO-741`).

---

## 3. Microcopy Patterns

| Surface | Good Microcopy | Avoid |
| :--- | :--- | :--- |
| Primary Hero CTA | `Open Supervisor` | `Unleash AI Agents!` |
| Kill Action | `Kill Run` | `Cancel` |
| Guardrail Blocked Alert | `Guardrail blocked fs.write outside sandbox root. Inspect policy or retry safely.` | `Error occurred.` |
| Empty Traces Filter | `No execution traces match "Blocked" and "billing".` + `Reset filters` | `Empty list` |
| Settings Saved Toast | `Supervisor settings saved — Verbose JSON logs & Token Budget Bar active.` | `Updated!` |
| Clipboard Fallback | `Clipboard unavailable. Highlight the CLI command above to copy manually.` | Silent failure |
