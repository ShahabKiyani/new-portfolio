import { projects } from "@/data/site-content";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";

export function FeaturedProjects() {
  const [leadProject, ...supportingProjects] = projects;

  return (
    <section id="projects" className="border-y border-black/10 bg-white/45 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects framed around product value, not just tech stacks."
          description="A curated set of full-stack, AI, research, and operations-inspired projects that show how I think through real problems."
        />

        <div className="grid gap-6">
          <ProjectCard project={leadProject} featured />
          <div className="grid gap-6 lg:grid-cols-2">
            {supportingProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
