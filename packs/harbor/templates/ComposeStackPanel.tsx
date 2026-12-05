"use client";

import { useEffect, useState } from "react";
import {
  ArrowsClockwise,
  Check,
  Copy,
  Cube,
  Network,
  Play,
  Stop,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type ContainerStatus } from "./StatusBadge";

export interface ComposeService {
  id: string;
  name: string;
  image: string;
  status: ContainerStatus;
  portMap: string;
  cpuPct: number;
  memoryMb: number;
  logs: string[];
}

export interface ComposeStackPanelProps {
  stackName?: string;
  manifestPath?: string;
  initialServices?: ComposeService[];
  className?: string;
}

const DEFAULT_SERVICES: ComposeService[] = [
  {
    id: "svc-gateway",
    name: "api-gateway",
    image: "northstar/api-gateway:2.14.0",
    status: "running",
    portMap: "0.0.0.0:8080->8080/tcp",
    cpuPct: 2.4,
    memoryMb: 128,
    logs: [
      "14:20:01Z INFO  harbor-rt  mounted /etc/harbor/routes.toml (ro)",
      "14:20:02Z INFO  gateway    listening on :8080 (TLS offload enabled)",
      "14:21:18Z INFO  healthz    200 OK · upstream pool healthy (3/3)",
    ],
  },
  {
    id: "svc-postgres",
    name: "postgres-primary",
    image: "arbor/postgres:16.4-alpine",
    status: "healthy",
    portMap: "127.0.0.1:5432->5432/tcp",
    cpuPct: 1.8,
    memoryMb: 312,
    logs: [
      "14:19:54Z INFO  pg-init    checkpoint complete: wrote 18 buffers (0.1%)",
      "14:19:55Z INFO  pg-ready   database system is ready to accept connections",
    ],
  },
  {
    id: "svc-valkey",
    name: "valkey-cache",
    image: "vesper/valkey-cache:7.2",
    status: "running",
    portMap: "127.0.0.1:6379->6379/tcp",
    cpuPct: 0.6,
    memoryMb: 64,
    logs: [
      "14:19:56Z INFO  cache      ready to accept connections tcp:6379",
      "14:21:04Z INFO  evict      hit ratio 97.4% across 41,280 keys",
    ],
  },
  {
    id: "svc-worker",
    name: "telemetry-worker",
    image: "kestrel/worker-rust:1.9.3",
    status: "degraded",
    portMap: "internal:9102/tcp",
    cpuPct: 4.9,
    memoryMb: 196,
    logs: [
      "14:20:42Z WARN  queue      batch flush took 412ms (threshold 300ms)",
      "14:21:10Z INFO  retry      re-synced 12 pending build cache spans",
    ],
  },
  {
    id: "svc-proxy",
    name: "edge-proxy",
    image: "vesper/edge-proxy:3.4.1",
    status: "exited",
    portMap: "0.0.0.0:443->8443/tcp",
    cpuPct: 0,
    memoryMb: 0,
    logs: [
      "14:18:11Z INFO  proxy      received SIGTERM from local-engine",
      "14:18:12Z INFO  proxy      graceful drain completed in 240ms (exit 0)",
    ],
  },
];

/**
 * Harbor local multi-container Compose stack orchestrator.
 * Provides per-service Start/Stop/Restart controls, copyable CLI chip with
 * cmd-copy-confirm feedback, tabular CPU/RAM metrics, and a panel-crisp-open
 * live container log drawer.
 */
