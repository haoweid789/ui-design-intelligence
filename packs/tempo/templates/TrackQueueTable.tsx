"use client";

import { useState, type KeyboardEvent } from "react";
import {
  Heart,
  MagnifyingGlass,
  MusicNotes,
  Pause,
  Play,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type TempoBadgeTone } from "./StatusBadge";

export interface QueueTrackItem {
  id: string;
  title: string;
  artist: string;
  album: string;
  bpm: number;
  lufs: string;
  duration: string;
  stems: number;
  statusTone: TempoBadgeTone;
  statusLabel: string;
  tags: string[];
  coverToken: "--tm-cover-1" | "--tm-cover-2" | "--tm-cover-3" | "--tm-cover-4";
}

export const DEFAULT_QUEUE_TRACKS: QueueTrackItem[] = [
  {
    id: "tr-01",
    title: "Midnight Tape Loop",
    artist: "Vesper & Northstar",
    album: "Late Session IV",
    bpm: 118,
    lufs: "-14.0 LUFS",
    duration: "03:42",
    stems: 4,
    statusTone: "live",
    statusLabel: "Now Playing",
    tags: ["Lossless", "Stems"],
    coverToken: "--tm-cover-1",
  },
  {
    id: "tr-02",
    title: "Glass Harmonics (Dry Stem)",
    artist: "Kestrel Quartet",
    album: "Acoustic Studies",
    bpm: 96,
    lufs: "-13.6 LUFS",
    duration: "04:18",
    stems: 6,
    statusTone: "stem",
    statusLabel: "6 Stems",
    tags: ["Stems", "Lossless"],
    coverToken: "--tm-cover-2",
  },
  {
    id: "tr-03",
    title: "Substation Nocturne",
    artist: "Arbor Modular",
    album: "Analog Transit",
    bpm: 124,
    lufs: "-14.2 LUFS",
    duration: "05:04",
    stems: 8,
    statusTone: "lossless",
    statusLabel: "24-bit FLAC",
    tags: ["Lossless", "Mastering"],
    coverToken: "--tm-cover-3",
  },
  {
    id: "tr-04",
    title: "Solstice Field Recording",
    artist: "Helios Ensemble",
    album: "Open Air",
    bpm: 84,
    lufs: "-15.1 LUFS",
    duration: "03:15",
    stems: 3,
    statusTone: "mastering",
    statusLabel: "Rendering",
    tags: ["Mastering"],
    coverToken: "--tm-cover-4",
  },
  {
    id: "tr-05",
    title: "Warm Rhodes Sketch 09",
    artist: "Cinder Trio",
    album: "Tape Reels",
    bpm: 102,
    lufs: "-13.9 LUFS",
    duration: "02:56",
    stems: 5,
    statusTone: "stem",
    statusLabel: "5 Stems",
    tags: ["Stems", "Lossless"],
    coverToken: "--tm-cover-1",
  },
];

