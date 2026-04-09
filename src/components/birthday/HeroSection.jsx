"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import SparklesBackground from "./SparklesBackground";
import BalloonAnimation from "./BalloonAnimation";
import MusicToggle from "./MusicToggle";
import CursorGlow from "./CursorGlow";
import BirthdayButton from "./BirthdayButton";

const FADE_UP = {
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [clickedWish, setClickedWish] = useState(false);
  const wishTimeoutRef = useRef(null);

  const gradient = useMemo(
    () => ({
      backgroundImage:
        "radial-gradient(1200px circle at 20% 10%, rgba(217,70,239,0.35), transparent 55%), radial-gradient(900px circle at 80% 20%, rgba(34,211,238,0.26), transparent 60%), radial-gradient(800px circle at 55% 90%, rgba(139,92,246,0.26), transparent 55%)",
    }),
    []
  );

  useEffect(() => {
    return () => {
      if (wishTimeoutRef.current) window.clearTimeout(wishTimeoutRef.current);
    };
  }, []);

  return (
    <section className="relative isolate min-h-dvh w-full overflow-hidden">
      <div className="absolute inset-0 bg-[#07040f]" />
      <div className="absolute inset-0 opacity-90" style={gradient} />

      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          animate={{ opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <SparklesBackground density={72} className="opacity-65" />
      <BalloonAnimation count={12} />
      <CursorGlow />

      <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
        <MusicToggle />
      </div>

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-center px-6 py-16 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ staggerChildren: 0.12 }}
          className="max-w-3xl"
        >
          <motion.p
            variants={FADE_UP}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 glass neon-ring"
          >
            <span className="h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_28px_rgba(217,70,239,0.9)]" />
            Happy Birthday Sarthak 🎉 – 25
          </motion.p>

          <motion.h1
            variants={FADE_UP}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            <span className="text-glow">Happy Birthday Sarthak 🎂</span>
          </motion.h1>

          <motion.p
            variants={FADE_UP}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            Cheers to <span className="text-white/90">24 beautiful years</span>{" "}
            &amp; an exciting journey ahead at{" "}
            <span className="text-white/90">25 ✨</span>
          </motion.p>

          <motion.div
            variants={FADE_UP}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <BirthdayButton
              active={clickedWish}
              onClick={() => {
                setClickedWish(true);
                if (wishTimeoutRef.current)
                  window.clearTimeout(wishTimeoutRef.current);
                wishTimeoutRef.current = window.setTimeout(
                  () => setClickedWish(false),
                  1400
                );

                document
                  .getElementById("special-message")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              Tap to send a wish
            </BirthdayButton>

            <a
              href="#memories"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70"
            >
              See memories
            </a>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07040f] to-transparent" />
      </div>
    </section>
  );
}

