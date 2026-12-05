"use client";

import { useState } from "react";
import { Check, Copy, PaperPlaneTilt } from "@phosphor-icons/react";

type SdkLang = "node" | "go" | "curl";

function buildSnippet(lang: SdkLang, recipient: string): string {
  const safeTo = recipient.trim() || "dev@example.com";
  if (lang === "node") {
    return `import { Cipher } from "cipher-sdk";

const cipher = new Cipher(process.env.CIPHER_API_KEY);

await cipher.emails.send({
  from: "team@example.com",
  to: ["${safeTo}"],
  subject: "Deployment verified",
  html: "<p>Build #412 live on edge.</p>",
});`;
  }
  if (lang === "go") {
    return `client := cipher.NewClient(os.Getenv("CIPHER_API_KEY"))

params := &cipher.SendEmailRequest{
  From:    "team@example.com",
  To:      []string{"${safeTo}"},
  Subject: "Deployment verified",
}
sent, err := client.Emails.Send(params)`;
  }
  return `curl -X POST https://api.example.com/v1/emails \\
  -H "Authorization: Bearer cph_live_99a1..." \\
  -H "Content-Type: application/json" \\
  -d '{"from":"team@example.com","to":["${safeTo}"]}'`;
}

/**
 * Cipher interactive API tester with semantic silver top-edge hairline sheen,
 * multi-language SDK switcher (Node, Go, cURL), editable recipient field,
 * live test-send simulation, and tabular-nums delivery telemetry.
 */
export function SdkEmailTester() {
  const [lang, setLang] = useState<SdkLang>("node");
  const [recipient, setRecipient] = useState("dev@example.com");
  const [copyState, setCopyState] = useState<"idle" | "ok" | "error">("idle");
  const [dispatchCount, setDispatchCount] = useState(0);

  const snippet = buildSnippet(lang, recipient);
  const lastLatencyMs = 34 + ((dispatchCount * 7) % 15);
  const lastId = `cph_9x4${dispatchCount}k`;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopyState("ok");
    } catch {
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 1600);
  };

  return (
    <div className="cp-card-sheen relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)]">
      {/* Top toolbar: SDK language selector + copy & dispatch actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="SDK language">
          {(["node", "go", "curl"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={lang === k}
              onClick={() => setLang(k)}
              className={`rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                lang === k
                  ? "bg-[var(--foreground)] text-[var(--background)] font-medium"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="cipher-sdk-recipient">
            Test recipient email
          </label>
          <input
            id="cipher-sdk-recipient"
            type="email"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="dev@example.com"
            className="w-40 rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--cp-surface-deep)] px-2 py-1 font-mono text-[11px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
          >
            {copyState === "ok" ? (
              <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
            <span>
              {copyState === "ok" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setDispatchCount((c) => c + 1)}
            className="cp-btn-primary inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-medium cursor-pointer"
          >
            <PaperPlaneTilt className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>Test Send</span>
          </button>
        </div>
      </div>

      {/* Inset SDK code pane */}
      <pre className="overflow-x-auto bg-[var(--cp-surface-deep)] p-4 font-mono text-xs leading-relaxed text-[var(--foreground)]">
        <code>{snippet}</code>
      </pre>

      {/* Telemetry footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2 font-mono text-[11px] tabular-nums">
        <span className="inline-flex items-center gap-1.5 text-[var(--muted-foreground)]">
          <span
            className="cp-live-dot h-1.5 w-1.5 rounded-full bg-[var(--success)]"
            aria-hidden="true"
          />
          <span>
            DKIM: <strong className="text-[var(--foreground)]">Verified</strong> · TLS 1.3
          </span>
        </span>
        <span
          role="status"
          aria-live="polite"
          className={
            dispatchCount > 0
              ? "rounded-[var(--radius-sm)] bg-[var(--accent-wash)] px-2 py-0.5 text-[var(--accent)]"
              : "text-[var(--muted-foreground)]"
          }
        >
          {dispatchCount > 0
            ? `200 OK · id=${lastId} (${lastLatencyMs}ms)`
            : "Ready to dispatch"}
        </span>
      </div>
    </div>
  );
}
