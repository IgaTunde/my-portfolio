"use client";

import type { Project } from "@/lib/types";
import { motion } from "framer-motion";

function safeUrl(raw?: string | null) {
  if (!raw) return null;
  const url = raw.trim();
  if (url.includes(" ") || url.includes("(") || url.includes(")")) return null;
  if (!/^https?:\/\/.+/i.test(url)) return null;
  return url;
}

export default function ProjectDetail({ project }: { project: Project }) {
  const liveUrl = safeUrl(project.liveUrl);
  const githubUrl = safeUrl(project.githubUrl);

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <p className="text-sm text-white/60">Project</p>
        <h1 className="hfont mt-3 text-3xl md:text-5xl tracking-tight">
          {project.title}
        </h1>

        {project.tagline ? (
          <p className="mt-4 text-white/70 md:text-lg leading-relaxed">
            {project.tagline}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/90 px-5 py-2.5 text-sm font-medium text-black hover:bg-white"
            >
              Live preview
            </a>
          ) : (
            <span className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/70">
              Live link coming soon
            </span>
          )}

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/80 hover:bg-white/10"
            >
              GitHub
            </a>
          ) : null}
        </div>

        {Array.isArray(project.stack) && project.stack.length > 0 ? (
          <div className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-black/10 px-3 py-1 text-xs text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="hfont text-xl">Overview</h2>
          <p className="mt-3 text-white/70 leading-relaxed">
            {project.description
              ? "We’ll render your Strapi rich-text here next (Phase 4B)."
              : "Add a description in Strapi to show the project story here."}
          </p>
        </div>

        <div className="md:col-span-4 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h3 className="hfont text-lg">Quick details</h3>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <div className="flex items-center justify-between">
              <span className="text-white/50">Featured</span>
              <span>{project.featured ? "Yes" : "No"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">Slug</span>
              <span className="truncate max-w-[180px]">{project.slug}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
