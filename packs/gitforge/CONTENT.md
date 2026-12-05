# CONTENT.md — Gitforge Engineering Voice, Microcopy & Formatting (v2.2.0)

## 1. Editorial Voice & Engineering Clarity

- **Direct, Technical & Verifiable**: Write like a principal infrastructure engineer documenting a production system. Lead with exact verbs (`Review diffs`, `Verify signed commits`, `Gate merges on SAST`), never vague superlatives or hype slogans.
- **Concrete Telemetry Over Marketing Adjectives**: State measurable properties (`18s median SAST check`, `42ms diff render`, `SHA-256 signed attestations`, `99.99% runner uptime`) instead of empty adjectives.
- **Terse Action Labels**: Keep buttons and tabs scannable (`Squash and merge`, `Re-run failed`, `Copy SHA`, `Compare branches`, `Open pull request`). Never use generic `"Submit"` or `"Click here"` labels.

---

## 2. Monospace Formatting & Tabular Standards

Apply `.gf-mono` (`font-mono tabular-nums`) to every machine identifier and numeric metric so columns and diff gutters never jitter:

- **Repository Slugs**: `northstar/kestrel-engine`, `vesper/arbor-cli`, `helios/cinder-proxy`
- **Commit SHAs**: Short 7-character lowercase hex (`9f4a2e1`, `3c8b10d`) with full 40-character tooltip or copy payload
- **Pull Requests & Issues**: `#418`, `#412`, `#399`
- **Branch Refs**: `main`, `release/v2.4`, `feat/zero-downtime-migrations`, `fix/tls-pool-drain`
- **Diff Deltas**: `+184` (`text-[var(--success)]`) and `-42` (`text-[var(--destructive)]`)
- **Runner Durations & Timestamps**: `1m 14s`, `0m 18s`, `2026-12-04 14:22 UTC`
- **Security Identifiers**: `CVE-2026-4812`, `SLSA-L3`, `SBOM-SPDX-2.3`

---

## 3. Empty, Error & Confirmation Microcopy

- **Empty Pull-Request Filter**:
  - Title: `No pull requests match your current filters`
  - Body: `Clear active status or branch filters to view all 12 open pull requests in northstar/kestrel-engine.`
  - CTA: `Reset filters`
- **Blocked Merge / Failed Check**:
  - Header: `Merging is blocked — 1 required security check failed`
  - Detail: `container-sbom-verify exited with status 1 (unsigned base digest). Inspect step logs or click Re-run failed after pushing a signed commit.`
- **Destructive Action Confirmation**:
  - Always state the exact affected target (`Delete branch feat/zero-downtime-migrations` or `Revoke deploy key prod-eu-west`) and require explicit slug confirmation for irreversible repository actions.

---

## 4. Brand-Safe Sample Entities & Domains

- **Approved Sample Organizations & Projects**: `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Bramble`, `Alder`.
- **Approved Sample Contributors**: `lena-hart`, `devon-cho`, `sara-okafor`, `tomas-lind`, `priya-nair`.
- **Safe Domains & Emails**: Strictly RFC 2606 domains (`example.com`, `git.example.com`, `api.example.com`, `ops@example.com`) and dummy credentials (`GF_TOKEN_EXAMPLE`).
- **Zero Third-Party Trademarks**: Never reference third-party code hosts, CI vendors, container brands, or external customer names in copy, screenshots, diffs, or sample repositories.
