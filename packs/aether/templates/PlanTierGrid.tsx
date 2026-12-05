"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react";

export interface PlanTierGridProps {
  onSelectPlan: (planId: string) => void;
}

const TIERS = [
  {
    id: "individual",
    badge: "Generally Available",
    name: "For Individuals",
    priceMonthly: "$0/mo",
    priceAnnual: "$0/mo",
    summary: "Explore core agent workflows across desktop and terminal surfaces without a subscription.",
    cta: "Get started",
    featured: false,
    bullets: ["Weekly refreshed quota", "1 active workspace", "Community extensions"],
  },
  {
    id: "pro",
    badge: "For Builders",
    name: "Builder Pro",
    priceMonthly: "$18/mo",
    priceAnnual: "$15/mo",
    summary: "Scale multi-workspace agent sessions across app, CLI, and IDE extensions with 5-hour refreshes.",
    cta: "Get Pro",
    featured: false,
    bullets: ["5-hour refreshed quotas", "6 IDE extensions", "Priority sandbox runners"],
  },
  {
    id: "ultra",
    badge: "For Developers",
    name: "Frontier Ultra",
    priceMonthly: "$120/mo",
    priceAnnual: "$100/mo",
    summary: "Run Aether as your daily driver with flagship Apex-4 Neon & Helios-4 Carbon orchestrators.",
    cta: "Get Ultra",
    featured: true,
    bullets: ["Highest model quotas", "Parallel swarm workers", "Dedicated trace retention"],
  },
  {
    id: "enterprise",
    badge: "For Organizations",
    name: "Business plan",
    priceMonthly: "Custom",
    priceAnnual: "Custom",
    summary: "Deploy organization-wide with SSO, audit logs, policy gates, and zero data retention.",
    cta: "Get Started",
    secondaryCta: "Contact Sales",
    featured: false,
    bullets: ["SAML SSO & SCIM", "Private VPC runners", "Team support"],
  },
];

export function PlanTierGrid({ onSelectPlan }: PlanTierGridProps) {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-[var(--muted-foreground)]">Example plans and prices</p>

        <button
          type="button"
          aria-pressed={annual}
          onClick={() => setAnnual((v) => !v)}
          className="ae-pill inline-flex cursor-pointer items-center gap-2 border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--foreground)]"
        >
          <span>Billing:</span>
          <span className="text-[var(--accent)]">{annual ? "Annual" : "Monthly"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TIERS.map((tier) => (
          <article
            key={tier.id}
            className={`relative flex flex-col justify-between overflow-hidden rounded-[24px] border p-6 transition-shadow ${
              tier.featured
                ? "ae-sky-wash border-[var(--accent)]/50 bg-[var(--background)] shadow-[var(--ae-shadow-float)]"
                : "border-[var(--border)] bg-[var(--background)] shadow-[var(--ae-shadow-card)]"
            }`}
          >
            <div>
              <span
                className={`inline-flex rounded-full px-3 py-1 text-[11.5px] font-medium ${
                  tier.featured
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "bg-[var(--ae-badge-bg)] text-[var(--ae-badge-fg)]"
                }`}
              >
                {tier.badge}
              </span>

              <h3 className="mt-4 text-[24px] font-medium tracking-[-0.02em] text-[var(--foreground)]">
                {tier.name}
              </h3>
              <div className="ae-mono mt-1 text-[15px] text-[var(--muted-foreground)]">
                {annual ? tier.priceAnnual : tier.priceMonthly}
              </div>

              <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                {tier.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4 text-[13px] text-[var(--foreground)]">
                {tier.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {tier.secondaryCta && (
                <button
                  type="button"
                  onClick={() => onSelectPlan(`${tier.id}-contact`)}
                  className="ae-pill flex-1 cursor-pointer border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--foreground)] hover:bg-[var(--secondary)]"
                >
                  {tier.secondaryCta}
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectPlan(tier.id)}
                className="ae-pill flex-1 cursor-pointer bg-[var(--primary)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--primary-foreground)] hover:opacity-90"
              >
                {tier.cta}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
