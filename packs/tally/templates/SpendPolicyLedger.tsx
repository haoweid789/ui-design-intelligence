"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  ArrowsClockwise,
  Check,
  CreditCard,
  Funnel,
  MagnifyingGlass,
  Warning,
} from "@phosphor-icons/react";
import { StatusBadge, type SpendBadgeTone } from "./StatusBadge";

export type ExpenseStatus = "pending" | "approved" | "flagged";

export interface SpendTransaction {
  id: string;
  merchant: string;
  category: string;
  department: string;
  cardLast4: string;
  date: string;
  amountCents: number;
  receiptAttached: boolean;
  status: ExpenseStatus;
  policyNote?: string;
}

const DEFAULT_TRANSACTIONS: SpendTransaction[] = [
  {
    id: "TXN-2026-904",
    merchant: "Kestrel Cloud Infrastructure",
    category: "Cloud Compute",
    department: "Infrastructure",
    cardLast4: "4821",
    date: "Dec 04, 14:20",
    amountCents: 1248000,
    receiptAttached: true,
    status: "pending",
    policyNote: "Above $10,000 auto-approve limit",
  },
  {
    id: "TXN-2026-903",
    merchant: "Vesper Freight & Customs",
    category: "Logistics",
    department: "Operations",
    cardLast4: "7190",
    date: "Dec 04, 11:05",
    amountCents: 384500,
    receiptAttached: true,
    status: "approved",
  },
  {
    id: "TXN-2026-902",
    merchant: "Harbor Bistro Client Dinner",
    category: "Client Meals",
    department: "Field Sales",
    cardLast4: "3304",
    date: "Dec 03, 21:42",
    amountCents: 68250,
    receiptAttached: false,
    status: "flagged",
    policyNote: "Exceeds $500 meal threshold · Receipt needed",
  },
  {
    id: "TXN-2026-901",
    merchant: "Arbor Security Audits",
    category: "Compliance",
    department: "Security",
    cardLast4: "4821",
    date: "Dec 03, 16:15",
    amountCents: 450000,
    receiptAttached: true,
    status: "pending",
    policyNote: "Awaiting controller sign-off",
  },
  {
    id: "TXN-2026-900",
    merchant: "Helios Air Charter",
    category: "Travel",
    department: "Field Sales",
    cardLast4: "9012",
    date: "Dec 02, 09:30",
    amountCents: 219000,
    receiptAttached: true,
    status: "approved",
  },
];

function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

const STATUS_TO_TONE: Record<ExpenseStatus, SpendBadgeTone> = {
  approved: "approved",
  pending: "pending",
  flagged: "flagged",
};

const STATUS_LABEL: Record<ExpenseStatus, string> = {
  approved: "Approved",
  pending: "Pending",
  flagged: "Flagged",
};

export interface SpendPolicyLedgerProps {
  initialTransactions?: SpendTransaction[];
  receiptThresholdCents?: number;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onApprove?: (transaction: SpendTransaction) => void;
}

/**
 * Filterable corporate spend and expense policy ledger with live approval pops,
 * tabular currency precision, empty/loading/error states, and accessible announcements.
 */
