"use client";

import { Star, Sparkle, Gift } from "@phosphor-icons/react";

export interface RewardMilestone {
  stars: number;
  label: string;
}

export interface RewardsTierMeterProps {
  stars: number;
  goalStars?: number;
  tierName?: string;
  milestones?: readonly RewardMilestone[];
  onRedeem?: (milestone: RewardMilestone) => void;
}

const DEFAULT_MILESTONES: readonly RewardMilestone[] = [
  { stars: 50, label: "Bakery Treat" },
  { stars: 150, label: "Handcrafted Drink" },
  { stars: 300, label: "Cold Brew Pitcher" },
  { stars: 400, label: "Single-Origin Bag" },
];

export function RewardsTierMeter({
  stars,
  goalStars = 400,
  tierName = "Roasted Gold",
  milestones = DEFAULT_MILESTONES,
  onRedeem,
}: RewardsTierMeterProps) {
  const pct = Math.min(100, Math.max(0, Math.round((stars / goalStars) * 100)));
  const remaining = Math.max(0, goalStars - stars);

  return (
    <section
      className="cf-house-band p-6 flex flex-col gap-5"
      aria-label="Loyalty Star progress"
      style={{
        backgroundColor: "var(--cf-house-green)",
        color: "var(--cf-ink-on-dark)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--cf-uplift-green)",
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mb-2"
            style={{
              backgroundColor: "var(--cf-uplift-green)",
              color: "var(--cf-gold)",
            }}
          >
            <Sparkle size={13} weight="fill" aria-hidden="true" />
            <span>{tierName} Member</span>
          </span>
          <h2 className="text-2xl font-bold tracking-tight">
            <span className="cf-mono">{stars.toLocaleString("en-US")}</span>{" "}
            <span style={{ color: "var(--cf-gold)" }}>★</span>{" "}
            <span className="text-base font-medium opacity-80">Stars Balance</span>
          </h2>
        </div>

        <div className="text-right">
          <div className="cf-mono text-sm font-semibold" style={{ color: "var(--cf-gold)" }}>
            {pct}% to Reserve Roaster
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--cf-ink-on-dark-soft)" }}>
            {remaining > 0
              ? `${remaining.toLocaleString("en-US")} Stars until next free bag`
              : "Reserve Roaster tier unlocked"}
          </div>
        </div>
      </div>

      <div>
        <div
          className="h-3 w-full rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={stars}
          aria-valuemin={0}
          aria-valuemax={goalStars}
          aria-label="Loyalty Star progress toward next tier"
          style={{ backgroundColor: "var(--cf-uplift-green)" }}
        >
          <div
            className="h-full rounded-full cf-star-fill"
            style={{
              width: `${pct}%`,
              backgroundColor: "var(--cf-gold)",
            }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between cf-mono text-xs" style={{ color: "var(--cf-ink-on-dark-soft)" }}>
          <span>0 ★</span>
          {milestones.map((m) => (
            <span key={m.stars} style={{ color: stars >= m.stars ? "var(--cf-gold)" : undefined }}>
              {m.stars} ★
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {milestones.map((milestone) => {
          const unlocked = stars >= milestone.stars;
          return (
            <button
              key={milestone.stars}
              type="button"
              disabled={!unlocked}
              onClick={() => onRedeem?.(milestone)}
              className="cf-btn-pill px-3.5 py-2.5 text-left justify-between text-xs disabled:opacity-45"
              style={{
                backgroundColor: unlocked ? "var(--cf-ink-on-dark)" : "var(--cf-uplift-green)",
                color: unlocked ? "var(--cf-apron-green)" : "var(--cf-ink-on-dark-soft)",
                border: unlocked ? "1px solid var(--cf-ink-on-dark)" : "1px solid var(--cf-gold-border)",
              }}
            >
              <span className="inline-flex items-center gap-1.5 font-semibold truncate">
                <Gift size={14} weight="bold" aria-hidden="true" />
                <span className="truncate">{milestone.label}</span>
              </span>
              <span className="cf-mono font-bold shrink-0 inline-flex items-center gap-0.5">
                {milestone.stars}
                <Star size={11} weight="fill" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
