"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Archive,
  ArrowBendUpLeft,
  CheckCircle,
  Clock,
  VideoCamera,
} from "@phosphor-icons/react";
import { StatusBadge, type CommsStatus } from "./StatusBadge";

export interface TriageMessage {
  id: string;
  sender: string;
  senderAddress: string;
  subject: string;
  snippet: string;
  timestamp: string;
  unread?: boolean;
  status: CommsStatus;
  channel?: string;
  clipDuration?: string;
}

export interface TriageMessageListProps {
  messages?: TriageMessage[];
  selectedId?: string;
  showShortcutHints?: boolean;
  autoAdvance?: boolean;
  onSelect?: (message: TriageMessage) => void;
  onArchive?: (message: TriageMessage) => void;
  onSnooze?: (message: TriageMessage) => void;
  onReply?: (message: TriageMessage) => void;
}

const DEFAULT_MESSAGES: TriageMessage[] = [
  {
    id: "msg-401",
    sender: "Maya Lin",
    senderAddress: "maya@northstar.example.com",
    subject: "Release 4.8 latency telemetry & rollout sign-off",
    snippet: "Recorded a 90s clip covering p95 dispatch drops across edge nodes.",
    timestamp: "2m",
    unread: true,
    status: "clip",
    clipDuration: "01:32",
  },
  {
    id: "msg-402",
    sender: "Devon Park",
    senderAddress: "devon@kestrel.example.com",
    subject: "Split-inbox webhook retries paused in eu-west",
    snippet: "Queue depth stayed under 200; confirm whether we expand backoff window.",
    timestamp: "11m",
    unread: true,
    status: "urgent",
    channel: "#release-ops",
  },
  {
    id: "msg-403",
    sender: "Sora Takahashi",
    senderAddress: "sora@vesper.example.com",
    subject: "Async walkthrough: keyboard shortcut onboarding",
    snippet: "Updated the E/H/R row hints so they settle smoothly without layout shift.",
    timestamp: "28m",
    unread: false,
    status: "channel",
    channel: "#design-review",
    clipDuration: "02:14",
  },
  {
    id: "msg-404",
    sender: "Nadia Okafor",
    senderAddress: "nadia@arbor.example.com",
    subject: "Enterprise seat renewal schedule — Q1 cohort",
    snippet: "Attached summary totals for 42 seats; ready for countersignature tomorrow.",
    timestamp: "1h",
    unread: false,
    status: "snoozed",
  },
];

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return (
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    target.isContentEditable
  );
}

