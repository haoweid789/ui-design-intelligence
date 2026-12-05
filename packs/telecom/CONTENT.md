# Telecom — Global Carrier · Content & Microcopy Guide (v2.2.0)

---

## 1. Editorial Voice & Cadence

`uikit-telecom` speaks with **two contrasting voices** across every chapter:

1. **The Billboard Shout (`Barlow Condensed` 800, UPPERCASE)**: Two to four words. Direct, unambiguous carrier certainty (`EVERY NODE. CONNECTED.`, `5G CORE. ZERO COMPROMISE.`, `REGIONAL TOWER SLA.`). No exclamation marks, no hype buzzwords.
2. **The Engineering Specification (`Inter` 300/400 + `JetBrains Mono`)**: Calm, concrete sentences grounded in measurable throughput, latency, uptime percentages, and contract terms.

---

## 2. Tabular Formatting Standards

Every numeric value in pricing ledgers, telemetry readouts, and tower matrices MUST use `font-variant-numeric: tabular-nums` (`.tc-mono`) and explicit locale formatting (`.toLocaleString("en-US")`):

| Metric Type | Correct Format | Avoid |
| :--- | :--- | :--- |
| Monthly / Annual Bill | `$1,240/mo`, `$14,880/yr` | `$1240`, `14880 USD` |
| 5G Downlink Throughput | `3.84 Gbps`, `1,420 Mbps` | `3.84gbps`, `1420Mbps` |
| p95 Latency | `8.4 ms`, `11.2 ms` | `8.4ms` (no space), `~10` |
| SLA Uptime | `99.998%`, `99.950%` | `99.998 %`, `nearly 100%` |
| Active Towers / Subscribers | `14,820 sites`, `4 lines` | `14820`, `four` |
| Tower Site Identifier | `NA-NYC-5G04`, `EU-FRA-5G11` | `tower1`, `site #4` |

---

## 3. Brand-Safe Naming & Sample Entities

All documentation, templates, and live previews MUST use original neutral telecom names and RFC 2606 domains:
- **Carrier Identity**: `Telecom Global` (`noc@telecom-global.example.com`)
- **Network Cores & Products**: `Northstar 5G Core`, `Kestrel Fiber`, `Vesper Roam`, `Helios Backhaul`, `Meridian Metro`, `Arbor Edge`
- **Regions**: `North America`, `Western Europe`, `East Asia`, `Nordic Core`

---

## 4. Action Labels, Empty States & Errors

- **CTAs**: Short verb + concrete noun (`Configure 5G Plan`, `Inspect Tower SLA`, `Stage Provisioning Order`, `Run Link Diagnostics`). Avoid vague `"Learn More"` or `"Click Here"`.
- **Empty Search Results**: State the exact active filters (`No cell towers match "n258" in Nordic Core.`) followed immediately by a crisp `0px` `Reset Filters` button.
- **Clipboard Fallback**: If `navigator.clipboard.writeText` throws, display an inline error message (`Clipboard permission blocked — select and copy the command manually.`) rather than failing silently.
- **Session Persistence Notice**: Settings screens MUST explicitly state that preview changes persist for the active session and are not transmitted to external billing services.
