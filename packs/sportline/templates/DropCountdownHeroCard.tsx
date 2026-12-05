"use client";

import { ArrowRight, Timer } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface DropCountdownHeroCardProps {
  headline?: string;
  silhouette?: string;
  priceUsd?: number;
  countdownLabel?: string;
  showCountdown?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  onShopDrop: () => void;
  onInspectSpecs?: () => void;
}

/**
 * Monochrome campaign hero frame embedding bespoke studio footwear photography
 * (/images/hero-runner.webp) with locked 16/10 aspect ratio,
 * fetchPriority="high", contrast-safe dark scrim, and uppercase Barlow Condensed display.
 */
export function DropCountdownHeroCard({
  headline = "STRIDE CARBON 01",
  silhouette = "184 G MARATHON RACER · FULL-LENGTH CARBON PLATE",
  priceUsd = 245,
  countdownLabel = "02:14:38",
  showCountdown = true,
  imageSrc = "/images/hero-runner.webp",
  imageAlt = "Sculpted white carbon-plated running shoe suspended over a brutalist concrete plinth",
  onShopDrop,
  onInspectSpecs,
}: DropCountdownHeroCardProps) {
  return (
    <section
      aria-label="Flagship seasonal drop"
      className="relative overflow-hidden border"
      style={{
        borderColor: "var(--border)",
        borderRadius: "var(--radius-lg)",
        backgroundColor: "var(--sp2-code-bg)",
        color: "var(--sp2-code-foreground)",
      }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.22) 0%, rgba(10,10,10,0.36) 45%, rgba(10,10,10,0.88) 100%)",
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge state="live" label="Drop Live Now" />
            {showCountdown ? (
              <span
                className="sp2-mono inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold"
                style={{
                  borderRadius: "var(--radius-xs)",
                  backgroundColor: "var(--highlight)",
                  color: "var(--highlight-foreground)",
                }}
              >
                <Timer size={13} weight="bold" aria-hidden="true" />
                <span>WINDOW {countdownLabel}</span>
              </span>
            ) : null}
          </div>

          <div className="sp2-headline-slam max-w-xl">
            <p className="sp2-mono text-xs font-semibold tracking-wider opacity-85">
              {silhouette}
            </p>
            <h1 className="sp2-display mt-2 text-5xl font-extrabold leading-[0.9] sm:text-6xl">
              {headline}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onShopDrop}
                className="sp2-pill-press inline-flex h-11 items-center gap-2 px-6 text-sm font-bold"
                style={{
                  borderRadius: "var(--radius-pill)",
                  backgroundColor: "var(--sp2-code-foreground)",
                  color: "var(--sp2-code-bg)",
                }}
              >
                <span>Shop Drop · ${priceUsd.toLocaleString("en-US")}</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </button>
              {onInspectSpecs ? (
                <button
                  type="button"
                  onClick={onInspectSpecs}
                  className="inline-flex h-11 items-center gap-2 border px-5 text-sm font-bold"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    borderColor: "var(--sp2-code-foreground)",
                    color: "var(--sp2-code-foreground)",
                  }}
                >
                  <span>Tech Spec</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
