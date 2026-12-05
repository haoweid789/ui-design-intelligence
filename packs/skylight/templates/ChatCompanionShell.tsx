"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChatCircleText,
  List,
  MagnifyingGlass,
  Plus,
  SidebarSimple,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export interface ConversationItem {
  id: string;
  title: string;
  persona: string;
  updatedAt: string;
  tokenCount: string;
}

const DEFAULT_CONVERSATIONS: ConversationItem[] = [
  {
    id: "conv-northstar",
    title: "Q4 product launch brief & positioning",
    persona: "Northstar Analyst",
    updatedAt: "2m ago",
    tokenCount: "4.2k",
  },
  {
    id: "conv-kestrel",
    title: "Refine onboarding guide copy",
    persona: "Kestrel Editor",
    updatedAt: "18m ago",
    tokenCount: "2.8k",
  },
  {
    id: "conv-vesper",
    title: "Streaming SSE backpressure checklist",
    persona: "Vesper Architect",
    updatedAt: "1h ago",
    tokenCount: "7.6k",
  },
  {
    id: "conv-arbor",
    title: "Annual seat pricing tier scenarios",
    persona: "Arbor Strategist",
    updatedAt: "Yesterday",
    tokenCount: "5.1k",
  },
];

export interface ChatCompanionShellProps {
  brand?: string;
  conversations?: ConversationItem[];
  activeId?: string;
  activePersona?: string;
  onSelectConversation?: (id: string) => void;
  onNewConversation?: () => void;
  onOpenCommand?: () => void;
  headerActions?: ReactNode;
  children: ReactNode;
}

/**
 * Token-driven Skylight conversational workspace shell with a collapsible zinc sidebar rail,
 * decisive near-black pill CTA, accessible mobile drawer (Esc close + focus restore), and ⌘K trigger.
 */
export function ChatCompanionShell({
  brand = "Skylight",
  conversations = DEFAULT_CONVERSATIONS,
  activeId = "conv-northstar",
  activePersona = "Northstar Analyst",
  onSelectConversation,
  onNewConversation,
  onOpenCommand,
  headerActions,
  children,
}: ChatCompanionShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const currentId = onSelectConversation ? activeId : internalId;
  const selectConversation = onSelectConversation ?? setInternalId;

  function closeMobileDrawer() {
    setMobileOpen(false);
    mobileToggleRef.current?.focus();
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="sk-root min-h-screen flex bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-[var(--highlight)] focus:px-3.5 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--highlight-foreground)]"
      >
        Skip to content
      </a>

      {/* Collapsible Desktop Zinc Conversation Sidebar */}
      <aside
        aria-label="Conversation history sidebar"
        className={`hidden md:flex shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] transition-[width,opacity] duration-300 overflow-hidden ${
          sidebarOpen ? "w-68 opacity-100" : "w-0 opacity-0 border-r-0"
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4 border-b border-[var(--border)] shrink-0">
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--foreground)] truncate">
            <Sparkle className="h-4 w-4 text-[var(--primary)] shrink-0" weight="fill" aria-hidden="true" />
            <span className="truncate">{brand}</span>
          </span>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Collapse conversation sidebar"
            className="rounded-[var(--radius-sm)] p-1.5 text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] transition-colors"
          >
            <SidebarSimple className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-3 shrink-0">
          <button
            type="button"
            onClick={onNewConversation}
            className="sk-btn-dark-pill flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
          >
            <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>New Conversation</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 pb-4 space-y-1" aria-label="Recent conversations">
          <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Recent Sessions
          </div>
          {conversations.map((conv) => {
            const isActive = currentId === conv.id;
            return (
              <button
                key={conv.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => selectConversation(conv.id)}
                className={`w-full rounded-[var(--radius-btn)] px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? "bg-[var(--surface)] text-[var(--foreground)] border border-[var(--border)] shadow-[var(--sk-shadow-pill)]"
                    : "text-[var(--sk-body-secondary)] border border-transparent hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ChatCircleText
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isActive ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                    }`}
                    weight={isActive ? "fill" : "regular"}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium truncate">{conv.title}</span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 pl-5 font-mono text-[10.5px] tabular-nums text-[var(--muted-foreground)]">
                  <span className="truncate">{conv.persona}</span>
                  <span className="shrink-0">{conv.tokenCount}</span>
                </div>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Conversational Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile conversations"
              aria-expanded={mobileOpen}
              className="md:hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--foreground)]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <List className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Expand conversation sidebar"
                className="hidden md:inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
              >
                <SidebarSimple className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <span className="md:hidden inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)] truncate">
              <Sparkle className="h-4 w-4 text-[var(--primary)] shrink-0" weight="fill" aria-hidden="true" />
              <span className="truncate">{brand}</span>
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--foreground)] truncate">
              <span className="h-2 w-2 rounded-full bg-[var(--primary)] shrink-0" aria-hidden="true" />
              <span className="truncate">{activePersona}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
            <button
              type="button"
              onClick={onOpenCommand}
              className="sk-glass-pill inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                ⌘K
              </kbd>
            </button>
          </div>
        </header>

        {/* Accessible Mobile Conversation Drawer */}
        {mobileOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile conversation drawer"
            className="md:hidden border-b border-[var(--border)] bg-[var(--app-bg)] p-3 space-y-2 shadow-[var(--sk-shadow-card)]"
          >
            <button
              type="button"
              onClick={() => {
                onNewConversation?.();
                closeMobileDrawer();
              }}
              className="sk-btn-dark-pill flex w-full items-center justify-center gap-2 px-4 py-2 text-xs font-semibold"
            >
              <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              <span>New Conversation</span>
            </button>

            <div className="space-y-1 max-h-60 overflow-y-auto">
              {conversations.map((conv) => {
                const isActive = currentId === conv.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      selectConversation(conv.id);
                      closeMobileDrawer();
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs ${
                      isActive
                        ? "bg-[var(--surface)] text-[var(--foreground)] font-semibold border border-[var(--border)]"
                        : "text-[var(--sk-body-secondary)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className="truncate">{conv.title}</span>
                    <span className="font-mono text-[10px] tabular-nums text-[var(--muted-foreground)] shrink-0">
                      {conv.updatedAt}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <main id="main-content" className="sk-sky-backdrop flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
