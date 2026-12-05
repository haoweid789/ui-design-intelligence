"use client";

import { useState } from "react";
import { Bathtub, Bed, Check, Copy, Heart, MagnifyingGlass, MapPin } from "@phosphor-icons/react";

export interface PropertyItem {
  id: string;
  title: string;
  area: string;
  mode: "Buy" | "Rent";
  price: string;
  beds: number;
  baths: number;
  rating: string;
  swatchGradient: string;
}

const DEFAULT_LISTINGS: PropertyItem[] = [
  {
    id: "est-1",
    title: "3 Bed Architectural Townhouse",
    area: "North Hill District",
    mode: "Buy",
    price: "$685,000",
    beds: 3,
    baths: 2,
    rating: "4.96",
    swatchGradient: "var(--es-swatch-1)",
  },
  {
    id: "est-2",
    title: "Riverfront Glass Terrace Loft",
    area: "Harbor Quays",
    mode: "Rent",
    price: "$4,200/mo",
    beds: 2,
    baths: 2,
    rating: "4.91",
    swatchGradient: "var(--es-swatch-2)",
  },
  {
    id: "est-3",
    title: "Garden Courtyard Timber Villa",
    area: "Meadowbrook Lane",
    mode: "Buy",
    price: "$1,120,000",
    beds: 4,
    baths: 3,
    rating: "4.98",
    swatchGradient: "var(--es-swatch-3)",
  },
];

/**
 * Interactive property discovery & filter grid implementing Estate v2.2.0
 * rounded search pill bar, semantic coral/mint tokens, safe clipboard sharing, and soft elevated listing cards.
 */
export function PropertyListingFilterGrid({
  listings = DEFAULT_LISTINGS,
  onSelectProperty,
}: {
  listings?: PropertyItem[];
  onSelectProperty?: (item: PropertyItem) => void;
}) {
  const [mode, setMode] = useState<"All" | "Buy" | "Rent">("All");
  const [minBeds, setMinBeds] = useState(1);
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<Record<string, boolean>>({ "est-1": true });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);

  const filtered = listings.filter((item) => {
    if (mode !== "All" && item.mode !== mode) return false;
    if (item.beds < minBeds) return false;
    if (query.trim() && !`${item.title} ${item.area} ${item.id}`.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    return true;
  });

  async function handleCopyListing(id: string) {
    setCopyError(null);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(`https://homes.example.com/listings/${id}`);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopyError("Clipboard access denied in this browser context.");
    }
  }

  return (
    <section
      aria-label="Property Discovery Grid"
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] p-4 sm:p-5 space-y-4 shadow-[var(--es-shadow-card)]"
    >
      {/* Pill Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 shadow-[var(--es-shadow-pill)]">
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            aria-label="Search neighborhood or home type"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search neighborhood or home type..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Buy", "Rent"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                mode === m
                  ? "bg-[var(--highlight)] text-[var(--background)] font-semibold"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {m}
            </button>
          ))}
          <select
            aria-label="Minimum bedrooms"
            value={minBeds}
            onChange={(e) => setMinBeds(Number(e.target.value))}
            className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] cursor-pointer"
          >
            <option value={1}>1+ Beds</option>
            <option value={2}>2+ Beds</option>
            <option value={3}>3+ Beds</option>
            <option value={4}>4+ Beds</option>
          </select>
        </div>
      </div>

      {copyError && (
        <p role="status" className="font-mono text-[11px] text-[var(--destructive)]">
          {copyError}
        </p>
      )}

      {/* Listing Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-[var(--foreground)]">No properties match those filters.</p>
          <button
            type="button"
            onClick={() => {
              setMode("All");
              setMinBeds(1);
              setQuery("");
            }}
            className="rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] cursor-pointer"
          >
            Clear Search Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isSaved = !!saved[item.id];
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="es-listing-card overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)]"
              >
                <div
                  className="relative h-28 p-3 flex items-start justify-between text-[var(--es-overlay-ink)]"
                  style={{ background: item.swatchGradient }}
                >
                  <span className="rounded-full bg-[var(--es-overlay-scrim)] px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                    {item.mode.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopyListing(item.id)}
                      aria-label={`Copy link for ${item.title}`}
                      className="rounded-full bg-[var(--es-overlay-scrim)] p-1.5 hover:bg-[var(--es-overlay-scrim-hover)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--primary)]" weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[var(--es-overlay-ink)]" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSaved((s) => ({ ...s, [item.id]: !s[item.id] }))}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? "Remove bookmark" : "Save property"}
                      className="rounded-full bg-[var(--es-overlay-scrim)] p-1.5 hover:bg-[var(--es-overlay-scrim-hover)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isSaved ? "es-heart-pop text-[var(--es-coral)]" : "text-[var(--es-overlay-ink)]"
                        }`}
                        weight={isSaved ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold tabular-nums text-[var(--foreground)]">
                      {item.price}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                      ★ {item.rating}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProperty?.(item)}
                    className="block w-full text-left text-xs font-semibold truncate text-[var(--foreground)] hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {item.title}
                  </button>
                  <div className="flex items-center justify-between text-[11px] text-[var(--muted-foreground)] pt-1 border-t border-[var(--border)]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {item.area}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono tabular-nums shrink-0">
                      <span className="inline-flex items-center gap-0.5">
                        <Bed className="h-3 w-3" aria-hidden="true" />
                        {item.beds}
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        <Bathtub className="h-3 w-3" aria-hidden="true" />
                        {item.baths}
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
