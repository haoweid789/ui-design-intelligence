"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Command,
  Cube,
  Gauge,
  GearSix,
  HardDrives,
  List,
  MagnifyingGlass,
  Network,
  Package,
  ShieldCheck,
  Stack,
  X,
} from "@phosphor-icons/react";
import { CommandPalette, type CommandItem } from "./CommandPalette";
import { StatusBadge } from "./StatusBadge";

export type RuntimeContextId = "local-engine" | "staging-eu" | "prod-us";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface ContainerHubShellProps {
  activeNav?: string;
  onNavigate?: (id: string) => void;
  context?: RuntimeContextId;
  onContextChange?: (ctx: RuntimeContextId) => void;
  workspaceName?: string;
  commands?: CommandItem[];
  headerActions?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: NavItem[] = [
  { id: "containers", label: "Containers", badge: "5" },
  { id: "images", label: "OCI Images", badge: "18" },
  { id: "build-cache", label: "Build Cache", badge: "94%" },
  { id: "compose", label: "Compose Stacks", badge: "3" },
  { id: "registries", label: "Registries" },
  { id: "volumes", label: "Volumes & Nets" },
  { id: "docs", label: "CLI Reference" },
  { id: "settings", label: "Engine Settings" },
];

const CONTEXT_OPTIONS: { id: RuntimeContextId; label: string; arch: string }[] = [
  { id: "local-engine", label: "local-engine", arch: "linux/arm64" },
  { id: "staging-eu", label: "staging-eu", arch: "linux/amd64" },
  { id: "prod-us", label: "prod-us", arch: "multi-arch" },
];

/**
 * Harbor full-viewport container platform workspace shell.
 * Features a contrast charcoal top bar, collapsible warm-oat navigation rail
 * (independent scroll, mobile drawer with Escape focus restore), engine context
 * switcher, global Cmd/Ctrl+K command palette, and WCAG 2.2 AA skip link.
 */
export function ContainerHubShell({
  activeNav = "containers",
  onNavigate,
  context: controlledContext,
  onContextChange,
  workspaceName = "Northstar Runtime",
  commands,
  headerActions,
  children,
}: ContainerHubShellProps) {
  const [internalNav, setInternalNav] = useState(activeNav);
  const [internalContext, setInternalContext] = useState<RuntimeContextId>(
    controlledContext ?? "local-engine"
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const currentNav = onNavigate ? activeNav : internalNav;
  const currentContext = controlledContext ?? internalContext;
  const activeContextInfo =
    CONTEXT_OPTIONS.find((c) => c.id === currentContext) ?? CONTEXT_OPTIONS[0];

  const handleSelectNav = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      setInternalNav(id);
    }
    setMobileMenuOpen(false);
  };

  const handleContextSwitch = (next: RuntimeContextId) => {
    if (onContextChange) {
      onContextChange(next);
    } else {
      setInternalContext(next);
    }
  };

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape" && mobileMenuOpen) {
        e.preventDefault();
        e.stopPropagation();
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [mobileMenuOpen]);

  const iconForNav = (id: string) => {
    switch (id) {
      case "containers":
        return Cube;
      case "images":
        return Package;
      case "build-cache":
        return Gauge;
      case "compose":
        return Stack;
      case "registries":
        return ShieldCheck;
      case "volumes":
        return Network;
      case "docs":
        return BookOpen;
      case "settings":
        return GearSix;
      default:
        return HardDrives;
    }
  };

  const renderNavList = () => (
    <ul className="space-y-0.5 p-2">
      {DEFAULT_NAV.map((item) => {
        const Icon = iconForNav(item.id);
        const isActive = currentNav === item.id;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => handleSelectNav(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-[13px] font-medium transition-colors ${
                isActive
                  ? "bg-[var(--surface)] text-[var(--foreground)] border border-[var(--border)]"
                  : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--hb-surface-hover)] hover:text-[var(--foreground)]"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                  }`}
                  weight="regular"
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span className="hb-mono rounded-[var(--radius-xs)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                  {item.badge}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="hb-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--primary)] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b px-4"
        style={{
          backgroundColor: "var(--hb-charcoal)",
          color: "var(--hb-ink-inverse)",
          borderColor: "var(--hb-border-dark)",
          boxShadow: "var(--hb-shadow-nav)",
        }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open runtime navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border lg:hidden"
            style={{
              backgroundColor: "var(--hb-charcoal-card)",
              borderColor: "var(--hb-border-dark-control)",
              color: "var(--hb-ink-inverse)",
            }}
          >
            <List className="h-4 w-4" weight="regular" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={sidebarOpen}
            className="hidden h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border lg:inline-flex"
            style={{
              backgroundColor: "var(--hb-charcoal-card)",
              borderColor: "var(--hb-border-dark-control)",
              color: "var(--hb-ink-inverse)",
            }}
          >
            <List className="h-4 w-4" weight="regular" aria-hidden="true" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
              }}
            >
              <Cube className="h-4 w-4" weight="regular" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium leading-tight">
                {workspaceName}
              </div>
              <div
                className="hb-mono hidden truncate text-[10px] sm:block"
                style={{ color: "var(--hb-ink-inverse-subtle)" }}
              >
                {activeContextInfo.label} · {activeContextInfo.arch}
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Engine context"
            className="hidden items-center gap-0.5 rounded-[var(--radius-sm)] border p-0.5 md:flex"
            style={{
              backgroundColor: "var(--hb-charcoal-card)",
              borderColor: "var(--hb-border-dark-control)",
            }}
          >
            {CONTEXT_OPTIONS.map((opt) => {
              const selected = opt.id === currentContext;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleContextSwitch(opt.id)}
                  aria-pressed={selected}
                  className="hb-mono rounded-[var(--radius-xs)] px-2.5 py-1 text-[11px] font-medium transition-colors"
                  style={{
                    backgroundColor: selected ? "var(--hb-charcoal)" : "transparent",
                    color: selected
                      ? "var(--hb-ink-inverse)"
                      : "var(--hb-ink-inverse-subtle)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border px-2.5 text-xs transition-colors"
            style={{
              backgroundColor: "var(--hb-charcoal-card)",
              borderColor: "var(--hb-border-dark-control)",
              color: "var(--hb-ink-inverse-muted)",
            }}
          >
            <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span className="hidden sm:inline">Search runtime...</span>
            <kbd
              className="hb-mono inline-flex items-center gap-0.5 rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[10px]"
              style={{
                borderColor: "var(--hb-border-dark-strong)",
                color: "var(--hb-ink-inverse)",
              }}
            >
              <Command className="h-2.5 w-2.5" aria-hidden="true" />K
            </kbd>
          </button>

          <span className="hidden sm:inline-flex">
            <StatusBadge status="running" label="Engine Ready" compact />
          </span>

          {headerActions}
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 overflow-hidden">
        {sidebarOpen && (
          <aside
            aria-label="Primary runtime navigation"
            className="hidden w-60 shrink-0 flex-col justify-between overflow-y-auto border-r border-[var(--border)] bg-[var(--app-bg)] lg:flex"
          >
            <nav aria-label="Container workspace sections">{renderNavList()}</nav>

            <div className="border-t border-[var(--border)] p-3">
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="hb-mono flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                  <span>CACHE BUDGET</span>
                  <span className="text-[var(--foreground)]">14.8 / 40 GB</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--muted)]">
                  <div
                    className="hb-layer-bar h-full rounded-[var(--radius-xs)] bg-[var(--primary)]"
                    style={{ width: "37%" }}
                  />
                </div>
                <p className="mt-2 text-[11px] leading-snug text-[var(--muted-foreground)]">
                  Remote cache mirror active on <span className="hb-mono">eu-west-2</span>.
                </p>
              </div>
            </div>
          </aside>
        )}

        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 overflow-y-auto px-4 py-6 outline-none sm:px-6 lg:px-8"
        >
          {children}
        </main>
      </div>

      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile runtime navigation"
          className="fixed inset-0 z-40 flex lg:hidden"
          style={{ backgroundColor: "var(--backdrop)" }}
          onClick={() => {
            setMobileMenuOpen(false);
            mobileToggleRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hb-panel-open flex h-full w-64 flex-col border-r border-[var(--border)] bg-[var(--app-bg)]"
            style={{ boxShadow: "var(--hb-shadow-panel)" }}
          >
            <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
              <span className="text-sm font-medium text-[var(--foreground)]">
                {workspaceName}
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileMenuOpen(false);
                  mobileToggleRef.current?.focus();
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
              >
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto" aria-label="Mobile workspace sections">
              {renderNavList()}
            </nav>
          </div>
        </div>
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={commands}
      />
    </div>
  );
}
