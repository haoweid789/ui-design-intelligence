"use client";

import { useEffect, useRef } from "react";

export type WireframeShape =
  | "prism"
  | "hyperboloid"
  | "torus"
  | "sphere"
  | "helix"
  | "saddle";

export interface WireframeCanvasProps {
  shape: WireframeShape;
  className?: string;
}

/**
 * 60fps HTML5 <canvas> 3D dashed wireframe renderer with theme-aware strokes, offscreen/hidden-tab pause, and ResizeObserver redraw.
 */
export function WireframeCanvas({ shape, className = "h-full w-full" }: WireframeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapeRef = useRef<WireframeShape>(shape);

  useEffect(() => {
    shapeRef.current = shape;
  }, [shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let isVisible = true;
    let lastTime = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readThemeStrokes = () => {
      const styles = getComputedStyle(canvas);
      const accent = styles.getPropertyValue("--accent").trim() || "#118d4f";
      const rawRgb = styles.getPropertyValue("--ink-rgb").trim() || "6 35 20";
      const inkRgb = rawRgb.split(/\s+/).slice(0, 3).join(", ");
      return {
        accent,
        ink: (alpha: number) => `rgba(${inkRgb}, ${alpha})`,
      };
    };

    const project = (
      x: number,
      y: number,
      z: number,
      rotY: number,
      rotX: number,
      w: number,
      h: number,
      scale: number
    ) => {
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      const fov = 4.0 / (4.0 + z2);
      return { px: w / 2 + x1 * scale * fov, py: h / 2 + y2 * scale * fov };
    };

    const drawFrame = (t: number) => {
      lastTime = t;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const { accent, ink } = readThemeStrokes();
      const time = reduced ? 0.6 : t * 0.0007;
      const scale = Math.min(w, h) * 0.28;
      const current = shapeRef.current;

      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);

      if (current === "prism") {
        const slices = 16;
        const rotY = time * 0.8;
        const rotX = 0.45 + Math.sin(time * 0.5) * 0.1;
        const rings: { px: number; py: number }[][] = [];
        for (let i = 0; i <= slices; i++) {
          const v = -1 + (2 * i) / slices;
          const a = v * 0.55 + time * 0.28;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          rings.push(
            [
              [-1, -1],
              [1, -1],
              [1, 1],
              [-1, 1],
            ].map(([cx, cz]) =>
              project(
                (cx * ca - cz * sa) * 0.9,
                v * 0.95,
                (cx * sa + cz * ca) * 0.9,
                rotY,
                rotX,
                w,
                h,
                scale
              )
            )
          );
        }
        rings.forEach((ring, i) => {
          ctx.strokeStyle = i === 0 || i === rings.length - 1 ? accent : ink(0.62);
          ctx.beginPath();
          ring.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.px, p.py) : ctx.lineTo(p.px, p.py)));
          ctx.closePath();
          ctx.stroke();
        });
      } else if (current === "hyperboloid") {
        const segs = 24;
        for (const offset of [0.95, -0.95]) {
          ctx.strokeStyle = ink(0.68);
          for (let i = 0; i < segs; i++) {
            const a1 = (i / segs) * Math.PI * 2;
            const a2 = a1 + offset;
            const p1 = project(Math.cos(a1) * 1.05, -1, Math.sin(a1) * 1.05, time * 0.7, 0.42, w, h, scale);
            const p2 = project(Math.cos(a2) * 1.05, 1, Math.sin(a2) * 1.05, time * 0.7, 0.42, w, h, scale);
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      } else if (current === "torus") {
        const rings = 14;
        const sides = 22;
        for (let i = 0; i < rings; i++) {
          const u = (i / rings) * Math.PI * 2;
          ctx.strokeStyle = i % 3 === 0 ? accent : ink(0.55);
          ctx.beginPath();
          for (let j = 0; j <= sides; j++) {
            const v = (j / sides) * Math.PI * 2;
            const R = 0.95;
            const r = 0.35;
            const p = project(
              (R + r * Math.cos(v)) * Math.cos(u),
              r * Math.sin(v),
              (R + r * Math.cos(v)) * Math.sin(u),
              time * 0.65,
              0.55,
              w,
              h,
              scale
            );
            if (j === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          }
          ctx.stroke();
        }
      } else if (current === "sphere") {
        ctx.strokeStyle = ink(0.6);
        for (let lat = -2; lat <= 2; lat++) {
          const phi = (lat / 3) * (Math.PI / 2);
          ctx.beginPath();
          for (let i = 0; i <= 24; i++) {
            const th = (i / 24) * Math.PI * 2;
            const p = project(Math.cos(phi) * Math.cos(th), Math.sin(phi), Math.cos(phi) * Math.sin(th), time, 0.35, w, h, scale);
            if (i === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          }
          ctx.stroke();
        }
      } else if (current === "helix") {
        ctx.strokeStyle = accent;
        for (const phase of [0, Math.PI]) {
          ctx.beginPath();
          for (let i = 0; i <= 48; i++) {
            const u = (i / 48) * Math.PI * 4;
            const y = (i / 48 - 0.5) * 2.0;
            const p = project(Math.cos(u + phase) * 0.75, y, Math.sin(u + phase) * 0.75, time * 0.8, 0.25, w, h, scale);
            if (i === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          }
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = ink(0.6);
        const n = 7;
        for (let i = 0; i <= n; i++) {
          const u = (i / n - 0.5) * 1.9;
          ctx.beginPath();
          for (let j = 0; j <= n; j++) {
            const v = (j / n - 0.5) * 1.9;
            const p = project(u, (u * u - v * v) * 0.45, v, time * 0.7, 0.55, w, h, scale);
            if (j === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          }
          ctx.stroke();
        }
      }
    };

    const tick = (t: number) => {
      if (!isVisible || document.hidden) return;
      drawFrame(t);
      if (!reduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      cancelAnimationFrame(raf);
      if (reduced) {
        drawFrame(lastTime);
      } else if (isVisible && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            canvas.dataset.offscreen = isVisible ? "false" : "true";
            if (isVisible) startLoop();
            else cancelAnimationFrame(raf);
          })
        : null;
    io?.observe(canvas);

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            drawFrame(lastTime);
          })
        : null;
    ro?.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
