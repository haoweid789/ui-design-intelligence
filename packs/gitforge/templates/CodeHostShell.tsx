"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CaretDown,
  Code,
  FileCode,
  Folder,
  GearSix,
  GitBranch,
  GitCommit,
  GitPullRequest,
  List,
  Lock,
  MagnifyingGlass,
  Moon,
  Play,
  Plus,
  ShieldCheck,
  Sun,
  X,
} from "@phosphor-icons/react";

export type CodeHostTabId = "code" | "pulls" | "pipelines" | "security" | "settings";

export interface RepoFileEntry {
  path: string;
  kind: "dir" | "file";
  lastCommit: string;
}

const DEFAULT_BRANCHES = [
  "main",
  "feat/zero-downtime-migrations",
  "release/v2.4",
] as const;

const DEFAULT_FILES: RepoFileEntry[] = [
  { path: "migrations/", kind: "dir", lastCommit: "9f4a2e1" },
  { path: "pkg/pool/", kind: "dir", lastCommit: "3c8b10d" },
  { path: "pkg/pool/drain.go", kind: "file", lastCommit: "9f4a2e1" },
  { path: "migrations/0042_ledger_lock.sql", kind: "file", lastCommit: "9f4a2e1" },
  { path: ".gitforge/pipeline.yml", kind: "file", lastCommit: "7b2e04a" },
];

const REPO_TABS: ReadonlyArray<{
  id: CodeHostTabId;
  label: string;
  count?: number;
  icon: typeof Code;
}> = [
  { id: "code", label: "Code", icon: Code },
  { id: "pulls", label: "Pull Requests", count: 12, icon: GitPullRequest },
  { id: "pipelines", label: "Pipelines", icon: Play },
  { id: "security", label: "Security", count: 0, icon: ShieldCheck },
  { id: "settings", label: "Settings", icon: GearSix },
];

export interface CodeHostShellProps {
  org?: string;
  repo?: string;
  visibility?: "Public" | "Private";
  activeTab?: CodeHostTabId;
  onTabChange?: (tab: CodeHostTabId) => void;
  branches?: readonly string[];
  files?: RepoFileEntry[];
  selectedFile?: string;
  onSelectFile?: (path: string) => void;
  onOpenCommandPalette?: () => void;
  onNewPullRequest?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
}

/**
 * Gitforge — Code Platform repository shell with skip link, sticky topbar,
 * ⌘K search trigger, horizontal tab rail, branch selector, and collapsible
 * file explorer (mobile slide-over dialog with Escape focus restoration).
 */
