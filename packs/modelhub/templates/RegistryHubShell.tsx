"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Cpu,
  Cube,
  Database,
  Funnel,
  List,
  MagnifyingGlass,
  Moon,
  Plus,
  Sun,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export type HubNavSection = "models" | "datasets" | "runtimes" | "docs" | "pricing";

export interface HubFilterGroup {
  id: string;
  label: string;
  options: { id: string; label: string; count?: string }[];
}

export const DEFAULT_HUB_FILTER_GROUPS: HubFilterGroup[] = [
  {
    id: "task",
    label: "Tasks",
    options: [
      { id: "text-generation", label: "Text Generation", count: "24.1k" },
      { id: "code", label: "Code Generation", count: "6.4k" },
      { id: "embeddings", label: "Embeddings", count: "4.9k" },
      { id: "vision", label: "Vision-Language", count: "3.2k" },
    ],
  },
  {
    id: "format",
    label: "Weight Format",
    options: [
      { id: "safetensors", label: "Safetensors", count: "31.8k" },
      { id: "gguf", label: "GGUF", count: "18.5k" },
      { id: "fp8", label: "FP8", count: "4.1k" },
      { id: "q4_k_m", label: "Q4_K_M", count: "14.2k" },
    ],
  },
  {
    id: "license",
    label: "License",
    options: [
      { id: "apache-2.0", label: "Apache-2.0", count: "19.4k" },
      { id: "mit", label: "MIT", count: "11.7k" },
      { id: "open-weights", label: "Open Weights", count: "8.9k" },
    ],
  },
];

export interface RegistryHubShellProps {
  children: ReactNode;
  activeSection?: HubNavSection;
  onSectionChange?: (section: HubNavSection) => void;
  filterGroups?: HubFilterGroup[];
  selectedFilters?: string[];
  onToggleFilter?: (filterId: string) => void;
  onClearFilters?: () => void;
  onOpenCommandPalette?: () => void;
  onNewModel?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  brandName?: string;
}

const NAV_ITEMS: { id: HubNavSection; label: string }[] = [
  { id: "models", label: "Models" },
  { id: "datasets", label: "Datasets" },
  { id: "runtimes", label: "Runtimes" },
  { id: "docs", label: "Docs" },
  { id: "pricing", label: "Pricing" },
];

/**
 * Modelhub primary AppShell featuring a 64px pure-white sticky registry bar,
 * sliding warm-amber tab rail, ⌘K search trigger, Light/Dark polarity toggle,
 * skip link, and a collapsible task/format filter rail (mobile drawer defaults closed).
 */
