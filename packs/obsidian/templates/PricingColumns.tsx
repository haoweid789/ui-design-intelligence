"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";

const TIERS = [
  {
    id: "free",
    name: "Free",
    monthly: "$0",
    yearly: "$0",
    unit: "",
    sublabel: "Free for everyone",
    highlighted: false,
    features: [
      "Unlimited members",
      "One team",
      "Shared issue tracking",
      "Agent workflows",
      "Cycle insights",
    ],
    cta: "Get started",
  },
  {
    id: "basic",
    name: "Team",
    monthly: "$14",
    yearly: "$11",
    unit: "per user/month",
    toggleable: true,
    highlighted: false,
    features: [
      "Everything in Free",
      "Multiple teams",
      "Project views",
      "Shared documents",
      "Admin roles",
    ],
    cta: "Get started",
  },
  {
    id: "business",
    name: "Scale",
    monthly: "$24",
    yearly: "$19",
    unit: "per user/month",
    toggleable: true,
    highlighted: true,
    features: [
      "Everything in Team",
      "Private projects",
      "Guest access",
      "Workflow insights",
      "Priority support",
    ],
    cta: "Get started",
    secondaryCta: "Contact sales",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: "Custom",
    yearly: "Custom",
    unit: "",
    sublabel: "Annual billing only",
    highlighted: false,
    features: [
      "Everything in Scale",
      "Flexible billing",
      "Single sign-on",
      "Admin controls",
      "Onboarding support",
    ],
    cta: "Contact sales",
  },
] as const;

/**
 * 4-column hairline-divided pricing table with interactive yearly billing toggle
 * and tabular-nums alignment across Light and Dark modes.
 */
export function PricingColumns({
  onSelectPlan,
}: {
  onSelectPlan?: (tierId: string, annual: boolean) => void;
}) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="text-[var(--foreground)]">
      <div className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {TIERS.map((tier) => {
          const price = annual ? tier.yearly : tier.monthly;
          return (
            <div
              key={tier.id}
              className="flex flex-col justify-between px-6 py-6 first:pl-0 last:pr-0 max-lg:px-0"
            >
              <div>
                <h3 className="text-lg font-medium tracking-[-0.015em]">{tier.name}</h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-medium tabular-nums">{price}</span>
                  {tier.unit && (
                    <span className="text-xs text-[var(--muted-foreground)]">{tier.unit}</span>
                  )}
                </div>

                <div className="mt-4 border-y border-[var(--border)] py-3">
                  {"toggleable" in tier && tier.toggleable ? (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={annual}
                      onClick={() => setAnnual((v) => !v)}
                      className="inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)] cursor-pointer"
                    >
                      <span
                        className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                          annual ? "bg-[var(--accent)]" : "bg-[var(--muted)]"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 rounded-full bg-[var(--accent-foreground)] transition-transform ${
                            annual ? "translate-x-3.5" : "translate-x-0.5"
                          }`}
                        />
                      </span>
                      <span>Billed yearly</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {"sublabel" in tier ? tier.sublabel : ""}
                    </span>
                  )}
                </div>

                <ul className="mt-4 space-y-2.5 text-xs text-[var(--muted-foreground)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle
                        className="h-3.5 w-3.5 shrink-0 text-[var(--foreground)] opacity-80"
                        weight="fill"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectPlan?.(tier.id, annual)}
                  className={`flex-1 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90 cursor-pointer ${
                    tier.highlighted
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]"
                  }`}
                >
                  {tier.cta}
                </button>
                {"secondaryCta" in tier && tier.secondaryCta && (
                  <button
                    type="button"
                    onClick={() => onSelectPlan?.(`${tier.id}-sales`, annual)}
                    className="rounded-full border border-[var(--border)] bg-[var(--muted)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:opacity-90 cursor-pointer"
                  >
                    {tier.secondaryCta}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
