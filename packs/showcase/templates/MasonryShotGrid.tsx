"use client";

import type { ReactNode } from "react";
import { BookmarkSimple, Eye, Heart } from "@phosphor-icons/react";

export interface ShowcaseShotItem {
  id: string;
  title: string;
  author: string;
  authorInitials: string;
  tier?: "PRO" | "PRO+";
  category: string;
  likes: number;
  views: number;
  swatches: string[];
  aspect?: "4/3" | "4/5";
  imageSrc?: string;
  imageAlt?: string;
  renderArtwork?: () => ReactNode;
}

export interface MasonryShotGridProps {
  shots: ShowcaseShotItem[];
  columns?: 3 | 4;
  showPaletteDots?: boolean;
  likedIds: string[];
  savedIds: string[];
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
  onInspectShot: (shot: ShowcaseShotItem) => void;
}

/**
 * Configurable 3- or 4-column Showcase masonry wall with borderless 12px frames,
 * hover scrim actions, like heart bounce, and single-line attribution rows.
 */
export function MasonryShotGrid({
  shots,
  columns = 4,
  showPaletteDots = true,
  likedIds,
  savedIds,
  onToggleLike,
  onToggleSave,
  onInspectShot,
}: MasonryShotGridProps) {
  const gridColsClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid gap-6 ${gridColsClass}`}>
      {shots.map((shot, idx) => {
        const liked = likedIds.includes(shot.id);
        const saved = savedIds.includes(shot.id);
        const displayLikes = shot.likes + (liked ? 1 : 0);

        return (
          <article
            key={shot.id}
            style={{ animationDelay: `${Math.min(idx * 35, 210)}ms` }}
            className="sh-shot-lift group flex flex-col"
          >
            <div
              className={`relative overflow-hidden rounded-[var(--radius)] bg-[var(--muted)] ${
                shot.aspect === "4/5" ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}
            >
              <button
                type="button"
                onClick={() => onInspectShot(shot)}
                aria-label={`Inspect ${shot.title} by ${shot.author}`}
                className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
              >
                {shot.imageSrc ? (
                  <img
                    src={shot.imageSrc}
                    alt={shot.imageAlt ?? `${shot.title} artwork by ${shot.author}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : shot.renderArtwork ? (
                  shot.renderArtwork()
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[var(--surface)] p-4 text-sm font-semibold text-[var(--foreground)]">
                    {shot.title}
                  </div>
                )}
              </button>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-[var(--backdrop)] px-3.5 py-3 opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">
                <span className="truncate text-[13px] font-bold text-[var(--sh-code-foreground)]">
                  {shot.title}
                </span>
                <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${shot.title} from saved` : `Save ${shot.title}`}
                    onClick={() => onToggleSave(shot.id)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                      saved
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <BookmarkSimple size={15} weight={saved ? "fill" : "bold"} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-pressed={liked}
                    aria-label={liked ? `Unlike ${shot.title}` : `Like ${shot.title}`}
                    onClick={() => onToggleLike(shot.id)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                      liked
                        ? "sh-heart-bounce bg-[var(--accent)] text-[var(--accent-foreground)]"
                        : "bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <Heart size={15} weight={liked ? "fill" : "bold"} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="sh-mono inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[10px] font-bold text-[var(--foreground)] ring-1 ring-[var(--border)]"
                >
                  {shot.authorInitials}
                </span>
                <span className="truncate text-[13px] font-semibold text-[var(--foreground)]">
                  {shot.author}
                </span>
                {shot.tier && (
                  <span
                    className={`shrink-0 rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.06em] ${
                      shot.tier === "PRO+"
                        ? "bg-[var(--sh-plum-surface)] text-[var(--sh-code-foreground)]"
                        : "bg-[var(--muted)] text-[var(--sh-ink-secondary)]"
                    }`}
                  >
                    {shot.tier}
                  </span>
                )}
              </div>

              <div className="sh-mono flex shrink-0 items-center gap-3 text-[12px] text-[var(--muted-foreground)]">
                <button
                  type="button"
                  aria-pressed={liked}
                  onClick={() => onToggleLike(shot.id)}
                  className={`inline-flex items-center gap-1 transition-colors ${
                    liked ? "text-[var(--accent)]" : "hover:text-[var(--foreground)]"
                  }`}
                >
                  <Heart
                    size={13}
                    weight={liked ? "fill" : "regular"}
                    className={liked ? "sh-heart-bounce" : ""}
                    aria-hidden="true"
                  />
                  <span>{displayLikes.toLocaleString("en-US")}</span>
                </button>
                <span className="inline-flex items-center gap-1">
                  <Eye size={13} weight="regular" aria-hidden="true" />
                  <span>{shot.views.toLocaleString("en-US")}</span>
                </span>
              </div>
            </div>

            {showPaletteDots && shot.swatches.length > 0 && (
              <div
                aria-label={`${shot.title} color palette`}
                className="mt-2 flex items-center gap-1.5"
              >
                {shot.swatches.slice(0, 5).map((swatch) => (
                  <span
                    key={swatch}
                    title={swatch}
                    style={{ backgroundColor: swatch }}
                    className="h-3.5 w-3.5 rounded-full border border-[var(--border)]"
                  />
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
