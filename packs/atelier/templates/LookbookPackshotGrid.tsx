"use client";

import { useState } from "react";
import {
  Bag,
  Check,
  Copy,
  Heart,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";
import { ScrollReveal } from "./ScrollReveal";
import { StatusBadge, type AtelierBadgeTone } from "./StatusBadge";

export interface PackshotFinish {
  id: string;
  label: string;
  swatchVar: string;
}

export interface PackshotPiece {
  id: string;
  sku: string;
  title: string;
  category: "outerwear" | "leather" | "objects" | "archive";
  seasonLabel: string;
  price: number;
  editionStatus?: { tone: AtelierBadgeTone; label: string };
  finishes: PackshotFinish[];
  silhouetteKind: "coat" | "folio" | "lamp" | "dress" | "vessel" | "cape";
  imageSrc?: string;
  imageAlt?: string;
}

export const DEFAULT_PACKSHOT_PIECES: PackshotPiece[] = [
  {
    id: "mv-coat-01",
    sku: "MV-26-001",
    title: "Double-Faced Wool Overcoat",
    category: "outerwear",
    seasonLabel: "Capsule No. 09",
    price: 3450,
    editionStatus: { tone: "edition", label: "Edition 014/150" },
    finishes: [
      { id: "obsidian", label: "Obsidian Wool", swatchVar: "var(--at-swatch-obsidian)" },
      { id: "espresso", label: "Dark Espresso", swatchVar: "var(--at-swatch-espresso)" },
      { id: "chalk", label: "Chalk Felt", swatchVar: "var(--at-swatch-chalk)" },
    ],
    silhouetteKind: "coat",
    imageSrc: "/images/hero-coat.webp",
    imageAlt: "Double-Faced Wool Overcoat staged in pale travertine gallery light",
  },
  {
    id: "mv-folio-02",
    sku: "MV-26-014",
    title: "Sculpted Calfskin Folio",
    category: "leather",
    seasonLabel: "Atelier Leather",
    price: 1890,
    editionStatus: { tone: "available", label: "In Salon" },
    finishes: [
      { id: "obsidian", label: "Matte Black", swatchVar: "var(--at-swatch-obsidian)" },
      { id: "bronze", label: "Warm Bronze", swatchVar: "var(--at-swatch-bronze)" },
    ],
    silhouetteKind: "folio",
    imageSrc: "/media/atelier-packshot-folio.webp",
    imageAlt: "Structured matte-black box-calfskin folio with brushed bronze clasp",
  },
  {
    id: "ks-lamp-03",
    sku: "KS-26-042",
    title: "Brushed Bronze Table Lamp",
    category: "objects",
    seasonLabel: "Kestrel Objects",
    price: 2200,
    editionStatus: { tone: "edition", label: "Numbered" },
    finishes: [
      { id: "bronze", label: "Brushed Bronze", swatchVar: "var(--at-swatch-bronze)" },
      { id: "obsidian", label: "Anodized Black", swatchVar: "var(--at-swatch-obsidian)" },
    ],
    silhouetteKind: "lamp",
    imageSrc: "/media/atelier-packshot-lamp.webp",
    imageAlt: "Monolithic brushed bronze and travertine stone plinth table lamp",
  },
  {
    id: "mv-dress-04",
    sku: "MV-26-019",
    title: "Silk Habotai Column Dress",
    category: "outerwear",
    seasonLabel: "Evening Study",
    price: 2780,
    editionStatus: { tone: "available", label: "Available" },
    finishes: [
      { id: "obsidian", label: "Jet Silk", swatchVar: "var(--at-swatch-obsidian)" },
      { id: "slate", label: "Architectural Slate", swatchVar: "var(--at-swatch-slate)" },
    ],
    silhouetteKind: "dress",
    imageSrc: "/images/hero-coat.webp",
    imageAlt: "Tailored obsidian evening silhouette on warm limestone plinth",
  },
  {
    id: "hl-vessel-05",
    sku: "HL-26-008",
    title: "Monolith Travertine Vessel",
    category: "objects",
    seasonLabel: "Helios Studio",
    price: 940,
    editionStatus: { tone: "waitlist", label: "04 Remaining" },
    finishes: [
      { id: "chalk", label: "Raw Limestone", swatchVar: "var(--at-swatch-chalk)" },
      { id: "bronze", label: "Smoked Ochre", swatchVar: "var(--at-swatch-bronze)" },
    ],
    silhouetteKind: "vessel",
    imageSrc: "/media/atelier-packshot-lamp.webp",
    imageAlt: "Sculptural limestone and brushed bronze gallery object",
  },
  {
    id: "ar-cape-06",
    sku: "AR-26-031",
    title: "Architectural Cashmere Cape",
    category: "archive",
    seasonLabel: "Permanent Archive",
    price: 4100,
    editionStatus: { tone: "archive", label: "Archive Piece" },
    finishes: [
      { id: "espresso", label: "Deep Umber", swatchVar: "var(--at-swatch-espresso)" },
      { id: "obsidian", label: "Obsidian", swatchVar: "var(--at-swatch-obsidian)" },
    ],
    silhouetteKind: "cape",
    imageSrc: "/media/atelier-packshot-cape.webp",
    imageAlt: "Sculptural charcoal cashmere cape studio packshot on warm stone",
  },
];

const CATEGORIES: Array<{ id: "all" | PackshotPiece["category"]; label: string }> = [
  { id: "all", label: "All" },
  { id: "outerwear", label: "Outerwear" },
  { id: "leather", label: "Leather" },
  { id: "objects", label: "Objects" },
  { id: "archive", label: "Archive" },
];

function formatPrice(amount: number, currencySymbol: string): string {
  return `${currencySymbol}${amount.toLocaleString("en-US")}`;
}

function StudioPlinthFallback({
  sku,
  seasonLabel,
  accentVar,
}: {
  sku: string;
  seasonLabel: string;
  accentVar: string;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between border border-[var(--border)] bg-[var(--at-packshot)] p-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
        <span>{sku}</span>
        <span>4:5 PLATE</span>
      </div>
      <div className="my-auto flex flex-col items-center gap-3 text-center">
        <span
          className="h-10 w-10 border border-[var(--at-border-strong)]"
          style={{ backgroundColor: accentVar }}
          aria-hidden="true"
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
          {seasonLabel}
        </span>
      </div>
      <div className="h-px w-full bg-[var(--at-border-strong)]" aria-hidden="true" />
    </div>
  );
}

export interface LookbookPackshotGridProps {
  pieces?: PackshotPiece[];
  currencySymbol?: string;
  onAddToBag?: (piece: PackshotPiece, finishLabel: string) => void;
}

/**
 * Three-across warm stone (#f8f7f5 light / #141413 dark) 4:5 luxury packshot grid
 * with category hairline tabs, underline search, square 0px finish swatches,
 * packshot-subtle-zoom hover, wishlist toggles, clipboard link copy, and empty reset.
 */
export function LookbookPackshotGrid({
  pieces = DEFAULT_PACKSHOT_PIECES,
  currencySymbol = "$",
  onAddToBag,
}: LookbookPackshotGridProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | PackshotPiece["category"]>("all");
  const [query, setQuery] = useState("");
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, string>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = pieces.filter((piece) => {
    const matchesCategory = activeCategory === "all" || piece.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      `${piece.title} ${piece.sku} ${piece.seasonLabel} ${piece.category}`
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  function getActiveFinish(piece: PackshotPiece): PackshotFinish {
    const chosenId = selectedFinishes[piece.id];
    return piece.finishes.find((f) => f.id === chosenId) ?? piece.finishes[0];
  }

  function handleCopySku(piece: PackshotPiece) {
    const text = `${piece.sku} — ${piece.title}`;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(piece.id);
    setStatusMessage(`ARCHIVE REFERENCE COPIED — ${piece.sku}`);
    window.setTimeout(() => {
      setCopiedId((current) => (current === piece.id ? null : current));
    }, 1800);
  }

  function handleAdd(piece: PackshotPiece) {
    const finish = getActiveFinish(piece);
    onAddToBag?.(piece, finish.label);
    setStatusMessage(`ADDED TO BAG — ${piece.title.toUpperCase()} (${finish.label.toUpperCase()})`);
  }

  function resetFilters() {
    setActiveCategory("all");
    setQuery("");
    setStatusMessage("COLLECTION FILTERS RESET");
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
      {/* Utility Filter Strip */}
      <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap items-center gap-6" role="group" aria-label="Filter collection">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                data-active={isActive ? "true" : "false"}
                onClick={() => setActiveCategory(category.id)}
                className={`at-hairline-link min-h-[36px] rounded-none py-1 text-[11px] uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "font-semibold text-[var(--foreground)]"
                    : "font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
          <div className="relative flex items-center">
            <MagnifyingGlass
              className="pointer-events-none absolute left-0 h-3.5 w-3.5 text-[var(--muted-foreground)]"
              weight="light"
              aria-hidden="true"
            />
            <label htmlFor="at-catalog-search" className="sr-only">
              Search archive, SKU, or material
            </label>
            <input
              id="at-catalog-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH ARCHIVE OR SKU"
              className="at-input-underline w-full sm:w-64 py-2 pl-6 pr-6 text-[11px] uppercase tracking-[0.10em] placeholder:text-[var(--muted-foreground)]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-0 p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
              </button>
            )}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] at-tabular">
            {String(filtered.length).padStart(2, "0")} {filtered.length === 1 ? "Piece" : "Pieces"}
          </span>
        </div>
      </div>

      {/* Live Status Region */}
      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-center justify-between border border-[var(--border)] bg-[var(--at-packshot)] px-4 py-2.5"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--foreground)]">
            {statusMessage}
          </span>
          <button
            type="button"
            aria-label="Dismiss notice"
            onClick={() => setStatusMessage(null)}
            className="p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <X className="h-3 w-3" weight="light" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Packshot Grid or Empty Plinth */}
      {filtered.length === 0 ? (
        <div className="mx-auto my-16 max-w-md bg-[var(--at-packshot)] px-8 py-14 text-center">
          <h3 className="at-editorial-title text-2xl text-[var(--foreground)]">
            No silhouettes match your selection.
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
            Clear active search terms or return to the full seasonal gallery.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="at-btn-primary mt-6 inline-flex min-h-[44px] items-center justify-center px-6 text-[11px] font-medium uppercase tracking-[0.12em]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-[68px]">
          {filtered.map((piece, index) => {
            const activeFinish = getActiveFinish(piece);
            const isSaved = Boolean(savedIds[piece.id]);
            const isCopied = copiedId === piece.id;

            return (
              <ScrollReveal key={piece.id} delayMs={(index % 3) * 60}>
                <article className="flex flex-col">
                  {/* Borderless 4:5 Warm Stone Packshot Tile */}
                  <div className="at-packshot-tile aspect-[4/5] w-full">
                    <div
                      key={`${piece.id}-${activeFinish.id}`}
                      className="at-packshot-media at-lookbook-fade h-full w-full"
                      style={{ backgroundImage: "var(--at-packshot-wash-1)" }}
                    >
                      {piece.imageSrc ? (
                        <img
                          src={piece.imageSrc}
                          alt={piece.imageAlt ?? `${piece.title} in ${activeFinish.label}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <StudioPlinthFallback
                          sku={piece.sku}
                          seasonLabel={piece.seasonLabel}
                          accentVar={activeFinish.swatchVar}
                        />
                      )}
                    </div>

                    {/* Top Utility Controls */}
                    <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                      <div>
                        {piece.editionStatus && (
                          <StatusBadge
                            tone={piece.editionStatus.tone}
                            label={piece.editionStatus.label}
                          />
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label={`Copy archive code ${piece.sku}`}
                          onClick={() => handleCopySku(piece)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[var(--background)]/85 text-[var(--foreground)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          aria-label={isSaved ? `Remove ${piece.title} from shortlist` : `Save ${piece.title} to shortlist`}
                          aria-pressed={isSaved}
                          onClick={() =>
                            setSavedIds((prev) => ({ ...prev, [piece.id]: !prev[piece.id] }))
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[var(--background)]/85 text-[var(--foreground)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            weight={isSaved ? "fill" : "light"}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Centered Editorial Packshot Caption */}
                  <div className="mt-4 flex flex-col items-center text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--at-highlight-ink)]">
                      {piece.seasonLabel} · {piece.sku}
                    </span>

                    <h3 className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--foreground)]">
                      {piece.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[var(--foreground)] at-tabular">
                      {formatPrice(piece.price, currencySymbol)}
                    </p>

                    {/* Sharp 0px Square Finish Swatches */}
                    <div
                      className="mt-3 flex items-center justify-center gap-2"
                      role="group"
                      aria-label={`Select finish for ${piece.title}`}
                    >
                      {piece.finishes.map((finish) => {
                        const isSelected = finish.id === activeFinish.id;
                        return (
                          <button
                            key={finish.id}
                            type="button"
                            aria-label={finish.label}
                            aria-pressed={isSelected}
                            title={finish.label}
                            onClick={() =>
                              setSelectedFinishes((prev) => ({
                                ...prev,
                                [piece.id]: finish.id,
                              }))
                            }
                            className={`h-4 w-4 rounded-none p-[2px] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                              isSelected
                                ? "border border-[var(--at-underline)]"
                                : "border border-[var(--border)]"
                            }`}
                          >
                            <span
                              className="block h-full w-full rounded-none"
                              style={{ backgroundColor: finish.swatchVar }}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(piece)}
                      className="at-btn-outline mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-2 px-4 text-[11px] font-medium uppercase tracking-[0.12em]"
                    >
                      <Bag className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
