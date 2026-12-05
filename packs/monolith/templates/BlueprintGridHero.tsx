"use client";

import { ArrowRight, Plus } from "@phosphor-icons/react";

/**
 * Orthogonal 1px blueprint grid hero with crosshair corner markers,
 * -45deg diagonal hatched spacer band, and tight -0.055em display tracking.
 */
export function BlueprintGridHero({
  headline = "Build and deploy on the Edge Cloud",
  subheadline = "Zero-config global compute, instant rollbacks, and orthogonal observability engineered for modern teams.",
  onDeploy,
  onSales,
}: {
  headline?: string;
  subheadline?: string;
  onDeploy?: () => void;
  onSales?: () => void;
}) {
  return (
    <section className="relative mx-auto max-w-[1200px] border-x border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]">
      {/* Orthogonal 4-column blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 lg:grid-cols-4"
      >
        <div className="border-r border-[var(--border)]" />
        <div className="border-r border-[var(--border)]" />
        <div className="hidden border-r border-[var(--border)] lg:block" />
        <div className="hidden lg:block" />
      </div>

      {/* Corner crosshair + markers */}
      <Plus
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 text-[var(--muted-foreground)]"
      />
      <Plus
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 text-[var(--muted-foreground)]"
      />

      <div className="relative z-10 px-6 py-16 text-center sm:px-12 sm:py-24">
        <h1 className="mx-auto max-w-3xl text-4xl font-normal leading-[1.04] tracking-[-0.055em] text-[var(--foreground)] sm:text-6xl">
          {headline}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
          {subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onDeploy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs font-medium text-[var(--primary-foreground)] transition-transform hover:opacity-90 active:scale-[0.98]"
          >
            <span>Deploy now</span>
          </button>
          <button
            type="button"
            onClick={onSales}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-2.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
          >
            <span>Talk to sales</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Signature -45deg diagonal hatched spacer band */}
      <div
        aria-hidden="true"
        className="h-6 border-t border-[var(--border)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent 0 8px, var(--border) 8px 9px)",
        }}
      />
    </section>
  );
}
