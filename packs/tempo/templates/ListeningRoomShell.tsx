"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  List,
  MagnifyingGlass,
  MusicNotes,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  SpeakerHigh,
  SpeakerSlash,
  Waveform,
  X,
} from "@phosphor-icons/react";

export interface ListeningNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface TransportTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSec: number;
  quality?: string;
  coverToken?: "--tm-cover-1" | "--tm-cover-2" | "--tm-cover-3" | "--tm-cover-4";
}

const DEFAULT_NAV: ListeningNavItem[] = [
  { id: "room", label: "Listening Room" },
  { id: "queue", label: "Track Queue", badge: "12" },
  { id: "stems", label: "Stem Mixer", badge: "4" },
  { id: "analytics", label: "Loudness" },
  { id: "settings", label: "Studio Settings" },
];

const DEFAULT_TRACK: TransportTrack = {
  id: "tr-01",
  title: "Midnight Tape Loop",
  artist: "Vesper & Northstar",
  album: "Late Session IV",
  durationSec: 222,
  quality: "24-bit FLAC",
  coverToken: "--tm-cover-1",
};

function formatTimecode(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export interface ListeningRoomShellProps {
  brand?: string;
  navItems?: ListeningNavItem[];
  activeId?: string;
  onSelectNav?: (id: string) => void;
  onOpenCommand?: () => void;
  nowPlaying?: TransportTrack;
  playing?: boolean;
  onTogglePlay?: () => void;
  onPrevTrack?: () => void;
  onNextTrack?: () => void;
  progressSec?: number;
  onSeekSec?: (nextSec: number) => void;
  headerActions?: ReactNode;
  children: ReactNode;
}

/**
 * Token-driven Tempo Audio Studio listening-room shell featuring a universal skip link,
 * collapsible sidebar & accessible mobile dialog drawer (nested Esc + focus restore),
 * ⌘K search trigger, and sticky bottom transport bar with playback voltage orb.
 */
export function ListeningRoomShell({
  brand = "Tempo Studio",
  navItems = DEFAULT_NAV,
  activeId = "room",
  onSelectNav,
  onOpenCommand,
  nowPlaying = DEFAULT_TRACK,
  playing,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  progressSec,
  onSeekSec,
  headerActions,
  children,
}: ListeningRoomShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalNav, setInternalNav] = useState(activeId);
  const [internalPlaying, setInternalPlaying] = useState(false);
  const [internalProgress, setInternalProgress] = useState(64);
  const [volume, setVolume] = useState(78);
  const [muted, setMuted] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentNav = onSelectNav ? activeId : internalNav;
  const selectNav = onSelectNav ?? setInternalNav;
  const isPlaying = playing !== undefined ? playing : internalPlaying;
  const currentSec = progressSec !== undefined ? progressSec : internalProgress;
  const durationSec = Math.max(1, nowPlaying.durationSec);
  const clampedSec = Math.min(durationSec, Math.max(0, currentSec));

  function handleTogglePlay() {
    const next = !isPlaying;
    if (onTogglePlay) {
      onTogglePlay();
    } else {
      setInternalPlaying(next);
    }
    setAnnouncement(
      next
        ? `Playing ${nowPlaying.title} by ${nowPlaying.artist}`
        : `Paused ${nowPlaying.title}`,
    );
  }

  function handleSeek(nextSec: number) {
    if (onSeekSec) {
      onSeekSec(nextSec);
    } else {
      setInternalProgress(nextSec);
    }
  }

  function handleToggleMute() {
    setMuted((prev) => {
      const next = !prev;
      setAnnouncement(next ? "Master output muted" : `Master output restored to ${volume}%`);
      return next;
    });
  }

  function closeMobileDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!onOpenCommand) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenCommand();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenCommand]);

  const coverVar = nowPlaying.coverToken ?? "--tm-cover-1";

  return (
    <div className="tm-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-pill)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--primary-foreground)]"
      >
        Skip to listening deck
      </a>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="flex flex-1 min-h-0">
        <aside
          aria-label="Studio navigation rail"
          className="hidden lg:flex lg:w-60 lg:shrink-0 lg:flex-col border-r border-[var(--border)] bg-[var(--app-bg)] p-4"
        >
          <div className="flex items-center gap-2.5 px-2 pb-5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--tm-shadow-orb)]">
              <Waveform className="h-4 w-4" weight="bold" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight truncate text-[var(--foreground)]">
                {brand}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                48 kHz · Master Bus
              </div>
            </div>
          </div>

          <nav aria-label="Primary studio sections" className="space-y-1 flex-1">
            {navItems.map((item) => {
              const isActive = currentNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => selectNav(item.id)}
                  className={`flex w-full items-center justify-between rounded-[var(--radius-pill)] px-3.5 py-2.5 text-left text-xs transition-colors ${
                    isActive
                      ? "bg-[var(--highlight)] text-[var(--foreground)] font-semibold"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--tm-surface-hover)] hover:text-[var(--foreground)] font-medium"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    {item.id === "stems" ? (
                      <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <MusicNotes className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[var(--muted-foreground)]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Session Room
            </div>
            <div className="mt-1 text-xs font-semibold text-[var(--foreground)]">
              Northstar Studio B
            </div>
            <div className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--success)]">
              -14.0 LUFS · Synced
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col min-w-0">
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--tm-topbar-bg)] backdrop-blur-md px-4 sm:px-6">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle studio navigation"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <List className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <span className="lg:hidden inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
                <Waveform className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              </span>
              <span className="font-bold tracking-tight text-sm truncate text-[var(--foreground)]">
                {navItems.find((n) => n.id === currentNav)?.label ?? brand}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--muted-foreground)] hover:border-[var(--tm-border-strong)] hover:text-[var(--foreground)] transition-colors"
                >
                  <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Search tracks, stems...</span>
                  <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                    ⌘K
                  </kbd>
                </button>
              )}
              {headerActions}
            </div>
          </header>

          {mobileOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile studio navigation"
              className="lg:hidden border-b border-[var(--border)] bg-[var(--surface)] p-3 space-y-1 shadow-[var(--tm-shadow-dialog)]"
            >
              {navItems.map((item) => {
                const isActive = currentNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      selectNav(item.id);
                      closeMobileDrawer();
                    }}
                    className={`flex w-full items-center justify-between rounded-[var(--radius-pill)] px-3.5 py-2 text-left text-xs ${
                      isActive
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-bold"
                        : "text-[var(--foreground)] hover:bg-[var(--tm-surface-hover)] font-medium"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="font-mono text-[10px] tabular-nums opacity-85">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <main id="main-content" className="flex-1 p-4 sm:p-6 pb-28">
            <div className="mx-auto w-full max-w-[1440px]">{children}</div>
          </main>
        </div>
      </div>

      <footer
        aria-label="Audio transport controls"
        className="sticky bottom-0 z-30 border-t border-[var(--border)] bg-[var(--tm-transport-bg)] backdrop-blur-md px-4 py-2.5 sm:px-6"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] sm:items-center">
          <div className="flex items-center gap-3 min-w-0">
            <div
              aria-hidden="true"
              style={{ backgroundImage: `var(${coverVar})` }}
              className="h-11 w-11 shrink-0 rounded-[var(--radius-btn)] border border-[var(--border)] flex items-center justify-center"
            >
              <Waveform className="h-4 w-4 text-[var(--foreground)] opacity-85" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-[var(--foreground)]">
                {nowPlaying.title}
              </div>
              <div className="truncate text-[11.5px] text-[var(--muted-foreground)]">
                {nowPlaying.artist} · {nowPlaying.album}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1.5 min-w-0">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous track"
                onClick={onPrevTrack}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:bg-[var(--tm-surface-hover)] hover:text-[var(--foreground)] transition-colors"
              >
                <SkipBack className="h-4 w-4" weight="fill" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={isPlaying ? `Pause ${nowPlaying.title}` : `Play ${nowPlaying.title}`}
                onClick={handleTogglePlay}
                className="tm-play-orb h-10 w-10"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" weight="fill" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px]" weight="fill" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={onNextTrack}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:bg-[var(--tm-surface-hover)] hover:text-[var(--foreground)] transition-colors"
              >
                <SkipForward className="h-4 w-4" weight="fill" aria-hidden="true" />
              </button>
            </div>

            <div className="flex w-full max-w-md items-center gap-2">
              <span className="tm-mono text-[10.5px] text-[var(--muted-foreground)]">
                {formatTimecode(clampedSec)}
              </span>
              <input
                type="range"
                min={0}
                max={durationSec}
                value={clampedSec}
                onChange={(e) => handleSeek(Number(e.target.value))}
                aria-label="Playback position"
                aria-valuetext={`${formatTimecode(clampedSec)} of ${formatTimecode(durationSec)}`}
                className="h-1.5 flex-1 accent-[var(--primary)]"
              />
              <span className="tm-mono text-[10.5px] text-[var(--muted-foreground)]">
                {formatTimecode(durationSec)}
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-end gap-2.5">
            {nowPlaying.quality && (
              <span className="rounded-[var(--radius-pill)] border border-[var(--info-border)] bg-[var(--info-wash)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--info)]">
                {nowPlaying.quality}
              </span>
            )}
            <button
              type="button"
              aria-label={muted ? "Unmute output" : "Mute output"}
              onClick={handleToggleMute}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:bg-[var(--tm-surface-hover)] hover:text-[var(--foreground)] transition-colors"
            >
              {muted || volume === 0 ? (
                <SpeakerSlash className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SpeakerHigh className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const next = Number(e.target.value);
                setVolume(next);
                if (next > 0 && muted) setMuted(false);
              }}
              aria-label="Master output volume"
              aria-valuetext={`${muted ? 0 : volume}%`}
              className="h-1.5 w-20 accent-[var(--primary)]"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
