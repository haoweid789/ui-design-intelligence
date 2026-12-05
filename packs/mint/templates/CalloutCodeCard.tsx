"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Check,
  CheckCircle,
  Copy,
  FileCode,
  Lightning,
  Sparkle,
  Warning,
} from "@phosphor-icons/react";

export type CalloutTone = "note" | "tip" | "warning" | "danger";

export interface CalloutCardProps {
  tone?: CalloutTone;
  title: string;
  children: ReactNode;
  className?: string;
}

const CALLOUT_STYLES: Record<CalloutTone, CSSProperties> = {
  note: {
    backgroundColor: "var(--info-wash)",
    borderColor: "var(--info-border)",
    color: "var(--info)",
  },
  tip: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  warning: {
    backgroundColor: "var(--warning-wash)",
    borderColor: "var(--warning-border)",
    color: "var(--warning)",
  },
  danger: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--destructive)",
  },
};

/**
 * Semantic Mint documentation callout box with subtle entrance rise (mtCalloutRise)
 * and AA-verified tinted drafting surfaces.
 */
export function CalloutCard({
  tone = "tip",
  title,
  children,
  className = "",
}: CalloutCardProps) {
  return (
    <aside
      style={CALLOUT_STYLES[tone]}
      className={`mt-callout-enter rounded-[var(--radius)] border p-4 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0" aria-hidden="true">
          {tone === "note" && <Sparkle className="h-4 w-4" weight="fill" />}
          {tone === "tip" && <CheckCircle className="h-4 w-4" weight="fill" />}
          {tone === "warning" && <Lightning className="h-4 w-4" weight="fill" />}
          {tone === "danger" && <Warning className="h-4 w-4" weight="fill" />}
        </span>
        <div className="min-w-0 space-y-1">
          <div className="text-xs font-semibold tracking-tight">{title}</div>
          <div className="text-xs leading-relaxed text-[var(--mt-ink-secondary)]">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}

export interface CodeTabItem {
  id: string;
  filename: string;
  language: string;
  code: string;
  highlightLines?: number[];
}

export interface CalloutCodeCardProps {
  calloutTone?: CalloutTone;
  calloutTitle?: string;
  calloutBody?: ReactNode;
  tabs: CodeTabItem[];
  showLineNumbers?: boolean;
  className?: string;
}

/**
 * Multi-tab syntax-framed code card paired with an optional Mint documentation callout,
 * line-number gutters, highlighted lines, and spring-confirmed copy button (mtCopyConfirm).
 */
export function CalloutCodeCard({
  calloutTone = "tip",
  calloutTitle,
  calloutBody,
  tabs,
  showLineNumbers = true,
  className = "",
}: CalloutCodeCardProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  const lines = activeTab.code.split("\n");
  const highlighted = new Set(activeTab.highlightLines ?? []);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(activeTab.code);
      }
    } catch {
      // Preserve accessible confirmation state even if clipboard permission is restricted.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {calloutTitle && calloutBody && (
        <CalloutCard tone={calloutTone} title={calloutTitle}>
          {calloutBody}
        </CalloutCard>
      )}

      <div className="mt-code-slab mt-callout-enter overflow-hidden shadow-[var(--mt-shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--mt-code-border)] bg-[var(--mt-code-surface)] px-3 py-2">
          <div role="tablist" aria-label="Code example files" className="flex items-center gap-1">
            {tabs.map((tab) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-[var(--radius-btn)] px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    selected
                      ? "bg-[var(--mt-code-bg)] font-semibold text-[var(--mt-code-emerald)]"
                      : "text-[var(--mt-code-muted)] hover:text-[var(--mt-code-fg)]"
                  }`}
                >
                  <FileCode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.filename}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="mt-mono text-[10px] uppercase tracking-[0.08em] text-[var(--mt-code-muted)]">
              {activeTab.language}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${activeTab.filename}`}
              className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--mt-code-border)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--mt-code-muted)] hover:text-[var(--mt-code-fg)]"
            >
              {copied ? (
                <span className="mt-copy-pop inline-flex items-center gap-1 text-[var(--mt-code-emerald)]">
                  <Check className="h-3 w-3" weight="bold" aria-hidden="true" />
                  Copied
                </span>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <pre className="overflow-x-auto py-3 text-xs leading-6 text-[var(--mt-code-fg)]">
          <code>
            {lines.map((line, index) => {
              const lineNum = index + 1;
              const isHighlighted = highlighted.has(lineNum);
              return (
                <div
                  key={`${activeTab.id}-${lineNum}`}
                  className={`flex px-4 ${
                    isHighlighted
                      ? "border-l-2 border-[var(--mt-code-emerald)] bg-[var(--mt-code-surface)]"
                      : ""
                  }`}
                >
                  {showLineNumbers && (
                    <span
                      aria-hidden="true"
                      className="mt-mono mr-4 w-6 shrink-0 select-none text-right text-[11px] text-[var(--mt-code-muted)]"
                    >
                      {lineNum}
                    </span>
                  )}
                  <span className="whitespace-pre">{line || " "}</span>
                </div>
              );
            })}
          </code>
        </pre>

        <span aria-live="polite" className="sr-only">
          {copied ? `${activeTab.filename} copied to clipboard` : ""}
        </span>
      </div>
    </div>
  );
}
