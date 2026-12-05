"use client";

import { ArrowSquareOut, Copy, Flame, ThermometerCold } from "@phosphor-icons/react";
import { StatusBadge, type DealThermalState } from "./StatusBadge";

export interface CommunityDeal {
  id: string;
  title: string;
  merchant: string;
  category: string;
  salePriceUsd: number;
  msrpUsd: number;
  temperature: number;
  voucherCode?: string;
  postedAgo: string;
  expired?: boolean;
  verified?: boolean;
}

export interface DealVoteFeedCardProps {
  deal: CommunityDeal;
  onVoteHot: (id: string) => void;
  onVoteCold: (id: string) => void;
  onCopyVoucher?: (code: string) => void;
  onOpenDetail?: (deal: CommunityDeal) => void;
}

function classifyThermal(deal: CommunityDeal): DealThermalState {
  if (deal.expired) return "expired";
  if (deal.temperature >= 250) return "hot";
  if (deal.temperature >= 80) return "warm";
  if (deal.temperature < 0) return "cold";
  return "verified";
}

/**
 * Crisp white high-density deal vote card with interactive Hot (+10°)/Cold (-10°)
 * capsule, tabular savings lockup, voucher copy chip, and single green action pill.
 */
export function DealVoteFeedCard({
  deal,
  onVoteHot,
  onVoteCold,
  onCopyVoucher,
  onOpenDetail,
}: DealVoteFeedCardProps) {
  const discountPct =
    deal.msrpUsd > deal.salePriceUsd
      ? Math.round(((deal.msrpUsd - deal.salePriceUsd) / deal.msrpUsd) * 100)
      : 0;
  const thermal = classifyThermal(deal);
  const tempColor =
    deal.expired
      ? "var(--dp-expired)"
      : deal.temperature >= 250
        ? "var(--dp-hot)"
        : deal.temperature >= 80
          ? "var(--dp-warm)"
          : deal.temperature < 0
            ? "var(--dp-cold)"
            : "var(--foreground)";

  return (
    <article
      className="dp-row-insert border p-4 transition-shadow"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
        borderRadius: "var(--radius)",
        boxShadow: "var(--dp-shadow-card)",
        opacity: deal.expired ? 0.64 : 1,
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 border px-1.5 py-1"
          style={{
            borderRadius: "var(--radius-pill)",
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--background)",
          }}
        >
          <button
            type="button"
            onClick={() => onVoteCold(deal.id)}
            aria-label={`Vote cold -10 degrees for ${deal.title}`}
            className="inline-flex h-6 w-6 items-center justify-center transition-transform active:scale-90"
            style={{
              borderRadius: "var(--radius-pill)",
              color: "var(--dp-cold)",
            }}
          >
            <ThermometerCold size={14} weight="bold" aria-hidden="true" />
          </button>

          <span
            className="dp-mono dp-vote-pop min-w-[54px] text-center text-xs font-extrabold"
            style={{ color: tempColor }}
          >
            {deal.temperature > 0 ? `+${deal.temperature}°` : `${deal.temperature}°`}
          </span>

          <button
            type="button"
            onClick={() => onVoteHot(deal.id)}
            aria-label={`Vote hot +10 degrees for ${deal.title}`}
            className="inline-flex h-6 w-6 items-center justify-center transition-transform active:scale-90"
            style={{
              borderRadius: "var(--radius-pill)",
              color: "var(--dp-hot)",
            }}
          >
            <Flame size={14} weight="fill" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge state={thermal} />
          <span
            className="dp-mono text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            {deal.category} · {deal.postedAgo}
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold leading-snug">
            <button
              type="button"
              onClick={() => onOpenDetail?.(deal)}
              className="text-left hover:underline"
            >
              {deal.title}
            </button>
          </h3>

          <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
            <span
              className="dp-mono text-xl font-extrabold"
              style={{ color: "var(--primary)" }}
            >
              ${deal.salePriceUsd.toLocaleString("en-US")}
            </span>
            <span
              className="dp-mono text-xs line-through"
              style={{ color: "var(--muted-foreground)" }}
            >
              ${deal.msrpUsd.toLocaleString("en-US")}
            </span>
            {discountPct > 0 ? (
              <span
                className="dp-mono px-1.5 py-0.5 text-xs font-bold"
                style={{
                  borderRadius: "var(--radius-xs)",
                  backgroundColor: "var(--dp-green-wash)",
                  color: "var(--primary)",
                }}
              >
                -{discountPct}%
              </span>
            ) : null}
            <span className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
              at {deal.merchant}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {deal.voucherCode ? (
            <button
              type="button"
              onClick={() => onCopyVoucher?.(deal.voucherCode ?? "")}
              className="dp-mono inline-flex h-9 items-center gap-1.5 border border-dashed px-3 text-xs font-bold"
              style={{
                borderRadius: "var(--radius-pill)",
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
              }}
            >
              <Copy size={13} aria-hidden="true" />
              <span>{deal.voucherCode}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => onOpenDetail?.(deal)}
            className="inline-flex h-9 items-center gap-1.5 px-4 text-xs font-bold"
            style={{
              borderRadius: "var(--radius-pill)",
              backgroundColor: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
          >
            <span>Go to Deal</span>
            <ArrowSquareOut size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
