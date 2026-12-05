"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Command,
  Lightning,
  List,
  MagnifyingGlass,
  Pause,
  Play,
  X,
} from "@phosphor-icons/react";

export interface EditorialSectionItem {
  id: string;
  label: string;
  count?: string;
}

export interface StreamTickerHeadline {
  id: string;
  timestamp: string;
  kicker: string;
  headline: string;
}

const DEFAULT_SECTIONS: EditorialSectionItem[] = [
  { id: "latest", label: "StoryStream", count: "24" },
  { id: "hardware", label: "Hardware" },
  { id: "compute", label: "AI & Compute" },
  { id: "reviews", label: "Reviews" },
  { id: "cms-desk", label: "CMS Desk" },
];

const DEFAULT_TICKER: StreamTickerHeadline[] = [
  {
    id: "tk-1",
    timestamp: "14:42 UTC",
    kicker: "BREAKING",
    headline: "Kestrel Silicon reveals 3nm neural co-processor with unified optical fabric",
  },
  {
    id: "tk-2",
    timestamp: "14:15 UTC",
    kicker: "HANDS-ON",
    headline: "Vesper Fold field camera puts modular thermal sensors in a pocket chassis",
  },
  {
    id: "tk-3",
    timestamp: "13:50 UTC",
    kicker: "POLICY",
    headline: "Open Grid Accord finalizes right-to-repair diagnostics across portable workstations",
  },
  {
    id: "tk-4",
    timestamp: "13:12 UTC",
    kicker: "CMS DESK",
    headline: "Northstar Press launches real-time schema branching for distributed newsrooms",
  },
];

/**
 * Broadsheet — Tech Editorial masthead and chronological StoryStream shell.
 * Features a 1px hairline masthead, accessible live-wire ticker with pause & offscreen
 * IntersectionObserver guard, category pills, Cmd/Ctrl+K trigger, and mobile dialog drawer.
 */
export function EditorialStreamShell({
  brand = "BROADSHEET",
  editionLabel = "VOL. 14 · TECH WIRE",
  sections = DEFAULT_SECTIONS,
  activeSectionId = "latest",
  tickerItems = DEFAULT_TICKER,
  onSelectSection,
  onSelectTicker,
  onOpenCommand,
  onSubscribe,
  children,
}: {
  brand?: string;
  editionLabel?: string;
  sections?: EditorialSectionItem[];
  activeSectionId?: string;
  tickerItems?: StreamTickerHeadline[];
  onSelectSection?: (id: string) => void;
  onSelectTicker?: (id: string) => void;
  onOpenCommand?: () => void;
  onSubscribe?: () => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalSection, setInternalSection] = useState(activeSectionId);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [tickerOffscreen, setTickerOffscreen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  const currentSection = onSelectSection ? activeSectionId : internalSection;
  const selectSection = onSelectSection ?? setInternalSection;

  function closeMobileDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const el = tickerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setTickerOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const repeatedTicker = [...tickerItems, ...tickerItems];

  return (
    <div className="bs-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-1.5 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.09em] focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      {/* Live StoryStream Wire Ticker */}
      {tickerItems.length > 0 && (
        <div
          ref={tickerRef}
          data-offscreen={tickerOffscreen ? "true" : "false"}
          className="border-b border-[var(--border)] bg-[var(--bs-ticker-bg)] text-[var(--foreground)]"
          aria-label="Live editorial wire ticker"
        >
          <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-1.5 sm:px-6">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--success-border)] bg-[var(--success-wash)] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--success)]">
              <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
              <span>LIVE WIRE</span>
            </span>

            <div className="min-w-0 flex-1 overflow-hidden">
              <div
                className="bs-ticker-track items-center gap-8"
                data-paused={tickerPaused ? "true" : "false"}
              >
                {repeatedTicker.map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectTicker?.(item.id)}
                    className="inline-flex shrink-0 items-center gap-2 text-left text-xs text-[var(--bs-ink-secondary)] hover:text-[var(--bs-link-hover)] cursor-pointer transition-colors"
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] tabular-nums text-[var(--muted-foreground)]">
                      {item.timestamp}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[var(--primary)]">
                      {item.kicker}
                    </span>
                    <span className="font-medium text-[var(--foreground)]">{item.headline}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTickerPaused((p) => !p)}
              aria-pressed={tickerPaused}
              aria-label={tickerPaused ? "Resume live wire ticker" : "Pause live wire ticker"}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
            >
              {tickerPaused ? (
                <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3" weight="fill" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* Sticky 1px Hairline Masthead Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bs-topbar-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle editorial navigation"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <List className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div className="min-w-0">
              <div className="bs-display truncate text-lg sm:text-xl font-bold tracking-[-0.04em] text-[var(--foreground)]">
                {brand}
              </div>
              <div className="hidden sm:block bs-mono-caps text-[9.5px] font-semibold text-[var(--muted-foreground)]">
                {editionLabel}
              </div>
            </div>
          </div>

          <nav
            className="hidden lg:flex items-center gap-1.5"
            aria-label="Broadsheet section navigation"
          >
            {sections.map((section) => {
              const isActive = currentSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => selectSection(section.id)}
                  className={`bs-category-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] cursor-pointer ${
                    isActive
                      ? "bs-pill-shift border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border-transparent bg-transparent text-[var(--muted-foreground)] hover:border-[var(--border)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span>{section.label}</span>
                  {section.count && (
                    <span className="tabular-nums opacity-80">{section.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open story command palette"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer transition-colors"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius-sm)] border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                <Command className="h-2.5 w-2.5" aria-hidden="true" />K
              </kbd>
            </button>

            {onSubscribe && (
              <button
                type="button"
                onClick={onSubscribe}
                className="bs-btn-primary hidden sm:inline-flex items-center px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.09em] cursor-pointer"
              >
                Subscribe
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Accessible Mobile Section Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile editorial navigation"
          className="lg:hidden border-b border-[var(--bs-border-strong)] bg-[var(--surface)] px-4 py-3 space-y-1.5"
        >
          {sections.map((section) => {
            const isActive = currentSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  selectSection(section.id);
                  closeMobileDrawer();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] border px-3.5 py-2.5 text-left font-mono text-xs font-semibold uppercase tracking-[0.09em] cursor-pointer ${
                  isActive
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:border-[var(--primary)]"
                }`}
              >
                <span>{section.label}</span>
                {section.count && <span className="tabular-nums">{section.count}</span>}
              </button>
            );
          })}
          {onSubscribe && (
            <button
              type="button"
              onClick={() => {
                onSubscribe();
                closeMobileDrawer();
              }}
              className="bs-btn-primary mt-2 flex w-full items-center justify-center px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.09em] cursor-pointer"
            >
              Subscribe to Broadsheet
            </button>
          )}
        </div>
      )}

      <main id="main-content" className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:py-8">
        {children}
      </main>
    </div>
  );
}
