"use client";

import { useState, type KeyboardEvent } from "react";
import {
  Check,
  Code,
  Copy,
  Lightning,
  Play,
  ShieldCheck,
  TerminalWindow,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface QueryPreset {
  id: string;
  title: string;
  operation: string;
  latencyMs: number;
  cacheState: "Pool Hit" | "Replica Read" | "Transaction";
  code: string;
  generatedSql: string;
  explainSummary: string;
  rows: Array<Record<string, string | number>>;
}

export interface TypedQueryEditorProps {
  presets?: QueryPreset[];
  readOnlyGuard?: boolean;
  onRunComplete?: (presetId: string, latencyMs: number) => void;
}

const DEFAULT_PRESETS: QueryPreset[] = [
  {
    id: "active-workspaces",
    title: "findMany · Workspaces",
    operation: "db.workspace.findMany",
    latencyMs: 3.4,
    cacheState: "Pool Hit",
    code: `const workspaces = await db.workspace.findMany({
  where: { organization: { planTier: "ENTERPRISE" } },
  include: { invoices: { take: 3, orderBy: { amountCents: "desc" } } },
  take: 4,
});`,
    generatedSql: `SELECT w.id, w.org_id, w.region, i.amount_cents
FROM workspaces w
INNER JOIN organizations o ON o.id = w.org_id
LEFT JOIN invoices i ON i.workspace_id = w.id
WHERE o.plan_tier = $1
ORDER BY i.amount_cents DESC
LIMIT $2;`,
    explainSummary:
      "Index Scan on idx_org_plan_tier (cost=0.29..11.42 rows=4 width=64) · Execution Time: 3.41 ms · Buffers: shared hit=18",
    rows: [
      { id: "ws_kestrel_01", org: "Kestrel Labs", region: "us-east-1", invoices: 3, totalUsd: "$14,820" },
      { id: "ws_northstar_04", org: "Northstar Cloud", region: "eu-central-1", invoices: 3, totalUsd: "$22,400" },
      { id: "ws_vesper_02", org: "Vesper Data", region: "us-west-2", invoices: 2, totalUsd: "$9,150" },
      { id: "ws_arbor_09", org: "Arbor Systems", region: "ap-northeast-1", invoices: 3, totalUsd: "$18,640" },
    ],
  },
  {
    id: "ledger-aggregate",
    title: "aggregate · Monthly Volume",
    operation: "db.invoice.aggregate",
    latencyMs: 2.1,
    cacheState: "Replica Read",
    code: `const summary = await db.invoice.aggregate({
  where: { workspace: { region: "us-east-1" } },
  _sum: { amountCents: true },
  _count: { id: true },
});`,
    generatedSql: `SELECT SUM(i.amount_cents) AS sum_amount, COUNT(i.id) AS total_count
FROM invoices i
INNER JOIN workspaces w ON w.id = i.workspace_id
WHERE w.region = $1;`,
    explainSummary:
      "Parallel Index Only Scan on idx_invoice_workspace_amount (cost=0.42..8.19 rows=1) · Execution Time: 2.12 ms · Edge Cache: WARM",
    rows: [
      { region: "us-east-1", invoices: 1842, sumAmount: "$482,910", avgTicket: "$262.17" },
    ],
  },
  {
    id: "safe-transaction",
    title: "$transaction · Billing Rollover",
    operation: "db.$transaction",
    latencyMs: 6.8,
    cacheState: "Transaction",
    code: `await db.$transaction([
  db.invoice.update({ where: { id: "inv_941" }, data: { status: "SETTLED" } }),
  db.auditEvent.create({ data: { invoiceId: "inv_941", actorEmail: "ops@example.com" } }),
]);`,
    generatedSql: `BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE invoices SET status = $1 WHERE id = $2;
INSERT INTO audit_events (invoice_id, actor_email) VALUES ($2, $3);
COMMIT;`,
    explainSummary:
      "Primary Write Pool (advisory lock acquired in 0.4 ms) · WAL flush: 1.9 ms · Total Commit: 6.80 ms",
    rows: [
      { step: "1 · update(Invoice)", target: "inv_941", outcome: "SETTLED", elapsed: "2.4 ms" },
      { step: "2 · create(AuditEvent)", target: "aud_2091", outcome: "COMMITTED", elapsed: "4.4 ms" },
    ],
  },
];

/**
 * Type-safe Prismadb query studio panel with preset switching, editable TypeScript code well,
 * Cmd/Ctrl+Enter run shortcut, generated SQL / Explain Plan tabs, and clipboard feedback.
 */
export function TypedQueryEditor({
  presets = DEFAULT_PRESETS,
  readOnlyGuard = true,
  onRunComplete,
}: TypedQueryEditorProps) {
  const [activeId, setActiveId] = useState<string>(presets[0]?.id ?? "active-workspaces");
  const activePreset = presets.find((p) => p.id === activeId) ?? presets[0];

  const [draftByPreset, setDraftByPreset] = useState<Record<string, string>>(() =>
    Object.fromEntries(presets.map((p) => [p.id, p.code])),
  );
  const [outputTab, setOutputTab] = useState<"json" | "sql" | "explain">("json");
  const [running, setRunning] = useState(false);
  const [runCount, setRunCount] = useState(1);
  const [copiedSql, setCopiedSql] = useState(false);

  const codeValue = activePreset
    ? (draftByPreset[activePreset.id] ?? activePreset.code)
    : "";

  const runQuery = () => {
    if (!activePreset || running) return;
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      setRunCount((c) => c + 1);
      onRunComplete?.(activePreset.id, activePreset.latencyMs);
    }, 260);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      runQuery();
    }
  };

  const handleCopySql = async () => {
    if (!activePreset) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activePreset.generatedSql);
      }
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 1800);
    } catch {
      setCopiedSql(false);
    }
  };

  if (!activePreset) return null;

  const lineCount = codeValue.split("\n").length;

  return (
    <section
      aria-label="Type-safe ORM query editor"
      className="pm-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {presets.map((preset) => {
            const selected = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(preset.id)}
                className={`pm-mono rounded-full px-3 py-1 text-[11.5px] transition-colors ${
                  selected
                    ? "border border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] font-semibold text-[var(--primary)]"
                    : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--pm-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {preset.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {readOnlyGuard && (
            <span className="pm-mono hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--pm-surface-subtle)] px-2.5 py-0.5 text-[10.5px] text-[var(--muted-foreground)] sm:inline-flex">
              <ShieldCheck
                className="h-3 w-3 text-[var(--primary)]"
                weight="fill"
                aria-hidden="true"
              />
              <span>Type-Checked</span>
            </span>
          )}

          <button
            type="button"
            onClick={runQuery}
            disabled={running}
            className="pm-btn-pill px-4 py-1.5 text-[12px] disabled:opacity-50"
          >
            <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>{running ? "Executing..." : "Run Query"}</span>
            <kbd className="pm-mono hidden rounded bg-[var(--pm-pill-hover)] px-1 text-[10px] opacity-85 sm:inline">
              ⌘↵
            </kbd>
          </button>
        </div>
      </div>

      {/* Deep Slate Code Well */}
      <div className="bg-[var(--pm-code-bg)] text-[var(--pm-code-foreground)]">
        <div className="flex items-center justify-between border-b border-[var(--pm-code-border)] px-4 py-2 pm-mono text-[11px] text-[var(--pm-code-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <TerminalWindow
              className="h-3.5 w-3.5 text-[var(--pm-code-keyword)]"
              weight="regular"
              aria-hidden="true"
            />
            <span>{activePreset.operation}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <Lightning
              className="h-3 w-3 text-[var(--pm-code-type)]"
              weight="fill"
              aria-hidden="true"
            />
            <span>
              {activePreset.latencyMs.toFixed(1)} ms · {activePreset.cacheState}
            </span>
          </span>
        </div>

        <div className="flex items-stretch">
          <div
            aria-hidden="true"
            className="pm-mono select-none border-r border-[var(--pm-code-border)] bg-[var(--pm-code-surface)] px-3 py-3 text-right text-[12px] leading-[1.65] text-[var(--pm-code-muted)]"
          >
            {Array.from({ length: lineCount }, (_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          <textarea
            aria-label="TypeScript ORM query source"
            value={codeValue}
            onChange={(e) =>
              setDraftByPreset((prev) => ({
                ...prev,
                [activePreset.id]: e.target.value,
              }))
            }
            onKeyDown={handleKeyDown}
            spellCheck={false}
            rows={Math.max(5, lineCount)}
            className="pm-mono w-full resize-none bg-transparent p-3 text-[12.5px] leading-[1.65] text-[var(--pm-code-foreground)] focus:outline-none"
          />
        </div>
      </div>

      {/* Output Tabs & Tabular Inspection Panel */}
      <div className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--pm-surface-subtle)] px-4 py-2">
          <div role="tablist" aria-label="Query output view" className="flex items-center gap-1">
            {(
              [
                { id: "json", label: "Typed Output" },
                { id: "sql", label: "Generated SQL" },
                { id: "explain", label: "Explain Plan" },
              ] as const
            ).map((tab) => {
              const selected = outputTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setOutputTab(tab.id)}
                  className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors ${
                    selected
                      ? "bg-[var(--surface)] text-[var(--foreground)] shadow-xs"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <StatusBadge
              status={running ? "migrating" : "pooled"}
              label={
                running
                  ? "Running"
                  : `${activePreset.rows.length} rows · run #${runCount}`
              }
              compact
            />
            {outputTab === "sql" && (
              <button
                type="button"
                onClick={handleCopySql}
                className="pm-btn-outline px-2.5 py-1 text-[11px]"
              >
                {copiedSql ? (
                  <>
                    <Check
                      className="h-3 w-3 text-[var(--success)]"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <span>Copied SQL</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" weight="regular" aria-hidden="true" />
                    <span>Copy SQL</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copiedSql ? "Generated SQL copied to clipboard" : ""}
        </span>

        <div key={`${activePreset.id}-${runCount}-${outputTab}`} className="pm-step-fade p-4">
          {outputTab === "json" && (
            <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border)]">
              <table className="w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--pm-surface-row)] pm-mono text-[10.5px] uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
                    {Object.keys(activePreset.rows[0] ?? {}).map((col) => (
                      <th key={col} className="px-3 py-2 font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activePreset.rows.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-[var(--pm-border-soft)] last:border-b-0 hover:bg-[var(--pm-surface-hover)]"
                    >
                      {Object.values(row).map((val, cellIdx) => (
                        <td
                          key={cellIdx}
                          className="pm-mono whitespace-nowrap px-3 py-2 text-[var(--foreground)]"
                        >
                          {String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {outputTab === "sql" && (
            <pre className="pm-code-well pm-mono overflow-x-auto p-3.5 text-[12px] leading-[1.6]">
              <code>{activePreset.generatedSql}</code>
            </pre>
          )}

          {outputTab === "explain" && (
            <div className="rounded-[var(--radius-sm)] border border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] p-3.5">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--highlight)]">
                <Code className="h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
                <span>PostgreSQL Query Planner Summary</span>
              </div>
              <p className="pm-mono mt-1.5 text-[11.5px] leading-[1.55] text-[var(--foreground)]">
                {activePreset.explainSummary}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
