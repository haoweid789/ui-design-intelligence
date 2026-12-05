"use client";

import { useEffect, useRef } from "react";

export interface OrbitalParticleCanvasProps {
  variant?: "radial" | "arch" | "spectrum";
  className?: string;
}

interface Particle {
  ring: number;
  angle: number;
  radiusRatio: number;
  size: number;
  color: string;
  speed: number;
  phase: number;
}

const SPECTRUM_COLORS = ["#3279f9", "#1a73e8", "#0ebc5f", "#f59e0b", "#de249e"];

export function OrbitalParticleCanvas({
  variant = "radial",
  className = "",
}: OrbitalParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = typeof document !== "undefined" ? !document.hidden : true;
    const pointer = { x: -9999, y: -9999, active: false };

    const particles: Particle[] = [];
    const ringCount = variant === "arch" ? 12 : 10;
    for (let r = 1; r <= ringCount; r++) {
      const count = 18 + r * 6;
      for (let i = 0; i < count; i++) {
        const color =
          variant === "arch"
            ? r % 3 === 0
              ? "#3279f9"
              : "#1a73e8"
            : SPECTRUM_COLORS[(r + i) % SPECTRUM_COLORS.length];
        particles.push({
          ring: r,
          angle: (i / count) * Math.PI * 2,
          radiusRatio: r / ringCount,
          size: variant === "arch" ? 1.5 : 1.2 + (r % 3) * 0.3,
          color,
          speed: (r % 2 === 0 ? 1 : -1) * (0.00025 + (1 / (r + 4)) * 0.0005),
          phase: i * 0.37 + r * 0.9,
        });
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawFrame = (time: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = variant === "arch" ? width * 0.72 : width * 0.5;
      const cy = variant === "arch" ? height * 0.42 : height * 0.46;
      const maxR = Math.max(width, height) * 0.56;

      for (const p of particles) {
        const drift = reducedMotion ? 0 : time * p.speed;
        const a = p.angle + drift;
        const wave = reducedMotion ? 0 : Math.sin(time * 0.0014 + p.phase) * 7;
        const baseR = (0.16 + p.radiusRatio * 0.84) * maxR + wave;

        let x = cx + Math.cos(a) * baseR;
        let y = cy + Math.sin(a) * baseR * (variant === "arch" ? 0.78 : 0.72);

        if (pointer.active && !reducedMotion) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0.01) {
            const push = ((110 - dist) / 110) * 14;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }

        const edgeFade = Math.max(0.14, 1 - p.radiusRatio * 0.55);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a + Math.PI / 2);
        ctx.globalAlpha = edgeFade * 0.35;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-p.size * 1.4, -p.size * 0.65, p.size * 2.8, p.size * 1.3, p.size);
        ctx.fill();
        ctx.restore();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (isVisible && isTabVisible && !reducedMotion) {
        drawFrame(now);
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const syncLoop = () => {
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (isVisible && isTabVisible) {
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            const visibleNow = entries.some((e) => e.isIntersecting);
            isVisible = visibleNow;
            canvas.dataset.offscreen = visibleNow ? "false" : "true";
            syncLoop();
          })
        : null;

    observer?.observe(canvas);

    const handleResize = () => {
      resize();
      if (reducedMotion) drawFrame(0);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(canvas);
    window.addEventListener("resize", handleResize);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    syncLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-auto h-full w-full ${className}`}
    />
  );
}