export function RegistryHubShell({
  children,
  activeSection = "models",
  onSectionChange,
  filterGroups = DEFAULT_HUB_FILTER_GROUPS,
  selectedFilters: controlledFilters,
  onToggleFilter,
  onClearFilters,
  onOpenCommandPalette,
  onNewModel,
  theme = "light",
  onToggleTheme,
  brandName = "Modelhub",
}: RegistryHubShellProps) {
  const [internalFilters, setInternalFilters] = useState<string[]>([]);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeFilters = controlledFilters ?? internalFilters;

  const handleToggleFilter = (id: string) => {
    if (onToggleFilter) {
      onToggleFilter(id);
      return;
    }
    setInternalFilters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleClearFilters = () => {
    if (onClearFilters) {
      onClearFilters();
      return;
    }
    setInternalFilters([]);
  };

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileDrawerOpen(false);
        mobileTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen]);

  const renderFilterRail = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
          <Funnel className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Filters</span>
        </span>
        {activeFilters.length > 0 && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="font-mono text-[11px] font-medium text-[var(--mh-amber-ink)] underline-offset-2 hover:underline"
          >
            Clear ({activeFilters.length})
          </button>
        )}
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {filterGroups.map((group) => (
          <fieldset key={group.id} className="space-y-2">
            <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              {group.label}
            </legend>
            <div className="flex flex-wrap gap-1.5">
              {group.options.map((option) => {
                const pressed = activeFilters.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => handleToggleFilter(option.id)}
                    className={`inline-flex min-h-[28px] items-center gap-1.5 rounded-[var(--radius)] border px-2.5 py-1 text-xs transition-colors ${
                      pressed
                        ? "border-[var(--accent-border)] bg-[var(--accent-wash)] font-semibold text-[var(--mh-amber-ink)]"
                        : "border-[var(--border)] bg-[var(--card)] text-[var(--mh-ink-secondary)] hover:border-[var(--mh-border-strong)] hover:bg-[var(--mh-surface-hover)]"
                    }`}
                  >
                    <span>{option.label}</span>
                    {option.count && (
                      <span className="mh-mono text-[10.5px] text-[var(--muted-foreground)]">
                        {option.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mh-root min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to catalog
      </a>

      <header className="sticky top-0 z-30 h-16 border-b border-[var(--border)] bg-[var(--mh-topbar-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open filter sidebar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--mh-surface-hover)] lg:hidden"
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setDesktopSidebarOpen((open) => !open)}
              aria-label={desktopSidebarOpen ? "Collapse filter sidebar" : "Expand filter sidebar"}
              aria-expanded={desktopSidebarOpen}
              className="hidden h-8 w-8 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--mh-surface-hover)] hover:text-[var(--foreground)] lg:inline-flex"
            >
              <Funnel className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <a
              href="#main-content"
              className="flex shrink-0 items-center gap-2 font-semibold tracking-[-0.02em] text-[var(--foreground)]"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius)] bg-[var(--accent)] text-[var(--accent-foreground)]">
                <Cube className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <span className="text-[15px]">{brandName}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden w-64 items-center justify-between gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-left text-xs text-[var(--muted-foreground)] shadow-[var(--mh-shadow-inset)] transition-colors hover:border-[var(--mh-border-strong)] md:flex xl:w-80"
            >
              <span className="flex items-center gap-2 truncate">
                <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Search models, datasets, or SHA...</span>
              </span>
              <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                ⌘K
              </kbd>
            </button>
          </div>

          <nav aria-label="Primary registry navigation" className="hidden h-full items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={active ? "true" : "false"}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSectionChange?.(item.id)}
                  className={`mh-tab inline-flex h-full items-center gap-1.5 px-3 text-[13.5px] ${
                    active
                      ? "font-semibold text-[var(--foreground)]"
                      : "font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.id === "models" && <Cube className="h-3.5 w-3.5" aria-hidden="true" />}
                  {item.id === "datasets" && <Database className="h-3.5 w-3.5" aria-hidden="true" />}
                  {item.id === "runtimes" && <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />}
                  {item.id === "docs" && <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />}
                  {item.id === "pricing" && <Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open registry search"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--mh-surface-hover)] hover:text-[var(--foreground)] md:hidden"
            >
              <MagnifyingGlass className="h-4 w-4" aria-hidden="true" />
            </button>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--mh-border-strong)] hover:text-[var(--foreground)]"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onNewModel}
              className="mh-btn-primary h-8 px-3.5 text-xs"
            >
              <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              <span>New Model</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {desktopSidebarOpen && (
          <aside
            aria-label="Catalog filters"
            className="hidden w-[260px] shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block"
          >
            <div className="sticky top-16 h-[calc(100vh-4rem)]">{renderFilterRail()}</div>
          </aside>
        )}

        <main id="main-content" className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter checkpoints"
          className="fixed inset-0 z-50 flex bg-[var(--backdrop)] backdrop-blur-xs lg:hidden"
          onClick={() => {
            setMobileDrawerOpen(false);
            mobileTriggerRef.current?.focus();
          }}
        >
          <div
            className="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-[var(--mh-shadow-palette)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <span className="text-sm font-semibold text-[var(--foreground)]">Filter Registry</span>
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
                aria-label="Close filter sidebar"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] text-[var(--muted-foreground)] hover:bg-[var(--mh-surface-hover)] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{renderFilterRail()}</div>
          </div>
        </div>
      )}
    </div>
  );
}
