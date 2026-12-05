"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle,
  Lightning,
  PaperPlaneTilt,
  UsersThree,
  WarningCircle,
} from "@phosphor-icons/react";

export interface SplitPaymentReceipt {
  id: string;
  mode: "send" | "split";
  recipients: string[];
  totalAmount: number;
  perPerson: number;
  fee: number;
  note: string;
}

export interface InstantSendWidgetProps {
  currency?: "USD" | "EUR";
  showFeePreview?: boolean;
  walletBalance?: number;
  contacts?: string[];
  onSendComplete?: (receipt: SplitPaymentReceipt) => void;
}

const DEFAULT_CONTACTS = [
  "@maya.lin",
  "@devon.park",
  "@sofia.m",
  "@noah.patel",
  "@elena.v",
];

function formatMoney(usd: number, currency: "USD" | "EUR"): string {
  const rate = currency === "EUR" ? 0.92 : 1;
  const symbol = currency === "EUR" ? "€" : "$";
  return `${symbol}${(usd * rate).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Payflow interactive peer-to-peer send & group bill-split widget.
 * Supports multi-contact toggling, live per-person math, optional instant fee preview,
 * and tactile .pf-send-pop confirmation.
 */
export function InstantSendWidget({
  currency = "USD",
  showFeePreview = true,
  walletBalance = 4285.4,
  contacts = DEFAULT_CONTACTS,
  onSendComplete,
}: InstantSendWidgetProps) {
  const [mode, setMode] = useState<"send" | "split">("split");
  const [selected, setSelected] = useState<string[]>([contacts[0], contacts[1], contacts[2]]);
  const [amountInput, setAmountInput] = useState("148.00");
  const [rail, setRail] = useState<"standard" | "instant">("standard");
  const [note, setNote] = useState("Friday rooftop dinner split");
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SplitPaymentReceipt | null>(null);

  const symbol = currency === "EUR" ? "€" : "$";
  const rate = currency === "EUR" ? 0.92 : 1;
  const parsedDisplay = Number.parseFloat(amountInput.replace(/,/g, "")) || 0;
  const usdAmount = parsedDisplay / rate;
  const activeRecipients = mode === "send" ? selected.slice(0, 1) : selected;
  const participantCount = Math.max(1, mode === "split" ? activeRecipients.length + 1 : 1);
  const perPersonUsd = usdAmount / participantCount;
  const instantFeeUsd = rail === "instant" ? Number((usdAmount * 0.015).toFixed(2)) : 0;

  function toggleContact(handle: string) {
    setError(null);
    if (mode === "send") {
      setSelected([handle]);
      return;
    }
    setSelected((prev) =>
      prev.includes(handle) ? prev.filter((item) => item !== handle) : [...prev, handle]
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (!Number.isFinite(parsedDisplay) || parsedDisplay <= 0) {
      setError("Enter a valid payment amount greater than 0.00.");
      return;
    }
    if (activeRecipients.length === 0) {
      setError("Select at least one recipient to continue.");
      return;
    }
    if (usdAmount + instantFeeUsd > walletBalance) {
      setError(`Total exceeds available wallet balance (${formatMoney(walletBalance, currency)}).`);
      return;
    }

    const next: SplitPaymentReceipt = {
      id: `PFX-2026-${Math.floor(100 + Math.random() * 900)}`,
      mode,
      recipients: activeRecipients,
      totalAmount: usdAmount,
      perPerson: perPersonUsd,
      fee: instantFeeUsd,
      note: note.trim() || (mode === "split" ? "Group bill split" : "Direct send"),
    };
    setReceipt(next);
    onSendComplete?.(next);
  }

  return (
    <div className="pf-card p-6">
      {/* Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex border p-1"
          style={{
            backgroundColor: "var(--pf-panel-inset)",
            borderColor: "var(--border)",
            borderRadius: "var(--radius-pill)",
          }}
          role="tablist"
          aria-label="Payment mode"
        >
          {(["send", "split"] as const).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMode(tab);
                  setError(null);
                  if (tab === "send" && selected.length > 1) {
                    setSelected([selected[0]]);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold transition-colors"
                style={{
                  borderRadius: "var(--radius-pill)",
                  backgroundColor: active ? "var(--primary)" : "transparent",
                  color: active ? "var(--primary-foreground)" : "var(--foreground)",
                }}
              >
                {tab === "send" ? (
                  <PaperPlaneTilt className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                ) : (
                  <UsersThree className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                )}
                <span>{tab === "send" ? "Direct Send" : "Group Bill Split"}</span>
              </button>
            );
          })}
        </div>

        <span
          className="pf-mono px-2.5 py-1 text-[11px] font-bold"
          style={{
            backgroundColor: "var(--pf-badge-gold)",
            color: "var(--pf-badge-gold-ink)",
            borderRadius: "var(--radius-xs)",
          }}
        >
          INSTANT MESH
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
        {/* Recipients Picker */}
        <div className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
            {mode === "split" ? "Split evenly with (including you)" : "Recipient handle"}
          </span>
          <div className="flex flex-wrap gap-2">
            {contacts.map((handle) => {
              const isSelected = activeRecipients.includes(handle);
              return (
                <button
                  key={handle}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleContact(handle)}
                  className="pf-orbital-slide pf-mono border px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    borderColor: isSelected ? "var(--primary)" : "var(--border-strong)",
                    backgroundColor: isSelected ? "var(--primary)" : "var(--background)",
                    color: isSelected ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  {handle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Amount & Note */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="pf-amount-input" className="block text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
              Total Amount ({symbol})
            </label>
            <input
              id="pf-amount-input"
              type="text"
              inputMode="decimal"
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                setError(null);
              }}
              aria-invalid={error ? "true" : "false"}
              className="pf-mono w-full border px-3.5 py-2.5 text-lg font-semibold outline-none"
              style={{
                borderColor: error ? "var(--destructive)" : "var(--border-strong)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
                borderRadius: "var(--radius-xs)",
              }}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pf-note-input" className="block text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
              Payment Note
            </label>
            <input
              id="pf-note-input"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full border px-3.5 py-2.5 text-sm outline-none"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
                borderRadius: "var(--radius-xs)",
              }}
            />
          </div>
        </div>

        {/* Live Calculation Summary & Optional Instant Fee Preview */}
        <div
          className="space-y-2.5 border p-4"
          style={{
            backgroundColor: "var(--pf-panel-inset)",
            borderColor: "var(--border)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <div className="flex items-center justify-between text-sm">
            <span style={{ color: "var(--muted-foreground)" }}>
              {mode === "split"
                ? `Per-person share (${participantCount} ways)`
                : "Recipient receives"}
            </span>
            <span className="pf-mono text-lg font-bold">
              {formatMoney(mode === "split" ? perPersonUsd : usdAmount, currency)}
            </span>
          </div>

          {showFeePreview && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-xs" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRail("standard")}
                  className="border px-2.5 py-1 font-semibold"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    borderColor: rail === "standard" ? "var(--primary)" : "var(--border-strong)",
                    backgroundColor: rail === "standard" ? "var(--primary)" : "var(--card)",
                    color: rail === "standard" ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  Wallet Balance (0%)
                </button>
                <button
                  type="button"
                  onClick={() => setRail("instant")}
                  className="inline-flex items-center gap-1 border px-2.5 py-1 font-semibold"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    borderColor: rail === "instant" ? "var(--primary)" : "var(--border-strong)",
                    backgroundColor: rail === "instant" ? "var(--primary)" : "var(--card)",
                    color: rail === "instant" ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
                  Instant Card (1.5%)
                </button>
              </div>
              <span className="pf-mono font-semibold" style={{ color: "var(--muted-foreground)" }}>
                Fee: {formatMoney(instantFeeUsd, currency)}
              </span>
            </div>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 border px-3.5 py-2.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--pf-crimson-wash)",
              borderColor: "var(--pf-crimson-border)",
              color: "var(--destructive)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <WarningCircle className="mt-0.5 h-4 w-4 shrink-0" weight="fill" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pf-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
            Wallet balance: {formatMoney(walletBalance, currency)}
          </span>
          <button type="submit" className="pf-btn-pill px-6 py-2.5 text-sm">
            <PaperPlaneTilt className="h-4 w-4" weight="fill" aria-hidden="true" />
            <span>{mode === "split" ? "Send Split Request" : "Send Payment Now"}</span>
          </button>
        </div>
      </form>

      {receipt && (
        <div
          role="status"
          aria-live="polite"
          className="pf-send-pop mt-5 flex items-start gap-2.5 border p-4"
          style={{
            backgroundColor: "var(--pf-emerald-wash)",
            borderColor: "var(--pf-emerald-border)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--success)" }} weight="fill" aria-hidden="true" />
          <div className="text-xs space-y-1">
            <div className="font-bold">
              {receipt.mode === "split"
                ? `Split ${formatMoney(receipt.totalAmount, currency)} (${formatMoney(receipt.perPerson, currency)} each)`
                : `Sent ${formatMoney(receipt.totalAmount, currency)} to ${receipt.recipients[0]}`}
            </div>
            <div className="pf-mono" style={{ color: "var(--muted-foreground)" }}>
              Ref {receipt.id} · Fee {formatMoney(receipt.fee, currency)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
