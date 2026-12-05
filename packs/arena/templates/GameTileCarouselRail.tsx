"use client";

import { useMemo, useRef, useState } from "react";
import { CaretLeft, CaretRight, Heart, Lightning } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface ArenaGameTile {
  id: string;
  title: string;
  studio: string;
  genre: string;
  frameSpec: string;
  priceLabel: string;
  status: "Available" | "Pre-Order" | "Coming Soon";
  rating: number;
  coverSrc?: string;
  coverAlt?: string;
}

export interface GameTileCarouselRailProps {
  heading?: string;
  tiles: readonly ArenaGameTile[];
  genres?: readonly string[];
  showFrameBadges?: boolean;
  wishlistedIds?: readonly string[];
  onToggleWishlist?: (id: string) => void;
  onSelectTile?: (tile: ArenaGameTile) => void;
}

/**
 * Interactive horizontal game tile carousel with genre filter pills,
 * keyboard-accessible left/right paddles, and cyan hover-scale framing (.ar-tile).
 */
export function GameTileCarouselRail({
  heading = "Featured Console Lineup",
  tiles,
  genres = ["All", "Action RPG", "Racing", "Sci-Fi", "Tactical", "Strategy"],
  showFrameBadges = true,
  wishlistedIds = [],
  onToggleWishlist,
  onSelectTile,
}: GameTileCarouselRailProps) {
  const [selectedGenre, setSelectedGenre] = useState<string>(genres[0] ?? "All");
  const railRef = useRef<HTMLDivElement>(null);

  const visibleTiles = useMemo(() => {
    if (selectedGenre === "All") return tiles;
    return tiles.filter((tile) => tile.genre === selectedGenre);
  }, [tiles, selectedGenre]);

  function scrollRail(direction: "prev" | "next") {
    const node = railRef.current;
    if (!node) return;
    const step = Math.max(280, Math.round(node.clientWidth * 0.72));
    node.scrollBy({ left: direction === "next" ? step : -step, behavior: "smooth" });
  }

  return (
    <section aria-label={heading} className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="ar-display text-2xl font-medium tracking-tight text-[var(--foreground)]">
            {heading}
          </h2>
          <div role="tablist" aria-label="Filter game rail by genre" className="flex flex-wrap gap-2">
            {genres.map((genre) => {
              const isSelected = genre === selectedGenre;
              return (
                <button
                  key={genre}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGenre(genre)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-foreground)",
                          borderColor: "var(--accent)",
                        }
                      : undefined
                  }
                  className="ar-pill-shift rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--muted-foreground)] transition-colors hover:border-[var(--ring)] hover:text-[var(--foreground)]"
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollRail("prev")}
            aria-label="Scroll game lineup left"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--ring)]"
          >
            <CaretLeft size={16} weight="bold" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail("next")}
            aria-label="Scroll game lineup right"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--ring)]"
          >
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pt-1"
      >
        {visibleTiles.map((tile) => {
          const isSaved = wishlistedIds.includes(tile.id);
          return (
            <article
              key={tile.id}
              className="ar-tile flex w-64 shrink-0 snap-start flex-col justify-between overflow-hidden p-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge
                    tone={
                      tile.status === "Available"
                        ? "live"
                        : tile.status === "Pre-Order"
                          ? "preorder"
                          : "neutral"
                    }
                    label={tile.status}
                  />
                  {onToggleWishlist && (
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(tile.id)}
                      aria-label={isSaved ? `Remove ${tile.title} from wishlist` : `Save ${tile.title} to wishlist`}
                      aria-pressed={isSaved}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--ring)] hover:text-[var(--foreground)]"
                    >
                      <Heart
                        size={14}
                        weight={isSaved ? "fill" : "regular"}
                        style={isSaved ? { color: "var(--accent)" } : undefined}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                {tile.coverSrc && (
                  <div className="aspect-video w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
                    <img
                      src={tile.coverSrc}
                      alt={tile.coverAlt ?? `${tile.title} key art`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    {tile.studio} · {tile.genre}
                  </p>
                  <h3 className="ar-display mt-1 text-lg font-semibold leading-snug text-[var(--foreground)]">
                    {tile.title}
                  </h3>
                </div>

                {showFrameBadges && (
                  <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)]">
                    <Lightning size={12} weight="fill" aria-hidden="true" />
                    <span>{tile.frameSpec}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="ar-mono text-sm font-semibold text-[var(--foreground)]">
                  {tile.priceLabel}
                </span>
                {onSelectTile && (
                  <button
                    type="button"
                    onClick={() => onSelectTile(tile)}
                    className="rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                  >
                    Inspect
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
