"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Code,
  Command,
  FileCode,
  FolderSimple,
  GitBranch,
  MagnifyingGlass,
  Moon,
  SlidersHorizontal,
  Sparkle,
  Sun,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface WorkbenchFileItem {
  id: string;
  name: string;
  path: string;
  folder: string;
  status?: "M" | "A" | "D";
  pendingHunks?: number;
}

const DEFAULT_FILES: WorkbenchFileItem[] = [
  {
    id: "scheduler",
    name: "scheduler.ts",
    path: "src/runtime/scheduler.ts",
    folder: "src/runtime",
    status: "M",
    pendingHunks: 2,
  },
  {
    id: "key-store",
    name: "key-store.ts",
    path: "src/cache/key-store.ts",
    folder: "src/cache",
    status: "M",
    pendingHunks: 1,
  },
  {
    id: "patch-runner",
    name: "patch-runner.ts",
    path: "src/agent/patch-runner.ts",
    folder: "src/agent",
    status: "A",
    pendingHunks: 1,
  },
  {
    id: "scheduler-test",
    name: "scheduler.test.ts",
    path: "tests/scheduler.test.ts",
    folder: "tests",
  },
];

export interface IdeWorkbenchShellProps {
  workspaceName?: string;
  branchName?: string;
  files?: WorkbenchFileItem[];
  activeFileId?: string;
  onSelectFile?: (id: string) => void;
  onOpenCommand?: () => void;
  onToggleTheme?: () => void;
  themeMode?: "dark" | "light";
  agentSummary?: string;
  statusNote?: string;
  terminalSlot?: ReactNode;
  children: ReactNode;
}

/**
 * Multi-pane Forge AI Code IDE workbench shell with recessed gutter file explorer,
 * horizontal desktop sidebar collapse, mobile accessible drawer, gliding amber active
 * editor tabs, branch indicator, and ⌘K command bar trigger.
 */
