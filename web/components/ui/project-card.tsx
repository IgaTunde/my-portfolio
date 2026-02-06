"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div
        className="pointer-events-none absolute -inset-20 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(450px 180px at 20% 20%, rgba(255,255,255,0.18), transparent 60%)",
        }}
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="hfont text-xl tracking-tight">{project.title}</h3>
          {project.tagline ? (
            <p className="mt-2 text-sm text-white/65">{project.tagline}</p>
          ) : null}
        </div>

        <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">
          {project.featured ? "Featured" : "Project"}
        </span>
      </div>

      {Array.isArray(project.stack) && project.stack.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 6).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-black/10 px-3 py-1 text-xs text-white/70"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-6 flex items-center justify-between">
        <span className="text-xs text-white/55">View case study</span>

        <Link
          href={`/projects/${project.slug}`}
          className="rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-black transition hover:bg-white"
        >
          Open
        </Link>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </motion.div>
  );
}
