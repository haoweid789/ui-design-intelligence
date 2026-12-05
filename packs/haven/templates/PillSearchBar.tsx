"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  MagnifyingGlass,
  MapPin,
  Minus,
  Plus,
  Users,
  X,
} from "@phosphor-icons/react";

export interface PillSearchQuery {
  destination: string;
  datePreset: string;
  nights: number;
  guests: number;
}

export interface PillSearchBarProps {
  defaultDestination?: string;
  defaultDatePreset?: string;
  defaultNights?: number;
  defaultGuests?: number;
  suggestions?: string[];
  onSearch?: (query: PillSearchQuery) => void;
}

const DEFAULT_SUGGESTIONS = [
  "Northstar Coast",
  "Arbor Ridge",
  "Vesper Cliffs",
  "Kestrel Valley",
  "Helios Cove",
];

const DATE_PRESETS: { label: string; nights: number }[] = [
  { label: "May 14–16", nights: 2 },
  { label: "Jun 6–10", nights: 4 },
  { label: "Jul 12–19", nights: 7 },
  { label: "Flexible weekend", nights: 3 },
];

type ActiveSegment = "where" | "when" | "who" | null;

/**
 * Signature Haven rounded-full pill search bar segmented by hairline dividers into
 * Where / When / Who controls, terminated by an expanding coral-rose search orb.
 */
