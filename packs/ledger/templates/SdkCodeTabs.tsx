"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

const SNIPPETS = {
  node: `const paymentIntent = await ledger.paymentIntents.create({\n  amount: 4200,\n  currency: "usd",\n  automatic_payment_methods: { enabled: true },\n});`,
  python: `intent = ledger.PaymentIntent.create(\n  amount=4200,\n  currency="usd",\n  automatic_payment_methods={"enabled": True},\n)`,
  curl: `curl https://api.example.com/v1/payment_intents \\\n  -u EXAMPLE_API_KEY: \\\n  -d amount=4200 \\\n  -d currency=usd`,
} as const;

type Lang = keyof typeof SNIPPETS;

export function SdkCodeTabs() {
  const [lang, setLang] = useState<Lang>("node");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang]);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    timerRef.current = setTimeout(() => setCopyStatus("idle"), 2500);
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--ld-code-border)] bg-[var(--ld-code-bg)] text-[var(--ld-code-foreground)] shadow-[var(--ld-shadow-elevated)]">
      <div className="flex items-center justify-between border-b border-[var(--ld-code-border)] px-4 py-2.5">
        <div role="tablist" aria-label="SDK language" className="flex items-center gap-1.5">
          {(["node", "python", "curl"] as Lang[]).map((key) => {
            const selected = lang === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setLang(key)}
                className={`rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                  selected
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "text-[var(--ld-code-muted)] hover:bg-[var(--ld-code-border)] hover:text-[var(--ld-code-foreground)]"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent)] transition-opacity hover:opacity-85 cursor-pointer"
        >
          {copyStatus === "copied" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy"}</span>
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--ld-code-foreground)]">
        <code>{SNIPPETS[lang]}</code>
      </pre>
    </div>
  );
}
