"use client";

import { CaretRight, Headset, ShieldCheck, Wrench } from "@phosphor-icons/react";

export interface ShowcaseItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
  actionLabel: string;
}

export interface BinaryShowcaseBandsProps {
  lightItems?: readonly ShowcaseItem[];
  darkEyebrow?: string;
  darkHeadline?: string;
  darkSummary?: string;
  darkSpecs?: readonly { label: string; value: string }[];
  onAction?: (itemId: string) => void;
}

const DEFAULT_LIGHT_ITEMS: readonly ShowcaseItem[] = [
  {
    id: "tower-m4",
    eyebrow: "Desktop Architecture",
    title: "Anodized Tower M4",
    summary: "Micro-perforated intake chassis engineered for sustained multi-GPU CAD and 8K color grading at whisper acoustic floors.",
    metricLabel: "Sustained Load",
    metricValue: "22.4 dBA",
    actionLabel: "Configure Tower",
  },
  {
    id: "spatial-visor",
    eyebrow: "Mixed-Reality Kit",
    title: "Kestrel Spatial Visor",
    summary: "Dual micro-OLED 4K-per-eye pass-through optics tethered over single-cable USB4 for zero-compression CAD walkthroughs.",
    metricLabel: "Optical Latency",
    metricValue: "9.8 ms",
    actionLabel: "Explore Optics",
  },
  {
    id: "studio-display",
    eyebrow: "Reference Monitor",
    title: "Northstar 6K Display",
    summary: "Factory-calibrated 99% DCI-P3 reference panel mounted on a precision counterbalanced aluminum stand.",
    metricLabel: "Delta-E Rating",
    metricValue: "< 0.8 dE",
    actionLabel: "View Calibration",
  },
];

const DEFAULT_DARK_SPECS: readonly { label: string; value: string }[] = [
  { label: "Enterprise SLA", value: "Next-Business-Day Swap" },
  { label: "Fleet Provisioning", value: "Zero-Touch MDM Preload" },
  { label: "Thermal Validation", value: "72-Hour Burn-In Certified" },
];

export function BinaryShowcaseBands({
  lightItems = DEFAULT_LIGHT_ITEMS,
  darkEyebrow = "Dark Studio Contrast Band",
  darkHeadline = "Engineered for studios shipping high-compute spatial work.",
  darkSummary = "Alternate pure white hardware galleries with deep studio contrast slabs to separate product browsing from enterprise fleet telemetry and mixed-reality specs.",
  darkSpecs = DEFAULT_DARK_SPECS,
  onAction,
}: BinaryShowcaseBandsProps) {
  return (
    <div className="w-full">
      <section
        aria-label="Flagship hardware gallery"
        className="border-b border-[var(--border)] bg-[var(--background)] py-14"
      >
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {lightItems.map((item) => (
              <article
                key={item.id}
                className="ws-device-card flex flex-col justify-between p-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--primary)]">
                    {item.eyebrow}
                  </p>
                  <h3 className="ws-display mt-2 text-xl font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      {item.metricLabel}
                    </span>
                    <span className="ws-tabular font-mono text-sm font-semibold text-[var(--foreground)]">
                      {item.metricValue}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAction?.(item.id)}
                    className="ws-chevron-cta inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)] cursor-pointer"
                  >
                    <span>{item.actionLabel}</span>
                    <CaretRight size={15} weight="bold" className="ws-chevron-icon" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Dark studio engineering band"
        className="ws-studio-dark py-16"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-5 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ws-chevron)]">
              {darkEyebrow}
            </p>
            <h2 className="ws-display mt-2 text-3xl font-semibold leading-tight text-[var(--ws-dark-ink)]">
              {darkHeadline}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ws-dark-muted)]">
              {darkSummary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onAction?.("fleet-quote")}
                className="ws-chevron-cta inline-flex h-11 items-center gap-2 rounded-full bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] cursor-pointer"
              >
                <span>Request Fleet Quote</span>
                <CaretRight size={15} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onAction?.("spatial-demo")}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--ws-dark-border)] px-5 text-sm font-medium text-[var(--ws-dark-ink)] hover:bg-[var(--ws-dark-card)] cursor-pointer"
              >
                <Headset size={16} weight="regular" aria-hidden="true" />
                <span>Book Spatial Lab</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:col-span-5">
            {darkSpecs.map((spec, idx) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-4 rounded-[var(--radius)] border border-[var(--ws-dark-border)] bg-[var(--ws-dark-card)] px-4 py-3.5"
              >
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ws-dark-muted)]">
                  {idx === 0 ? (
                    <ShieldCheck size={15} weight="bold" className="text-[var(--ws-chevron)]" aria-hidden="true" />
                  ) : (
                    <Wrench size={15} weight="bold" className="text-[var(--ws-chevron)]" aria-hidden="true" />
                  )}
                  {spec.label}
                </span>
                <span className="ws-tabular font-mono text-xs font-semibold text-[var(--ws-dark-ink)]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