export function CodeHostShell({
  org = "northstar",
  repo = "kestrel-engine",
  visibility = "Private",
  activeTab: controlledTab,
  onTabChange,
  branches = DEFAULT_BRANCHES,
  files = DEFAULT_FILES,
  selectedFile: controlledFile,
  onSelectFile,
  onOpenCommandPalette,
  onNewPullRequest,
  theme = "light",
  onToggleTheme,
  children,
}: CodeHostShellProps) {
  const [internalTab, setInternalTab] = useState<CodeHostTabId>("pulls");
  const [branch, setBranch] = useState<string>(branches[1] ?? branches[0] ?? "main");
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [internalFile, setInternalFile] = useState<string>("pkg/pool/drain.go");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const activeTab = controlledTab ?? internalTab;
  const activeFile = controlledFile ?? internalFile;

  const handleTabSelect = (tab: CodeHostTabId) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const handleFileSelect = (path: string) => {
    setInternalFile(path);
    onSelectFile?.(path);
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen && !branchMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (branchMenuOpen) {
          setBranchMenuOpen(false);
        } else if (mobileOpen) {
          setMobileOpen(false);
          toggleBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, branchMenuOpen]);

  const explorerBody = (
    <div className="flex h-full flex-col">
      <div className="relative border-b border-[var(--border)] p-3">
        <button
          type="button"
          onClick={() => setBranchMenuOpen((prev) => !prev)}
          aria-expanded={branchMenuOpen}
          aria-haspopup="listbox"
          className="gf-btn-secondary w-full justify-between px-2.5 py-1.5 text-xs"
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--gf-link)]" weight="bold" aria-hidden="true" />
            <span className="gf-mono truncate">{branch}</span>
          </span>
          <CaretDown className="h-3 w-3 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
        </button>

        {branchMenuOpen && (
          <div
            role="listbox"
            aria-label="Select repository branch"
            className="gf-panel-fade absolute inset-x-3 top-12 z-20 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] p-1 shadow-[var(--gf-shadow-elevated)]"
          >
            {branches.map((item) => {
              const selected = item === branch;
              return (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setBranch(item);
                    setBranchMenuOpen(false);
                  }}
                  className={`gf-mono flex w-full items-center justify-between rounded-[var(--radius-xs)] px-2.5 py-1.5 text-left text-xs transition-colors ${
                    selected
                      ? "bg-[var(--accent-wash)] font-semibold text-[var(--gf-link)]"
                      : "text-[var(--foreground)] hover:bg-[var(--gf-surface-hover)]"
                  }`}
                >
                  <span className="truncate">{item}</span>
                  {selected && <span className="text-[10px]">active</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-2.5">
        <div className="gf-mono mb-2 px-2 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
          Repository Tree
        </div>
        <ul className="space-y-0.5" aria-label="Repository files">
          {files.map((entry) => {
            const isSelected = entry.path === activeFile;
            return (
              <li key={entry.path}>
                <button
                  type="button"
                  onClick={() => handleFileSelect(entry.path)}
                  aria-current={isSelected ? "true" : undefined}
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius)] px-2 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? "border border-[var(--accent-border)] bg-[var(--accent-wash)] font-medium text-[var(--foreground)]"
                      : "border border-transparent text-[var(--foreground)] hover:bg-[var(--gf-surface-hover)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {entry.kind === "dir" ? (
                      <Folder className="h-3.5 w-3.5 shrink-0 text-[var(--gf-link)]" weight="fill" aria-hidden="true" />
                    ) : (
                      <FileCode className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    )}
                    <span className="gf-mono truncate">{entry.path}</span>
                  </span>
                  <span className="gf-mono shrink-0 text-[10.5px] text-[var(--gf-faint)]">
                    {entry.lastCommit}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--card)] p-3 text-xs">
        <div className="flex items-center justify-between text-[var(--muted-foreground)]">
          <span className="flex items-center gap-1.5 font-medium text-[var(--foreground)]">
            <GitCommit className="h-3.5 w-3.5 text-[var(--success)]" weight="bold" aria-hidden="true" />
            <span>HEAD</span>
          </span>
          <span className="gf-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] text-[var(--foreground)]">
            9f4a2e1
          </span>
        </div>
        <p className="mt-1.5 truncate text-[11.5px] text-[var(--muted-foreground)]">
          Verified commit · Signed SHA-256
        </p>
      </div>
    </div>
  );

  return (
    <div className="gf-root flex min-h-[600px] flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to repository content
      </a>

      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--gf-topbar-bg)] backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle file explorer"
              aria-expanded={mobileOpen}
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <List className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label={sidebarOpen ? "Collapse repository sidebar" : "Expand repository sidebar"}
              aria-expanded={sidebarOpen}
              className="hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:inline-flex"
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <GitBranch className="h-4 w-4" weight="bold" aria-hidden="true" />
            </span>

            <div className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="truncate text-[var(--muted-foreground)]">{org}</span>
              <span className="text-[var(--gf-faint)]">/</span>
              <span className="truncate font-semibold text-[var(--foreground)]">{repo}</span>
              <span className="ml-1 hidden items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)] sm:inline-flex">
                {visibility === "Private" && <Lock className="h-3 w-3" aria-hidden="true" />}
                <span>{visibility}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open repository command palette"
              className="gf-btn-secondary hidden h-8 gap-2 px-2.5 text-xs text-[var(--muted-foreground)] sm:inline-flex"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search files, PRs, SHAs</span>
              <kbd className="gf-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                ⌘K
              </kbd>
            </button>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="gf-btn-secondary h-8 w-8 p-0"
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
              onClick={onNewPullRequest}
              className="gf-btn-primary h-8 px-3 text-xs"
            >
              <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              <span className="hidden sm:inline">New pull request</span>
              <span className="sm:hidden">New PR</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Repository sections"
          className="mx-auto flex max-w-[1440px] items-center gap-1 overflow-x-auto px-4"
        >
          {REPO_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                data-active={isActive ? "true" : "false"}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleTabSelect(tab.id)}
                className={`gf-tab inline-flex shrink-0 items-center gap-1.5 px-3 py-2.5 text-xs font-medium ${
                  isActive
                    ? "font-semibold text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${isActive ? "text-[var(--gf-link)]" : "text-[var(--muted-foreground)]"}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span className="gf-mono rounded-[var(--radius-pill)] bg-[var(--muted)] px-1.5 py-0.2 text-[10.5px] text-[var(--muted-foreground)]">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[var(--backdrop)] lg:hidden"
          onClick={() => {
            setMobileOpen(false);
            toggleBtnRef.current?.focus();
          }}
          aria-hidden="true"
        />
      )}

      <div className="mx-auto flex w-full max-w-[1440px] min-w-0 flex-1">
        <aside
          role={mobileOpen ? "dialog" : undefined}
          aria-modal={mobileOpen ? "true" : undefined}
          aria-label="Repository file explorer"
          className={`${
            mobileOpen
              ? "fixed inset-y-0 left-0 z-40 flex w-[264px] bg-[var(--surface)] shadow-[var(--gf-shadow-elevated)]"
              : sidebarOpen
                ? "hidden w-[248px] shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:flex"
                : "hidden"
          } flex-col`}
        >
          {mobileOpen && (
            <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2.5 lg:hidden">
              <span className="gf-mono text-xs font-semibold text-[var(--foreground)]">
                {org}/{repo}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                aria-label="Close file explorer"
                className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
          {explorerBody}
        </aside>

        <main id="main-content" className="min-w-0 flex-1 overflow-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
