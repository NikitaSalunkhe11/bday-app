"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const photos = [
  {
    src: "/images/memory-2.jpeg",
    alt: "Memory 1",
  },
  {
    src: "/images/memory3.jpeg",
    alt: "Memory 2",
  },
  {
    src: "/images/memory5.jpeg",
    alt: "Memory 3",
  },
  {
    src: "/images/memory4.jpeg",
    alt: "Memory 4",
  },
  {
    src: "/images/memory6.jpeg",
    alt: "Memory 5",
  },
  {
    src: "/images/memory7.jpeg",
    alt: "Memory 6",
  },
];

export default function PhotoGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="memories"
      className="relative mx-auto w-full max-w-6xl px-6 py-20 md:px-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(950px_circle_at_50%_10%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(900px_circle_at_15%_75%,rgba(236,72,153,0.10),transparent_55%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="text-2xl font-semibold tracking-tight">
          Little memories, big feelings
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          A soft gallery of moments—because the best parts of life are the ones
          we keep in our hearts.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, idx) => (
          <motion.div
            key={`${p.src}-${idx}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: idx * 0.05 }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_24px_90px_-60px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(600px_circle_at_30%_20%,rgba(236,72,153,0.20),transparent_60%),radial-gradient(700px_circle_at_70%_80%,rgba(34,211,238,0.14),transparent_60%)]" />

            <div className="relative aspect-[4/3]">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain transition-transform duration-700 will-change-transform group-hover:scale-[1.06]"
              />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="glass rounded-2xl px-4 py-3">
                <p className="text-sm font-medium text-white/90">
                  Memory #{idx + 1}
                </p>
                <p className="mt-0.5 text-xs text-white/65">
                  A moment worth keeping.
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
