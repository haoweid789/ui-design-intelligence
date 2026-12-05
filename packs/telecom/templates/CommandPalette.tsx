"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CellTower,
  GearSix,
  MagnifyingGlass,
  ShieldCheck,
  SimCard,
  TerminalWindow,
} from "@phosphor-icons/react";

export interface CarrierCommandItem {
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
  items?: CarrierCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: CarrierCommandItem[] = [
  {
    id: "plans-config",
    label: "Configure 5G + 2 Gbps Fiber multi-line bundle",
    group: "Plans",
    shortcut: "G P",
    metaText: "1–6 lines · Vesper Global Roaming",
  },
  {
    id: "network-sla",
    label: "Inspect regional 5G cell tower & SLA status matrix",
    group: "Network",
    shortcut: "G N",
    metaText: "North America · Western Europe · East Asia · Nordic Core",
  },
  {
    id: "business-sla",
    label: "Compare Business SLA uptime credits (99.95%–99.999%)",
    group: "Pricing",
    shortcut: "G B",
    metaText: "Monthly & Annual -15% contracts",
  },
  {
    id: "settings-theme",
    label: "Adjust billing cycle, latency ms readouts, or Dark mode",
    group: "Settings",
    shortcut: "G S",
    metaText: "Immediate live update across screens",
  },
  {
    id: "docs-cli",
    label: "Open uikit-telecom CLI install & provisioning docs",
    group: "Docs",
    shortcut: "G D",
    metaText: "npx uikits-md@latest add telecom",
  },
];

/**
 * Telecom Global Carrier Cmd/Ctrl+K modal command palette with strict 0px geometry,
 * keyboard wrap navigation, and capture-phase nested Escape.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to 5G plans, regional towers, SLA tiers, settings, or docs...",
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
      } else if (event.key === "ArrowDown" && filtered.length > 0) {
        event.preventDefault();
        setActiveIdx((idx) => (idx + 1) % filtered.length);
      } else if (event.key === "ArrowUp" && filtered.length > 0) {
        event.preventDefault();
        setActiveIdx((idx) => (idx - 1 + filtered.length) % filtered.length);
      } else if (event.key === "Enter" && filtered[activeIdx]) {
        event.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("plan")) return SimCard;
    if (id.includes("net")) return CellTower;
    if (id.includes("sla")) return ShieldCheck;
    if (id.includes("set")) return GearSix;
    if (id.includes("doc")) return BookOpen;
    return TerminalWindow;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Telecom Global command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[600px] rounded-none border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--tc-shadow-drawer)" }}
      >
        <div className="flex items-center gap-2.5 border-b-2 border-[var(--primary)] bg-[var(--surface)] px-4 py-3">
          <MagnifyingGlass
            size={15}
            weight="bold"
            className="shrink-0 text-[var(--primary)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={true}
            aria-controls="telecom-command-listbox"
            aria-label="Search Telecom Global destinations and actions"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-[13.5px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <kbd className="tc-mono rounded-none border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          id="telecom-command-listbox"
          role="listbox"
          aria-label="Matching Telecom commands"
          className="max-h-[340px] divide-y divide-[var(--border)] overflow-y-auto"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-[13px]">
              <p className="font-semibold text-[var(--foreground)]">
                No carrier actions matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                Press Escape to clear query or search &ldquo;5G&rdquo;, &ldquo;SLA&rdquo;, or &ldquo;Nordic&rdquo;.
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.id);
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-none px-4 py-3 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--popover)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon size={15} weight="bold" className="shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{item.label}</span>
                      {item.metaText && (
                        <span className="tc-mono block truncate text-[11px] opacity-80">
                          {item.metaText}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="tc-mono hidden text-[10px] uppercase opacity-80 sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="tc-mono rounded-none border border-current px-1.5 py-0.5 text-[10px]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="tc-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Select · Esc Clear / Close</span>
          <span>{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
