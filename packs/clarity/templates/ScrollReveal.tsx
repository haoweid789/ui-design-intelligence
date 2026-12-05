"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

/**
 * Compositor-only Clarity scroll reveal using editorial deceleration (--ease-editorial),
 * html.js-ready No-JS visibility guarantee, immediate mount viewport check,
 * prefers-reduced-motion compliance, and passive scroll fallback.
 * Note: For horizontal overflow tracks (`overflow-x-auto`), wrap the outer container.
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

    const onScrollFallback = () => {
      if (el.getBoundingClientRect().top < window.innerHeight - 24) {
        setVisible(true);
        io.disconnect();
        window.removeEventListener("scroll", onScrollFallback);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            io.disconnect();
            window.removeEventListener("scroll", onScrollFallback);
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -24px 0px" },
    );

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
      style={{ "--cl-delay": `${delayMs}ms` } as CSSProperties}
      className={`cl-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
