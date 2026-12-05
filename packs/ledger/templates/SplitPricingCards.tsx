"use client";

import { CaretRight } from "@phosphor-icons/react";

/**
 * Split Light/Navy pricing contrast cards with 13-band shutter accent bar,
 * tabular numerals, hover chevron slide, and 100% semantic CSS token parity.
 */
export function SplitPricingCards({
  standardRate = "2.9% + 30¢",
  onStandardClick,
  onCustomClick,
}: {
  standardRate?: string;
  onStandardClick?: () => void;
  onCustomClick?: () => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Standard Card with 13-band shutter accent */}
      <div className="relative grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--ld-shadow-elevated)] sm:grid-cols-12">
        <div className="ld-shutter-bar absolute inset-x-0 top-0 h-1" />
        <div className="flex flex-col justify-between p-7 sm:col-span-6">
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-[var(--foreground)]">
              Standard
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
              Access a complete payments ledger with pay-as-you-go pricing and zero hidden setup fees.
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={onStandardClick}
              className="ld-arrow-cta inline-flex items-center gap-1 rounded-[4px] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] shadow-[var(--ld-shadow-button)] transition-opacity hover:opacity-95 cursor-pointer"
            >
              <span>Get started</span>
              <CaretRight className="ld-chevron h-3.5 w-3.5" weight="bold" />
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center border-t border-[var(--border)] bg-[var(--surface)] p-7 text-center sm:col-span-6 sm:border-t-0 sm:border-l">
          <p className="ld-tabular font-mono text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            {standardRate}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
            per successful transaction for domestic cards
          </p>
        </div>
      </div>

      {/* Custom Deep Navy Contrast Card */}
      <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--ld-navy-border)] bg-[var(--ld-dark)] text-[var(--ld-navy-ink)] shadow-[var(--ld-shadow-elevated)] sm:grid-cols-12">
        <div className="flex flex-col justify-between p-7 sm:col-span-6">
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-[var(--ld-navy-ink)]">
              Custom
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ld-navy-muted)]">
              Tailored enterprise package for high-volume platforms with IC+ pricing and volume tiers.
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={onCustomClick}
              className="ld-arrow-cta inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90 cursor-pointer"
            >
              <span>Contact sales</span>
              <CaretRight className="ld-chevron h-3.5 w-3.5" weight="bold" />
            </button>
          </div>
        </div>
        <div className="grid grid-rows-4 divide-y divide-[var(--ld-navy-border)] border-t border-[var(--ld-navy-border)] bg-[var(--ld-navy-cell)] sm:col-span-6 sm:border-t-0 sm:border-l">
          {[
            "IC+ pricing",
            "Volume discounts",
            "Multi-product bundles",
            "Country-specific rates",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center justify-center px-4 py-3 text-sm font-medium text-[var(--ld-navy-ink)]"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