const FILTER_TABS = ["All", "Lossless", "Stems", "Mastering", "Favorites"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

export interface TrackQueueTableProps {
  tracks?: QueueTrackItem[];
  activeTrackId?: string;
  playing?: boolean;
  loading?: boolean;
  onSelectTrack?: (track: QueueTrackItem) => void;
  className?: string;
}

/**
 * Interactive Tempo Audio Studio track and stem queue featuring live search,
 * category filter pills, ArrowUp/ArrowDown/Enter keyboard row navigation,
 * animated equalizer indicator on the active playing track, and favorite toggles.
 */
export function TrackQueueTable({
  tracks = DEFAULT_QUEUE_TRACKS,
  activeTrackId = "tr-01",
  playing = true,
  loading = false,
  onSelectTrack,
  className = "",
}: TrackQueueTableProps) {
  const [query, setQuery] = useState("");
  const [filterTab, setFilterTab] = useState<FilterTab>("All");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({ "tr-01": true, "tr-03": true });
  const [selectedId, setSelectedId] = useState(activeTrackId);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const currentTrackId = onSelectTrack ? activeTrackId : selectedId;

  const filtered = tracks.filter((track) => {
    const matchesTab =
      filterTab === "All" ||
      (filterTab === "Favorites" ? Boolean(favorites[track.id]) : track.tags.includes(filterTab));
    if (!matchesTab) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${track.title} ${track.artist} ${track.album} ${track.statusLabel}`
      .toLowerCase()
      .includes(q);
  });

  const safeFocusedIndex = Math.min(focusedIndex, Math.max(0, filtered.length - 1));

  function activateTrack(track: QueueTrackItem) {
    if (onSelectTrack) {
      onSelectTrack(track);
    } else {
      setSelectedId(track.id);
    }
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleListKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((idx) => Math.min(filtered.length - 1, idx + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((idx) => Math.max(0, idx - 1));
    } else if (e.key === "Enter" && filtered[safeFocusedIndex]) {
      e.preventDefault();
      activateTrack(filtered[safeFocusedIndex]);
    }
  }

  function resetFilters() {
    setQuery("");
    setFilterTab("All");
    setFocusedIndex(0);
  }

  return (
    <section
      aria-label="Session track queue"
      className={`tm-deck p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setFocusedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && query) {
                e.stopPropagation();
                setQuery("");
              }
            }}
            aria-label="Filter tracks by title, artist, or album"
            placeholder="Filter by track, artist, or stem..."
            className="w-full rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--muted)] py-2 pl-9 pr-9 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear track filter"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter queue by tag">
          {FILTER_TABS.map((tab) => {
            const active = filterTab === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilterTab(tab);
                  setFocusedIndex(0);
                }}
                className={`rounded-[var(--radius-pill)] px-3 py-1.5 text-[11.5px] transition-colors ${
                  active
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-bold"
                    : "border border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] font-medium"
                }`}
              >
                {tab}
              </button>
            );
          })}
          <span className="ml-1 tm-mono text-[11px] text-[var(--muted-foreground)]">
            {filtered.length}/{tracks.length}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="mt-4 space-y-2" aria-busy="true" aria-label="Loading track queue">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center gap-3 rounded-[var(--radius-btn)] border border-[var(--border)] p-2.5"
            >
              <div className="tm-skeleton h-10 w-10 shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="tm-skeleton h-3.5 w-44" />
                <div className="tm-skeleton h-3 w-28" />
              </div>
              <div className="tm-skeleton h-3.5 w-14" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-[var(--border)] px-4 py-10 text-center">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]">
            <MusicNotes className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-semibold text-[var(--foreground)]">
            No tracks match your filter
          </p>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Try another artist, BPM range, or clear active stem filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="tm-pill-btn mt-4 px-4 py-2 text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          role="listbox"
          tabIndex={0}
          aria-label="Audio tracks"
          onKeyDown={handleListKeyDown}
          className="mt-4 overflow-x-auto focus:outline-none"
        >
          <div className="min-w-[560px]">
            <div className="grid grid-cols-[36px_minmax(0,2fr)_110px_76px_96px_64px_36px] items-center gap-2 border-b border-[var(--border)] px-2.5 pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              <span>#</span>
              <span>Track / Album</span>
              <span>Channel</span>
              <span className="text-right">BPM</span>
              <span className="text-right">Loudness</span>
              <span className="text-right">Time</span>
              <span className="sr-only">Favorite</span>
            </div>

            <div className="mt-1.5 space-y-0.5">
              {filtered.map((track, idx) => {
                const isActive = track.id === currentTrackId;
                const isFocused = idx === safeFocusedIndex;
                const isLiked = Boolean(favorites[track.id]);

                return (
                  <div
                    key={track.id}
                    role="option"
                    aria-selected={isActive}
                    onClick={() => {
                      setFocusedIndex(idx);
                      activateTrack(track);
                    }}
                    className={`tm-queue-row grid grid-cols-[36px_minmax(0,2fr)_110px_76px_96px_64px_36px] items-center gap-2 px-2.5 py-2 ${
                      isActive
                        ? "bg-[var(--highlight)] text-[var(--foreground)]"
                        : isFocused
                          ? "bg-[var(--tm-surface-hover)] text-[var(--foreground)]"
                          : "text-[var(--foreground)]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-label={isActive && playing ? `Pause ${track.title}` : `Play ${track.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        activateTrack(track);
                      }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:text-[var(--primary)]"
                    >
                      {isActive && playing ? (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-3.5 items-end gap-[2px]"
                        >
                          <span
                            className="tm-eq-bar w-[2.5px] h-full rounded-full bg-[var(--primary)]"
                            style={{ animationDelay: "0ms" }}
                          />
                          <span
                            className="tm-eq-bar w-[2.5px] h-full rounded-full bg-[var(--primary)]"
                            style={{ animationDelay: "180ms" }}
                          />
                          <span
                            className="tm-eq-bar w-[2.5px] h-full rounded-full bg-[var(--primary)]"
                            style={{ animationDelay: "340ms" }}
                          />
                        </span>
                      ) : isActive ? (
                        <Pause className="h-3.5 w-3.5 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                      )}
                    </button>

                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        style={{ backgroundImage: `var(${track.coverToken})` }}
                        className="h-9 w-9 shrink-0 rounded-[var(--radius-btn)] border border-[var(--border)]"
                      />
                      <div className="min-w-0">
                        <div
                          className={`truncate text-xs font-semibold ${
                            isActive ? "text-[var(--primary)]" : "text-[var(--foreground)]"
                          }`}
                        >
                          {track.title}
                        </div>
                        <div className="truncate text-[11.5px] text-[var(--muted-foreground)]">
                          {track.artist} · {track.album}
                        </div>
                      </div>
                    </div>

                    <div>
                      <StatusBadge tone={track.statusTone} label={track.statusLabel} />
                    </div>

                    <span className="tm-mono text-right text-[11.5px] text-[var(--muted-foreground)]">
                      {track.bpm}
                    </span>

                    <span className="tm-mono text-right text-[11.5px] text-[var(--muted-foreground)]">
                      {track.lufs}
                    </span>

                    <span className="tm-mono text-right text-[11.5px] text-[var(--muted-foreground)]">
                      {track.duration}
                    </span>

                    <button
                      type="button"
                      aria-label={isLiked ? `Remove ${track.title} from favorites` : `Save ${track.title} to favorites`}
                      aria-pressed={isLiked}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(track.id);
                      }}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                        isLiked
                          ? "text-[var(--favorite)]"
                          : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <Heart
                        className="h-3.5 w-3.5"
                        weight={isLiked ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
