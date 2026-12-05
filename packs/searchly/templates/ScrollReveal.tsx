"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  threshold?: number;
}

/**
 * Searchly progressive scroll reveal with mount viewport inspection,
 * IntersectionObserver fallback, and strict prefers-reduced-motion compliance.
 * Wrap outer horizontal scroll tracks instead of individual off-screen items.
 */
export function ScrollReveal({
  children,
  delayMs = 0,
  className = "",
  threshold = 0.08,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 24) {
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
      { threshold, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--sr-delay": `${delayMs}ms` } as CSSProperties}
      className={`sr-reveal ${visible ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
