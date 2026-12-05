# CONTENT.md — Harbor — Container Platform (v2.2.0)

Harbor speaks like a calm, seasoned infrastructure engineer reviewing a release manifest: direct, concrete, verifiable, and free of marketing filler.

---

## 1. Engineering Voice & Tone Principles

- **Lead with Mechanics, Not Adjectives**: Prefer `"Reuses 11 of 12 cached OCI layers in 4.2s"` over `"Blazingly fast next-generation container magic"`.
- **Name Exact Artifacts & Targets**: Show concrete repository paths (`northstar/api-gateway:2.14.0`), target platforms (`linux/arm64`), and real CLI flags (`--cache-from`, `--attest`) in every UI example.
- **Calm Under Failure**: Error banners report the exact failing layer, exit code, or socket path alongside a direct remediation button (`Retry Pull`, `Inspect Layer 4`, `Start Local Engine`).
- **Brand-Safe Sample Entities**: Use neutral fictitious organizations (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`registry.northstar.example.com`, `ops@kestrel.example.com`). Never reference third-party vendors or trademarks.

---

## 2. Tabular Figures & Technical Formatting

Every quantitative value in Harbor MUST render with `.hb-mono` (`font-variant-numeric: tabular-nums`) and consistent units:

| Data Type | Canonical Format | Alignment | Notes |
| :--- | :--- | :--- | :--- |
| **Image / Layer Size** | `148.4 MB`, `12.6 KB`, `1.84 GB` | Right-aligned in tables | One decimal for MB/KB, two for GB; non-breaking space before unit |
| **Build Cache Hit Rate** | `94.2%` (`11/12 layers`) | Right-aligned | Always pair percentage with layer fraction where space allows |
| **OCI Digest** | `sha256:9f4b2c8a...e31d` | Left-aligned monospace | Truncate to 12 hex chars in tables; full 64-char SHA on copy |
| **Port Mapping** | `0.0.0.0:8080->8080/tcp` | Left-aligned monospace | Show host → container port and protocol |
| **Build Duration** | `4.2s`, `1m 18s`, `140ms` | Right-aligned | Lowercase unit suffix, no space between value and `s`/`ms` |
| **CPU / Memory** | `1.4% · 128 MB` | Right-aligned | Consistent decimal width prevents row jitter during live refresh |
| **Timestamps** | `2026-12-04 14:22 UTC` or `3m ago` | Left-aligned | Provide full ISO-8601 UTC timestamp in `title` attribute |

---

## 3. Microcopy Patterns

### Buttons & Controls
- Use imperative verb + specific noun: `Pull Image`, `Compose Up`, `Restart Service`, `Prune Cache`, `Copy Digest`, `Inspect Layers`.
- Avoid vague labels (`Submit`, `Click Here`, `Do It`).
- Keep uppercase micro-links concise (`INSPECT LAYERS →`, `VIEW BUILD LOGS →`, `COMPARE PLANS →`).

### Copy Confirmations
- Idle button label: `Copy` (or icon with `aria-label="Copy pull command"`).
- Active confirmation (`2.2s` window with `.hb-copy-confirm`): `Copied` with `<Check />` icon + polite live announcement (`Copied CLI command to clipboard`).

### Empty, Loading & Error Copy
- **Empty Image Registry**: Title `"No OCI images in local-engine"` · Body `"Pull a signed base image or build from a local Containerfile to inspect layer footprints and build cache hits."` · Action `Pull Sample Image` + copyable `harbor pull northstar/api-gateway:2.14.0`.
- **Empty Compose Stack**: Title `"No services defined in active stack"` · Body `"Load compose.yaml to orchestrate local API, database, and worker containers with unified logs."` · Action `Load Starter Stack`.
- **Loading State**: `"Inspecting OCI manifest and layer index..."` (paired with `.hb-skeleton` rows).
- **Error State**: Title `"Unable to reach local Harbor engine"` · Detail `"dial unix /var/run/harbor.sock: connection refused (exit 125)"` · Actions `Retry Connection` (primary) + `View Daemon Logs` (outline).
