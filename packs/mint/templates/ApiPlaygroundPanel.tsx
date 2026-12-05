"use client";

import { useMemo, useState } from "react";
import {
  ArrowsClockwise,
  Check,
  Copy,
  LockSimple,
  Play,
  TerminalWindow,
} from "@phosphor-icons/react";
import { StatusBadge, type MintBadgeTone } from "./StatusBadge";

export type HttpMethod = Extract<MintBadgeTone, "get" | "post" | "put" | "patch" | "delete">;

export interface PlaygroundParam {
  name: string;
  location: "path" | "query" | "header";
  required?: boolean;
  defaultValue: string;
  description: string;
}

export interface PlaygroundResponse {
  status: number;
  statusText: string;
  latencyMs: number;
  body: Record<string, unknown>;
}

export interface ApiPlaygroundPanelProps {
  title?: string;
  method?: HttpMethod;
  baseUrl?: string;
  endpointPath?: string;
  params?: PlaygroundParam[];
  defaultPayload?: string;
  sampleResponse?: PlaygroundResponse;
  showTrace?: boolean;
  onExecute?: (req: {
    method: HttpMethod;
    url: string;
    params: Record<string, string>;
    body: string;
  }) => Promise<PlaygroundResponse> | PlaygroundResponse;
}

type SnippetLang = "curl" | "typescript" | "python" | "go";
type TraceStageId = "client-auth" | "edge-gateway" | "json-spec";

interface TraceTelemetryRow {
  key: string;
  value: string;
  timingMs: string;
  status: string;
  tone: "emerald" | "sky";
}

interface TraceStage {
  id: TraceStageId;
  step: string;
  title: string;
  meta: string;
  startMs: number;
  durationMs: number;
  barColorVar: string;
  rows: readonly TraceTelemetryRow[];
}

const SDK_TRACE_LABELS: Record<SnippetLang, { badge: string; agent: string }> = {
  curl: { badge: "cURL CLI", agent: "curl/8.7.1 (http2-openssl)" },
  typescript: { badge: "TypeScript SDK", agent: "northstar-ts/2.4.1 (node-22)" },
  python: { badge: "Python SDK", agent: "northstar-py/2.4.1 (httpx-0.28)" },
  go: { badge: "Go SDK", agent: "northstar-go/2.4.1 (net-http)" },
};

const DEFAULT_PARAMS: PlaygroundParam[] = [
  {
    name: "workspace_id",
    location: "path",
    required: true,
    defaultValue: "ws_kestrel_01",
    description: "Target workspace identifier",
  },
  {
    name: "limit",
    location: "query",
    required: false,
    defaultValue: "25",
    description: "Max webhook events per page (1-100)",
  },
];

const DEFAULT_BODY = JSON.stringify(
  {
    url: "https://hooks.arbor.example.com/ingest",
    events: ["deployment.ready", "schema.updated"],
    signing_secret_rotation: "30d",
  },
  null,
  2,
);

const DEFAULT_RESPONSE: PlaygroundResponse = {
  status: 201,
  statusText: "Created",
  latencyMs: 84,
  body: {
    id: "whk_01J9M4V8R2KESTREL",
    workspace_id: "ws_kestrel_01",
    status: "active",
    signing_algorithm: "hmac-sha256",
    delivery_rate: "99.98%",
    created_at: "2026-12-04T08:15:22Z",
  },
};

/**
 * Interactive Mint REST API "Try-It" request playground with live parameter interpolation,
 * multi-language SDK snippet generator (cURL, TypeScript, Python, Go), copy confirmation pop,
 * DOM-first API Request Trace Waterfall & Header Inspector, and animated JSON response reveal (mtJsonReveal).
 */
