"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle,
  Copy,
  Cube,
  DownloadSimple,
  Heart,
  MagnifyingGlass,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface ModelRepoEntry {
  id: string;
  slug: string;
  task: string;
  params: string;
  format: "Safetensors" | "GGUF" | "FP8";
  quantization: string;
  shaDigest: string;
  license: string;
  downloads: number;
  likes: number;
  updatedAgo: string;
  verified?: boolean;
  gated?: boolean;
}

export const DEFAULT_MODEL_REPOS: ModelRepoEntry[] = [
  {
    id: "kestrel-7b",
    slug: "northstar/kestrel-7b-instruct",
    task: "Text Generation",
    params: "7.2B",
    format: "GGUF",
    quantization: "Q4_K_M",
    shaDigest: "sha256:9f4a2e1",
    license: "Apache-2.0",
    downloads: 1428400,
    likes: 7180,
    updatedAgo: "2h ago",
    verified: true,
  },
  {
    id: "helios-14b",
    slug: "vesper/helios-14b-code",
    task: "Code Generation",
    params: "14.8B",
    format: "Safetensors",
    quantization: "FP8",
    shaDigest: "sha256:4c8b1d0",
    license: "MIT",
    downloads: 894200,
    likes: 4920,
    updatedAgo: "5h ago",
    verified: true,
  },
  {
    id: "cinder-embed",
    slug: "arbor/cinder-embed-v2",
    task: "Embeddings",
    params: "0.6B",
    format: "Safetensors",
    quantization: "BF16",
    shaDigest: "sha256:7e1d9a4",
    license: "Apache-2.0",
    downloads: 2140900,
    likes: 3410,
    updatedAgo: "1d ago",
    verified: true,
  },
  {
    id: "solstice-32b",
    slug: "boreal/solstice-32b-reasoner",
    task: "Text Generation",
    params: "32.4B",
    format: "FP8",
    quantization: "FP8",
    shaDigest: "sha256:3a6f0c8",
    license: "Open Weights",
    downloads: 462100,
    likes: 6140,
    updatedAgo: "3d ago",
    verified: true,
    gated: true,
  },
  {
    id: "alder-vision",
    slug: "northstar/alder-9b-vision",
    task: "Vision-Language",
    params: "9.1B",
    format: "GGUF",
    quantization: "Q8_0",
    shaDigest: "sha256:b52c7f3",
    license: "MIT",
    downloads: 318500,
    likes: 2295,
    updatedAgo: "4d ago",
    verified: true,
  },
];

type SortKey = "downloads" | "likes" | "slug";

function formatCompactCount(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return String(value);
}

export interface ModelCardTableProps {
  repos?: ModelRepoEntry[];
  activeSlug?: string;
  onSelectRepo?: (repo: ModelRepoEntry) => void;
  showDigests?: boolean;
  defaultQuantization?: string;
}

/**
 * Developer-dense open-weight ML model repository catalog with IBM Plex Mono slugs,
 * SHA-256 digests, live search/format filtering, interactive likes (mhTokenCounterTick),
 * and one-click CLI pull command copying with aria-live confirmation.
 */
