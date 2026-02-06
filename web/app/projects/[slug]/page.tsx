import { strapiFetch } from "@/lib/strapi";
import type { Project, StrapiCollectionResponse } from "@/lib/types";
import ProjectDetail from "@/components/sections/project-detail";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const res = await strapiFetch<StrapiCollectionResponse<Project>>(
    `/api/projects?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
    { next: { revalidate: 60 } },
  );

  const project = res.data?.[0];

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="hfont text-2xl">Project not found</h1>
        <p className="mt-3 text-white/70">
          Check the slug or confirm the project is published in Strapi.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <ProjectDetail project={project} />
    </main>
  );
}
