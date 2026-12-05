"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  threshold?: number;
}

/**
 * Stark monochrome architectural scroll reveal with immediate mount viewport check,
 * reduced-motion compliance, and IntersectionObserver fallback so content never stalls invisible.
 * For horizontal scroll containers (`overflow-x-auto`), wrap the outer track rather than individual cards.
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
      style={{ "--mo-delay": `${delayMs}ms` } as CSSProperties}
      className={`mo-reveal mo-reveal ${visible ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
