"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            window.removeEventListener("scroll", onScrollFallback);
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -24px 0px" },
    );

    const onScrollFallback = () => {
      if (el.getBoundingClientRect().top < window.innerHeight - 24) {
        setVisible(true);
        observer.disconnect();
        window.removeEventListener("scroll", onScrollFallback);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScrollFallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ "--cf-delay": `${delayMs}ms` } as CSSProperties}
      className={`cf-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
