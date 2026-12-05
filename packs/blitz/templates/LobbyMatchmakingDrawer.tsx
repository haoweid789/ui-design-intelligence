"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle, Copy, GameController, UsersThree, WifiHigh } from "@phosphor-icons/react";

export interface LobbyPlayer {
  id: string;
  handle: string;
  role: string;
  ready: boolean;
}

const INITIAL_ROSTER: LobbyPlayer[] = [
  { id: "p1", handle: "ApexDrift", role: "Host · Rank #14", ready: true },
  { id: "p2", handle: "NovaPixel", role: "Co-Pilot", ready: true },
  { id: "p3", handle: "You (Guest)", role: "Challenger", ready: false },
];

const REGIONS = [
  { id: "na", label: "NA-East", ping: "18ms" },
  { id: "eu", label: "EU-West", ping: "34ms" },
  { id: "ap", label: "AP-South", ping: "22ms" },
];

/**
 * Interactive multiplayer game room matchmaking console featuring room code copy,
 * low-latency region pills, live squad readiness roster, and 3D squishy "Ready Up" CTA.
 */
export function LobbyMatchmakingDrawer({ roomCode = "ORBIT-882" }: { roomCode?: string }) {
  const [region, setRegion] = useState("na");
  const [roster, setRoster] = useState<LobbyPlayer[]>(INITIAL_ROSTER);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const meReady = roster.find((p) => p.id === "p3")?.ready ?? false;
  const readyCount = roster.filter((p) => p.ready).length;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function toggleReady() {
    setRoster((prev) => prev.map((p) => (p.id === "p3" ? { ...p, ready: !p.ready } : p)));
  }

  async function copyCode() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(roomCode);
      setCopyState("ok");
    } catch {
      setCopyState("error");
    }
    timerRef.current = setTimeout(() => setCopyState("idle"), 1800);
  }

  return (
    <section
      aria-label="Multiplayer Matchmaking Room"
      className="bz-drawer-enter overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--bz-shadow-card)]"
    >
      {/* Top Room Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tabular-nums">
          <UsersThree className="h-4 w-4 text-[var(--highlight)]" weight="fill" aria-hidden="true" />
          <span>SQUAD LOBBY · {readyCount}/{roster.length} READY</span>
        </div>

        <button
          type="button"
          onClick={copyCode}
          aria-label={`Copy room code ${roomCode}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 font-mono text-[11px] text-[var(--foreground)] hover:border-[var(--accent)] cursor-pointer"
        >
          <span aria-live="polite">
            {copyState === "ok"
              ? "COPIED"
              : copyState === "error"
                ? "COPY FAILED"
                : `ROOM: ${roomCode}`}
          </span>
          {copyState === "ok" ? (
            <Check className="h-3 w-3 text-[var(--highlight)]" aria-hidden="true" />
          ) : (
            <Copy className="h-3 w-3 text-[var(--muted-foreground)]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Region Selector Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] px-4 py-2.5 text-xs">
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase text-[var(--muted-foreground)]">
          <WifiHigh className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" /> Server
        </span>
        {REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={region === r.id}
            onClick={() => setRegion(r.id)}
            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${
              region === r.id
                ? "bg-[var(--highlight)] text-[var(--highlight-foreground)] font-bold"
                : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {r.label} · {r.ping}
          </button>
        ))}
      </div>

      {/* Squad Roster */}
      <div className="divide-y divide-[var(--border)]">
        {roster.map((player) => (
          <div key={player.id} className="flex items-center justify-between px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <GameController className="h-4 w-4 shrink-0 text-[var(--accent)]" weight="fill" aria-hidden="true" />
              <div className="min-w-0">
                <div className="truncate font-semibold text-[var(--foreground)]">{player.handle}</div>
                <div className="truncate font-mono text-[10px] text-[var(--muted-foreground)]">{player.role}</div>
              </div>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                player.ready
                  ? "bg-[var(--highlight-wash)] text-[var(--highlight)]"
                  : "bg-[var(--surface-2)] text-[var(--muted-foreground)]"
              }`}
            >
              {player.ready && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
              {player.ready ? "READY" : "WAITING"}
            </span>
          </div>
        ))}
      </div>

      {/* 3D Squishy Match CTA */}
      <div className="border-t border-[var(--border)] bg-[var(--surface-2)] p-3.5">
        <button
          type="button"
          aria-pressed={meReady}
          onClick={toggleReady}
          className={`flex w-full items-center justify-center gap-2 py-2.5 font-mono text-xs font-bold cursor-pointer ${
            meReady ? "bz-btn-lime" : "bz-btn-3d"
          }`}
        >
          <span>{meReady ? "READY — CANCEL QUEUE" : "READY UP & JOIN MATCH"}</span>
        </button>
      </div>
    </section>
  );
}
