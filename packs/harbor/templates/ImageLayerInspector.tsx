"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  Check,
  Copy,
  Cpu,
  Gauge,
  Package,
  ShieldCheck,
  Stack,
  X,
  XCircle,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type TargetArch = "linux/arm64" | "linux/amd64";
export type LayerKind = "base" | "deps" | "app" | "rebuilt";

export interface ImageLayer {
  id: string;
  digest: string;
  instruction: string;
  sizeMb: number;
  cached: boolean;
  kind: LayerKind;
  durationMs: number;
  filesChanged: number;
}

export interface OciImageSpec {
  id: string;
  repo: string;
  tag: string;
  digest: string;
  signed: boolean;
  cacheHitPct: number;
  unpackedMb: number;
  compressedMb: number;
  layersByArch: Record<TargetArch, ImageLayer[]>;
}

export interface ImageLayerInspectorProps {
  images?: OciImageSpec[];
  cacheBudgetGb?: number;
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  onPullSample?: () => void;
  onRetry?: () => void;
  className?: string;
}

const DEFAULT_IMAGES: OciImageSpec[] = [
  {
    id: "api-gateway",
    repo: "northstar/api-gateway",
    tag: "2.14.0",
    digest: "sha256:9f4b2c8a71d0e5f34b8a6c11e904d2f7a8b1c4e31d8a",
    signed: true,
    cacheHitPct: 94.2,
    unpackedMb: 148.4,
    compressedMb: 54.6,
    layersByArch: {
      "linux/arm64": [
        {
          id: "l1",
          digest: "sha256:1a8e4c92d31f",
          instruction: "FROM registry.northstar.example.com/base/distroless:24",
          sizeMb: 28.4,
          cached: true,
          kind: "base",
          durationMs: 12,
          filesChanged: 142,
        },
        {
          id: "l2",
          digest: "sha256:4d7f9b20a18c",
          instruction: "RUN install-ca-certs && groupadd -r harbor",
          sizeMb: 6.2,
          cached: true,
          kind: "deps",
          durationMs: 18,
          filesChanged: 19,
        },
        {
          id: "l3",
          digest: "sha256:7b3c1e66f02a",
          instruction: "COPY --from=builder /deps/vendor /app/vendor",
          sizeMb: 68.9,
          cached: true,
          kind: "deps",
          durationMs: 42,
          filesChanged: 846,
        },
        {
          id: "l4",
          digest: "sha256:c91d5a44e87b",
          instruction: "COPY --from=builder /out/gateway-bin /app/gateway",
          sizeMb: 36.1,
          cached: true,
          kind: "app",
          durationMs: 31,
          filesChanged: 4,
        },
        {
          id: "l5",
          digest: "sha256:f20a8e71b95d",
          instruction: "COPY ./config/routes.toml /etc/harbor/routes.toml",
          sizeMb: 8.8,
          cached: false,
          kind: "rebuilt",
          durationMs: 285,
          filesChanged: 3,
        },
      ],
      "linux/amd64": [
        {
          id: "l1-x",
          digest: "sha256:2b9f5d03e42a",
          instruction: "FROM registry.northstar.example.com/base/distroless:24",
          sizeMb: 31.0,
          cached: true,
          kind: "base",
          durationMs: 14,
          filesChanged: 144,
        },
        {
          id: "l2-x",
          digest: "sha256:5e8a0c31b29d",
          instruction: "RUN install-ca-certs && groupadd -r harbor",
          sizeMb: 6.4,
          cached: true,
          kind: "deps",
          durationMs: 19,
          filesChanged: 19,
        },
        {
          id: "l3-x",
          digest: "sha256:8c4d2f77a13b",
          instruction: "COPY --from=builder /deps/vendor /app/vendor",
          sizeMb: 71.2,
          cached: true,
          kind: "deps",
          durationMs: 49,
          filesChanged: 846,
        },
        {
          id: "l4-x",
          digest: "sha256:d02e6b55f98c",
          instruction: "COPY --from=builder /out/gateway-bin /app/gateway",
          sizeMb: 39.4,
          cached: false,
          kind: "rebuilt",
          durationMs: 410,
          filesChanged: 4,
        },
      ],
    },
  },
  {
    id: "worker-rust",
    repo: "kestrel/worker-rust",
    tag: "1.9.3",
    digest: "sha256:6c1e9f04a5b28d73c41e2f88b7a0c5d9e2f1a4b6",
    signed: true,
    cacheHitPct: 88.5,
    unpackedMb: 74.2,
    compressedMb: 28.9,
    layersByArch: {
      "linux/arm64": [
        {
          id: "k1",
          digest: "sha256:aa12bc34de56",
          instruction: "FROM registry.kestrel.example.com/base/minimal:12",
          sizeMb: 19.6,
          cached: true,
          kind: "base",
          durationMs: 9,
          filesChanged: 82,
        },
        {
          id: "k2",
          digest: "sha256:bb23cd45ef67",
          instruction: "COPY --from=cargo /target/release/kestrel-worker /usr/bin/",
          sizeMb: 42.8,
          cached: true,
          kind: "app",
          durationMs: 36,
          filesChanged: 1,
        },
        {
          id: "k3",
          digest: "sha256:cc34de56fa78",
          instruction: "COPY ./migrations /var/lib/kestrel/migrations",
          sizeMb: 11.8,
          cached: false,
          kind: "rebuilt",
          durationMs: 190,
          filesChanged: 14,
        },
      ],
      "linux/amd64": [
        {
          id: "k1-x",
          digest: "sha256:dd45ef67ab89",
          instruction: "FROM registry.kestrel.example.com/base/minimal:12",
          sizeMb: 21.1,
          cached: true,
          kind: "base",
          durationMs: 11,
          filesChanged: 82,
        },
        {
          id: "k2-x",
          digest: "sha256:ee56fa78bc90",
          instruction: "COPY --from=cargo /target/release/kestrel-worker /usr/bin/",
          sizeMb: 45.4,
          cached: true,
          kind: "app",
          durationMs: 41,
          filesChanged: 1,
        },
        {
          id: "k3-x",
          digest: "sha256:ff67ab89cd01",
          instruction: "COPY ./migrations /var/lib/kestrel/migrations",
          sizeMb: 11.8,
          cached: false,
          kind: "rebuilt",
          durationMs: 205,
          filesChanged: 14,
        },
      ],
    },
  },
];