export function ModelCardTable({
  repos = DEFAULT_MODEL_REPOS,
  activeSlug,
  onSelectRepo,
  showDigests = true,
  defaultQuantization,
}: ModelCardTableProps) {
  const [query, setQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState<"ALL" | ModelRepoEntry["format"]>("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("downloads");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const visibleRepos = repos
    .filter((repo) => {
      if (formatFilter !== "ALL" && repo.format !== formatFilter) return false;
      if (!normalizedQuery) return true;
      return `${repo.slug} ${repo.task} ${repo.shaDigest} ${repo.quantization} ${repo.license}`
        .toLowerCase()
        .includes(normalizedQuery);
    })
    .sort((a, b) => {
      if (sortBy === "slug") return a.slug.localeCompare(b.slug);
      if (sortBy === "likes") {
        const aLikes = a.likes + (likedIds[a.id] ? 1 : 0);
        const bLikes = b.likes + (likedIds[b.id] ? 1 : 0);
        return bLikes - aLikes;
      }
      return b.downloads - a.downloads;
    });

  const handleCopyPull = async (repo: ModelRepoEntry) => {
    const tag = (defaultQuantization || repo.quantization).toLowerCase();
    const cmd = `modelhub pull ${repo.slug}:${tag}`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(cmd);
      }
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopiedId(repo.id);
    setAnnouncement(`Copied command: ${cmd}`);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === repo.id ? null : prev));
    }, 1600);
  };

  const handleToggleLike = (repo: ModelRepoEntry) => {
    setLikedIds((prev) => {
      const next = !prev[repo.id];
      setAnnouncement(`${next ? "Liked" : "Removed like from"} ${repo.slug}`);
      return { ...prev, [repo.id]: next };
    });
  };

  return (
    <section aria-label="Open-weight model catalog" className="space-y-3">
      <div className="mh-card overflow-hidden">
        <div className="mh-surface-header flex flex-wrap items-center justify-between gap-2.5 px-4 py-3">
          <div className="relative min-w-[220px] flex-1">
            <MagnifyingGlass
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by org/repo, SHA digest, or license..."
              aria-label="Filter model repositories"
              className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] py-1.5 pl-8 pr-8 font-mono text-xs text-[var(--foreground)] shadow-[var(--mh-shadow-inset)] placeholder:text-[var(--mh-faint)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear repository filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-[var(--radius-xs)] p-0.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Weight format filter">
            {(["ALL", "Safetensors", "GGUF", "FP8"] as const).map((fmt) => {
              const active = formatFilter === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFormatFilter(fmt)}
                  className={`rounded-[var(--radius)] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                      : "border-[var(--border)] bg-[var(--card)] text-[var(--mh-ink-secondary)] hover:border-[var(--mh-border-strong)]"
                  }`}
                >
                  {fmt === "ALL" ? "All Formats" : fmt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="mh-repo-sort" className="sr-only">
              Sort repositories
            </label>
            <select
              id="mh-repo-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="downloads">Sort: Most Pulled</option>
              <option value="likes">Sort: Most Liked</option>
              <option value="slug">Sort: Repo Slug A–Z</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 font-mono text-[11px] text-[var(--muted-foreground)]">
          <span className="mh-mono">
            Showing {visibleRepos.length} of {repos.length} checkpoints
          </span>
          <span className="hidden sm:inline">Click a slug to inspect weights &amp; run inference</span>
        </div>

        {visibleRepos.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]">
              <Cube className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-semibold text-[var(--foreground)]">
              No checkpoints match active filters
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              Reset your search query or weight format selection to browse the full open-weight registry.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFormatFilter("ALL");
              }}
              className="mh-btn-secondary mt-4 px-3 py-1.5 text-xs"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[var(--border)]">
            {visibleRepos.map((repo) => {
              const liked = Boolean(likedIds[repo.id]);
              const displayLikes = repo.likes + (liked ? 1 : 0);
              const isSelected = activeSlug === repo.slug;
              const isCopied = copiedId === repo.id;
              const activeQuant = defaultQuantization || repo.quantization;

              return (
                <li
                  key={repo.id}
                  className={`mh-repo-row-enter flex flex-col gap-2.5 px-4 py-3 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                    isSelected ? "bg-[var(--accent-wash)]" : "hover:bg-[var(--mh-surface-hover)]"
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectRepo?.(repo)}
                        className="mh-mono truncate text-left text-[14.5px] font-semibold text-[var(--foreground)] underline-offset-2 hover:underline"
                      >
                        {repo.slug}
                      </button>

                      {repo.verified && (
                        <CheckCircle
                          className="h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                          weight="fill"
                          aria-label="Verified checksum"
                        />
                      )}

                      <StatusBadge tone="weights" label={`${repo.params} · ${activeQuant}`} />
                      <StatusBadge tone="neutral" label={repo.format} />
                      {repo.gated && <StatusBadge tone="gated" label="Gated" />}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--muted-foreground)]">
                      <span>{repo.task}</span>
                      <span aria-hidden="true">·</span>
                      <span>{repo.license}</span>
                      {showDigests && (
                        <>
                          <span aria-hidden="true">·</span>
                          <code className="mh-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[11px] text-[var(--mh-ink-secondary)]">
                            {repo.shaDigest}
                          </code>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="mh-mono text-[11px]">Updated {repo.updatedAgo}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <span
                      className="mh-mono inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]"
                      title="30-day pulls"
                    >
                      <DownloadSimple className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{formatCompactCount(repo.downloads)}</span>
                    </span>

                    <button
                      type="button"
                      aria-pressed={liked}
                      aria-label={`${liked ? "Unlike" : "Like"} ${repo.slug}`}
                      onClick={() => handleToggleLike(repo)}
                      className={`inline-flex h-7 items-center gap-1 rounded-[var(--radius)] border px-2 text-xs transition-colors ${
                        liked
                          ? "border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--mh-amber-ink)]"
                          : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--mh-border-strong)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <Heart
                        className="h-3.5 w-3.5"
                        weight={liked ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                      <span key={displayLikes} className="mh-mono mh-counter-tick text-[11.5px]">
                        {formatCompactCount(displayLikes)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyPull(repo)}
                      aria-label={`Copy CLI pull command for ${repo.slug}`}
                      className="mh-btn-secondary h-7 px-2.5 font-mono text-[11px]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--success)]" weight="bold" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy pull</span>
                          <Copy className="h-3 w-3 text-[var(--muted-foreground)]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </section>
  );
}
