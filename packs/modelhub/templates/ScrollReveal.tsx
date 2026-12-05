"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

/**
 * Modelhub compositor-only progressive scroll reveal with immediate above-the-fold
 * visibility detection, prefers-reduced-motion compliance, and no-JS/no-observer safety.
 * Wrap outer horizontal overflow containers rather than individual clipped cards.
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

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 24) {
      setVisible(true);
      return;
    }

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
      { threshold, rootMargin: "0px 0px -24px 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--mh-delay": `${delayMs}ms` } as CSSProperties}
      className={`mh-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