export function ApiPlaygroundPanel({
  title = "Try Endpoint",
  method = "post",
  baseUrl = "https://api.northstar.example.com",
  endpointPath = "/v2/workspaces/{workspace_id}/webhooks",
  params = DEFAULT_PARAMS,
  defaultPayload = DEFAULT_BODY,
  sampleResponse = DEFAULT_RESPONSE,
  showTrace = true,
  onExecute,
}: ApiPlaygroundPanelProps) {
  const [paramValues, setParamValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(params.map((p) => [p.name, p.defaultValue])),
  );
  const [requestBody, setRequestBody] = useState(defaultPayload);
  const [lang, setLang] = useState<SnippetLang>("curl");
  const [activeStageId, setActiveStageId] = useState<TraceStageId>("edge-gateway");
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [response, setResponse] = useState<PlaygroundResponse | null>(sampleResponse);
  const [runCount, setRunCount] = useState(1);

  const resolvedUrl = useMemo(() => {
    let url = `${baseUrl}${endpointPath}`;
    const queryParts: string[] = [];
    for (const p of params) {
      const val = paramValues[p.name] ?? p.defaultValue;
      if (p.location === "path") {
        url = url.replace(`{${p.name}}`, encodeURIComponent(val || p.defaultValue));
      } else if (p.location === "query" && val.trim().length > 0) {
        queryParts.push(`${encodeURIComponent(p.name)}=${encodeURIComponent(val)}`);
      }
    }
    return queryParts.length > 0 ? `${url}?${queryParts.join("&")}` : url;
  }, [baseUrl, endpointPath, params, paramValues]);

  const hasBody = method === "post" || method === "put" || method === "patch";

  const generatedSnippet = useMemo(() => {
    const upper = method.toUpperCase();
    if (lang === "curl") {
      return [
        `curl -X ${upper} "${resolvedUrl}" \\`,
        `  -H "Authorization: Bearer nst_live_9f83a1" \\`,
        `  -H "Content-Type: application/json"${hasBody ? " \\" : ""}`,
        ...(hasBody ? [`  -d '${requestBody.replace(/\n/g, " ")}'`] : []),
      ].join("\n");
    }
    if (lang === "typescript") {
      return [
        `const res = await fetch("${resolvedUrl}", {`,
        `  method: "${upper}",`,
        `  headers: {`,
        `    Authorization: "Bearer nst_live_9f83a1",`,
        `    "Content-Type": "application/json",`,
        `  },`,
        ...(hasBody ? [`  body: JSON.stringify(${requestBody}),`] : []),
        `});`,
        `const data = await res.json();`,
      ].join("\n");
    }
    if (lang === "python") {
      return [
        `import httpx`,
        ``,
        `response = httpx.request(`,
        `    "${upper}",`,
        `    "${resolvedUrl}",`,
        `    headers={"Authorization": "Bearer nst_live_9f83a1"},`,
        ...(hasBody ? [`    json=${requestBody},`] : []),
        `)`,
        `print(response.json())`,
      ].join("\n");
    }
    return [
      `req, _ := http.NewRequest("${upper}", "${resolvedUrl}", bodyReader)`,
      `req.Header.Set("Authorization", "Bearer nst_live_9f83a1")`,
      `req.Header.Set("Content-Type", "application/json")`,
      `resp, err := http.DefaultClient.Do(req)`,
    ].join("\n");
  }, [lang, method, resolvedUrl, hasBody, requestBody]);

  const traceTotalMs = Math.max(12, response?.latencyMs ?? sampleResponse.latencyMs);

  const traceStages = useMemo<readonly TraceStage[]>(() => {
    const authMs = Math.max(4, Math.round(traceTotalMs * 0.19));
    const edgeMs = Math.max(6, Math.round(traceTotalMs * 0.30));
    const specMs = Math.max(4, traceTotalMs - authMs - edgeMs);
    const sdkMeta = SDK_TRACE_LABELS[lang];
    const reqId = `req_01J9M${(410 + runCount * 17).toString(36).toUpperCase()}`;
    const payloadKb = (
      JSON.stringify(response?.body ?? sampleResponse.body).length / 1024
    ).toFixed(1);

    return [
      {
        id: "client-auth",
        step: "01",
        title: "Client Auth",
        meta: `${sdkMeta.badge} · TLS 1.3`,
        startMs: 0,
        durationMs: authMs,
        barColorVar: "var(--mt-ink-secondary)",
        rows: [
          {
            key: "x-sdk-runtime",
            value: sdkMeta.agent,
            timingMs: `${(authMs * 0.26).toFixed(1)}ms`,
            status: "SYNC",
            tone: "sky",
          },
          {
            key: "authorization",
            value: "Bearer nst_live_9f83••••",
            timingMs: `${(authMs * 0.40).toFixed(1)}ms`,
            status: "PASS",
            tone: "emerald",
          },
          {
            key: "tls-handshake",
            value: "TLSv1.3 · ALPN h2 · reused",
            timingMs: `${(authMs * 0.34).toFixed(1)}ms`,
            status: "PASS",
            tone: "emerald",
          },
        ],
      },
      {
        id: "edge-gateway",
        step: "02",
        title: "Edge Gateway",
        meta: "iad-02 · REST v2.4",
        startMs: authMs,
        durationMs: edgeMs,
        barColorVar: "var(--mt-emerald)",
        rows: [
          {
            key: "x-request-id",
            value: `${reqId} · iad-02`,
            timingMs: `${(edgeMs * 0.18).toFixed(1)}ms`,
            status: "PASS",
            tone: "emerald",
          },
          {
            key: "cache-control",
            value: "private, max-age=0, must-revalidate",
            timingMs: `${(edgeMs * 0.34).toFixed(1)}ms`,
            status: "HIT",
            tone: "sky",
          },
          {
            key: "schema-validate",
            value: `openapi-3.1 · ${method.toUpperCase()} ${endpointPath}`,
            timingMs: `${(edgeMs * 0.48).toFixed(1)}ms`,
            status: "PASS",
            tone: "emerald",
          },
        ],
      },
      {
        id: "json-spec",
        step: "03",
        title: "JSON Spec",
        meta: `OpenAPI 3.1 · ${payloadKb} KB`,
        startMs: authMs + edgeMs,
        durationMs: specMs,
        barColorVar: "var(--mt-emerald-deep)",
        rows: [
          {
            key: "schema-validate",
            value: "response-body · sha256:8f41c2a",
            timingMs: `${(specMs * 0.34).toFixed(1)}ms`,
            status: "PASS",
            tone: "emerald",
          },
          {
            key: "content-type",
            value: `application/json · br (${payloadKb} KB)`,
            timingMs: `${(specMs * 0.44).toFixed(1)}ms`,
            status: `${response?.status ?? sampleResponse.status}`,
            tone: "sky",
          },
          {
            key: "x-content-digest",
            value: "sha-256=:9f83a1c0e4b2:",
            timingMs: `${(specMs * 0.22).toFixed(1)}ms`,
            status: "PASS",
            tone: "emerald",
          },
        ],
      },
    ];
  }, [endpointPath, lang, method, response, runCount, sampleResponse, traceTotalMs]);

  const selectedStageIndex = useMemo(() => {
    const idx = traceStages.findIndex((s) => s.id === activeStageId);
    return idx >= 0 ? idx : 1;
  }, [activeStageId, traceStages]);

  const selectedStage = traceStages[selectedStageIndex];

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(generatedSnippet);
      }
    } catch {
      // Clipboard write may be blocked in sandboxed frames; keep UI feedback consistent.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = async () => {
    setRunning(true);
    try {
      if (onExecute) {
        const res = await onExecute({
          method,
          url: resolvedUrl,
          params: paramValues,
          body: requestBody,
        });
        setResponse(res);
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 180));
        setResponse({
          ...sampleResponse,
          latencyMs: 68 + ((runCount * 17) % 45),
          body: {
            ...sampleResponse.body,
            workspace_id: paramValues.workspace_id || "ws_kestrel_01",
            request_seq: runCount + 1,
          },
        });
      }
      setRunCount((c) => c + 1);
    } finally {
      setRunning(false);
    }
  };

  return (
    <section
      aria-label={title}
      className="mt-sheet-card overflow-hidden bg-[var(--card)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <StatusBadge tone={method} label={method.toUpperCase()} />
          <code className="mt-mono truncate text-xs font-medium text-[var(--foreground)]">
            {endpointPath}
          </code>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <LockSimple className="h-3 w-3 text-[var(--mt-emerald-deep)]" aria-hidden="true" />
          Bearer Auth
        </span>
      </div>

      <div className="space-y-4 p-4">
        {params.length > 0 && (
          <div className="space-y-2.5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Parameters
            </div>
            <div className="space-y-2">
              {params.map((param) => (
                <label key={param.name} className="block space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="mt-mono text-xs font-medium text-[var(--foreground)]">
                        {param.name}
                      </span>
                      <span className="mt-mono rounded border border-[var(--border)] bg-[var(--mt-surface-raised)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                        {param.location}
                      </span>
                    </span>
                    {param.required && (
                      <StatusBadge tone="required" label="REQUIRED" compact />
                    )}
                  </div>
                  <input
                    type="text"
                    value={paramValues[param.name] ?? ""}
                    onChange={(e) =>
                      setParamValues((prev) => ({
                        ...prev,
                        [param.name]: e.target.value,
                      }))
                    }
                    className="mt-mono h-8 w-full rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--background)] px-2.5 text-xs text-[var(--foreground)] focus:border-[var(--ring)] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {hasBody && (
          <label className="block space-y-1.5">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              JSON Body
            </span>
            <textarea
              rows={5}
              value={requestBody}
              onChange={(e) => setRequestBody(e.target.value)}
              className="mt-mono w-full rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--surface)] p-2.5 text-[11.5px] leading-relaxed text-[var(--foreground)] focus:border-[var(--ring)] focus:outline-none"
            />
          </label>
        )}

        <div className="mt-code-slab overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--mt-code-border)] bg-[var(--mt-code-surface)] px-3 py-2">
            <div role="tablist" aria-label="Request snippet language" className="flex items-center gap-1">
              {(["curl", "typescript", "python", "go"] as SnippetLang[]).map((tab) => {
                const selected = tab === lang;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setLang(tab)}
                    className={`rounded-[var(--radius-btn)] px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      selected
                        ? "bg-[var(--mt-code-bg)] font-semibold text-[var(--mt-code-emerald)]"
                        : "text-[var(--mt-code-muted)] hover:text-[var(--mt-code-fg)]"
                    }`}
                  >
                    {tab === "curl"
                      ? "cURL"
                      : tab === "typescript"
                        ? "TS"
                        : tab === "python"
                          ? "Python"
                          : "Go"}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy request snippet"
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
          <pre className="overflow-x-auto p-3 text-[11.5px] leading-relaxed text-[var(--mt-code-fg)]">
            <code>{generatedSnippet}</code>
          </pre>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
            <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
            Sandbox mode
          </span>
          <button
            type="button"
            disabled={running}
            onClick={handleSend}
            className="mt-primary-btn px-3.5 py-2 text-xs disabled:opacity-50"
          >
            {running ? (
              <ArrowsClockwise className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            )}
            <span>{running ? "Sending..." : "Send Request"}</span>
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {copied ? "Snippet copied to clipboard" : ""}
        </div>

        {response && (
          <div key={runCount} className="mt-json-reveal space-y-3">
            {showTrace && (
              <div
                role="region"
                aria-label="DOM-first API request trace waterfall and header inspector"
                className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span className="mt-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
                      Request Trace
                    </span>
                    <span className="mt-mono rounded border border-[var(--mt-border-strong)] bg-[var(--background)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--mt-ink-secondary)]">
                      {SDK_TRACE_LABELS[lang].badge}
                    </span>
                  </div>
                  <span className="mt-mono inline-flex items-center gap-1.5 rounded border border-[var(--success-border)] bg-[var(--success-wash)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--mt-emerald-deep)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--mt-emerald)]"
                      aria-hidden="true"
                    />
                    {response.status} {response.statusText} · {traceTotalMs}ms
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                  <span>3 STAGES</span>
                  <div className="flex items-center gap-3 tabular-nums" aria-hidden="true">
                    <span>0ms</span>
                    <span>{Math.round(traceTotalMs * 0.5)}ms</span>
                    <span>{traceTotalMs}ms</span>
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Selectable request trace stages"
                  className="divide-y divide-[var(--border)]"
                >
                  {traceStages.map((stage, idx) => {
                    const isSelected = stage.id === selectedStage.id;
                    const relation =
                      idx < selectedStageIndex
                        ? "upstream"
                        : idx === selectedStageIndex
                          ? "active"
                          : "downstream";
                    const leftPct = (stage.startMs / traceTotalMs) * 100;
                    const widthPct = (stage.durationMs / traceTotalMs) * 100;

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveStageId(stage.id)}
                        className={`relative grid w-full grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-1.5 px-3 py-2 text-left transition-colors ${
                          isSelected
                            ? "bg-[var(--mt-surface-active)]"
                            : "bg-[var(--card)] hover:bg-[var(--mt-surface-hover)]"
                        }`}
                      >
                        {isSelected && (
                          <span className="mt-rail-indicator" aria-hidden="true" />
                        )}
                        <span className="row-span-2 flex flex-col items-center self-stretch gap-1 pt-0.5">
                          <span
                            className={`mt-mono text-[11px] font-semibold leading-none ${
                              relation === "downstream"
                                ? "text-[var(--muted-foreground)]"
                                : "text-[var(--mt-emerald-deep)]"
                            }`}
                          >
                            {stage.step}
                          </span>
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                relation === "downstream"
                                  ? "var(--mt-sky)"
                                  : "var(--mt-emerald)",
                            }}
                            aria-hidden="true"
                          />
                          {idx < traceStages.length - 1 && (
                            <span
                              className="w-[1.5px] flex-1 min-h-2 rounded-full"
                              style={{
                                backgroundColor:
                                  relation === "upstream"
                                    ? "var(--mt-emerald)"
                                    : "var(--mt-border-strong)",
                              }}
                              aria-hidden="true"
                            />
                          )}
                        </span>

                        <span className="min-w-0">
                          <span
                            className={`block truncate text-[12.5px] font-semibold leading-tight ${
                              isSelected
                                ? "text-[var(--mt-emerald-deep)]"
                                : "text-[var(--foreground)]"
                            }`}
                          >
                            {stage.title}
                          </span>
                          <span className="mt-mono block truncate text-[11px] text-[var(--muted-foreground)]">
                            {stage.meta}
                          </span>
                        </span>

                        <span className="mt-mono text-right text-[11px] font-semibold text-[var(--foreground)]">
                          <span
                            className={
                              isSelected ? "text-[var(--mt-emerald-deep)]" : ""
                            }
                          >
                            {stage.durationMs}ms
                          </span>
                          <span
                            className="block text-[11px]"
                            style={{
                              color:
                                relation === "active"
                                  ? "var(--mt-emerald-deep)"
                                  : relation === "downstream"
                                    ? "var(--mt-sky-deep)"
                                    : "var(--muted-foreground)",
                            }}
                          >
                            {relation === "active"
                              ? "ACTIVE"
                              : relation === "upstream"
                                ? "UP"
                                : "NEXT"}
                          </span>
                        </span>

                        <span
                          className="relative col-span-2 block h-3.5 w-full overflow-hidden rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--mt-surface-raised)]"
                          style={{
                            backgroundImage:
                              "linear-gradient(90deg, transparent calc(50% - 1px), var(--chart-grid) calc(50% - 1px), var(--chart-grid) 50%, transparent 50%)",
                          }}
                          aria-hidden="true"
                        >
                          <span
                            className="absolute top-0.5 bottom-0.5 min-w-2 rounded-sm transition-opacity"
                            style={{
                              left: `${leftPct.toFixed(2)}%`,
                              width: `${widthPct.toFixed(2)}%`,
                              backgroundColor: isSelected
                                ? "var(--mt-emerald)"
                                : stage.barColorVar,
                              opacity:
                                relation === "active"
                                  ? 1
                                  : relation === "upstream"
                                    ? 0.85
                                    : 0.62,
                            }}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  key={`${selectedStage.id}-${lang}`}
                  className="mt-json-reveal border-t border-[var(--border)] bg-[var(--surface)]"
                  aria-live="polite"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--mt-surface-raised)] px-3 py-1.5 font-mono text-[11px]">
                    <span className="font-semibold uppercase tracking-[0.04em] text-[var(--mt-emerald-deep)]">
                      Stage {selectedStage.step} · {selectedStage.title}
                    </span>
                    <span className="text-[var(--muted-foreground)] tabular-nums">
                      t+{selectedStage.startMs}ms → t+
                      {selectedStage.startMs + selectedStage.durationMs}ms
                    </span>
                  </div>
                  <div className="divide-y divide-[var(--border)]">
                    {selectedStage.rows.map((row) => (
                      <div
                        key={row.key}
                        className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-3 py-1.5 font-mono text-[11px]"
                      >
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--foreground)]">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                row.tone === "emerald"
                                  ? "var(--mt-emerald)"
                                  : "var(--mt-sky)",
                            }}
                            aria-hidden="true"
                          />
                          {row.key}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-[var(--mt-ink-secondary)]">
                          {row.value}
                        </span>
                        <span className="inline-flex items-center gap-2 tabular-nums">
                          <span className="text-[var(--muted-foreground)]">
                            {row.timingMs}
                          </span>
                          <span
                            className="font-semibold"
                            style={{
                              color:
                                row.tone === "emerald"
                                  ? "var(--mt-emerald-deep)"
                                  : "var(--info)",
                            }}
                          >
                            {row.status}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--mt-code-border)] bg-[var(--mt-code-bg)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--mt-code-border)] bg-[var(--mt-code-surface)] px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="mt-mono inline-flex items-center rounded bg-[var(--success-wash)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--mt-emerald-deep)]">
                    {response.status} {response.statusText}
                  </span>
                  <span className="mt-mono text-[11px] text-[var(--mt-code-muted)]">
                    application/json
                  </span>
                </div>
                <span className="mt-mono text-[11px] text-[var(--mt-code-emerald)]">
                  {response.latencyMs} ms
                </span>
              </div>
              <pre className="max-h-56 overflow-auto p-3 text-[11.5px] leading-relaxed text-[var(--mt-code-fg)]">
                <code>{JSON.stringify(response.body, null, 2)}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