export function ComposeStackPanel({
  stackName = "northstar-core-stack",
  manifestPath = "./compose.yaml",
  initialServices = DEFAULT_SERVICES,
  className = "",
}: ComposeStackPanelProps) {
  const [services, setServices] = useState<ComposeService[]>(initialServices);
  const [activeLogId, setActiveLogId] = useState<string | null>(
    initialServices[0]?.id ?? null
  );
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");

  const activeLogService =
    services.find((svc) => svc.id === activeLogId) ?? null;
  const runningCount = services.filter(
    (s) => s.status === "running" || s.status === "healthy"
  ).length;
  const cliCommand = `harbor compose -f ${manifestPath} up -d --build`;

  useEffect(() => {
    if (!activeLogId) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setActiveLogId(null);
      }
    };
    window.addEventListener("keydown", onEsc, true);
    return () => window.removeEventListener("keydown", onEsc, true);
  }, [activeLogId]);

  const updateServiceStatus = (id: string, nextStatus: ContainerStatus, note: string) => {
    setServices((prev) =>
      prev.map((svc) => {
        if (svc.id !== id) return svc;
        const isStopped = nextStatus === "exited" || nextStatus === "paused";
        return {
          ...svc,
          status: nextStatus,
          cpuPct: isStopped ? 0 : Math.max(0.8, svc.cpuPct || 1.4),
          memoryMb: isStopped ? 0 : Math.max(64, svc.memoryMb || 112),
          logs: [...svc.logs, note],
        };
      })
    );
    setLiveStatus(note);
  };

  const handleComposeUpAll = () => {
    setServices((prev) =>
      prev.map((svc) => ({
        ...svc,
        status: svc.status === "healthy" ? "healthy" : "running",
        cpuPct: svc.cpuPct || 1.2,
        memoryMb: svc.memoryMb || 96,
      }))
    );
    setLiveStatus(`Started all ${services.length} services in ${stackName}`);
  };

  const handleCopyCli = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(cliCommand).catch(() => {});
    }
    setCopiedCmd(true);
    setLiveStatus("Copied Compose CLI command");
    window.setTimeout(() => setCopiedCmd(false), 2200);
  };

  return (
    <section
      aria-label="Local Compose stack orchestrator"
      className={`hb-card overflow-hidden ${className}`.trim()}
    >
      <div className="sr-only" role="status" aria-live="polite">
        {liveStatus}
      </div>

      {/* Stack Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--app-bg)] px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Cube
            className="h-4 w-4 shrink-0 text-[var(--primary)]"
            weight="regular"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-[var(--foreground)]">
              {stackName}
            </h2>
            <p className="hb-mono text-[11px] text-[var(--muted-foreground)]">
              {manifestPath} · {runningCount}/{services.length} active
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleComposeUpAll}
            className="hb-btn-primary"
          >
            <Play className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            Compose Up
          </button>
          <button
            type="button"
            onClick={handleCopyCli}
            className={`hb-btn-outline hb-mono text-xs ${
              copiedCmd ? "hb-copy-confirm" : ""
            }`}
          >
            {copiedCmd ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                Copied CLI
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy CLI
              </>
            )}
          </button>
        </div>
      </div>

      {/* Service Rows */}
      <div className="divide-y divide-[var(--hb-border-subtle)]">
        {services.map((svc) => {
          const isRunning =
            svc.status === "running" ||
            svc.status === "healthy" ||
            svc.status === "degraded";
          const isLogOpen = activeLogId === svc.id;
          return (
            <div
              key={svc.id}
              className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition-colors ${
                isLogOpen
                  ? "bg-[var(--hb-surface-active)]"
                  : "hover:bg-[var(--hb-surface-hover)]"
              }`}
            >
              <div className="min-w-[200px] flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--foreground)]">
                    {svc.name}
                  </span>
                  <StatusBadge status={svc.status} compact />
                </div>
                <div className="hb-mono mt-1 flex flex-wrap items-center gap-3 text-[11px] text-[var(--muted-foreground)]">
                  <span>{svc.image}</span>
                  <span className="inline-flex items-center gap-1">
                    <Network className="h-3 w-3" aria-hidden="true" />
                    {svc.portMap}
                  </span>
                </div>
              </div>

              <div className="hb-mono flex items-center gap-4 text-xs text-[var(--muted-foreground)]">
                <span className="w-16 text-right">
                  {svc.cpuPct.toFixed(1)}% CPU
                </span>
                <span className="w-20 text-right">{svc.memoryMb} MB</span>
              </div>

              <div className="flex items-center gap-1.5">
                {isRunning ? (
                  <button
                    type="button"
                    aria-label={`Stop ${svc.name}`}
                    onClick={() =>
                      updateServiceStatus(
                        svc.id,
                        "exited",
                        `14:24:01Z INFO  ${svc.name}  stopped cleanly (exit 0)`
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--hb-surface-hover)]"
                  >
                    <Stop className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    aria-label={`Start ${svc.name}`}
                    onClick={() =>
                      updateServiceStatus(
                        svc.id,
                        "running",
                        `14:24:05Z INFO  ${svc.name}  container started on ${svc.portMap}`
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--hb-emerald-border)] bg-[var(--hb-emerald-wash)] text-[var(--hb-emerald-ink)]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  aria-label={`Restart ${svc.name}`}
                  onClick={() =>
                    updateServiceStatus(
                      svc.id,
                      "running",
                      `14:24:09Z INFO  ${svc.name}  restarted container cleanly`
                    )
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--hb-surface-hover)]"
                >
                  <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-expanded={isLogOpen}
                  onClick={() => setActiveLogId(isLogOpen ? null : svc.id)}
                  className={`hb-mono inline-flex h-8 items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[11px] font-medium transition-colors ${
                    isLogOpen
                      ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--hb-surface-hover)]"
                  }`}
                >
                  <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
                  Logs
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expandable Live Container Log Stream */}
      {activeLogService && (
        <div
          role="region"
          aria-label={`Live logs for ${activeLogService.name}`}
          className="hb-panel-open border-t"
          style={{
            backgroundColor: "var(--hb-code-bg)",
            color: "var(--hb-code-foreground)",
            borderColor: "var(--hb-code-border)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-5 py-2.5"
            style={{ borderColor: "var(--hb-code-border)" }}
          >
            <span className="hb-mono flex items-center gap-2 text-xs">
              <TerminalWindow
                className="h-3.5 w-3.5"
                style={{ color: "var(--hb-blue-light)" }}
                aria-hidden="true"
              />
              <span>harbor logs -f {activeLogService.name}</span>
            </span>
            <button
              type="button"
              onClick={() => setActiveLogId(null)}
              aria-label="Close log stream"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] border"
              style={{
                borderColor: "var(--hb-border-dark-control)",
                color: "var(--hb-code-foreground)",
              }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <pre className="hb-mono overflow-x-auto px-5 py-3.5 text-xs leading-relaxed">
            {activeLogService.logs.join("\n")}
          </pre>
        </div>
      )}
    </section>
  );
}
