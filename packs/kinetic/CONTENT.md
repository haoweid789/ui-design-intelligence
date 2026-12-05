# Kinetic — Motion Web Studio — Content & Microcopy Guide (v2.2.0)

## 1. Studio Voice

Kinetic speaks with the clarity of a motion systems engineer:
- **Direct & Actionable**: Prefer concrete craft verbs (`Play Transition`, `Inspect Diff`, `Publish Snapshot`, `Toggle Guides`) over vague buzzwords.
- **Physical & Technical Honesty**: Quote exact spring parameters (`Stiffness 280`, `Damping 24`, `Radius 12px`, `60 fps`), breakpoint dimensions (`1440px`, `768px`, `390px`), and bundle metrics.
- **Original Neutral Projects**: Reference neutral original domains (`Northstar Launch`, `Kestrel Cloud`, `Vesper Audio`, `Helios OS`, `Arbor Store`, `northstar.example.com`) with zero third-party trademarks.

---

## 2. Tabular Numeric Formatting

- Enforce `.kn-mono` (`font-variant-numeric: tabular-nums`) on every pixel measure, millisecond timing, frame rate, stiffness counter, deploy ID, and pricing figure.
- Format numbers `>= 1,000` with `.toLocaleString("en-US")` (`1,440px`, `12,480 req/s`, `$1,200/yr`).
- Use concise ISO or relative labels (`2m ago`, `v2.2.4`, `kn-9f2a4c`) without wrapping table rows.

---

## 3. Microcopy Templates

- **Search Placeholder**: `Filter releases by hash, branch, or note...`
- **Empty Publishes State**:
  - Heading: `No publishes match this environment filter`
  - Body: `Switch environment back to All or publish a new snapshot from Canvas.`
  - CTA: `Reset Publish Filters`
- **Clipboard Feedback**: `Copied install command` / fallback `Clipboard blocked — copy command manually.`
- **Settings Confirmation**: `Studio settings saved for this preview session — Canvas updated.`