export function SpendPolicyLedger({
  initialTransactions = DEFAULT_TRANSACTIONS,
  receiptThresholdCents = 7500,
  loading = false,
  error = null,
  onRetry,
  onApprove,
}: SpendPolicyLedgerProps) {
  const [rows, setRows] = useState<SpendTransaction[]>(initialTransactions);
  const [statusFilter, setStatusFilter] = useState<"all" | ExpenseStatus>("all");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [recentlyApprovedId, setRecentlyApprovedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const departments = useMemo(() => {
    return Array.from(new Set(rows.map((r) => r.department))).sort();
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (departmentFilter !== "all" && row.department !== departmentFilter) return false;
      if (q) {
        const haystack = `${row.merchant} ${row.department} ${row.category} ${row.id} ${row.cardLast4}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [rows, statusFilter, departmentFilter, query]);

  const pendingCount = useMemo(
    () => rows.filter((r) => r.status === "pending" || r.status === "flagged").length,
    [rows],
  );

  const visibleTotalCents = useMemo(
    () => filteredRows.reduce((acc, item) => acc + item.amountCents, 0),
    [filteredRows],
  );

  function handleApprove(id: string) {
    let approvedRow: SpendTransaction | undefined;
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        approvedRow = { ...row, status: "approved", policyNote: undefined };
        return approvedRow;
      }),
    );
    setRecentlyApprovedId(id);
    if (approvedRow) {
      setAnnouncement(
        `Approved ${formatUsd(approvedRow.amountCents)} for ${approvedRow.merchant} (${approvedRow.id}).`,
      );
      onApprove?.(approvedRow);
    }
  }

  function resetFilters() {
    setStatusFilter("all");
    setDepartmentFilter("all");
    setQuery("");
  }

  return (
    <section
      aria-label="Corporate spend policy ledger"
      className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--tl-shadow-card)] overflow-hidden"
    >
      <div className="flex flex-col gap-3 border-b border-[var(--border)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-normal tracking-tight text-[var(--foreground)]">
              Expense approval queue{" "}
              <span className="text-[var(--muted-foreground)]">
                · {pendingCount} requiring action
              </span>
            </h2>
          </div>
          <div className="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
            Showing{" "}
            <span className="font-medium text-[var(--foreground)]">
              {formatUsd(visibleTotalCents)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by policy status">
            {(["all", "pending", "approved", "flagged"] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                    active
                      ? "bg-[var(--tl-charcoal)] text-[var(--tl-on-charcoal)]"
                      : "bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-52 sm:flex-initial">
              <MagnifyingGlass
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search merchant, ID, or card"
                placeholder="Merchant, ID, or card..."
                className="w-full rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--background)] py-1.5 pl-8 pr-2.5 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              aria-label="Filter by department"
              className="rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--background)] px-2.5 py-1.5 text-xs text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <option value="all">All departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      {error ? (
        <div
          role="alert"
          className="m-4 flex flex-col items-start justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5">
            <Warning className="mt-0.5 h-4 w-4 shrink-0 text-[var(--destructive)]" weight="fill" aria-hidden="true" />
            <div className="text-xs">
              <p className="font-medium text-[var(--foreground)]">Ledger sync interrupted</p>
              <p className="text-[var(--muted-foreground)]">{error}</p>
            </div>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="tl-btn-charcoal inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer"
            >
              <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry sync</span>
            </button>
          )}
        </div>
      ) : loading ? (
        <div className="divide-y divide-[var(--border)] p-4 space-y-3" aria-busy="true" aria-label="Loading transactions">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="flex items-center justify-between gap-4 pt-3 first:pt-0">
              <div className="h-4 w-44 rounded bg-[var(--surface)]" />
              <div className="h-4 w-20 rounded bg-[var(--surface)]" />
              <div className="h-4 w-24 rounded bg-[var(--surface)]" />
            </div>
          ))}
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2.5 p-10 text-center">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]">
            <Funnel className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-[var(--foreground)]">
            No transactions match these filters
          </p>
          <p className="max-w-xs text-xs text-[var(--muted-foreground)]">
            Adjust the policy status, department, or merchant search to review activity.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="tl-btn-stone mt-1 px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--app-bg)] font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                <th className="px-4 py-2.5 font-medium">Merchant</th>
                <th className="hidden md:table-cell px-4 py-2.5 font-medium">Department</th>
                <th className="hidden sm:table-cell px-4 py-2.5 font-medium">Card</th>
                <th className="px-4 py-2.5 font-medium">Policy Status</th>
                <th className="px-4 py-2.5 text-right font-medium">Amount</th>
                <th className="px-4 py-2.5 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-xs">
              {filteredRows.map((row, idx) => {
                const needsReceipt =
                  !row.receiptAttached && row.amountCents >= receiptThresholdCents;
                const rowDelay = Math.min(idx * 20, 80);

                return (
                  <tr
                    key={`${statusFilter}-${row.id}`}
                    style={{ animationDelay: `${rowDelay}ms` } as CSSProperties}
                    className="tl-ledger-row hover:bg-[var(--app-bg)] transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-[var(--foreground)]">{row.merchant}</div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
                        <span>{row.id}</span>
                        <span>·</span>
                        <span>{row.date}</span>
                        {needsReceipt && (
                          <span className="text-[var(--warning)]">· Receipt needed</span>
                        )}
                      </div>
                      {row.policyNote && (
                        <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                          {row.policyNote}
                        </div>
                      )}
                    </td>
                    <td className="hidden md:table-cell px-4 py-3 text-[var(--muted-foreground)]">
                      <div>{row.department}</div>
                      <div className="text-[11px]">{row.category}</div>
                    </td>
                    <td className="hidden sm:table-cell px-4 py-3 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                      <span className="inline-flex items-center gap-1.5">
                        <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>•••• {row.cardLast4}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={STATUS_LABEL[row.status]}
                        tone={STATUS_TO_TONE[row.status]}
                        animatePop={recentlyApprovedId === row.id}
                      />
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs font-medium tabular-nums whitespace-nowrap text-[var(--foreground)]">
                      {formatUsd(row.amountCents)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {row.status === "approved" ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted-foreground)]">
                          <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                          <span>Synced</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleApprove(row.id)}
                          className="tl-btn-primary inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          <Check className="h-3 w-3" weight="bold" aria-hidden="true" />
                          <span>Approve</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