export function TriageMessageList({
  messages = DEFAULT_MESSAGES,
  selectedId,
  showShortcutHints = true,
  autoAdvance = true,
  onSelect,
  onArchive,
  onSnooze,
  onReply,
}: TriageMessageListProps) {
  const [items, setItems] = useState<TriageMessage[]>(messages);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lastTriaged, setLastTriaged] = useState<{
    action: "Archived" | "Snoozed";
    item: TriageMessage;
    index: number;
  } | null>(null);
  const [snapKey, setSnapKey] = useState(0);

  useEffect(() => {
    setItems(messages);
  }, [messages]);

  useEffect(() => {
    if (!selectedId) return;
    const found = items.findIndex((m) => m.id === selectedId);
    if (found >= 0) setActiveIdx(found);
  }, [selectedId, items]);

  const triageItem = useCallback(
    (index: number, action: "Archived" | "Snoozed") => {
      const target = items[index];
      if (!target) return;
      setItems((prev) => prev.filter((item) => item.id !== target.id));
      setLastTriaged({ action, item: target, index });
      setSnapKey((n) => n + 1);

      if (action === "Archived") {
        onArchive?.(target);
      } else {
        onSnooze?.(target);
      }

      if (autoAdvance) {
        const nextIdx = Math.min(index, Math.max(0, items.length - 2));
        setActiveIdx(nextIdx);
        const nextItem = items.filter((m) => m.id !== target.id)[nextIdx];
        if (nextItem) onSelect?.(nextItem);
      }
    },
    [autoAdvance, items, onArchive, onSelect, onSnooze]
  );

  const undoLastTriage = useCallback(() => {
    if (!lastTriaged) return;
    setItems((prev) => {
      if (prev.some((m) => m.id === lastTriaged.item.id)) return prev;
      const copy = [...prev];
      copy.splice(Math.min(lastTriaged.index, copy.length), 0, lastTriaged.item);
      return copy;
    });
    setActiveIdx(lastTriaged.index);
    setLastTriaged(null);
  }, [lastTriaged]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isEditableTarget(e.target)) {
        return;
      }
      if (items.length === 0) return;

      const key = e.key.toLowerCase();
      if (key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = Math.min(activeIdx + 1, items.length - 1);
        setActiveIdx(next);
        onSelect?.(items[next]);
      } else if (key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = Math.max(activeIdx - 1, 0);
        setActiveIdx(prev);
        onSelect?.(items[prev]);
      } else if (key === "e") {
        e.preventDefault();
        triageItem(activeIdx, "Archived");
      } else if (key === "h") {
        e.preventDefault();
        triageItem(activeIdx, "Snoozed");
      } else if (key === "r") {
        e.preventDefault();
        const current = items[activeIdx];
        if (current) onReply?.(current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, items, onReply, onSelect, triageItem]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
          <span className="font-mono tabular-nums text-[var(--foreground)]">{items.length}</span>
          <span>in queue</span>
        </div>
        {showShortcutHints && (
          <div className="hidden items-center gap-2 font-mono text-[10px] text-[var(--muted-foreground)] sm:flex">
            <span>
              <kbd className="iz-kbd rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1 py-0.5 text-[var(--foreground)]">
                J/K
              </kbd>{" "}
              move
            </span>
            <span>
              <kbd className="iz-kbd rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1 py-0.5 text-[var(--foreground)]">
                E
              </kbd>{" "}
              done
            </span>
            <span>
              <kbd className="iz-kbd rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1 py-0.5 text-[var(--foreground)]">
                H
              </kbd>{" "}
              snooze
            </span>
            <span>
              <kbd className="iz-kbd rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1 py-0.5 text-[var(--foreground)]">
                R
              </kbd>{" "}
              reply
            </span>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="iz-panel flex flex-col items-center justify-center gap-3 rounded-[var(--radius)] px-6 py-12 text-center">
          <CheckCircle
            className="h-9 w-9 text-[var(--iz-violet-ink)]"
            weight="regular"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Inbox zero achieved
            </h3>
            <p className="text-xs text-[var(--muted-foreground)]">
              Every priority message and async clip has been triaged.
            </p>
          </div>
          {lastTriaged && (
            <button
              type="button"
              onClick={undoLastTriage}
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--secondary)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
            >
              Undo last triage
            </button>
          )}
        </div>
      ) : (
        <div
          key={snapKey}
          role="listbox"
          aria-label="Triage message list"
          className="iz-panel iz-triage-snap overflow-hidden rounded-[var(--radius)] divide-y divide-[var(--border)]"
        >
          {items.map((item, idx) => {
            const focused = idx === activeIdx;
            return (
              <div
                key={item.id}
                role="option"
                aria-selected={focused}
                tabIndex={focused ? 0 : -1}
                onClick={() => {
                  setActiveIdx(idx);
                  onSelect?.(item);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    setActiveIdx(idx);
                    onSelect?.(item);
                  }
                }}
                className={`iz-row group relative flex min-h-[52px] items-center justify-between gap-3 px-3 py-2.5 text-left ${
                  focused ? "bg-[var(--muted)]" : "bg-[var(--surface)]"
                }`}
              >
                {focused && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--iz-violet)]"
                  />
                )}

                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      item.unread ? "bg-[var(--highlight)]" : "bg-transparent"
                    }`}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`truncate text-[13px] ${
                          item.unread
                            ? "font-semibold text-[var(--foreground)]"
                            : "font-medium text-[var(--iz-ink-secondary)]"
                        }`}
                      >
                        {item.sender}
                      </span>
                      <StatusBadge status={item.status} showLabel={item.status !== "channel"} />
                      {item.clipDuration && (
                        <span className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border)] bg-[var(--secondary)] px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-[var(--iz-highlight-ink)]">
                          <VideoCamera className="h-3 w-3" weight="regular" aria-hidden="true" />
                          <span>{item.clipDuration}</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-[13px] text-[var(--foreground)]">
                      <span>{item.subject}</span>
                      <span className="text-[var(--muted-foreground)]"> — {item.snippet}</span>
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <div
                    className={`items-center gap-1 ${
                      focused ? "iz-kbd-fade flex" : "hidden group-hover:flex"
                    }`}
                  >
                    <button
                      type="button"
                      aria-label={`Archive ${item.subject}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        triageItem(idx, "Archived");
                      }}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--input)] bg-[var(--secondary)] px-2 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
                    >
                      <Archive className="h-3 w-3" weight="regular" aria-hidden="true" />
                      {showShortcutHints && <kbd className="font-mono text-[10px]">E</kbd>}
                    </button>
                    <button
                      type="button"
                      aria-label={`Snooze ${item.subject}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        triageItem(idx, "Snoozed");
                      }}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--input)] bg-[var(--secondary)] px-2 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
                    >
                      <Clock className="h-3 w-3" weight="regular" aria-hidden="true" />
                      {showShortcutHints && <kbd className="font-mono text-[10px]">H</kbd>}
                    </button>
                    <button
                      type="button"
                      aria-label={`Reply to ${item.subject}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onReply?.(item);
                      }}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--input)] bg-[var(--secondary)] px-2 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
                    >
                      <ArrowBendUpLeft className="h-3 w-3" weight="regular" aria-hidden="true" />
                      {showShortcutHints && <kbd className="font-mono text-[10px]">R</kbd>}
                    </button>
                  </div>

                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    {item.timestamp}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {lastTriaged && items.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="iz-cmdk-pop iz-panel-elevated flex items-center justify-between gap-3 rounded-[var(--radius)] px-3.5 py-2 text-xs text-[var(--popover-foreground)]"
        >
          <span className="truncate">
            {lastTriaged.action} &ldquo;{lastTriaged.item.subject}&rdquo;
          </span>
          <button
            type="button"
            onClick={undoLastTriage}
            className="shrink-0 font-medium text-[var(--iz-highlight-ink)] hover:underline"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