export function PillSearchBar({
  defaultDestination = "",
  defaultDatePreset = "May 14–16",
  defaultNights = 2,
  defaultGuests = 2,
  suggestions = DEFAULT_SUGGESTIONS,
  onSearch,
}: PillSearchBarProps) {
  const [destination, setDestination] = useState(defaultDestination);
  const [datePreset, setDatePreset] = useState(defaultDatePreset);
  const [nights, setNights] = useState(defaultNights);
  const [guests, setGuests] = useState(defaultGuests);
  const [activeSegment, setActiveSegment] = useState<ActiveSegment>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeSegment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setActiveSegment(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setActiveSegment(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [activeSegment]);

  function submitSearch() {
    setActiveSegment(null);
    onSearch?.({
      destination: destination.trim(),
      datePreset,
      nights,
      guests,
    });
  }

  const filteredSuggestions = suggestions.filter((place) =>
    place.toLowerCase().includes(destination.trim().toLowerCase()),
  );

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-3xl">
      <div
        role="search"
        aria-label="Search hospitality stays"
        className="hv-search-pill flex flex-col sm:flex-row sm:items-center gap-1 p-1.5 sm:p-2"
      >
        {/* Where segment */}
        <div
          className={`flex flex-1 flex-col rounded-full px-4 py-1.5 transition-colors ${
            activeSegment === "where"
              ? "bg-[var(--surface)]"
              : "hover:bg-[var(--surface)]"
          }`}
        >
          <label
            htmlFor="hv-search-where"
            className="text-[11px] font-semibold text-[var(--foreground)]"
          >
            Where
          </label>
          <div className="flex items-center gap-1.5">
            <input
              id="hv-search-where"
              type="text"
              value={destination}
              onFocus={() => setActiveSegment("where")}
              onChange={(e) => {
                setDestination(e.target.value);
                setActiveSegment("where");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitSearch();
                }
              }}
              placeholder="Search coastal or mountain stays"
              className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none truncate"
            />
            {destination && (
              <button
                type="button"
                aria-label="Clear destination"
                onClick={() => setDestination("")}
                className="rounded-full p-0.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:block h-7 w-px shrink-0 bg-[var(--border)]"
        />

        {/* When segment */}
        <button
          type="button"
          onClick={() =>
            setActiveSegment((prev) => (prev === "when" ? null : "when"))
          }
          aria-expanded={activeSegment === "when"}
          className={`flex flex-col rounded-full px-4 py-1.5 text-left transition-colors sm:min-w-[152px] ${
            activeSegment === "when"
              ? "bg-[var(--surface)]"
              : "hover:bg-[var(--surface)]"
          }`}
        >
          <span className="text-[11px] font-semibold text-[var(--foreground)]">
            When
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)] truncate">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {datePreset} · {nights}n
            </span>
          </span>
        </button>

        <span
          aria-hidden="true"
          className="hidden sm:block h-7 w-px shrink-0 bg-[var(--border)]"
        />

        {/* Who segment */}
        <button
          type="button"
          onClick={() =>
            setActiveSegment((prev) => (prev === "who" ? null : "who"))
          }
          aria-expanded={activeSegment === "who"}
          className={`flex flex-col rounded-full px-4 py-1.5 text-left transition-colors sm:min-w-[132px] ${
            activeSegment === "who"
              ? "bg-[var(--surface)]"
              : "hover:bg-[var(--surface)]"
          }`}
        >
          <span className="text-[11px] font-semibold text-[var(--foreground)]">
            Who
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {guests} {guests === 1 ? "guest" : "guests"}
            </span>
          </span>
        </button>

        {/* Coral-Rose Search Orb */}
        <button
          type="button"
          onClick={submitSearch}
          aria-label="Search stays"
          className="hv-btn-primary inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold"
        >
          <MagnifyingGlass className="h-4 w-4" weight="bold" aria-hidden="true" />
          <span className={activeSegment ? "inline" : "sm:hidden lg:inline"}>
            Search
          </span>
        </button>
      </div>

      {/* Where suggestions popover */}
      {activeSegment === "where" && (
        <div
          role="dialog"
          aria-label="Suggested destinations"
          className="hv-sheet-glide absolute left-0 top-full z-40 mt-2 w-full sm:w-80 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] p-2 text-[var(--popover-foreground)] shadow-[var(--hv-shadow-float)]"
        >
          <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Popular destinations
          </p>
          <div className="space-y-0.5">
            {filteredSuggestions.length === 0 ? (
              <p className="px-3 py-2 text-xs text-[var(--muted-foreground)]">
                Press Enter to search &ldquo;{destination}&rdquo;
              </p>
            ) : (
              filteredSuggestions.map((place) => (
                <button
                  key={place}
                  type="button"
                  onClick={() => {
                    setDestination(place);
                    setActiveSegment("when");
                  }}
                  className="flex w-full items-center gap-2.5 rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--foreground)]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{place}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* When presets popover */}
      {activeSegment === "when" && (
        <div
          role="dialog"
          aria-label="Choose stay dates"
          className="hv-sheet-glide absolute left-0 sm:left-1/2 sm:-translate-x-1/2 top-full z-40 mt-2 w-full sm:w-72 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] p-3 text-[var(--popover-foreground)] shadow-[var(--hv-shadow-float)]"
        >
          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Stay length presets
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {DATE_PRESETS.map((preset) => {
              const selected =
                preset.label === datePreset && preset.nights === nights;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setDatePreset(preset.label);
                    setNights(preset.nights);
                    setActiveSegment("who");
                  }}
                  className={`rounded-[var(--radius-btn)] border px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? "border-[var(--highlight)] bg-[var(--highlight)] text-[var(--highlight-foreground)] font-semibold"
                      : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="block truncate">{preset.label}</span>
                  <span className="block font-mono text-[10px] tabular-nums opacity-80">
                    {preset.nights} nights
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Who guest stepper popover */}
      {activeSegment === "who" && (
        <div
          role="dialog"
          aria-label="Select guest count"
          className="hv-sheet-glide absolute right-0 top-full z-40 mt-2 w-full sm:w-72 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] p-4 text-[var(--popover-foreground)] shadow-[var(--hv-shadow-float)]"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--foreground)]">
                Guests
              </p>
              <p className="text-xs text-[var(--muted-foreground)]">
                Adults and children staying
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Decrease guests"
                disabled={guests <= 1}
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)] disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="w-6 text-center font-mono text-sm font-semibold tabular-nums text-[var(--foreground)]">
                {guests}
              </span>
              <button
                type="button"
                aria-label="Increase guests"
                disabled={guests >= 12}
                onClick={() => setGuests((g) => Math.min(12, g + 1))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)] disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
