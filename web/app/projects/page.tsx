import { strapiFetch } from "@/lib/strapi";
import type { Project, StrapiCollectionResponse } from "@/lib/types";
import FeaturedProjects from "@/components/sections/featured-projects";

export default async function ProjectsPage() {
  const res = await strapiFetch<StrapiCollectionResponse<Project>>(
    "/api/projects?sort=order:asc&populate=*",
    { next: { revalidate: 60 } },
  );

  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <div className="max-w-2xl">
        <h1 className="hfont text-3xl md:text-5xl tracking-tight">Projects</h1>
        <p className="mt-4 text-white/70">
          Real builds, real tradeoffs. Each project is structured to show how I
          think and ship.
        </p>
      </div>

      <div className="mt-10">
        <FeaturedProjects projects={res.data || []} />
      </div>
    </main>
  );
}
