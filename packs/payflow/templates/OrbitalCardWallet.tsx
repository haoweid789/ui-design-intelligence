"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ContactlessPayment,
  CreditCard,
  LockSimple,
  ShieldCheck,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface OrbitalWalletCardItem {
  id: string;
  label: string;
  tier: string;
  suffix: string;
  balance: number;
  monthlyLimit: number;
  cashbackRate: string;
  frozen?: boolean;
}

export interface OrbitalCardWalletProps {
  cards?: OrbitalWalletCardItem[];
  currency?: "USD" | "EUR";
  onSendFromCard?: (cardId: string) => void;
}

const DEFAULT_CARDS: OrbitalWalletCardItem[] = [
  {
    id: "pf-obsidian",
    label: "Obsidian Everyday",
    tier: "Virtual Debit",
    suffix: "•••• 7742",
    balance: 4285.4,
    monthlyLimit: 10000,
    cashbackRate: "1.5% tap back",
  },
  {
    id: "pf-travel",
    label: "Global Multi-FX",
    tier: "Zero-Spread Travel",
    suffix: "•••• 2901",
    balance: 2640.0,
    monthlyLimit: 8000,
    cashbackRate: "0% FX markup",
  },
  {
    id: "pf-signal",
    label: "Signal Rewards",
    tier: "Dining & Transit",
    suffix: "•••• 6180",
    balance: 1190.25,
    monthlyLimit: 5000,
    cashbackRate: "3% group dining",
  },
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
 * Payflow interactive orbital card wallet fan with live card selection,
 * instant freeze toggle, contactless tap status, and precision orbital routing SVG.
 */
export function OrbitalCardWallet({
  cards: initialCards = DEFAULT_CARDS,
  currency = "USD",
  onSendFromCard,
}: OrbitalCardWalletProps) {
  const [cards, setCards] = useState<OrbitalWalletCardItem[]>(initialCards);
  const [activeId, setActiveId] = useState<string>(initialCards[0]?.id ?? "pf-obsidian");

  const activeCard = cards.find((c) => c.id === activeId) ?? cards[0];

  function toggleFreeze(cardId: string) {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, frozen: !c.frozen } : c))
    );
  }

  return (
    <section aria-label="Orbital payment card wallet" className="pf-card p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--highlight)" }}
            aria-hidden="true"
          />
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--pf-signal-text)" }}
          >
            Orbital Card Wallet
          </span>
        </div>
        <StatusBadge status={activeCard.frozen ? "pending" : "instant"} label={activeCard.frozen ? "Frozen" : "Contactless Ready"} compact />
      </div>

      {/* Interactive Card Selector Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select wallet card">
        {cards.map((card) => {
          const active = card.id === activeCard.id;
          return (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(card.id)}
              className="px-3.5 py-1.5 text-xs font-bold transition-colors"
              style={{
                borderRadius: "var(--radius-pill)",
                border: `1.5px solid ${active ? "var(--primary)" : "var(--border-strong)"}`,
                backgroundColor: active ? "var(--primary)" : "var(--background)",
                color: active ? "var(--primary-foreground)" : "var(--foreground)",
              }}
            >
              {card.label}
            </button>
          );
        })}
      </div>

      {/* Active Fanned Card Surface */}
      <div
        key={activeCard.id}
        className="pf-wallet-fan pf-band-ink relative overflow-hidden p-5"
        style={{ borderRadius: "var(--radius)" }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider opacity-75">
              {activeCard.tier}
            </div>
            <div className="mt-1 text-lg font-extrabold tracking-tight">{activeCard.label}</div>
          </div>
          <ContactlessPayment className="h-6 w-6 opacity-85" weight="bold" aria-hidden="true" />
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider opacity-70">Available Balance</div>
            <div className="pf-mono mt-1 text-3xl font-semibold tracking-tight">
              {formatMoney(activeCard.balance, currency)}
            </div>
          </div>
          <div className="text-right">
            <div className="pf-mono text-sm font-medium opacity-90">{activeCard.suffix}</div>
            <div className="mt-1 text-xs font-semibold" style={{ color: "var(--pf-badge-gold)" }}>
              {activeCard.cashbackRate}
            </div>
          </div>
        </div>
      </div>

      {/* Precision Orbital Routing Trajectory SVG (Opaque Pills, Zero Collisions) */}
      <div
        className="border p-3"
        style={{
          backgroundColor: "var(--pf-panel-inset)",
          borderColor: "var(--border)",
          borderRadius: "var(--radius-sm)",
        }}
      >
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold" style={{ color: "var(--muted-foreground)" }}>
          <span>Live Orbital Settlement Corridor</span>
          <span className="pf-mono">0.4s · 0% FX spread</span>
        </div>
        <svg
          viewBox="0 0 420 96"
          role="img"
          aria-label="Global orbital payment settlement corridor connecting New York, London, and Tokyo in 0.4 seconds"
          className="block w-full h-auto"
        >
          <path
            d="M 46 66 Q 130 14 210 42 T 374 62"
            fill="none"
            stroke="var(--highlight)"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <path
            d="M 46 66 Q 210 88 374 62"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          {[
            { cx: 46, cy: 66, rx: 14, ry: 22, label: "NYC · USD" },
            { cx: 210, cy: 42, rx: 168, ry: 8, label: "LON · EUR" },
            { cx: 374, cy: 62, rx: 324, ry: 22, label: "TYO · JPY" },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="5"
                fill="var(--highlight)"
                stroke="var(--card)"
                strokeWidth="2"
                className="pf-orbit-dot"
              />
              <rect
                x={node.rx}
                y={node.ry}
                width="82"
                height="22"
                rx="4"
                fill="var(--card)"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
              <text
                x={node.rx + 41}
                y={node.ry + 14.5}
                textAnchor="middle"
                fill="var(--foreground)"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Card Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => toggleFreeze(activeCard.id)}
          className="pf-btn-ring px-4 py-2 text-xs"
        >
          {activeCard.frozen ? (
            <ShieldCheck className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          ) : (
            <LockSimple className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          )}
          <span>{activeCard.frozen ? "Unfreeze Card" : "Freeze Card"}</span>
        </button>

        {onSendFromCard && (
          <button
            type="button"
            disabled={Boolean(activeCard.frozen)}
            onClick={() => onSendFromCard(activeCard.id)}
            className="pf-btn-pill px-4 py-2 text-xs disabled:opacity-45"
          >
            <CreditCard className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>Send with Card</span>
            <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