export function IdeWorkbenchShell({
  workspaceName = "northstar-engine",
  branchName = "feat/patch-queue",
  files = DEFAULT_FILES,
  activeFileId,
  onSelectFile,
  onOpenCommand,
  onToggleTheme,
  themeMode = "dark",
  agentSummary = "Agent ready · 4 hunks queued",
  statusNote = "UTF-8 · TypeScript 5.8 · Ln 48, Col 19",
  terminalSlot,
  children,
}: IdeWorkbenchShellProps) {
  const [internalFileId, setInternalFileId] = useState(files[0]?.id ?? "scheduler");
  const [openTabIds, setOpenTabIds] = useState<string[]>(() => files.slice(0, 3).map((f) => f.id));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const selectedId = activeFileId ?? internalFileId;
  const activeFile = files.find((f) => f.id === selectedId) ?? files[0];

  const handleSelectFile = (id: string) => {
    setInternalFileId(id);
    setOpenTabIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    onSelectFile?.(id);
    setMobileDrawerOpen(false);
  };

  const handleCloseTab = (id: string) => {
    setOpenTabIds((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((item) => item !== id);
      if (selectedId === id && next[0]) {
        setInternalFileId(next[0]);
        onSelectFile?.(next[0]);
      }
      return next;
    });
  };

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileDrawerOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen]);

  const statusColorFor = (status?: "M" | "A" | "D") => {
    if (status === "A") return "var(--fg-diff-add-ink)";
    if (status === "D") return "var(--fg-diff-remove-ink)";
    return "var(--primary)";
  };

  const explorerContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2.5">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          Explorer
        </span>
        <span className="fg-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
          {files.length} files
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-1" aria-label="Workspace files">
        {files.map((file) => {
          const isActive = file.id === selectedId;
          return (
            <button
              key={file.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => handleSelectFile(file.id)}
              className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-2.5 py-1.5 text-left text-[12.5px] transition-colors ${
                isActive
                  ? "bg-[var(--fg-surface-active)] text-[var(--foreground)] font-medium"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <FileCode
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: isActive ? "var(--highlight)" : "var(--muted-foreground)" }}
                  aria-hidden="true"
                />
                <span className="truncate font-mono text-[12px]">{file.name}</span>
              </span>

              <span className="flex shrink-0 items-center gap-1.5">
                {file.pendingHunks !== undefined && file.pendingHunks > 0 && (
                  <span className="fg-mono rounded-[var(--radius-xs)] bg-[var(--accent-wash)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--primary)]">
                    {file.pendingHunks}
                  </span>
                )}
                {file.status && (
                  <span
                    className="fg-mono text-[10.5px] font-semibold"
                    style={{ color: statusColorFor(file.status) }}
                    aria-label={
                      file.status === "A"
                        ? "Added file"
                        : file.status === "D"
                          ? "Deleted file"
                          : "Modified file"
                    }
                  >
                    {file.status}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[var(--border)] px-3 py-2.5">
        <div className="flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
          <Sparkle className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" weight="fill" aria-hidden="true" />
          <span className="truncate font-mono">{agentSummary}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fg-root flex min-h-[620px] flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] shadow-[var(--fg-shadow-pane)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to workbench
      </a>

      {/* Workbench Top Title & Command Strip */}
      <header className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--app-bg)] px-3">
        <div className="flex min-w-0 items-center gap-2">
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            aria-label="Toggle workspace file explorer"
            aria-expanded={mobileDrawerOpen}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:hidden"
          >
            {mobileDrawerOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <FolderSimple className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label={sidebarCollapsed ? "Expand file explorer" : "Collapse file explorer"}
            aria-expanded={!sidebarCollapsed}
            className="hidden h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:inline-flex"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-btn)] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Code className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          </span>
          <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[var(--foreground)]">
            {workspaceName}
          </span>

          <span
            className="hidden items-center gap-1 rounded-[var(--radius-pill)] border px-2 py-0.5 font-mono text-[10.5px] font-medium sm:inline-flex"
            style={{
              backgroundColor: "var(--highlight-wash)",
              borderColor: "var(--highlight-border)",
              color: "var(--highlight)",
            }}
          >
            <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{branchName}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--fg-border-strong)] hover:text-[var(--foreground)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Search files &amp; actions...</span>
            <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
              <Command className="h-2.5 w-2.5" aria-hidden="true" />K
            </kbd>
          </button>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeMode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--fg-border-strong)] hover:text-[var(--foreground)]"
            >
              {themeMode === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="relative flex min-h-0 flex-1">
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-30 bg-[var(--backdrop)] lg:hidden"
            onClick={() => {
              setMobileDrawerOpen(false);
              mobileToggleRef.current?.focus();
            }}
            aria-hidden="true"
          />
        )}

        {/* Mobile Explorer Drawer */}
        {mobileDrawerOpen && (
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Workspace file explorer"
            className="fixed inset-y-0 left-0 z-40 w-[248px] border-r border-[var(--border)] bg-[var(--fg-gutter)] shadow-[var(--fg-shadow-palette)] lg:hidden"
          >
            {explorerContent}
          </aside>
        )}

        {/* Desktop Collapsible Explorer Rail */}
        {!sidebarCollapsed && (
          <aside
            aria-label="Workspace file explorer"
            className="hidden w-[232px] shrink-0 border-r border-[var(--border)] bg-[var(--fg-gutter)] lg:block"
          >
            {explorerContent}
          </aside>
        )}

        {/* Editor Tabs + Viewport + Optional Docked Terminal */}
        <div className="flex min-w-0 flex-1 flex-col bg-[var(--background)]">
          <div
            role="tablist"
            aria-label="Open editor files"
            className="flex items-center overflow-x-auto border-b border-[var(--border)] bg-[var(--app-bg)]"
          >
            {openTabIds.map((tabId) => {
              const tabFile = files.find((f) => f.id === tabId);
              if (!tabFile) return null;
              const isActive = tabFile.id === selectedId;
              return (
                <div
                  key={tabFile.id}
                  data-active={isActive ? "true" : "false"}
                  className={`fg-tab group flex shrink-0 items-center border-r border-[var(--border)] ${
                    isActive
                      ? "bg-[var(--surface)] text-[var(--foreground)]"
                      : "bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectFile(tabFile.id)}
                    className="flex items-center gap-1.5 px-3 py-2 font-mono text-[12px]"
                  >
                    <FileCode
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: isActive ? "var(--primary)" : "var(--muted-foreground)" }}
                      aria-hidden="true"
                    />
                    <span>{tabFile.name}</span>
                  </button>
                  {openTabIds.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleCloseTab(tabFile.id)}
                      aria-label={`Close ${tabFile.name}`}
                      className="mr-1.5 rounded-[var(--radius-xs)] p-0.5 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <main id="main-content" className="min-h-0 flex-1 overflow-auto p-3 sm:p-4">
            {activeFile && (
              <div className="mb-3 flex items-center justify-between gap-2 text-[11.5px] text-[var(--muted-foreground)]">
                <span className="truncate font-mono">{activeFile.path}</span>
                <span className="shrink-0 font-mono text-[11px] text-[var(--highlight)]">
                  {activeFile.folder}
                </span>
              </div>
            )}
            {children}
          </main>

          {terminalSlot && (
            <section
              aria-label="Docked command terminal"
              className="border-t border-[var(--border)] bg-[var(--app-bg)] p-3"
            >
              {terminalSlot}
            </section>
          )}
        </div>
      </div>

      {/* Workbench Status Footer */}
      <footer className="flex h-7 shrink-0 items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--app-bg)] px-3 font-mono text-[10.5px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <TerminalWindow className="h-3 w-3 shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <span className="truncate">{agentSummary}</span>
        </span>
        <span className="hidden shrink-0 sm:inline fg-mono">{statusNote}</span>
      </footer>
    </div>
  );
}
