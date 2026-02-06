"use client";

import type { Project } from "@/lib/types";
import ProjectCard from "@/components/ui/project-card";

export default function FeaturedProjects({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <section id="projects" className="py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="hfont text-2xl md:text-3xl">Featured projects</h2>
          <p className="mt-2 text-white/65">
            A few builds that show how I think: structure, polish, and
            real-world execution.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
