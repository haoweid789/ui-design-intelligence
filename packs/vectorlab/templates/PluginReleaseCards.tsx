"use client";

import { useMemo, useState } from "react";
import { ArrowRight, MagnifyingGlass, Package, X } from "@phosphor-icons/react";
import { StatusBadge, type StatusTone } from "./StatusBadge";
import { Sparkline } from "./Sparkline";

export type ReleaseChannel = "all" | "stable" | "beta" | "plugin";

export interface PluginReleaseItem {
  id: string;
  version: string;
  title: string;
  channel: Exclude<ReleaseChannel, "all">;
  date: string;
  installs: number;
  summary: string;
  trend: number[];
}

export interface PluginReleaseCardsProps {
  items: PluginReleaseItem[];
  defaultChannel?: ReleaseChannel;
  onSelectRelease?: (item: PluginReleaseItem) => void;
}

const CHANNEL_TONE: Record<Exclude<ReleaseChannel, "all">, StatusTone> = {
  stable: "verified",
  beta: "amber",
  plugin: "info",
};

const CHANNEL_LABEL: Record<ReleaseChannel, string> = {
  all: "All Channels",
  stable: "Stable",
  beta: "Beta",
  plugin: "Plugin SDK",
};

/**
 * Searchable Vectorlab plugin & build release feed with channel filter,
 * semantic status badges, adoption sparklines, and actionable empty state.
 */
export function PluginReleaseCards({
  items,
  defaultChannel = "all",
  onSelectRelease,
}: PluginReleaseCardsProps) {
  const [query, setQuery] = useState("");
  const [channel, setChannel] = useState<ReleaseChannel>(defaultChannel);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (channel !== "all" && item.channel !== channel) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.version.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [items, query, channel]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlass
            size={15}
            weight="regular"
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search releases, plugins, or IDs..."
            aria-label="Search releases and plugins"
            className="h-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--vl-field)] pl-9 pr-9 text-[13.5px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--vl-border-strong)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <X size={13} weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by release channel">
          {(["all", "stable", "beta", "plugin"] as const).map((ch) => {
            const active = ch === channel;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => setChannel(ch)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {CHANNEL_LABEL[ch]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[12.5px] text-[var(--muted-foreground)]">
        <span className="vl-mono">
          Showing {filtered.length} of {items.length} releases
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="vl-floating-card flex flex-col items-center justify-center gap-3 p-10 text-center">
          <Package size={24} weight="regular" aria-hidden="true" className="text-[var(--muted-foreground)]" />
          <div className="space-y-1">
            <h3 className="text-[15px] font-semibold text-[var(--foreground)]">
              No releases match your filter.
            </h3>
            <p className="text-[13.5px] text-[var(--muted-foreground)]">
              Try another keyword or clear the active channel filter.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setChannel("all");
            }}
            className="vl-gloss-pill mt-1 inline-flex h-9 items-center px-4 text-[13px] font-semibold cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="vl-floating-card flex flex-col justify-between gap-4 p-5 transition-transform hover:-translate-y-0.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="vl-mono text-[12px] font-semibold text-[var(--muted-foreground)]">
                      {item.id}
                    </span>
                    <StatusBadge
                      label={CHANNEL_LABEL[item.channel]}
                      tone={CHANNEL_TONE[item.channel]}
                    />
                  </div>
                  <span className="vl-mono text-[12px] text-[var(--muted-foreground)]">
                    {item.date}
                  </span>
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--foreground)]">
                    {item.title}{" "}
                    <span className="vl-mono text-[13px] font-medium text-[var(--muted-foreground)]">
                      {item.version}
                    </span>
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--vl-ink-soft)]">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-end justify-between gap-4 border-t border-[var(--border)] pt-3.5">
                <div className="w-28">
                  <Sparkline
                    data={item.trend}
                    label={`${item.title} weekly installs`}
                    height={30}
                  />
                  <p className="vl-mono mt-1 text-[11.5px] text-[var(--muted-foreground)]">
                    {item.installs.toLocaleString("en-US")} installs
                  </p>
                </div>

                {onSelectRelease && (
                  <button
                    type="button"
                    onClick={() => onSelectRelease(item)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--vl-bg-soft)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--foreground)] hover:border-[var(--vl-border-strong)] hover:bg-[var(--vl-surface-muted)] transition-colors cursor-pointer"
                  >
                    Release notes
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
