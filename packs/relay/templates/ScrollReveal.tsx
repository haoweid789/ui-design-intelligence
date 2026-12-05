"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

/**
 * Compositor-only conversational reveal matching Relay's message stream ease
 * (`cubic-bezier(0.16, 1, 0.3, 1)`), with immediate mount viewport check,
 * reduced-motion support, IntersectionObserver fallback, and passive scroll safety.
 * Note: For horizontal overflow tracks (`overflow-x-auto`), always wrap the outer
 * track rather than individual off-screen cards.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.08,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setVisible(true);
      return;
    }

    if (el.getBoundingClientRect().top < window.innerHeight - 24) {
      setVisible(true);
      return;
    }

    const reveal = (io: IntersectionObserver, onScroll: () => void) => {
      setVisible(true);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal(io, onScrollFallback);
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -24px 0px" },
    );

    const onScrollFallback = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 24) {
        reveal(io, onScrollFallback);
      }
    };

    io.observe(el);
    window.addEventListener("scroll", onScrollFallback, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--rl-delay": `${delayMs}ms` } as CSSProperties}
      className={`rl-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
