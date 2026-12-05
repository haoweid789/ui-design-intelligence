"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

/**
 * Silicon compositor-only rack-tile-rise reveal with immediate above-fold visibility,
 * reduced-motion bypass, and IntersectionObserver availability fallback.
 * Wrap horizontal scroll tracks externally so offscreen right cards never stall at opacity 0.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.1,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setVisible(true);
      return;
    }

    if (node.getBoundingClientRect().top < window.innerHeight - 20) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--si-reveal-delay": `${delayMs}ms` } as CSSProperties}
      className={`si-reveal ${visible ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
