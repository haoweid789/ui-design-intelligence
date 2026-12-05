"use client";

import { useState } from "react";
import { Check, Warning } from "@phosphor-icons/react";
import { StatusBadge, type ErpStatus } from "./StatusBadge";

export interface PurchaseOrderRow {
  id: string;
  vendor: string;
  entity: string;
  glCode: string;
  costCenter: string;
  amountUsd: number;
  status: Extract<ErpStatus, "approved" | "pending" | "held">;
}

export interface ProcurementLedgerGridProps {
  initialOrders: PurchaseOrderRow[];
  density?: "standard" | "compact";
  showGlCodes?: boolean;
  onStatusChange?: (id: string, next: PurchaseOrderRow["status"]) => void;
}

/**
 * Erpgrid interactive purchase-order approval table with live Committed Spend
 * recalculation, toggleable Row Density, and optional GL Account Code column.
 */
export function ProcurementLedgerGrid({
  initialOrders,
  density = "standard",
  showGlCodes = true,
  onStatusChange,
}: ProcurementLedgerGridProps) {
  const [orders, setOrders] = useState<PurchaseOrderRow[]>(initialOrders);
  const [recentId, setRecentId] = useState<string | null>(null);

  const cellPad = density === "compact" ? "py-1.5 px-3" : "py-3 px-3.5";

  const committedTotal = orders
    .filter((o) => o.status === "approved")
    .reduce((sum, o) => sum + o.amountUsd, 0);
  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const heldCount = orders.filter((o) => o.status === "held").length;

  function updateStatus(id: string, status: PurchaseOrderRow["status"]) {
    setOrders((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row)),
    );
    setRecentId(id);
    onStatusChange?.(id, status);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="ep-frame ep-kpi-settle p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
            Committed Spend
          </div>
          <div className="ep-mono mt-1 text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
            ${committedTotal.toLocaleString("en-US")}
          </div>
        </div>

        <div className="ep-frame ep-kpi-settle p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
            Pending Approval
          </div>
          <div className="ep-mono mt-1 text-2xl font-semibold" style={{ color: "var(--warning)" }}>
            {pendingCount}
          </div>
        </div>

        <div className="ep-frame ep-kpi-settle p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
            Policy Holds
          </div>
          <div className="ep-mono mt-1 text-2xl font-semibold" style={{ color: "var(--destructive)" }}>
            {heldCount}
          </div>
        </div>
      </div>

      <div className="ep-frame overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr
              className="border-b text-[11px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: "var(--ep-panel-inset)",
                borderColor: "var(--border)",
                color: "var(--muted-foreground)",
              }}
            >
              <th scope="col" className={cellPad}>PO ID</th>
              <th scope="col" className={cellPad}>Vendor</th>
              <th scope="col" className={cellPad}>Entity</th>
              {showGlCodes && <th scope="col" className={cellPad}>GL Account</th>}
              <th scope="col" className={cellPad}>Cost Center</th>
              <th scope="col" className={`${cellPad} text-right`}>Amount</th>
              <th scope="col" className={cellPad}>Status</th>
              <th scope="col" className={`${cellPad} text-right`}>Controls</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            {orders.map((row) => (
              <tr
                key={row.id}
                className="border-b transition-colors"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor:
                    recentId === row.id ? "var(--ep-cobalt-wash)" : "transparent",
                }}
              >
                <td className={`${cellPad} ep-mono font-medium`} style={{ color: "var(--primary)" }}>
                  {row.id}
                </td>
                <td className={`${cellPad} font-medium`} style={{ color: "var(--foreground)" }}>
                  {row.vendor}
                </td>
                <td className={cellPad} style={{ color: "var(--ep-ink-secondary)" }}>
                  {row.entity}
                </td>
                {showGlCodes && (
                  <td className={`${cellPad} ep-mono text-xs`} style={{ color: "var(--muted-foreground)" }}>
                    {row.glCode}
                  </td>
                )}
                <td className={cellPad} style={{ color: "var(--muted-foreground)" }}>
                  {row.costCenter}
                </td>
                <td className={`${cellPad} ep-mono text-right font-medium`} style={{ color: "var(--foreground)" }}>
                  ${row.amountUsd.toLocaleString("en-US")}
                </td>
                <td className={cellPad}>
                  <StatusBadge status={row.status} compact />
                </td>
                <td className={`${cellPad} text-right`}>
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={row.status === "approved"}
                      onClick={() => updateStatus(row.id, "approved")}
                      className="ep-btn-charcoal px-2.5 py-1 text-xs disabled:opacity-40"
                    >
                      <Check size={12} weight="bold" aria-hidden="true" />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      disabled={row.status === "held"}
                      onClick={() => updateStatus(row.id, "held")}
                      className="rounded-[var(--radius)] border px-2.5 py-1 text-xs font-medium disabled:opacity-40"
                      style={{
                        borderColor: "var(--ep-crimson-border)",
                        color: "var(--destructive)",
                        backgroundColor: "var(--surface)",
                      }}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Warning size={12} aria-hidden="true" />
                        Hold
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
