"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowsLeftRight,
  CheckCircle,
  LockSimple,
  WarningCircle,
} from "@phosphor-icons/react";

export interface TransferAccountOption {
  id: string;
  label: string;
  available: number;
}

export interface TransferReceipt {
  reference: string;
  fromId: string;
  recipient: string;
  amount: number;
  memo: string;
  remainingBalance: number;
}

export interface QuickTransferFormCardProps {
  accounts?: TransferAccountOption[];
  recipients?: string[];
  currency?: "USD" | "GBP";
  dailyLimit?: number;
  onCompleteTransfer?: (receipt: TransferReceipt) => void;
}

const DEFAULT_ACCOUNTS: TransferAccountOption[] = [
  { id: "chk-4812", label: "Total Checking (•••• 4812)", available: 14820.5 },
  { id: "sav-9104", label: "Premier Savings (•••• 9104)", available: 48650.0 },
];

const DEFAULT_RECIPIENTS = [
  "Northstar Property Trust",
  "Clearwater Electric Utility",
  "Alder Childcare Cooperative",
  "Premier Savings (Internal •••• 9104)",
];

function formatAmount(value: number, currency: "USD" | "GBP"): string {
  const rate = currency === "GBP" ? 0.79 : 1;
  const symbol = currency === "GBP" ? "£" : "$";
  return `${symbol}${(value * rate).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Bankline validated instant domestic transfer card.
 * Uses underline banking inputs, checks available liquidity and daily caps,
 * recalculates balances live, and renders a .bk-transfer-pop confirmation receipt.
 */
export function QuickTransferFormCard({
  accounts = DEFAULT_ACCOUNTS,
  recipients = DEFAULT_RECIPIENTS,
  currency = "USD",
  dailyLimit = 10000,
  onCompleteTransfer,
}: QuickTransferFormCardProps) {
  const [balances, setBalances] = useState<Record<string, number>>(() =>
    Object.fromEntries(accounts.map((acc) => [acc.id, acc.available]))
  );
  const [fromId, setFromId] = useState(accounts[0]?.id ?? "chk-4812");
  const [recipient, setRecipient] = useState(recipients[0] ?? "Northstar Property Trust");
  const [amountInput, setAmountInput] = useState("450.00");
  const [memo, setMemo] = useState("Monthly household escrow");
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<TransferReceipt | null>(null);

  const selectedBalance = balances[fromId] ?? 0;
  const currencySymbol = currency === "GBP" ? "£" : "$";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const parsed = Number.parseFloat(amountInput.replace(/,/g, ""));
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError("Enter a valid transfer amount greater than 0.00.");
      return;
    }
    if (parsed > selectedBalance) {
      setError(
        `Transfer exceeds available balance (${formatAmount(selectedBalance, currency)}).`
      );
      return;
    }
    if (parsed > dailyLimit) {
      setError(
        `Single domestic transfers are capped at ${formatAmount(dailyLimit, currency)} per day.`
      );
      return;
    }

    const remainingBalance = Number((selectedBalance - parsed).toFixed(2));
    setBalances((prev) => ({ ...prev, [fromId]: remainingBalance }));

    const nextReceipt: TransferReceipt = {
      reference: `TRN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      fromId,
      recipient,
      amount: parsed,
      memo: memo.trim() || "Instant domestic transfer",
      remainingBalance,
    };
    setReceipt(nextReceipt);
    onCompleteTransfer?.(nextReceipt);
  }

  return (
    <div className="bk-card p-6">
      <div className="flex items-start justify-between gap-3 border-b pb-4" style={{ borderColor: "var(--border)" }}>
        <div>
          <p
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--bk-blue-link)" }}
          >
            Same-Day Domestic Rail
          </p>
          <h3 className="mt-1 text-lg font-semibold">Instant Transfer</h3>
        </div>
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium"
          style={{
            backgroundColor: "var(--bk-blue-wash)",
            color: "var(--bk-blue-link)",
            borderRadius: "var(--radius-xs)",
          }}
        >
          <LockSimple className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          Zero fee
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="bk-from-account" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
            From account
          </label>
          <select
            id="bk-from-account"
            value={fromId}
            onChange={(event) => {
              setFromId(event.target.value);
              setError(null);
            }}
            className="bk-input-underline text-sm font-medium"
          >
            {accounts.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.label} — {formatAmount(balances[acc.id] ?? acc.available, currency)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bk-recipient" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
            Verified recipient
          </label>
          <select
            id="bk-recipient"
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
            className="bk-input-underline text-sm font-medium"
          >
            {recipients.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="bk-transfer-amount" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
              Amount ({currencySymbol})
            </label>
            <input
              id="bk-transfer-amount"
              type="text"
              inputMode="decimal"
              value={amountInput}
              onChange={(event) => {
                setAmountInput(event.target.value);
                setError(null);
              }}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? "bk-transfer-error" : undefined}
              className="bk-input-underline bk-mono text-base font-semibold"
              placeholder="0.00"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="bk-transfer-memo" className="block text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
              Memo (optional)
            </label>
            <input
              id="bk-transfer-memo"
              type="text"
              value={memo}
              onChange={(event) => setMemo(event.target.value)}
              className="bk-input-underline text-sm"
              placeholder="Invoice or note"
            />
          </div>
        </div>

        {error && (
          <div
            id="bk-transfer-error"
            role="alert"
            className="bk-alert-slide flex items-start gap-2 border px-3 py-2.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--bk-crimson-wash)",
              borderColor: "var(--bk-crimson-border)",
              color: "var(--destructive)",
              borderRadius: "var(--radius-xs)",
            }}
          >
            <WarningCircle className="mt-0.5 h-4 w-4 shrink-0" weight="fill" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            Available now:{" "}
            <span className="bk-mono font-semibold" style={{ color: "var(--foreground)" }}>
              {formatAmount(selectedBalance, currency)}
            </span>
          </div>

          <button type="submit" className="bk-btn-primary px-5 py-2.5 text-sm">
            <ArrowsLeftRight className="h-4 w-4" weight="bold" aria-hidden="true" />
            <span>Send Transfer</span>
          </button>
        </div>
      </form>

      {receipt && (
        <div
          role="status"
          aria-live="polite"
          className="bk-transfer-pop mt-5 flex items-start justify-between gap-3 border p-4"
          style={{
            backgroundColor: "var(--bk-green-wash)",
            borderColor: "var(--bk-green-border)",
            borderRadius: "var(--radius-xs)",
          }}
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--success)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div className="space-y-1 text-xs">
              <div className="font-semibold" style={{ color: "var(--foreground)" }}>
                Posted {formatAmount(receipt.amount, currency)} to {receipt.recipient}
              </div>
              <div className="bk-mono" style={{ color: "var(--muted-foreground)" }}>
                Ref {receipt.reference} · Remaining {formatAmount(receipt.remainingBalance, currency)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