const KIND_COLOR: Record<LayerKind, string> = {
  base: "var(--chart-3)",
  deps: "var(--chart-2)",
  app: "var(--chart-1)",
  rebuilt: "var(--chart-4)",
};

/**
 * Harbor OCI image layer breakdown & build cache gauge inspector.
 * Implements staggered layer-bar-stack fills, arch switching, cmd-copy-confirm
 * pull/SHA copy with polite live announcement, panel-crisp-open layer detail
 * drawer, and Loading / Empty / Error states.
 */
export function ImageLayerInspector({
  images = DEFAULT_IMAGES,
  cacheBudgetGb = 40,
  state = "ready",
  errorMessage = "dial unix /var/run/harbor.sock: connection refused (exit 125)",
  onPullSample,
  onRetry,
  className = "",
}: ImageLayerInspectorProps) {
  const [selectedImageId, setSelectedImageId] = useState(images[0]?.id ?? "");
  const [arch, setArch] = useState<TargetArch>("linux/arm64");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState("");
  const [inspectedLayer, setInspectedLayer] = useState<ImageLayer | null>(null);

  const activeImage =
    images.find((img) => img.id === selectedImageId) ?? images[0];
  const layers = activeImage ? activeImage.layersByArch[arch] ?? [] : [];
  const totalMb = layers.reduce((acc, l) => acc + l.sizeMb, 0);
  const maxLayerMb = Math.max(...layers.map((l) => l.sizeMb), 1);
  const cachedCount = layers.filter((l) => l.cached).length;
  const cachedMb = layers
    .filter((l) => l.cached)
    .reduce((acc, l) => acc + l.sizeMb, 0);
  const computedHitPct =
    totalMb > 0 ? Math.round((cachedMb / totalMb) * 1000) / 10 : 0;

  useEffect(() => {
    if (!inspectedLayer) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setInspectedLayer(null);
      }
    };
    window.addEventListener("keydown", onEsc, true);
    return () => window.removeEventListener("keydown", onEsc, true);
  }, [inspectedLayer]);

  const handleCopy = (key: string, value: string, announcement: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setLiveStatus(announcement);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  if (state === "loading") {
    return (
      <section
        aria-label="OCI image layer inspector loading"
        className={`hb-card p-5 ${className}`.trim()}
      >
        <div className="hb-mono text-xs text-[var(--muted-foreground)]">
          Inspecting OCI manifest and layer index...
        </div>
        <div className="mt-4 space-y-2.5">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="hb-skeleton h-10 w-full" />
          ))}
        </div>
      </section>
    );
  }

  if (state === "error") {
    return (
      <section
        role="alert"
        className={`rounded-[var(--radius)] border p-5 ${className}`.trim()}
        style={{
          backgroundColor: "var(--hb-crimson-wash)",
          borderColor: "var(--hb-crimson-border)",
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <XCircle
              className="mt-0.5 h-5 w-5 shrink-0"
              style={{ color: "var(--hb-crimson-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-sm font-semibold text-[var(--foreground)]">
                Unable to reach local Harbor engine
              </h2>
              <p className="hb-mono mt-1 text-xs text-[var(--muted-foreground)]">
                {errorMessage}
              </p>
            </div>
          </div>
          {onRetry && (
            <button type="button" onClick={onRetry} className="hb-btn-primary">
              Retry Connection
            </button>
          )}
        </div>
      </section>
    );
  }

  if (state === "empty" || !activeImage) {
    return (
      <section
        className={`hb-card flex flex-col items-start gap-3 p-6 ${className}`.trim()}
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]">
          <Package className="h-5 w-5" weight="regular" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base font-medium text-[var(--foreground)]">
            No OCI images pulled on local-engine
          </h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Pull a signed base image or build from a local Containerfile to inspect
            layer sizes and build cache reuse.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {onPullSample && (
            <button type="button" onClick={onPullSample} className="hb-btn-primary">
              Pull Sample Image
            </button>
          )}
          <code className="hb-mono rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--muted)] px-3 py-2 text-xs text-[var(--foreground)]">
            harbor pull northstar/api-gateway:2.14.0
          </code>
        </div>
      </section>
    );
  }

  const pullCommand = `harbor pull --platform ${arch} ${activeImage.repo}:${activeImage.tag}`;

  return (
    <section
      aria-label="OCI image layer and build cache inspector"
      className={`hb-card overflow-hidden ${className}`.trim()}
    >
      <div className="sr-only" role="status" aria-live="polite">
        {liveStatus}
      </div>

      {/* Header + Image & Arch Switchers */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--app-bg)] px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Stack
            className="h-4 w-4 shrink-0 text-[var(--primary)]"
            weight="regular"
            aria-hidden="true"
          />
          <h2 className="truncate text-sm font-semibold text-[var(--foreground)]">
            OCI Layer &amp; Build Cache Inspector
          </h2>
          {activeImage.signed && (
            <span className="hb-mono inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--hb-emerald-border)] bg-[var(--hb-emerald-wash)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--hb-emerald-ink)]">
              <ShieldCheck className="h-3 w-3" weight="regular" aria-hidden="true" />
              SIGNED
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Select OCI image"
            className="flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            {images.map((img) => {
              const selected = img.id === activeImage.id;
              return (
                <button
                  key={img.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedImageId(img.id);
                    setInspectedLayer(null);
                  }}
                  className={`hb-mono rounded-[var(--radius-xs)] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {img.repo.split("/")[1]}:{img.tag}
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Select target architecture"
            className="flex items-center gap-0.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            {(["linux/arm64", "linux/amd64"] as TargetArch[]).map((target) => {
              const selected = target === arch;
              return (
                <button
                  key={target}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setArch(target);
                    setInspectedLayer(null);
                  }}
                  className={`hb-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-2 py-1 text-[11px] font-medium transition-colors ${
                    selected
                      ? "bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Cpu className="h-3 w-3" weight="regular" aria-hidden="true" />
                  {target.replace("linux/", "")}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Build Cache Hit-Rate Gauge + Pull CLI Chip */}
      <div className="grid gap-4 border-b border-[var(--border)] px-5 py-4 md:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="hb-mono inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              <Gauge className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
              Build Cache Reuse
            </span>
            <span className="hb-mono text-xs font-semibold text-[var(--foreground)]">
              {computedHitPct.toFixed(1)}% ({cachedCount}/{layers.length} layers)
            </span>
          </div>

          <div
            role="meter"
            aria-label="Build cache reuse percentage"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={computedHitPct}
            className="flex h-2.5 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--muted)]"
          >
            <div
              key={`${activeImage.id}-${arch}-cached`}
              className="hb-layer-bar h-full"
              style={{
                width: `${computedHitPct}%`,
                backgroundColor: "var(--chart-2)",
              }}
            />
            <div
              key={`${activeImage.id}-${arch}-rebuilt`}
              className="hb-layer-bar h-full"
              style={{
                width: `${Math.max(0, 100 - computedHitPct)}%`,
                backgroundColor: "var(--chart-4)",
                "--hb-delay": "90ms",
              } as CSSProperties}
            />
          </div>

          <div className="hb-mono flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
            <span>Unpacked {totalMb.toFixed(1)} MB · Compressed {activeImage.compressedMb.toFixed(1)} MB</span>
            <span>Budget {cacheBudgetGb} GB</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2">
          <span className="hb-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
            CLI Pull Command
          </span>
          <div className="hb-terminal flex items-center justify-between gap-2 px-3 py-2">
            <code className="hb-mono truncate text-xs">{pullCommand}</code>
            <button
              type="button"
              onClick={() =>
                handleCopy("pull", pullCommand, `Copied pull command for ${activeImage.repo}`)
              }
              aria-label="Copy pull command"
              className={`hb-mono inline-flex shrink-0 items-center gap-1 rounded-[var(--radius-xs)] border px-2 py-1 text-[11px] font-medium transition-colors ${
                copiedKey === "pull" ? "hb-copy-confirm" : ""
              }`}
              style={{
                borderColor:
                  copiedKey === "pull"
                    ? "var(--hb-emerald-border)"
                    : "var(--hb-border-dark-control)",
                color:
                  copiedKey === "pull"
                    ? "var(--success)"
                    : "var(--hb-code-foreground)",
              }}
            >
              {copiedKey === "pull" ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* OCI Layer-Size Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="hb-mono border-b border-[var(--border)] bg-[var(--muted)] text-[11px] uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
              <th className="px-5 py-2.5 font-medium">Instruction &amp; Digest</th>
              <th className="px-3 py-2.5 font-medium">Cache</th>
              <th className="px-3 py-2.5 font-medium">Layer Share</th>
              <th className="px-5 py-2.5 text-right font-medium">Size</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--hb-border-subtle)]">
            {layers.map((layer, idx) => {
              const widthPct = Math.max(6, Math.round((layer.sizeMb / maxLayerMb) * 100));
              const isSelected = inspectedLayer?.id === layer.id;
              return (
                <tr
                  key={layer.id}
                  onClick={() => setInspectedLayer(layer)}
                  className={`transition-colors ${
                    isSelected
                      ? "bg-[var(--hb-surface-active)]"
                      : "hover:bg-[var(--hb-surface-hover)]"
                  }`}
                >
                  <td className="max-w-[380px] px-5 py-3">
                    <div className="hb-mono truncate text-xs font-medium text-[var(--foreground)]">
                      {layer.instruction}
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="hb-mono text-[11px] text-[var(--muted-foreground)]">
                        {layer.digest}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(
                            layer.id,
                            layer.digest,
                            `Copied digest ${layer.digest}`
                          );
                        }}
                        aria-label={`Copy digest ${layer.digest}`}
                        className={`hb-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] ${
                          copiedKey === layer.id ? "hb-copy-confirm" : ""
                        }`}
                      >
                        {copiedKey === layer.id ? (
                          <Check className="h-2.5 w-2.5 text-[var(--success)]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                        )}
                        {copiedKey === layer.id ? "Copied" : "SHA"}
                      </button>
                    </div>
                  </td>

                  <td className="px-3 py-3 whitespace-nowrap">
                    <StatusBadge
                      status={layer.cached ? "healthy" : "degraded"}
                      label={layer.cached ? "Cached" : "Rebuilt"}
                      compact
                    />
                  </td>

                  <td className="min-w-[150px] px-3 py-3">
                    <div className="h-2 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--muted)]">
                      <div
                        key={`${activeImage.id}-${arch}-${layer.id}`}
                        className="hb-layer-bar h-full rounded-[var(--radius-xs)]"
                        style={
                          {
                            width: `${widthPct}%`,
                            backgroundColor: KIND_COLOR[layer.kind],
                            "--hb-delay": `${Math.min(idx, 6) * 45}ms`,
                          } as CSSProperties
                        }
                      />
                    </div>
                  </td>

                  <td className="hb-mono px-5 py-3 text-right text-xs font-medium whitespace-nowrap text-[var(--foreground)]">
                    {layer.sizeMb.toFixed(1)} MB
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Slide-Open Layer Detail Panel */}
      {inspectedLayer && (
        <div
          role="region"
          aria-label="Selected OCI layer details"
          className="hb-panel-open border-t border-[var(--border)] bg-[var(--muted)] px-5 py-3.5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="hb-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                Layer Detail · {inspectedLayer.digest}
              </div>
              <div className="hb-mono text-xs text-[var(--foreground)]">
                {inspectedLayer.instruction}
              </div>
              <div className="hb-mono flex flex-wrap gap-4 pt-1 text-[11px] text-[var(--muted-foreground)]">
                <span>Size: {inspectedLayer.sizeMb.toFixed(1)} MB</span>
                <span>Build step: {inspectedLayer.durationMs}ms</span>
                <span>Files touched: {inspectedLayer.filesChanged}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setInspectedLayer(null)}
              aria-label="Close layer details"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
