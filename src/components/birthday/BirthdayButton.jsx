"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function BirthdayButton({ children, onClick, active = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.02 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className="relative"
    >
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute -inset-1 rounded-full blur-xl opacity-75 transition-opacity",
          active ? "opacity-95" : "opacity-65 group-hover:opacity-90",
          "bg-gradient-to-r from-fuchsia-500/55 via-violet-500/45 to-cyan-400/45",
        ].join(" ")}
      />
      <Button
        onClick={onClick}
        className="relative group h-12 rounded-full bg-white/10 px-6 text-white shadow-[0_22px_80px_-45px_rgba(217,70,239,0.9)] hover:bg-white/15 border border-white/10"
      >
        <span className="relative z-10">{children}</span>
        {!reduceMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-white/25 blur-md"
            style={{
              transform: "translateX(-40%) skewX(-12deg)",
              animation: "shimmer-sweep 2.6s ease-in-out infinite",
            }}
          />
        )}
      </Button>
    </motion.div>
  );
}

