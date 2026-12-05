"use client";

import { useState } from "react";
import {
  ChatCircle,
  Check,
  Copy,
  Heart,
  Repeat,
  SealCheck,
  TrendUp,
} from "@phosphor-icons/react";

export interface StreamPostItem {
  id: string;
  authorName: string;
  handle: string;
  initials: string;
  verified?: boolean;
  topic?: string;
  trendingLabel?: string;
  body: string;
  relativeTime: string;
  exactTime: string;
  likes: number;
  replies: number;
  reposts: number;
  hasMedia?: boolean;
  mediaCaption?: string;
}

export interface HairlinePostFeedProps {
  posts: StreamPostItem[];
  compactDensity?: boolean;
  timestampFormat?: "relative" | "exact";
  onReplyClick?: (post: StreamPostItem) => void;
  onResetFilters?: () => void;
}

/**
 * Unboxed hairline-divided social post rows inside the 640px reading rail,
 * supporting live heart pops, repost toggles, clipboard copy, and compact density.
 */
export function HairlinePostFeed({
  posts,
  compactDensity = false,
  timestampFormat = "relative",
  onReplyClick,
  onResetFilters,
}: HairlinePostFeedProps) {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [repostedIds, setRepostedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function toggleLike(id: string) {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleRepost(id: string) {
    setRepostedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleCopyLink(id: string) {
    const permalink = `https://microfeed.example.com/p/${id}`;
    try {
      await navigator.clipboard.writeText(permalink);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    }
  }

  if (posts.length === 0) {
    return (
      <div className="px-6 py-12 text-center">
        <p className="text-[15px] font-semibold text-[var(--foreground)]">
          No posts match the current view
        </p>
        <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
          Adjust your tab or search query to restore the conversation stream.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mf-btn-pill mt-4 inline-flex h-9 items-center px-4 text-xs font-semibold cursor-pointer"
          >
            Reset stream view
          </button>
        )}
      </div>
    );
  }

  return (
    <div role="feed" aria-label="Conversation stream">
      {posts.map((post) => {
        const isLiked = Boolean(likedIds[post.id]);
        const isReposted = Boolean(repostedIds[post.id]);
        const likeCount = post.likes + (isLiked ? 1 : 0);
        const repostCount = post.reposts + (isReposted ? 1 : 0);

        return (
          <article
            key={post.id}
            className={`mf-post-row mf-row-insert px-4 sm:px-6 ${
              compactDensity ? "py-2.5" : "py-3.5"
            }`}
          >
            {post.trendingLabel && (
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--mf-marker-bg)] px-2 py-0.5 text-[12px] text-[var(--mf-marker-ink)]">
                <TrendUp size={13} weight="bold" aria-hidden="true" />
                <span>Trending:</span>
                <strong className="font-semibold">{post.trendingLabel}</strong>
              </div>
            )}

            <div className="flex items-start gap-3">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-mono text-xs font-semibold text-[var(--foreground)]"
              >
                {post.initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[15px] leading-[1.4]">
                  <span className="font-semibold text-[var(--foreground)]">{post.authorName}</span>
                  {post.verified && (
                    <SealCheck
                      size={15}
                      weight="fill"
                      className="text-[var(--highlight)]"
                      aria-label="Verified author"
                    />
                  )}
                  <span className="text-[13px] text-[var(--muted-foreground)]">{post.handle}</span>
                  {post.topic && (
                    <span className="text-[13px] font-semibold text-[var(--highlight)]">
                      · {post.topic}
                    </span>
                  )}
                  <span className="mf-tabular ml-auto font-mono text-[12px] text-[var(--muted-foreground)]">
                    {timestampFormat === "exact" ? post.exactTime : post.relativeTime}
                  </span>
                </div>

                <p className="mt-1 text-[15px] leading-[1.45] text-[var(--foreground)]">
                  {post.body}
                </p>

                {post.hasMedia && post.mediaCaption && (
                  <div className="mt-2.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      Attached dispatch note
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--mf-ink-secondary)]">
                      {post.mediaCaption}
                    </p>
                  </div>
                )}

                <div className="mt-2 flex items-center gap-1">
                  <button
                    type="button"
                    aria-pressed={isLiked}
                    aria-label={isLiked ? "Unlike post" : "Like post"}
                    onClick={() => toggleLike(post.id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] transition-colors cursor-pointer ${
                      isLiked
                        ? "bg-[var(--mf-like-wash)] text-[var(--mf-like)] font-medium"
                        : "text-[var(--mf-ink-secondary)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <Heart
                      size={18}
                      weight={isLiked ? "fill" : "regular"}
                      className={isLiked ? "mf-heart-pop" : ""}
                      aria-hidden="true"
                    />
                    <span className="mf-tabular font-mono text-[12px]">
                      {likeCount.toLocaleString("en-US")}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-label="Reply to post"
                    onClick={() => onReplyClick?.(post)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] text-[var(--mf-ink-secondary)] hover:bg-[var(--surface)] cursor-pointer"
                  >
                    <ChatCircle size={18} weight="regular" aria-hidden="true" />
                    <span className="mf-tabular font-mono text-[12px]">
                      {post.replies.toLocaleString("en-US")}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={isReposted}
                    aria-label={isReposted ? "Undo repost" : "Repost entry"}
                    onClick={() => toggleRepost(post.id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] transition-colors cursor-pointer ${
                      isReposted
                        ? "bg-[var(--mf-repost-wash)] text-[var(--mf-repost)] font-medium"
                        : "text-[var(--mf-ink-secondary)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <Repeat
                      size={18}
                      weight={isReposted ? "bold" : "regular"}
                      className={isReposted ? "mf-repost-snap" : ""}
                      aria-hidden="true"
                    />
                    <span className="mf-tabular font-mono text-[12px]">
                      {repostCount.toLocaleString("en-US")}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-label="Copy post link"
                    onClick={() => handleCopyLink(post.id)}
                    className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[12px] text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] cursor-pointer"
                  >
                    {copiedId === post.id ? (
                      <>
                        <Check size={15} weight="bold" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} weight="regular" aria-hidden="true" />
                        <span>Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
