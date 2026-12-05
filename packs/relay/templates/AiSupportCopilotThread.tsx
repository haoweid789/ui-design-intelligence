"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneTilt, Robot, Sparkle, User } from "@phosphor-icons/react";

export interface CopilotMessage {
  id: string;
  sender: "customer" | "ai" | "agent";
  text: string;
  time: string;
}

const INITIAL_THREAD: CopilotMessage[] = [
  {
    id: "m1",
    sender: "customer",
    text: "Hi! Our SSO callback URL changed after rotating domains and our team is locked out.",
    time: "10:14 AM",
  },
  {
    id: "m2",
    sender: "ai",
    text: "Draft suggestion: I verified workspace_882 and queued a verified recovery link + SAML ACS update.",
    time: "10:14 AM",
  },
];

const QUICK_MACROS = [
  "Send verified 2FA reset link",
  "Issue prorated invoice credit ($29)",
  "Escalate to Tier-2 Solutions",
];

/**
 * Interactive AI support copilot thread composer implementing Relay v2.2.0
 * electric-blue agent replies, midnight escalation header, directional message
 * stream choreography, and 100% semantic CSS variable binding for Light/Dark parity.
 */
export function AiSupportCopilotThread({
  initialMessages = INITIAL_THREAD,
}: {
  initialMessages?: CopilotMessage[];
}) {
  const [messages, setMessages] = useState<CopilotMessage[]>(initialMessages);
  const [draft, setDraft] = useState("Sending your recovery link now — check your inbox in 30s.");
  const [resolved, setResolved] = useState(false);

  function sendReply(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${prev.length + 1}`,
        sender: "agent",
        text: draft.trim(),
        time: "Just now",
      },
    ]);
    setDraft("");
  }

  return (
    <section
      aria-label="AI Support Copilot Thread"
      className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--rl-shadow-card)]"
    >
      {/* Midnight Escalation & Ticket Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--rl-surface-navy)] px-4 py-2.5 text-[var(--rl-navy-foreground)]">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Robot className="h-4 w-4 text-[var(--rl-navy-accent)]" weight="fill" aria-hidden="true" />
          <span className="font-mono tabular-nums">Ticket #RLY-2041</span>
          <span className="opacity-70" aria-hidden="true">·</span>
          <span>Workspace SSO Recovery</span>
        </div>
        <button
          type="button"
          aria-pressed={resolved}
          onClick={() => setResolved((r) => !r)}
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase transition-colors cursor-pointer ${
            resolved
              ? "bg-[var(--rl-success-solid)] text-[var(--rl-success-solid-fg)]"
              : "bg-[var(--rl-navy-pill-bg)] text-[var(--rl-navy-foreground)] hover:bg-[var(--rl-navy-pill-hover)]"
          }`}
        >
          {resolved ? "Resolved" : "Mark Resolved"}
        </button>
      </div>

      {/* Directional Message Stream */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Conversation messages"
        className="max-h-72 space-y-3 overflow-y-auto bg-[var(--surface)] p-4"
      >
        {messages.map((msg) => {
          const isCustomer = msg.sender === "customer";
          return (
            <div
              key={msg.id}
              className={`flex ${isCustomer ? "justify-start rl-msg-left" : "justify-end rl-msg-right"}`}
            >
              <div
                className={`max-w-[82%] rounded-[var(--radius-card)] px-3.5 py-2.5 text-xs leading-relaxed ${
                  isCustomer
                    ? "border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)]"
                    : msg.sender === "ai"
                    ? "border border-[var(--rl-blue-border)] bg-[var(--rl-blue-tint)] text-[var(--foreground)]"
                    : "bg-[var(--primary)] text-[var(--primary-foreground)]"
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] tabular-nums opacity-80">
                  {msg.sender === "ai" ? (
                    <Sparkle className="h-3 w-3 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                  ) : (
                    <User className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span className="uppercase">{msg.sender}</span>
                  <span aria-hidden="true">·</span>
                  <span>{msg.time}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Macro Workflow Pills & Reply Composer */}
      <div className="space-y-2.5 border-t border-[var(--border)] bg-[var(--background)] p-3.5">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick support macros">
          {QUICK_MACROS.map((macro) => (
            <button
              key={macro}
              type="button"
              onClick={() => setDraft(macro)}
              className="rl-pill-pop rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
            >
              + {macro}
            </button>
          ))}
        </div>

        <form onSubmit={sendReply} className="flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Reply draft"
            placeholder="Write a reply or insert AI macro..."
            className="flex-1 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-[var(--primary)] px-3.5 py-2 text-xs font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-95 active:scale-[0.985] cursor-pointer"
          >
            <PaperPlaneTilt className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </section>
  );
}
