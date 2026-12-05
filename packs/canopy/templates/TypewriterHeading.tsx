"use client";

import { useEffect, useRef, useState } from "react";

export interface TypewriterHeadingProps {
  lines: string[];
  as?: "h2" | "h3";
  className?: string;
  speedMs?: number;
}

/**
 * Zero-CLS Geist Mono typewriter heading with semantic accent cursor, chromatic h2-glitch snap, and sr-only accessible text.
 */
export function TypewriterHeading({
  lines,
  as = "h2",
  className = "",
  speedMs = 24,
}: TypewriterHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const fullText = lines.join("\n");
  const totalLen = fullText.length;

  const [started, setStarted] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [glitched, setGlitched] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setStarted(true);
      setCharCount(totalLen);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 24) {
      setStarted(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setStarted(true);
            obs.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [totalLen]);

  useEffect(() => {
    if (!started) return;
    if (charCount >= totalLen) {
      setGlitched(true);
      return;
    }
    const timer = setTimeout(() => {
      setCharCount((c) => Math.min(totalLen, c + 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [started, charCount, totalLen, speedMs]);

  const isTyping = started && charCount < totalLen;
  const typedLines = fullText.slice(0, charCount).split("\n");
  const Tag = as;

  return (
    <Tag ref={ref} className={`relative ${className}`}>
      <span className="sr-only">{lines.join(" ")}</span>

      <span className="invisible select-none block" aria-hidden="true">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </span>

      <span
        className={`absolute inset-0 block ${glitched ? "h2-glitch" : ""}`}
        aria-hidden="true"
      >
        {lines.map((_line, i) => {
          const text = typedLines[i] ?? "";
          const showCursor = isTyping && i === Math.max(0, typedLines.length - 1);
          return (
            <span key={i} className="block">
              {text}
              {showCursor && (
                <span className="ml-0.5 inline-block h-[0.88em] w-[0.42em] align-middle bg-[var(--accent)]" />
              )}
              {!text && !showCursor ? "\u00A0" : null}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
