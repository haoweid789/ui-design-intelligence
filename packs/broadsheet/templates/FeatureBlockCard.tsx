"use client";

import { useState } from "react";
import { ArrowRight, Lightning, Sparkle, Star } from "@phosphor-icons/react";

export type FeatureBlockVariant = "mint" | "violet" | "amber" | "coral" | "slate" | "spotlight";

export interface FeatureBlockCardProps {
  kicker: string;
  headline: string;
  deck: string;
  author: string;
  timestamp: string;
  readTime?: string;
  score?: string;
  variant?: FeatureBlockVariant;
  imageSrc?: string;
  imageAlt?: string;
  ctaLabel?: string;
  defaultSaved?: boolean;
  onRead?: () => void;
  onToggleSave?: (saved: boolean) => void;
}

const VARIANT_SURFACE: Record<FeatureBlockVariant, string> = {
  mint: "border-[var(--bs-tile-mint)] bg-[var(--bs-tile-mint)] text-[var(--bs-tile-mint-ink)]",
  violet:
    "border-[var(--bs-tile-violet)] bg-[var(--bs-tile-violet)] text-[var(--bs-tile-violet-ink)]",
  amber:
    "border-[var(--bs-tile-amber)] bg-[var(--bs-tile-amber)] text-[var(--bs-tile-amber-ink)]",
  coral:
    "border-[var(--bs-tile-coral)] bg-[var(--bs-tile-coral)] text-[var(--bs-tile-coral-ink)]",
  slate: "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]",
  spotlight:
    "border-[var(--bs-border-strong)] bg-[var(--bs-tile-spotlight)] text-[var(--bs-tile-spotlight-ink)]",
};

/**
 * Broadsheet saturated color-block editorial feature card (24px feature radius, 1px hairline border,
 * zero soft shadows). Uses solid color elevation paired with strict WCAG AAA/AA ink tokens.
 */
export function FeatureBlockCard({
  kicker,
  headline,
  deck,
  author,
  timestamp,
  readTime = "6 MIN READ",
  score,
  variant = "mint",
  imageSrc,
  imageAlt = "",
  ctaLabel = "Open Feature",
  defaultSaved = false,
  onRead,
  onToggleSave,
}: FeatureBlockCardProps) {
  const [saved, setSaved] = useState(defaultSaved);
  const [animating, setAnimating] = useState(false);

  const isSlate = variant === "slate";

  function handleToggleSave() {
    const next = !saved;
    setSaved(next);
    if (next) {
      setAnimating(true);
      window.setTimeout(() => setAnimating(false), 240);
    }
    onToggleSave?.(next);
  }

  return (
    <article
      className={`bs-feature-block flex flex-col justify-between p-6 sm:p-8 ${VARIANT_SURFACE[variant]}`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-current px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]">
              {variant === "violet" ? (
                <Sparkle className="h-3 w-3" weight="fill" aria-hidden="true" />
              ) : (
                <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
              )}
              <span>{kicker}</span>
            </span>

            {score && (
              <span className="rounded-full border border-current px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.09em] tabular-nums">
                {score}
              </span>
            )}
          </div>

          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? `Remove bookmark for ${headline}` : `Bookmark ${headline}`}
            onClick={handleToggleSave}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/45 hover:border-current cursor-pointer transition-colors ${
              animating ? "bs-bookmark-snap" : ""
            }`}
          >
            <Star className="h-3.5 w-3.5" weight={saved ? "fill" : "regular"} aria-hidden="true" />
          </button>
        </div>

        {imageSrc ? (
          <div className="mt-5 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--bs-image-frame)] aspect-[16/9]">
            <img
              src={imageSrc}
              alt={imageAlt || headline}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="mt-5 flex h-28 items-end justify-between rounded-[var(--radius-sm)] border border-current/25 p-3.5"
            style={{
              backgroundImage:
                variant === "violet" ? "var(--bs-media-mint)" : "var(--bs-media-grid)",
              backgroundSize: variant === "violet" ? "auto" : "20px 20px",
            }}
          >
            <span className="bs-mono-caps text-[10px] font-bold opacity-80">
              ISSUE EDITION · {timestamp}
            </span>
            <span className="bs-mono-caps text-[10px] font-semibold opacity-80">{readTime}</span>
          </div>
        )}

        <h2 className="bs-display mt-5 text-2xl sm:text-4xl font-bold leading-[1.02] tracking-[-0.03em]">
          {headline}
        </h2>

        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isSlate ? "text-[var(--bs-ink-secondary)]" : "opacity-90"}`}>
          {deck}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-current/20 pt-4">
        <div className={`bs-mono-caps text-[10.5px] font-semibold ${isSlate ? "text-[var(--muted-foreground)]" : "opacity-85"}`}>
          <span>BY {author}</span>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span>{timestamp}</span>
        </div>

        <button
          type="button"
          onClick={onRead}
          className={`bs-arrow-cta inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.09em] cursor-pointer transition-colors ${
            isSlate
              ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--bs-mint-hover)]"
              : "border-current hover:opacity-85"
          }`}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
