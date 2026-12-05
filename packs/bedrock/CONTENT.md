# CONTENT.md — Bedrock — Carbon Infra (v2.2.0)

## 1. Enterprise Infrastructure Voice & Tone

Bedrock writes like a principal platform architect authoring an immutable change-control runbook:

- **Deterministic & Unambiguous**: Communicate exact resource counts (`+4 add / ~2 change / -0 destroy`), policy check verdicts (`0 violations`), and lock states (`State lock acquired · serial 884`) instead of promotional copy.
- **Sentence-Case Discipline**: Keep section eyebrows, headings, and tile titles in clean sentence case; reserve uppercase strictly for concise machine status markers (`ADD`, `CHANGE`, `DESTROY`, `CONVERGED`, `DRIFTED`, `JSON`).
- **Declarative Domain Terminology**: Use vendor-neutral infrastructure terms (`declarative IaC`, `state plan diff`, `module registry`, `drift check`, `remote state lock`, `policy guardrail`).

---

## 2. Numeric & Tabular Formatting Rules

1. Apply `.bd-mono` (`IBM Plex Mono` + `font-variant-numeric: tabular-nums`) to every managed resource total, serial ID, plan count, latency reading, and price.
2. Always format numbers `>= 1,000` with `.toLocaleString("en-US")` (`1,248 resources`, `$2,450/mo`, `14,200 applies`) — never ungrouped integers like `$2450`.
3. Keep units consistently spaced (`4.8 s`, `12 ms`, `99.98%`) and always pair `+`, `~`, `-` plan symbols with explicit action words (`+4 add`, `~2 change`, `-0 destroy`).

---

## 3. Operational Microcopy Patterns

- **Primary Actions**: `Approve Plan`, `Run Drift Check`, `Queue Plan Run`, `Save Settings`, `Copy State JSON`.
- **Converged Verdict**: `Plan applied cleanly · +4 added, ~2 updated, -0 destroyed. Remote state serial advanced to ST-885.`
- **Drift Alert**: `DRIFT DETECTED — 1 live cloud attribute diverges from declared state (ingress_cidr_blocks). Review diff before applying.`
- **Empty Filter State**: `No workspaces match "edge" under provider "vesper-net". Reset filters to view all 6 state ledgers.`
- **Clipboard Error**: `Clipboard access blocked by browser policy. Select the manifest above and press Ctrl+C / Cmd+C.`
- **Neutral Entities**: Use original org/provider names (`Bedrock`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`, `kestrel-cloud`, `northstar-edge`, `vesper-net`) and RFC 2606 hosts (`infra.kestrel.example.com`).
