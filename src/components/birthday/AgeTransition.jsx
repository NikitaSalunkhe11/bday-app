"use client";

import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

export default function AgeTransition() {
  const reduceMotion = useReducedMotion();
  const [age, setAge] = useState(24);
  const [burst, setBurst] = useState(0);
  const firedRef = useRef(false);

  const confetti = useRef(null);

  const fireConfetti = useCallback(async () => {
    if (prefersReducedMotion()) return;
    if (!confetti.current) {
      const mod = await import("canvas-confetti");
      confetti.current = mod.default ?? mod;
    }
    confetti.current({
      particleCount: 120,
      spread: 70,
      startVelocity: 35,
      origin: { y: 0.55 },
      scalar: 0.9,
      colors: ["#ec4899", "#a855f7", "#22d3ee", "#ffffff"],
    });
    confetti.current({
      particleCount: 60,
      spread: 110,
      startVelocity: 25,
      origin: { y: 0.6 },
      scalar: 0.75,
      colors: ["#ec4899", "#a855f7", "#22d3ee"],
    });
  }, []);

  const trigger = useCallback(async () => {
    setAge(25);
    setBurst((n) => n + 1);
    await fireConfetti();
  }, [fireConfetti]);

  useEffect(() => {
    const onScroll = () => {
      if (firedRef.current) return;
      const el = document.getElementById("age-transition");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const inView = r.top < window.innerHeight * 0.65 && r.bottom > 0;
      if (inView) {
        firedRef.current = true;
        window.setTimeout(() => {
          trigger();
        }, 550);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [trigger]);

  const glow = useMemo(
    () =>
      age === 25
        ? "shadow-[0_0_50px_-16px_rgba(236,72,153,0.95),0_0_70px_-20px_rgba(34,211,238,0.65)]"
        : "shadow-[0_0_40px_-18px_rgba(139,92,246,0.65)]",
    [age]
  );

  return (
    <section
      id="age-transition"
      className="relative mx-auto w-full max-w-6xl px-6 py-20 md:px-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(900px_circle_at_50%_30%,rgba(139,92,246,0.16),transparent_55%),radial-gradient(700px_circle_at_80%_80%,rgba(236,72,153,0.12),transparent_55%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass neon-ring rounded-3xl border border-white/10 bg-white/5 px-5 py-9 sm:px-10"
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight">
              From <span className="text-white/90">24</span> to{" "}
              <span className="text-white/90">25</span>
            </h2>
            <p className="mt-3 text-white/70">
              A gentle glow-up. A new chapter. A bright beginning.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              type="button"
              onClick={() => {
                setAge(24);
                firedRef.current = false;
                setTimeout(() => trigger(), 300);
              }}
              variant="secondary"
              className="h-11 rounded-full bg-white/8 text-white/85 hover:bg-white/12 border border-white/10"
            >
              Replay
            </Button>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="absolute -inset-10 rounded-full bg-gradient-to-r from-fuchsia-500/15 via-violet-500/10 to-cyan-400/15 blur-2xl"
                animate={{ opacity: [0.55, 0.85, 0.55] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            <motion.div
              key={`${age}-${burst}`}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.7 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={[
                "relative grid place-items-center rounded-[2.5rem] border border-white/10 bg-white/5 px-6 py-10 sm:px-10 sm:py-12",
                glow,
              ].join(" ")}
            >
              <div className="flex items-baseline gap-3 sm:gap-5">
                <motion.span
                  initial={false}
                  animate={reduceMotion ? undefined : { scale: age === 24 ? 1 : 0.92, opacity: age === 24 ? 1 : 0.6 }}
                  transition={{ duration: 0.4 }}
                  className="text-5xl font-semibold tracking-tight text-white/55 sm:text-7xl"
                >
                  24
                </motion.span>

                <span className="text-2xl text-white/35 sm:text-3xl">→</span>

                <motion.span
                  initial={false}
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          scale: age === 25 ? 1.12 : 0.92,
                          opacity: age === 25 ? 1 : 0.6,
                        }
                  }
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="text-6xl font-semibold tracking-tight text-white sm:text-8xl"
                >
                  {age === 25 ? (
                    <span className="text-glow">25</span>
                  ) : (
                    "25"
                  )}
                </motion.span>
              </div>

              {!reduceMotion && age === 25 && (
                <motion.div
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/10"
                  initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Sparkles className="h-4 w-4 text-fuchsia-200" />
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

