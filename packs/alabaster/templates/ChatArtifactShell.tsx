"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Chat as MessageSquare,
  Check,
  Command,
  Copy,
  FolderOpen,
  List,
  Plus,
  Sidebar as PanelRightOpen,
  SidebarSimple as PanelRightClose,
  Sparkle as Sparkles,
  X,
} from "@phosphor-icons/react";

const DEFAULT_RECENTS = [
  "Q4 Research Synthesis",
  "API Onboarding Guide",
  "Editorial Style Spec",
];

export interface ChatArtifactShellProps {
  artifactTitle?: string;
  artifactContent: ReactNode;
  artifactTextToCopy?: string;
  recents?: string[];
  onNewChat?: () => void;
  onOpenCommandPalette?: () => void;
  children: ReactNode;
}

export function ChatArtifactShell({
  artifactTitle = "Architecture Brief.md",
  artifactContent,
  artifactTextToCopy,
  recents = DEFAULT_RECENTS,
  onNewChat,
  onOpenCommandPalette,
  children,
}: ChatArtifactShellProps) {
  const [artifactOpen, setArtifactOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const artifactBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (mobileNavOpen) {
        setMobileNavOpen(false);
      } else if (artifactOpen) {
        setArtifactOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileNavOpen, artifactOpen]);

  async function handleCopyArtifact() {
    const text =
      artifactTextToCopy ??
      artifactBodyRef.current?.textContent?.trim() ??
      artifactTitle;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const sidebarContent = (
    <>
      <button
        type="button"
        onClick={() => {
          onNewChat?.();
          setMobileNavOpen(false);
        }}
        className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-3 py-2 text-xs font-medium text-[var(--accent-foreground)] transition-all hover:opacity-95 active:scale-[0.97] cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>New chat</span>
      </button>

      <div className="mt-5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)] px-2">
        Recent Chats
      </div>
      <div className="mt-1.5 space-y-1 flex-1">
        {recents.map((item, idx) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setActiveIndex(idx);
              setMobileNavOpen(false);
            }}
            aria-current={idx === activeIndex ? "page" : undefined}
            className={`flex w-full items-center gap-2 rounded-[8px] px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
              idx === activeIndex
                ? "bg-[var(--card)] text-[var(--foreground)] font-medium border border-[var(--border)]"
                : "text-[var(--muted-foreground)] hover:bg-[var(--card)]/70 hover:text-[var(--foreground)]"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{item}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-[var(--border)] pt-3 px-2 text-xs text-[var(--muted-foreground)]">
        <FolderOpen className="h-3.5 w-3.5 shrink-0" />
        <span>Editorial Library</span>
      </div>
    </>
  );

  return (
    <div className="min-h-[540px] grid grid-cols-1 lg:grid-cols-[228px_1fr_auto] bg-[var(--background)] text-[var(--foreground)] font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>

      <aside
        aria-label="Chat history"
        className="hidden lg:flex flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3.5"
      >
        {sidebarContent}
      </aside>

      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[var(--al-backdrop)] backdrop-blur-xs"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Chat history navigation"
            onClick={(event) => event.stopPropagation()}
            className="al-paper-rise flex h-full w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-lg"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="al-display text-sm font-medium text-[var(--foreground)]">
                Workspace
              </span>
              <button
                type="button"
                aria-label="Close navigation drawer"
                onClick={() => setMobileNavOpen(false)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}

      <main id="main-content" className="flex flex-col min-w-0">
        <header className="flex h-12 items-center justify-between gap-2 border-b border-[var(--border)] px-4 bg-[var(--background)]">
          <div className="flex items-center gap-2 text-sm font-medium min-w-0">
            <button
              type="button"
              aria-label="Open chat history"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
              className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer"
            >
              <List className="h-4 w-4" />
            </button>
            <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span className="al-display truncate">Editorial Workspace</span>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
              >
                <Command className="h-3 w-3" />
                <span>K</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setArtifactOpen((prev) => !prev)}
              aria-expanded={artifactOpen}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-xs text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              {artifactOpen ? (
                <PanelRightClose className="h-3.5 w-3.5" />
              ) : (
                <PanelRightOpen className="h-3.5 w-3.5" />
              )}
              <span>{artifactOpen ? "Hide artifact" : "Open artifact"}</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </main>

      {artifactOpen && (
        <aside
          aria-label="Live artifact panel"
          className="al-drawer-slide w-full lg:w-[348px] border-t lg:border-t-0 lg:border-l border-[var(--border)] bg-[var(--card)] p-4 flex flex-col"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
            <span className="font-mono text-xs font-medium text-[var(--foreground)] truncate">
              {artifactTitle}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                <span
                  aria-hidden="true"
                  className="al-halo-pulse h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                />
                v2 · Live
              </span>
              <button
                type="button"
                onClick={handleCopyArtifact}
                aria-label="Copy artifact contents"
                className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--al-verified)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div
            ref={artifactBodyRef}
            className="mt-3 flex-1 overflow-y-auto text-xs leading-relaxed text-[var(--al-ink-soft)]"
          >
            {artifactContent}
          </div>
        </aside>
      )}
    </div>
  );
}
