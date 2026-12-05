"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookmarkSimple,
  Clock,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type AdvisoryStatus } from "./StatusBadge";

export interface InsightPublication {
  id: string;
  practice: string;
  title: string;
  abstract: string;
  leadPartner: string;
  publishedDate: string;
  readMinutes: number;
  citations: number;
  status: AdvisoryStatus;
  takeaways: string[];
  footnoteIndex?: string;
}

export interface InsightReportGridProps {
  publications: InsightPublication[];
  defaultPractice?: string;
  showFootnotes?: boolean;
  onInspectSector?: (practice: string) => void;
}

/**
 * Advisory zero-radius editorial research grid with instant search, practice filter,
 * bookmarking, empty-state reset, and formal slide-over abstract drawer.
 */
export function InsightReportGrid({
  publications,
  defaultPractice = "All Practices",
  showFootnotes = true,
  onInspectSector,
}: InsightReportGridProps) {
  const [query, setQuery] = useState("");
  const [practice, setPractice] = useState(defaultPractice);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activeReport, setActiveReport] = useState<InsightPublication | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setPractice(defaultPractice);
  }, [defaultPractice]);

  useEffect(() => {
    if (!activeReport) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveReport(null);
        lastTriggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReport]);

  const practices = [
    "All Practices",
    ...Array.from(new Set(publications.map((p) => p.practice))),
  ];

  const normalized = query.trim().toLowerCase();
  const filtered = publications.filter((item) => {
    const matchesPractice =
      practice === "All Practices" || item.practice === practice;
    if (!matchesPractice) return false;
    if (!normalized) return true;
    return (
      item.id.toLowerCase().includes(normalized) ||
      item.title.toLowerCase().includes(normalized) ||
      item.practice.toLowerCase().includes(normalized) ||
      item.leadPartner.toLowerCase().includes(normalized)
    );
  });

  function toggleSaved(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <section aria-label="Executive research archive" className="space-y-6">
      <div
        className="flex flex-col gap-3 border p-4 md:flex-row md:items-center md:justify-between"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="relative flex-1">
          <MagnifyingGlass
            size={15}
            weight="regular"
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by ID, publication title, or partner..."
            aria-label="Filter research publications"
            className="w-full rounded-none border py-2 pl-9 pr-3 text-sm"
            style={{
              backgroundColor: "var(--background)",
              borderColor: "var(--input)",
              color: "var(--foreground)",
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {practices.map((item) => {
            const active = practice === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setPractice(item)}
                className="rounded-none border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--primary)" : "var(--background)",
                  borderColor: active ? "var(--primary)" : "var(--border)",
                  color: active ? "var(--primary-foreground)" : "var(--foreground)",
                }}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="border p-8 text-center space-y-3"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
            No executive briefings match the current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setPractice("All Practices");
            }}
            className="av-btn-primary px-4 py-2 text-xs uppercase tracking-wider"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="av-card av-card-enter flex flex-col justify-between p-6"
                style={{ animationDelay: `${Math.min(idx * 45, 180)}ms` }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: "var(--primary)" }}
                    >
                      {item.practice}
                    </span>
                    <StatusBadge status={item.status} compact />
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="av-mono" style={{ color: "var(--muted-foreground)" }}>
                      {item.id}
                      {showFootnotes && item.footnoteIndex ? ` ${item.footnoteIndex}` : ""}
                    </span>
                    <span className="av-mono" style={{ color: "var(--muted-foreground)" }}>
                      {item.publishedDate}
                    </span>
                  </div>

                  <h3
                    className="av-display text-2xl font-normal leading-snug"
                    style={{ color: "var(--foreground)" }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed" style={{ color: "var(--av-ink-secondary)" }}>
                    {item.abstract}
                  </p>
                </div>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-center gap-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
                    <span className="inline-flex items-center gap-1 av-mono">
                      <Clock size={13} aria-hidden="true" />
                      {item.readMinutes}m
                    </span>
                    <span className="av-mono">
                      {item.citations.toLocaleString("en-US")} cites
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSaved(item.id)}
                      aria-label={isSaved ? `Remove ${item.title} from reading list` : `Save ${item.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-none border"
                      style={{
                        borderColor: isSaved ? "var(--primary)" : "var(--border)",
                        color: isSaved ? "var(--primary)" : "var(--muted-foreground)",
                      }}
                    >
                      <BookmarkSimple size={14} weight={isSaved ? "fill" : "regular"} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setActiveReport(item);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--primary)" }}
                    >
                      Abstract
                      <ArrowRight size={13} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeReport && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ backgroundColor: "var(--av-backdrop)" }}
          onClick={() => {
            setActiveReport(null);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="av-drawer-title"
            className="av-drawer-enter flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l p-6"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--av-shadow-drawer)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--border)" }}>
                <div className="space-y-1">
                  <div className="av-mono text-xs uppercase tracking-wider" style={{ color: "var(--primary)" }}>
                    {activeReport.practice} · {activeReport.id}
                  </div>
                  <h2 id="av-drawer-title" className="av-display text-3xl font-light" style={{ color: "var(--foreground)" }}>
                    {activeReport.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveReport(null);
                    lastTriggerRef.current?.focus();
                  }}
                  aria-label="Close abstract drawer"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border"
                  style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                >
                  <X size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <span>Lead Partner: {activeReport.leadPartner}</span>
                <span>·</span>
                <span className="av-mono">{activeReport.publishedDate}</span>
                <span>·</span>
                <span className="av-mono">{activeReport.citations.toLocaleString("en-US")} citations</span>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "var(--av-ink-secondary)" }}>
                {activeReport.abstract}
              </p>

              <div className="space-y-2.5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--foreground)" }}>
                  Boardroom Takeaways
                </h3>
                <ol className="space-y-2.5">
                  {activeReport.takeaways.map((point, index) => (
                    <li
                      key={point}
                      className="flex gap-3 border p-3 text-sm"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                        color: "var(--foreground)",
                      }}
                    >
                      <span className="av-mono text-xs font-semibold" style={{ color: "var(--primary)" }}>
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              <button
                type="button"
                onClick={() => toggleSaved(activeReport.id)}
                className="av-btn-outline px-4 py-2 text-xs uppercase tracking-wider"
              >
                {savedIds.includes(activeReport.id) ? "Saved in list" : "Save briefing"}
              </button>
              {onInspectSector && (
                <button
                  type="button"
                  onClick={() => {
                    onInspectSector(activeReport.practice);
                    setActiveReport(null);
                  }}
                  className="av-btn-primary px-4 py-2 text-xs uppercase tracking-wider"
                >
                  Open sector model
                  <ArrowRight size={13} weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
