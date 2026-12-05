"use client";

import { useEffect, useRef } from "react";

export type LedgerRibbonVariant = "home" | "payments" | "billing" | "connect";

const VARIANT_STOPS: Record<LedgerRibbonVariant, [string, string, string, string]> = {
  home: ["#7232f1", "#fb76fa", "#ff9940", "#ffcf5e"],
  payments: ["#533afd", "#8978ff", "#00d4ff", "#7ef9e0"],
  billing: ["#ff6b4a", "#ff90a1", "#8978ff", "#533afd"],
  connect: ["#0073e6", "#00b4ff", "#00e5c3", "#635bff"],
};

/**
 * Animated diagonal silk-ribbon backdrop rendered on HTML5 Canvas.
 * Pauses automatically via IntersectionObserver and Page Visibility API when
 * offscreen or hidden, and renders a single crisp frame under prefers-reduced-motion.
 */
export function MeshHeroBackdrop({
  className = "",
  variant = "home",
}: {
  className?: string;
  variant?: LedgerRibbonVariant;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = VARIANT_STOPS[variant];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let isVisible = true;
    let isDocHidden = document.hidden;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const draw = () => {
      rafId = 0;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const ribbons = [
        { width: 200, offset: -40, speed: 0.85, alpha: 0.84, stops: [colors[0], colors[1], colors[2]] },
        { width: 140, offset: 52, speed: 1.15, alpha: 0.72, stops: [colors[1], colors[2], colors[3]] },
        { width: 92, offset: 115, speed: 0.65, alpha: 0.6, stops: [colors[0], colors[3], colors[1]] },
      ];

      ctx.save();
      for (let i = 0; i < ribbons.length; i++) {
        const rb = ribbons[i];
        const phase = t * rb.speed + i * 1.35;
        const grad = ctx.createLinearGradient(w * 0.15, 0, w, h);
        grad.addColorStop(0, rb.stops[0]);
        grad.addColorStop(0.5, rb.stops[1]);
        grad.addColorStop(1, rb.stops[2]);

        ctx.beginPath();
        ctx.moveTo(w * 0.24 + Math.sin(phase) * 26 + rb.offset, -60);
        ctx.bezierCurveTo(
          w * 0.52 + Math.cos(phase * 0.7) * 42,
          h * 0.24 + Math.sin(phase * 0.9) * 30,
          w * 0.76 + Math.sin(phase * 0.6) * 34,
          h * 0.62 + Math.cos(phase * 1.1) * 26,
          w * 1.06 + rb.offset * 0.7,
          h * 0.98 + Math.cos(phase * 0.8) * 22
        );
        ctx.lineWidth = rb.width;
        ctx.lineCap = "round";
        ctx.globalAlpha = rb.alpha;
        ctx.strokeStyle = grad;
        ctx.filter = "blur(18px)";
        ctx.stroke();
      }
      ctx.restore();

      if (!reducedMotion && isVisible && !isDocHidden) {
        t += 0.012;
        rafId = requestAnimationFrame(draw);
      }
    };

    const syncPlayback = () => {
      if (isVisible && !isDocHidden && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(draw);
      } else if ((!isVisible || isDocHidden) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          syncPlayback();
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }

    const handleVisibility = () => {
      isDocHidden = document.hidden;
      syncPlayback();
    };

    const handleResize = () => {
      resize();
      if (reducedMotion) draw();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize);
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
    };
  }, [variant]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute right-0 top-0 h-[480px] w-full sm:w-[76%] overflow-hidden ${className}`.trim()}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full [mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)]"
      />
    </div>
  );
}
