"use client";

import { motion } from "framer-motion";
import type { About } from "@/lib/types";

export default function HomeHero({ about }: { about: About | null }) {
  const headline =
    about?.headline ??
    "I build thoughtful digital products with clean architecture and intentional design.";

  return (
    <section className="relative py-16 md:py-24">
      <div className="max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-sm text-white/60"
        >
          Software Developer • Web & Mobile
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
          className="hfont mt-4 text-4xl leading-[1.05] tracking-tight md:text-6xl"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          I build modern web and mobile experiences that feel fast, calm, and
          well-considered — with strong architecture behind the scenes.
        </motion.p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-white/90 px-6 py-3 text-sm font-medium text-black transition hover:bg-white"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/80 transition hover:bg-white/10"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
