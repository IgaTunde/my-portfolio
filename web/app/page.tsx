import { strapiFetch } from "@/lib/strapi";
import type {
  StrapiCollectionResponse,
  StrapiSingleResponse,
  Project,
  Experience,
  Skill,
  About,
} from "@/lib/types";
import HomeHero from "@/components/sections/home-hero";
import FeaturedProjects from "@/components/sections/featured-projects";
import ExperienceSection from "@/components/sections/experience-section";
import SkillsSection from "@/components/sections/skills-section";

export default async function Home() {
  const [projectsRes, experiencesRes, skillsRes] = await Promise.all([
    strapiFetch<StrapiCollectionResponse<Project>>(
      "/api/projects?sort=order:asc",
      { next: { revalidate: 60 } },
    ),
    strapiFetch<StrapiCollectionResponse<Experience>>(
      "/api/experiences?sort=startDate:desc",
      { next: { revalidate: 60 } },
    ),
    strapiFetch<StrapiCollectionResponse<Skill>>("/api/skills?sort=order:asc", {
      next: { revalidate: 60 },
    }),
  ]);

  let about: About | null = null;
  try {
    const aboutRes = await strapiFetch<StrapiSingleResponse<About>>(
      "/api/about",
      {
        next: { revalidate: 60 },
      },
    );
    about = aboutRes.data;
  } catch {}

  const projects = projectsRes.data || [];
  const featured = projects.filter((p) => p.featured);

  return (
    <main className="mx-auto max-w-6xl px-5">
      <HomeHero about={about} />
      <FeaturedProjects projects={featured} />
      <ExperienceSection items={experiencesRes.data || []} />
      <SkillsSection items={skillsRes.data || []} />
      <div id="contact" className="py-20">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="hfont text-2xl md:text-3xl">
            Let’s build something solid.
          </h2>
          <p className="mt-3 text-white/70">
            If you have a product idea, a role, or a project that needs clean
            execution — I’m open to conversations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-white/90 px-5 py-2.5 text-sm font-medium text-black hover:bg-white"
              href="mailto:your-email@example.com"
            >
              Email me
            </a>
            <a
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/80 hover:bg-white/10"
              href="https://github.com/IgaTunde"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
