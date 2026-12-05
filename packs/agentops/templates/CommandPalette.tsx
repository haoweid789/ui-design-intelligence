"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Cpu,
  GearSix,
  ListChecks,
  MagnifyingGlass,
  ShieldCheck,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface CliCommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  metaText?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CliCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: CliCommandItem[] = [
  {
    id: "open-supervisor",
    label: "Launch Supervisor multi-agent step runner",
    group: "Supervisor",
    shortcut: "G S",
    metaText: "Plan -> Tool -> Guardrail -> Output",
  },
  {
    id: "run-task",
    label: "Run task: northstar-billing schema verification",
    group: "Actions",
    shortcut: "R T",
    metaText: "sandbox=strict",
  },
  {
    id: "open-traces",
    label: "Inspect execution Traces & JSON tool logs",
    group: "Traces",
    shortcut: "G T",
    metaText: "p50 42 ms",
  },
  {
    id: "toggle-verbosity",
    label: "Toggle Compact vs Verbose JSON log output",
    group: "Settings",
    shortcut: "V L",
    metaText: "Applies live",
  },
  {
    id: "policy-matrix",
    label: "Review tool-call Guardrail policies",
    group: "Security",
    shortcut: "G P",
    metaText: "4 rules active",
  },
  {
    id: "open-docs",
    label: "Copy agentops CLI install command",
    group: "Docs",
    shortcut: "G D",
    metaText: "cli.agentops.example.com",
  },
];

/**
 * Agentops global Cmd/Ctrl+K CLI command palette.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter execution, and nested Escape
 * (first press clears active query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Type a command, session ID (#AO-742), or setting...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (!normalized) return true;
    return (
      item.label.toLowerCase().includes(normalized) ||
      item.group.toLowerCase().includes(normalized) ||
      (item.metaText?.toLowerCase().includes(normalized) ?? false)
    );
  });

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      inputRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("supervisor")) return Cpu;
    if (id.includes("trace")) return ListChecks;
    if (id.includes("policy")) return ShieldCheck;
    if (id.includes("verbosity")) return GearSix;
    if (id.includes("docs")) return BookOpen;
    return TerminalWindow;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20"
      style={{ backgroundColor: "var(--backdrop)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Agentops CLI command palette"
        className="w-full max-w-xl overflow-hidden rounded-[var(--radius-md)] border"
        style={{
          backgroundColor: "var(--popover)",
          borderColor: "var(--ao-border-strong)",
          boxShadow: "var(--ao-shadow-drawer)",
        }}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--border)" }}
        >
          <MagnifyingGlass size={16} style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="ao-mono w-full bg-transparent text-xs outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius)]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <X size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="ao-mono p-6 text-center text-xs" style={{ color: "var(--muted-foreground)" }}>
              No matching commands for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.id);
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-[var(--radius)] px-3 py-2.5 text-left text-xs transition-colors"
                  style={{
                    backgroundColor: isActive ? "var(--ao-surface-active)" : "transparent",
                    color: isActive ? "var(--highlight)" : "var(--ao-ink-secondary)",
                  }}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={14}
                      style={{ color: isActive ? "var(--highlight)" : "var(--muted-foreground)" }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="ao-mono flex items-center gap-2 text-[11px] shrink-0" style={{ color: "var(--muted-foreground)" }}>
                    {item.metaText && <span>{item.metaText}</span>}
                    {item.shortcut && (
                      <kbd
                        className="rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: "var(--ao-panel-inset)",
                          color: "var(--foreground)",
                        }}
                      >
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
