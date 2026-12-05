"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Compositor-only commerce section reveal matching Kiosk's cubic-bezier(0.76, 0, 0.24, 1) expo curve.
 * Includes js-ready no-JS safety, immediate mount viewport check, reduced-motion guard, and IO disconnect.
 * Note: For horizontal overflow tracks (`overflow-x-auto`), wrap the outer track rather than individual cards.
 */
export function ScrollReveal({ children, className = "", delayMs = 0 }: ScrollRevealProps) {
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

    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
      io.disconnect();
      window.removeEventListener("scroll", checkVisible);
    };

    const checkVisible = () => {
      if (el.getBoundingClientRect().top < window.innerHeight - 24) {
        reveal();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            reveal();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" },
    );

    io.observe(el);
    window.addEventListener("scroll", checkVisible, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", checkVisible);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--kk-delay": `${delayMs}ms` } as CSSProperties}
      className={`kk-reveal ${visible ? "is-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
