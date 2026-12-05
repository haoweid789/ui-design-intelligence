"use client";

import { useState } from "react";
import {
  ArrowsClockwise,
  CaretRight,
  CheckCircle,
  WarningCircle,
  WebhooksLogo,
} from "@phosphor-icons/react";

export interface WebhookEvent {
  id: string;
  event: string;
  endpoint: string;
  status: 200 | 422 | 500;
  latencyMs: number;
  timestamp: string;
  payload: string;
}

const DEFAULT_EVENTS: WebhookEvent[] = [
  {
    id: "wh_evt_91a4f",
    event: "email.delivered",
    endpoint: "https://hooks.example.com/mail",
    status: 200,
    latencyMs: 34,
    timestamp: "16:21:08 UTC",
    payload: `{"type":"email.delivered","email_id":"cph_992a","to":"alex@example.com"}`,
  },
  {
    id: "wh_evt_91a4e",
    event: "email.bounced",
    endpoint: "https://hooks.example.com/mail",
    status: 422,
    latencyMs: 62,
    timestamp: "16:19:41 UTC",
    payload: `{"type":"email.bounced","reason":"mailbox_full","to":"bad@example.com"}`,
  },
  {
    id: "wh_evt_91a4d",
    event: "domain.dkim.verified",
    endpoint: "https://hooks.example.com/dns",
    status: 200,
    latencyMs: 18,
    timestamp: "16:14:02 UTC",
    payload: `{"type":"domain.dkim.verified","domain":"mail.example.com","selector":"cph2026"}`,
  },
];

/**
 * Cipher interactive webhook delivery & signature inspector with HTTP status filtering,
 * smooth CSS-grid expandable signed JSON payloads, and instant manual event replay feedback.
 */
export function WebhookDeliveryTable({
  initialEvents = DEFAULT_EVENTS,
}: {
  initialEvents?: WebhookEvent[];
}) {
  const [events, setEvents] = useState<WebhookEvent[]>(initialEvents);
  const [filter, setFilter] = useState<"all" | "2xx" | "errors">("all");
  const [expandedId, setExpandedId] = useState<string>(initialEvents[0]?.id ?? "");
  const [replayedId, setReplayedId] = useState<string | null>(null);

  const visible = events.filter((ev) => {
    if (filter === "2xx") return ev.status < 400;
    if (filter === "errors") return ev.status >= 400;
    return true;
  });

  function replayEvent(id: string) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id ? { ...ev, status: 200, latencyMs: 28, timestamp: "Just now" } : ev
      )
    );
    setReplayedId(id);
    setTimeout(() => setReplayedId(null), 1600);
  }

  return (
    <section
      aria-label="Webhook Delivery Inspector"
      className="cp-card-sheen overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)]"
    >
      {/* Top Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cp-surface-deep)] px-4 py-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--foreground)]">
          <WebhooksLogo className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Signed Webhook Deliveries</span>
        </div>

        <div className="flex items-center gap-1 font-mono text-[11px]">
          {(["all", "2xx", "errors"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-[var(--radius-sm)] px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                filter === key
                  ? "bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold"
                  : "border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Event Rows */}
      <div className="divide-y divide-[var(--border)]">
        {visible.map((ev) => {
          const isOpen = expandedId === ev.id;
          const isOk = ev.status < 400;
          return (
            <div key={ev.id} className="bg-[var(--card)]">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? "" : ev.id)}
                  className="inline-flex items-center gap-2 font-mono text-left text-[var(--foreground)] cursor-pointer"
                >
                  <CaretRight
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 text-[var(--muted-foreground)] transition-transform ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  />
                  {isOk ? (
                    <CheckCircle
                      className="h-4 w-4 text-[var(--success)]"
                      weight="fill"
                      aria-hidden="true"
                    />
                  ) : (
                    <WarningCircle
                      className="h-4 w-4 text-[var(--destructive)]"
                      weight="fill"
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-semibold">{ev.event}</span>
                  <span className="hidden sm:inline text-[var(--muted-foreground)]">{ev.id}</span>
                </button>

                <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
                  <span
                    className={`rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-semibold ${
                      isOk
                        ? "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]"
                        : "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]"
                    }`}
                  >
                    HTTP {ev.status}
                  </span>
                  <span className="text-[var(--muted-foreground)]">{ev.latencyMs}ms</span>
                  <span className="hidden md:inline text-[var(--muted-foreground)]">
                    {ev.timestamp}
                  </span>
                  <button
                    type="button"
                    onClick={() => replayEvent(ev.id)}
                    className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10.5px] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <ArrowsClockwise className="h-3 w-3" aria-hidden="true" />
                    <span>{replayedId === ev.id ? "Sent" : "Replay"}</span>
                  </button>
                </div>
              </div>

              <div className="cp-accordion-body" data-open={isOpen ? "true" : "false"}>
                <div>
                  <div className="border-t border-[var(--border)] bg-[var(--cp-surface-deep)] px-4 py-3 font-mono text-[11px] space-y-1.5">
                    <div className="text-[var(--muted-foreground)]">POST {ev.endpoint}</div>
                    <pre className="overflow-x-auto text-[var(--foreground)]">{ev.payload}</pre>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {visible.length === 0 && (
          <div className="flex flex-col items-center gap-2 bg-[var(--card)] px-4 py-8 text-center">
            <p className="font-mono text-xs text-[var(--muted-foreground)]">
              No webhook events match the current filter.
            </p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              Show all deliveries
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
