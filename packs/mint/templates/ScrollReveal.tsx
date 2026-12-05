"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  threshold?: number;
}

/**
 * Mint Developer Docs progressive scroll reveal with html.js-ready no-JS safety,
 * immediate mount viewport check, reduced-motion bypass, IntersectionObserver trigger-once,
 * and passive scroll fallback. Wrap outer horizontal scroll tracks rather than individual tiles.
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

    const isInViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight - 24 && rect.bottom > 0;
    };

    if (isInViewport()) {
      setVisible(true);
      return;
    }

    let revealed = false;
    const revealNow = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealNow();
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -24px 0px" },
    );

    const onScroll = () => {
      if (isInViewport()) {
        revealNow();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--mt-delay": `${delayMs}ms` } as CSSProperties}
      className={`mt-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
