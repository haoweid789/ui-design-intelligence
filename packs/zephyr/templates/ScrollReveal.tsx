"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

/**
 * Zephyr compositor-only blueprint scan reveal with html.js-ready no-JS safety,
 * immediate mount viewport check, IntersectionObserver trigger-once disconnect,
 * passive scroll fallback, and prefers-reduced-motion compliance.
 * Note: For horizontal overflow containers (`overflow-x-auto`), wrap the outer
 * track rather than individual off-screen right cards.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.1,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js-ready");
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setShown(true);
      return;
    }

    const revealIfVisible = (): boolean => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 24 && rect.bottom > 0) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (revealIfVisible()) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setShown(true);
            obs.disconnect();
            window.removeEventListener("scroll", onScrollFallback);
            break;
          }
        }
      },
      { rootMargin: "0px 0px -36px 0px", threshold },
    );

    const onScrollFallback = () => {
      if (revealIfVisible()) {
        obs.disconnect();
        window.removeEventListener("scroll", onScrollFallback);
      }
    };

    obs.observe(el);
    window.addEventListener("scroll", onScrollFallback, { passive: true });

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--zp-delay": `${delayMs}ms` } as CSSProperties}
      className={`zp-reveal ${shown ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
