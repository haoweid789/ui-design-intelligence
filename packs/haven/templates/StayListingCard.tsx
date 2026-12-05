"use client";

import { useState } from "react";
import {
  Bed,
  Check,
  Copy,
  Heart,
  MapPin,
  Star,
  Users,
} from "@phosphor-icons/react";

export interface StayImageSlide {
  src?: string;
  alt: string;
  swatchToken?: string;
  caption?: string;
}

export interface StayListing {
  id: string;
  title: string;
  location: string;
  hostName: string;
  dateWindow: string;
  guests: number;
  beds: number;
  rating: number;
  reviewCount: number;
  nightlyRate: number;
  nights?: number;
  cleaningFee?: number;
  taxRate?: number;
  isGuestFavorite?: boolean;
  badgeText?: string;
  slides: StayImageSlide[];
}

export interface StayListingCardProps {
  listing: StayListing;
  includeTaxes?: boolean;
  saved?: boolean;
  onToggleSave?: (id: string, nextSaved: boolean) => void;
  onSelect?: (listing: StayListing) => void;
}

const FALLBACK_SWATCHES = [
  "var(--hv-swatch-1)",
  "var(--hv-swatch-2)",
  "var(--hv-swatch-3)",
  "var(--hv-swatch-4)",
];

/**
 * Photo-first 14px Haven hospitality stay card with interactive slide crossfade,
 * floating Guest Favorite pill, tactile coral-rose wishlist heart pop, ink-only
 * rating readout, and transparent nightly / total-with-taxes pricing.
 */
export function StayListingCard({
  listing,
  includeTaxes = false,
  saved,
  onToggleSave,
  onSelect,
}: StayListingCardProps) {
  const [internalSaved, setInternalSaved] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const isSaved = saved !== undefined ? saved : internalSaved;
  const totalSlides = Math.max(1, listing.slides.length);
  const activeSlide = listing.slides[slideIdx] ?? {
    alt: `${listing.title} in ${listing.location}`,
    swatchToken: FALLBACK_SWATCHES[0],
  };

  const nights = listing.nights ?? 3;
  const cleaningFee = listing.cleaningFee ?? 65;
  const taxRate = listing.taxRate ?? 0.12;
  const subtotal = listing.nightlyRate * nights + cleaningFee;
  const totalWithTaxes = Math.round(subtotal * (1 + taxRate));

  function handleSaveClick() {
    const next = !isSaved;
    if (onToggleSave) {
      onToggleSave(listing.id, next);
    } else {
      setInternalSaved(next);
    }
    if (next) {
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 260);
    }
  }

  async function handleCopyLink() {
    const shareUrl = `https://stays.example.com/haven/${listing.id}`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopyError(null);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } else {
        setCopyError("Clipboard unavailable in this browser context.");
      }
    } catch {
      setCopyError("Could not copy stay link.");
    }
  }

  const badgeLabel =
    listing.badgeText ?? (listing.isGuestFavorite ? "Guest favorite" : undefined);

  return (
    <article className="hv-stay-card group flex flex-col">
      {/* 14px Photo Plate */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] border border-[var(--hv-hairline-soft)] bg-[var(--surface)]">
        <div
          key={`${listing.id}-${slideIdx}`}
          className="hv-gallery-fade h-full w-full"
          style={
            activeSlide.src
              ? undefined
              : {
                  background:
                    activeSlide.swatchToken ??
                    FALLBACK_SWATCHES[slideIdx % FALLBACK_SWATCHES.length],
                }
          }
        >
          {activeSlide.src ? (
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-end p-3.5 text-[var(--hv-overlay-ink)]">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] opacity-85">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{activeSlide.caption ?? listing.location}</span>
              </span>
            </div>
          )}
        </div>

        {/* Floating Top-Left Guest Favorite Pill */}
        {badgeLabel && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-[var(--card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)] shadow-[var(--hv-shadow-float)]">
            {badgeLabel}
          </span>
        )}

        {/* Top-Right Action Stack (Copy + Wishlist Heart) */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`Copy link for ${listing.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--hv-overlay-scrim)] text-[var(--hv-overlay-ink)] hover:bg-[var(--hv-overlay-scrim-hover)] transition-colors"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleSaveClick}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Remove ${listing.title} from wishlist`
                : `Save ${listing.title} to wishlist`
            }
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--hv-overlay-scrim)] hover:bg-[var(--hv-overlay-scrim-hover)] transition-colors ${
              justSaved ? "hv-heart-pop" : ""
            }`}
          >
            <Heart
              className="h-4 w-4"
              weight={isSaved ? "fill" : "regular"}
              style={{
                color: isSaved ? "var(--hv-coral)" : "var(--hv-overlay-ink)",
              }}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Interactive Gallery Dots */}
        {totalSlides > 1 && (
          <div
            role="group"
            aria-label="Photo gallery controls"
            className="absolute right-0 bottom-2.5 left-0 z-10 flex items-center justify-center gap-1.5"
          >
            {listing.slides.map((slide, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={`${listing.id}-dot-${idx}`}
                  type="button"
                  aria-label={`View photo ${idx + 1} of ${totalSlides}: ${slide.alt}`}
                  aria-pressed={active}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    active
                      ? "w-4 bg-[var(--hv-overlay-ink)]"
                      : "w-1.5 bg-[var(--hv-overlay-ink)] opacity-60 hover:opacity-90"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* 4-Line Hospitality Metadata Block */}
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect?.(listing)}
            className="min-w-0 text-left text-[15px] font-semibold leading-snug text-[var(--foreground)] hover:underline truncate"
          >
            {listing.location}
          </button>
          <span
            aria-label={`Rated ${listing.rating.toFixed(2)} out of 5 from ${listing.reviewCount} reviews`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium tabular-nums text-[var(--foreground)]"
          >
            <Star className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>{listing.rating.toFixed(2)}</span>
          </span>
        </div>

        <p className="text-[13px] leading-snug text-[var(--muted-foreground)] truncate">
          {listing.title} · Hosted by {listing.hostName}
        </p>

        <p className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
          <span>{listing.dateWindow}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3 w-3" aria-hidden="true" />
            {listing.guests}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bed className="h-3 w-3" aria-hidden="true" />
            {listing.beds}
          </span>
        </p>

        <div className="mt-1 flex items-baseline justify-between gap-2 pt-0.5">
          {includeTaxes ? (
            <p className="font-mono text-sm tabular-nums text-[var(--foreground)]">
              <strong className="font-bold">
                ${totalWithTaxes.toLocaleString()}
              </strong>{" "}
              <span className="text-xs font-normal text-[var(--muted-foreground)]">
                total ({nights} nights incl. taxes)
              </span>
            </p>
          ) : (
            <p className="font-mono text-sm tabular-nums text-[var(--foreground)]">
              <strong className="font-bold">
                ${listing.nightlyRate.toLocaleString()}
              </strong>{" "}
              <span className="text-xs font-normal text-[var(--muted-foreground)]">
                night · ${subtotal.toLocaleString()} before taxes
              </span>
            </p>
          )}
        </div>

        {copyError && (
          <p
            role="status"
            className="mt-1 font-mono text-[11px] text-[var(--destructive)]"
          >
            {copyError}
          </p>
        )}
      </div>
    </article>
  );
}
