"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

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

function Heart({ style, className }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "absolute bottom-[-10vh] left-0 h-3 w-3 rotate-45 rounded-sm",
        "bg-gradient-to-br from-pink-400/80 to-fuchsia-200/20",
        "shadow-[0_20px_60px_-26px_rgba(236,72,153,0.9)]",
        className,
      ].join(" ")}
      style={style}
    />
  );
}

export default function FinalWish() {
  const reduceMotion = useReducedMotion();

  const hearts = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      key: i,
      left: round(prng01(i * 12.11 + 0.17) * 100, 4),
      delay: round(prng01(i * 19.03 + 0.41) * 6, 4),
      dur: round(9 + prng01(i * 7.97 + 0.83) * 10, 4),
      drift: round((prng01(i * 29.09 + 0.23) * 2 - 1) * 30, 4),
      s: round(0.8 + prng01(i * 41.21 + 0.59) * 0.8, 5),
      o: round(0.25 + prng01(i * 3.7 + 0.91) * 0.55, 5),
    }));
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass neon-ring relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-8 py-16 text-center sm:px-14"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-50 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(236,72,153,0.16),transparent_55%),radial-gradient(900px_circle_at_80%_60%,rgba(34,211,238,0.12),transparent_55%)]"
          />

          <h2 className="relative text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            <span className="text-glow">New dreams, new goals, new beginnings 💫</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-pretty text-white/70">
            May this year feel lighter, brighter, and deeply yours. Happy 25,
            Sarthak.
          </p>

          <div className="relative mt-10 text-sm text-white/60">
            Made with love, stardust, and a little glow.
          </div>
        </motion.div>
      </div>

      {!reduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {hearts.map((h) => (
            <div
              key={h.key}
              className="absolute bottom-[-14vh]"
              style={{
                left: `${h.left}%`,
                opacity: h.o,
                ["--drift"]: `${h.drift}px`,
                transform: `scale(${h.s})`,
                animationName: "balloon-float",
                animationDuration: `${h.dur}s`,
                animationTimingFunction: "linear",
                animationDelay: `${h.delay}s`,
                animationIterationCount: "infinite",
                animationDirection: "normal",
                animationFillMode: "none",
                animationPlayState: "running",
              }}
            >
              <Heart />
            </div>
          ))}
        </div>
      )}

      <div className="h-14 bg-gradient-to-t from-[#07040f] to-transparent" />
    </section>
  );
}

