"use client";

import { memo, useEffect, useMemo, useRef } from "react";

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function fract(n) {
  return n - Math.floor(n);
}

function prng01(seed) {
  // Deterministic, render-safe pseudo-random in [0,1)
  return fract(Math.sin(seed) * 43758.5453123);
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

const SparklesBackground = memo(function SparklesBackground({
  density = 64,
  className = "",
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const dpr = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;

  const particles = useMemo(() => {
    const count = clamp(density, 18, 140);
    return Array.from({ length: count }, (_, i) => {
      const a = prng01(i * 11.17 + count * 0.31);
      const b = prng01(i * 17.41 + count * 0.73);
      const c = prng01(i * 23.93 + count * 0.19);
      const d = prng01(i * 31.07 + count * 0.51);
      const e = prng01(i * 37.09 + count * 0.29);
      const f = prng01(i * 43.21 + count * 0.93);

      return {
        x: a,
        y: b,
        r: c * 1.25 + 0.45,
        s: d * 0.35 + 0.05,
        p: e * Math.PI * 2,
        t: f * 0.9 + 0.25,
      };
    });
  }, [density]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let last = performance.now();
    const tick = (now) => {
      const dt = clamp((now - last) / 1000, 0, 0.06);
      last = now;

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        p.p += dt * (0.65 + p.s);
        p.y -= dt * (0.025 + p.s * 0.12);
        if (p.y < -0.1) {
          p.y = 1.1;
          p.x = Math.random();
        }

        const px = p.x * w + Math.sin(p.p) * 12 * p.t;
        const py = p.y * h + Math.cos(p.p * 0.8) * 8 * p.t;
        const a = 0.12 + (Math.sin(p.p * 1.4) * 0.12 + 0.12) * p.t;

        const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 9);
        g.addColorStop(0, `rgba(255, 255, 255, ${a})`);
        g.addColorStop(0.35, `rgba(236, 72, 153, ${a * 0.55})`);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 9, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [dpr, particles]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 h-full w-full opacity-70",
        className,
      ].join(" ")}
    />
  );
});

export default SparklesBackground;

