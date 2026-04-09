"use client";

import { memo, useMemo } from "react";

function fract(n) {
  return n - Math.floor(n);
}

function prng01(seed) {
  return fract(Math.sin(seed) * 43758.5453123);
}

function round(n, digits = 4) {
  const p = Math.pow(10, digits);
  return Math.round(n * p) / p;
}

const BalloonAnimation = memo(function BalloonAnimation({ count = 10 }) {
  const balloons = useMemo(() => {
    const n = Math.max(6, Math.min(16, count));
    const colors = [
      "from-fuchsia-400/70 to-fuchsia-200/10",
      "from-violet-400/70 to-violet-200/10",
      "from-cyan-400/65 to-cyan-200/10",
      "from-pink-400/70 to-pink-200/10",
    ];

    return Array.from({ length: n }, (_, i) => {
      const left = round(prng01(i * 12.11 + n * 0.17) * 100, 4);
      const delay = round(prng01(i * 19.03 + n * 0.41) * 7, 4);
      const dur = round(12 + prng01(i * 7.97 + n * 0.83) * 10, 4);
      const drift = round((prng01(i * 29.09 + n * 0.23) * 2 - 1) * 40, 4);
      const s = round(0.85 + prng01(i * 41.21 + n * 0.59) * 0.55, 5);
      const color = colors[i % colors.length];
      return { left, delay, dur, drift, s, color, key: `${i}-${left}` };
    });
  }, [count]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {balloons.map((b) => (
        <div
          key={b.key}
          className="absolute bottom-[-18vh]"
          style={{
            left: `${b.left}%`,
            ["--drift"]: `${b.drift}px`,
            transform: `scale(${b.s})`,
            animationName: "balloon-float",
            animationDuration: `${b.dur}s`,
            animationTimingFunction: "linear",
            animationDelay: `${b.delay}s`,
            animationIterationCount: "infinite",
            animationDirection: "normal",
            animationFillMode: "none",
            animationPlayState: "running",
          }}
        >
          <div
            className={[
              "relative h-16 w-12 rounded-[999px]",
              "bg-gradient-to-b",
              b.color,
              "shadow-[0_20px_60px_-26px_rgba(236,72,153,0.9)]",
              "border border-white/15",
            ].join(" ")}
          >
            <div className="absolute inset-0 rounded-[999px] opacity-70 [mask-image:radial-gradient(120px_90px_at_30%_20%,black,transparent_55%)] bg-white/20" />
            <div className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] bg-white/25 border border-white/15" />
          </div>
          <div className="mx-auto mt-2 h-16 w-px bg-gradient-to-b from-white/30 to-white/0" />
        </div>
      ))}
    </div>
  );
});

export default BalloonAnimation;

