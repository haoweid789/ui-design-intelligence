"use client";

import { useState } from "react";
import { Check, Copy, LockSimple, ShieldCheck } from "@phosphor-icons/react";

export type PgRole = "authenticated" | "anon" | "service_role";
export type PgOp = "SELECT" | "INSERT" | "UPDATE" | "DELETE";

/**
 * Interactive Postgres Row Level Security (RLS) policy generator with live SQL DDL
 * preview, role/operation toggles, and clipboard feedback using 100% Strata semantic tokens.
 */
export function RlsPolicyMatrix({ tableName = "public.projects" }: { tableName?: string }) {
  const [role, setRole] = useState<PgRole>("authenticated");
  const [op, setOp] = useState<PgOp>("SELECT");
  const [ownerOnly, setOwnerOnly] = useState(true);
  const [copied, setCopied] = useState(false);

  const policyName = `${tableName.split(".").pop() ?? "rows"}_${op.toLowerCase()}_${role}`;
  const predicate = ownerOnly ? "(auth.uid() = owner_id)" : "true";
  const clause =
    op === "INSERT"
      ? `WITH CHECK ${predicate}`
      : op === "UPDATE"
      ? `USING ${predicate}\nWITH CHECK ${predicate}`
      : `USING ${predicate}`;

  const sql = `CREATE POLICY "${policyName}"
ON ${tableName}
FOR ${op}
TO ${role}
${clause};`;

  async function copySql() {
    try {
      await navigator.clipboard?.writeText(sql);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-label="Row Level Security Policy Builder"
      className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--st-inset-hairline)]"
    >
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--foreground)]">
          <ShieldCheck className="h-4 w-4 text-[var(--primary)]" weight="fill" aria-hidden="true" />
          <span>RLS Policy Generator · {tableName}</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-wash)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--primary)]">
          <LockSimple className="h-3 w-3" aria-hidden="true" />
          <span>RLS ENABLED</span>
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-[var(--border)] p-4">
        <div className="space-y-2">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Target Postgres Role
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Target Postgres role">
            {(["authenticated", "anon", "service_role"] as const).map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRole(r)}
                  className={`rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                      : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--accent-border)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
            SQL Operation & Ownership Guard
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="SQL operation">
            {(["SELECT", "INSERT", "UPDATE", "DELETE"] as const).map((o) => {
              const active = op === o;
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setOp(o)}
                  className={`rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--foreground)] text-[var(--background)] font-semibold"
                      : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {o}
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={ownerOnly}
              onClick={() => setOwnerOnly((v) => !v)}
              className={`ml-auto rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer ${
                ownerOnly
                  ? "border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--primary)] font-medium"
                  : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {ownerOnly ? "auth.uid() = owner_id" : "Public Access"}
            </button>
          </div>
        </div>
      </div>

      {/* Live DDL SQL Preview */}
      <div className="bg-[var(--st-code-bg)] text-[var(--st-code-fg)] p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--st-code-muted)]">
          <span>GENERATED POSTGRES DDL</span>
          <button
            type="button"
            onClick={copySql}
            aria-live="polite"
            className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--st-code-border)] px-2 py-0.5 text-[var(--st-code-fg)] hover:border-[var(--st-code-accent)] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[var(--st-code-accent)]" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy SQL"}</span>
          </button>
        </div>
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[var(--st-code-accent)]">
          {sql}
        </pre>
      </div>
    </section>
  );
}
