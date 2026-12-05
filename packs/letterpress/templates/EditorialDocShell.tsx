"use client";

import { useState, type ReactNode } from "react";
import {
  Archive,
  BookOpen,
  Command,
  Feather,
  List,
  Notebook,
  SidebarSimple,
  X,
} from "@phosphor-icons/react";

export type StationeryStock = "cream" | "mint" | "lilac" | "peach" | "sky";

export interface EditorialNavItem {
  id: string;
  label: string;
  count?: number;
  kind?: "letter" | "checkin" | "archive";
}

export interface EditorialDocShellProps {
  studioName?: string;
  editionLabel?: string;
  navItems?: readonly EditorialNavItem[];
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  stock?: StationeryStock;
  onChangeStock?: (stock: StationeryStock) => void;
  measure?: "64ch" | "76ch";
  onOpenCommand?: () => void;
  headerActions?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV_ITEMS: readonly EditorialNavItem[] = [
  { id: "autumn-letter", label: "Autumn Product Letter", count: 4, kind: "letter" },
  { id: "weekly-checkins", label: "Studio Check-ins", count: 6, kind: "checkin" },
  { id: "handbook-notes", label: "Calm Writing Handbook", count: 3, kind: "letter" },
  { id: "archive-index", label: "Published Archive", count: 14, kind: "archive" },
];

const STOCK_OPTIONS: readonly { id: StationeryStock; label: string; tokenVar: string }[] = [
  { id: "cream", label: "Cream", tokenVar: "var(--lp-bg)" },
  { id: "mint", label: "Mint", tokenVar: "var(--lp-pastel-mint)" },
  { id: "lilac", label: "Lilac", tokenVar: "var(--lp-pastel-lilac)" },
  { id: "peach", label: "Peach", tokenVar: "var(--lp-pastel-peach)" },
  { id: "sky", label: "Sky", tokenVar: "var(--lp-pastel-sky)" },
];

const STOCK_BG_VAR: Record<StationeryStock, string> = {
  cream: "var(--lp-bg)",
  mint: "var(--lp-pastel-mint)",
  lilac: "var(--lp-pastel-lilac)",
  peach: "var(--lp-pastel-peach)",
  sky: "var(--lp-pastel-sky)",
};

function NavIcon({ kind }: { kind?: EditorialNavItem["kind"] }) {
  if (kind === "checkin") {
    return <Notebook className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
  }
  if (kind === "archive") {
    return <Archive className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
  }
  return <BookOpen className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
}

/**
 * Responsive Letterpress editorial document shell with collapsible stationery rail,
 * pastel paper stock switcher, reading-measure control, and Cmd/Ctrl+K trigger.
 */
export function EditorialDocShell({
  studioName = "Northstar Press",
  editionLabel = "ISSUE 042",
  navItems = DEFAULT_NAV_ITEMS,
  activeNavId = "autumn-letter",
  onSelectNav,
  stock = "cream",
  onChangeStock,
  measure = "64ch",
  onOpenCommand,
  headerActions,
  children,
}: EditorialDocShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeBg = STOCK_BG_VAR[stock];
  const measureClass = measure === "76ch" ? "max-w-[76ch]" : "max-w-[64ch]";

  return (
    <div
      className="lp-root min-h-[600px] rounded-[12px] border border-[var(--border)] transition-colors"
      style={{ backgroundColor: activeBg }}
    >
      <a
        href="#lp-shell-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-foreground)]"
      >
        Skip to document content
      </a>

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)]/90 px-4 py-3 backdrop-blur-xs">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open document navigation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] md:hidden cursor-pointer"
          >
            <List className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={sidebarOpen}
            className="hidden h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] md:inline-flex cursor-pointer"
          >
            <SidebarSimple className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[var(--foreground)] text-[var(--background)]">
            <Feather className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)]">
              {studioName}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] tabular-nums">
              {editionLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--input)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search letters</span>
              <kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                ⌘K
              </kbd>
            </button>
          )}
          {headerActions}
        </div>
      </header>

      <div className="relative flex min-h-[540px]">
        {sidebarOpen && (
          <aside
            aria-label="Editorial folders"
            className="hidden w-[240px] shrink-0 flex-col justify-between border-r border-[var(--border)] bg-[var(--card)]/75 p-4 md:flex"
          >
            <nav className="space-y-1">
              <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                Reading Room
              </p>
              {navItems.map((item) => {
                const isActive = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectNav?.(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--lp-surface-selected)] font-semibold text-[var(--accent)]"
                        : "text-[var(--foreground)] hover:bg-[var(--muted)]/60"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <NavIcon kind={item.kind} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.count === "number" && (
                      <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {onChangeStock && (
              <div className="border-t border-[var(--border)] pt-3.5">
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Paper Stock
                </p>
                <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Paper stock tint">
                  {STOCK_OPTIONS.map((opt) => {
                    const selected = stock === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChangeStock(opt.id)}
                        className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? "border-[var(--accent)] bg-[var(--lp-surface-selected)] text-[var(--foreground)]"
                            : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong,var(--input))]"
                          style={{ backgroundColor: opt.tokenVar }}
                          aria-hidden="true"
                        />
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        )}

        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-40 flex md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Document folders"
          >
            <div
              className="fixed inset-0 bg-[var(--lp-backdrop)]"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <div className="lp-drawer-slide relative z-10 flex w-[270px] max-w-[85vw] flex-col justify-between border-r border-[var(--border)] bg-[var(--card)] p-4">
              <div>
                <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Reading Room
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Close document navigation"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--foreground)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = item.id === activeNavId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectNav?.(item.id);
                          setMobileDrawerOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left text-sm cursor-pointer ${
                          isActive
                            ? "bg-[var(--lp-surface-selected)] font-semibold text-[var(--accent)]"
                            : "text-[var(--foreground)] hover:bg-[var(--muted)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <NavIcon kind={item.kind} />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {typeof item.count === "number" && (
                          <span className="font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>
        )}

        <main id="lp-shell-main" className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9">
          <div className={`mx-auto w-full ${measureClass}`}>{children}</div>
        </main>
      </div>
    </div>
  );
}
