"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, useReducedMotion } from "framer-motion";

export default function MessageCard() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="special-message"
      className="relative mx-auto w-full max-w-6xl px-6 py-20 md:px-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(217,70,239,0.14),transparent_55%),radial-gradient(900px_circle_at_80%_40%,rgba(34,211,238,0.12),transparent_55%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        whileHover={reduceMotion ? undefined : { y: -6 }}
      >
        <Card className="glass neon-ring overflow-hidden rounded-3xl bg-white/5 text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-50 bg-[radial-gradient(650px_circle_at_20%_0%,rgba(236,72,153,0.18),transparent_60%),radial-gradient(750px_circle_at_80%_100%,rgba(34,211,238,0.14),transparent_60%)]"
          />
          <CardHeader className="relative">
            <CardTitle className="text-2xl font-semibold tracking-tight">
              A little note for Sarthak
            </CardTitle>
            <p className="mt-2 text-sm text-white/70">
              Happy Birthday Sarthak 🎉 – Celebrating 24 years of amazing journey
              and welcoming a new beginning at 25 ❤️
            </p>
          </CardHeader>
          <CardContent className="relative pb-8">
            <div className="text-pretty leading-relaxed text-white/80">
              <p>
                Today isn’t just a date—it’s a reminder of how far you’ve come,
                how much you’ve grown, and how many hearts you’ve touched along
                the way.
              </p>
              <p className="mt-4">
                May 25 bring you calmer mornings, louder laughter, brave choices,
                and the kind of wins that feel like home. You deserve the
                beautiful things you dream about—slowly, surely, and deeply.
              </p>
              <p className="mt-4 text-white/90">
                Here’s to you, Sarthak—your journey, your light, and the new
                beginning ahead. ✨
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}

