"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

/**
 * Compositor-only Workstation scroll reveal with immediate above-the-fold check,
 * prefers-reduced-motion compliance, and IntersectionObserver availability fallback.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 24) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setVisible(false);
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -36px 0px", threshold }
    );

    io.observe(el);
    return () => {
      window.cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--ws-delay": `${delayMs}ms` } as CSSProperties}
      className={`ws-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
