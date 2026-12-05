"use client";

import { useState } from "react";
import { Fire, GameController, Play, Trophy, UsersThree } from "@phosphor-icons/react";

export interface ArcadeGameCard {
  id: string;
  title: string;
  genre: "Action" | "Racing" | "Puzzle";
  players: string;
  badge: string;
  gradient: string;
}

const DEFAULT_GAMES: ArcadeGameCard[] = [
  {
    id: "g1",
    title: "Orbit Drift Turbo",
    genre: "Racing",
    players: "2,840",
    badge: "HOT",
    gradient: "var(--bz-grad-blue)",
  },
  {
    id: "g2",
    title: "Hexa Siege .IO",
    genre: "Action",
    players: "3,180",
    badge: "2P",
    gradient: "var(--bz-grad-magenta)",
  },
  {
    id: "g3",
    title: "Prism Shift Logic",
    genre: "Puzzle",
    players: "1,490",
    badge: "NEW",
    gradient: "var(--bz-grad-teal)",
  },
];

/**
 * Interactive high-density browser game discovery grid
 * implementing Blitz v2.2.0 squircle tiles, semantic dual-mode tokens, and tactile 3D Play trigger.
 */
export function ArcadeGameTileGrid({ games = DEFAULT_GAMES }: { games?: ArcadeGameCard[] }) {
  const [genre, setGenre] = useState<"All" | ArcadeGameCard["genre"]>("All");
  const [launchedId, setLaunchedId] = useState<string>(games[0]?.id ?? DEFAULT_GAMES[0].id);

  const visible = games.filter((g) => genre === "All" || g.genre === genre);
  const activeGame = games.find((g) => g.id === launchedId) ?? games[0] ?? DEFAULT_GAMES[0];

  return (
    <section
      aria-label="Game Discovery Grid"
      className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] p-4 sm:p-5 space-y-4"
    >
      {/* Genre Filter Pills + Active Session Readout */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by genre">
          {(["All", "Action", "Racing", "Puzzle"] as const).map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={genre === g}
              onClick={() => setGenre(g)}
              className={`rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                genre === g
                  ? "bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] tabular-nums text-[var(--foreground)]"
        >
          <Fire className="h-3.5 w-3.5 text-[var(--highlight)]" weight="fill" aria-hidden="true" />
          <span>NOW READY: {activeGame.title}</span>
        </div>
      </div>

      {/* Squircle Game Tiles */}
      {visible.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
          <p className="font-mono text-xs font-semibold text-[var(--foreground)]">
            No {genre} arenas available
          </p>
          <button
            type="button"
            onClick={() => setGenre("All")}
            className="rounded-[var(--radius)] bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-foreground)] cursor-pointer"
          >
            Show All Arenas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {visible.map((game) => {
            const isCurrent = game.id === activeGame.id;
            return (
              <article
                key={game.id}
                style={{ background: game.gradient }}
                className={`bz-squircle-card group flex flex-col justify-between p-4 ${
                  isCurrent ? "border-[var(--highlight)]" : "border-[var(--border)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[var(--tile-badge-bg)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--tile-badge-fg)]">
                    {game.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-[var(--tile-muted)]">
                    <UsersThree className="h-3.5 w-3.5" aria-hidden="true" />
                    {game.players}
                  </span>
                </div>

                <div className="my-5 flex items-center gap-2.5 text-[var(--tile-foreground)]">
                  <GameController className="h-6 w-6 shrink-0 text-[var(--tile-icon)]" weight="fill" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-bold leading-tight">{game.title}</h3>
                    <div className="font-mono text-[10.5px] text-[var(--tile-muted)]">{game.genre} Arena</div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setLaunchedId(game.id)}
                  className="bz-btn-3d flex w-full items-center justify-center gap-1.5 py-2 font-mono text-xs font-bold cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                  <span>{isCurrent ? "STAGE LOADED" : "PLAY INSTANTLY"}</span>
                </button>
              </article>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--muted-foreground)] pt-1">
        <span className="inline-flex items-center gap-1.5">
          <Trophy className="h-3.5 w-3.5 text-[var(--highlight)]" weight="fill" aria-hidden="true" />
          60FPS WEBGL CONTAINER · ZERO INSTALL
        </span>
        <span className="tabular-nums">PING 18ms</span>
      </div>
    </section>
  );
}
