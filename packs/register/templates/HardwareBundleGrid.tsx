"use client";

import { useState } from "react";
import {
  CheckCircle,
  ContactlessPayment,
  DeviceTablet,
  Printer,
  ShieldCheck,
} from "@phosphor-icons/react";

export interface HardwareBundleItem {
  id: string;
  name: string;
  tierTag: string;
  priceUsd: number;
  monthlyUsd: number;
  processingRate: string;
  summary: string;
  specs: string[];
  featured?: boolean;
  icon: "counter" | "handheld" | "reader";
}

export interface HardwareBundleGridProps {
  bundles?: HardwareBundleItem[];
  onSelectBundle?: (bundle: HardwareBundleItem, paymentPlan: "full" | "monthly") => void;
}

const DEFAULT_BUNDLES: HardwareBundleItem[] = [
  {
    id: "bundle-reader",
    name: "Pocket Tap Reader",
    tierTag: "Pop-Up & Mobile",
    priceUsd: 59,
    monthlyUsd: 6,
    processingRate: "2.6% + 10¢ in person",
    summary: "Bluetooth contactless and chip reader built for market stalls and table-side service.",
    specs: [
      "Contactless tap & EMV chip acceptance",
      "All-day 14-hour rechargeable battery",
      "Pairs instantly with existing counter tablet",
    ],
    icon: "reader",
  },
  {
    id: "bundle-counter",
    name: "Dual-Screen Countertop Kit",
    tierTag: "Most Popular",
    priceUsd: 799,
    monthlyUsd: 39,
    processingRate: "2.5% + 10¢ in person",
    summary: "Dedicated merchant workstation paired with a detachable customer-facing tap display.",
    specs: [
      "Integrated contactless & chip terminal built in",
      "Dedicated Ethernet hub + USB receipt printer port",
      "Next-business-day hardware replacement coverage",
    ],
    featured: true,
    icon: "counter",
  },
  {
    id: "bundle-handheld",
    name: "Cordless Receipt Terminal",
    tierTag: "Hospitality & Floors",
    priceUsd: 299,
    monthlyUsd: 27,
    processingRate: "2.6% + 10¢ in person",
    summary: "All-in-one handheld checkout device with built-in thermal receipt printer and Wi-Fi.",
    specs: [
      "5.5-inch anti-glare touch checkout display",
      "Built-in 58mm high-speed thermal receipt printer",
      "Offline card queue for uninterrupted floor shifts",
    ],
    icon: "handheld",
  },
];

function renderBundleIcon(icon: HardwareBundleItem["icon"]) {
  switch (icon) {
    case "counter":
      return <DeviceTablet className="h-5 w-5 text-[var(--primary)]" weight="regular" aria-hidden="true" />;
    case "handheld":
      return <Printer className="h-5 w-5 text-[var(--foreground)]" weight="regular" aria-hidden="true" />;
    default:
      return <ContactlessPayment className="h-5 w-5 text-[var(--foreground)]" weight="regular" aria-hidden="true" />;
  }
}

/**
 * Register countertop hardware & transparent rate comparison grid.
 * Uses pure white surfaces with 2px cobalt border differentiation for the featured kit
 * and sharper 5px cobalt-outlined secondary controls.
 */
export function HardwareBundleGrid({
  bundles = DEFAULT_BUNDLES,
  onSelectBundle,
}: HardwareBundleGridProps) {
  const [plan, setPlan] = useState<"full" | "monthly">("full");
  const [selectedId, setSelectedId] = useState<string>("bundle-counter");

  return (
    <section aria-label="Countertop hardware bundles and processing rates" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="rg-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
            Hardware & Transparent Rates
          </p>
          <h2 className="rg-display mt-1 text-[38px] text-[var(--foreground)] sm:text-[46px]">
            Built for every countertop.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Hardware billing preference"
          className="inline-flex rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface)] p-1"
        >
          <button
            type="button"
            aria-pressed={plan === "full"}
            onClick={() => setPlan("full")}
            className={`rounded-[var(--radius-pill)] px-4 py-1.5 text-[13px] font-semibold transition-colors ${
              plan === "full"
                ? "bg-[var(--card)] text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            Pay in Full
          </button>
          <button
            type="button"
            aria-pressed={plan === "monthly"}
            onClick={() => setPlan("monthly")}
            className={`rounded-[var(--radius-pill)] px-4 py-1.5 text-[13px] font-semibold transition-colors ${
              plan === "monthly"
                ? "bg-[var(--card)] text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            24-Mo Financing
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {bundles.map((bundle) => {
          const isFeatured = Boolean(bundle.featured);
          const isChosen = selectedId === bundle.id;
          return (
            <article
              key={bundle.id}
              className={`${
                isFeatured ? "rg-card-featured" : "rg-card"
              } flex flex-col justify-between p-6 sm:p-7`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)]">
                    {renderBundleIcon(bundle.icon)}
                  </span>
                  <span
                    className={`rg-mono rounded-[var(--radius-pill)] px-2.5 py-1 text-[11px] font-semibold ${
                      isFeatured
                        ? "bg-[var(--rg-cobalt-wash)] text-[var(--primary)]"
                        : "bg-[var(--surface)] text-[var(--muted-foreground)]"
                    }`}
                  >
                    {bundle.tierTag}
                  </span>
                </div>

                <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  {bundle.name}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[var(--rg-ink-secondary)]">
                  {bundle.summary}
                </p>

                <div className="mt-5 border-y border-[var(--border)] py-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="rg-mono text-[30px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                      {plan === "full"
                        ? `$${bundle.priceUsd.toLocaleString("en-US")}`
                        : `$${bundle.monthlyUsd.toLocaleString("en-US")}`}
                    </span>
                    <span className="text-[13px] text-[var(--muted-foreground)]">
                      {plan === "full" ? "one-time" : "/ mo for 24 mos"}
                    </span>
                  </div>
                  <p className="rg-mono mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--primary)]">
                    <ShieldCheck className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                    <span>{bundle.processingRate}</span>
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {bundle.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-[var(--rg-ink-secondary)]"
                    >
                      <CheckCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                        weight="fill"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(bundle.id);
                    onSelectBundle?.(bundle, plan);
                  }}
                  className={`${
                    isFeatured ? "rg-btn-primary" : "rg-btn-outline"
                  } h-11 w-full px-5 text-[14px]`}
                >
                  {isChosen ? "Selected for Counter" : `Select ${bundle.name}`}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
