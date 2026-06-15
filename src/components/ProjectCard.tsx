import { Code2, ExternalLink } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/types";

const accentStyles = {
  moss: {
    border: "hover:border-moss/40",
    label: "text-moss",
    soft: "var(--moss-soft)",
  },
  tide: {
    border: "hover:border-tide/40",
    label: "text-tide",
    soft: "var(--tide-soft)",
  },
  ember: {
    border: "hover:border-ember/40",
    label: "text-ember",
    soft: "var(--ember-soft)",
  },
};

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const accent = accentStyles[project.accent];

  return (
    <article
      className={`group grid overflow-hidden border border-black/10 bg-white shadow-edge transition hover:-translate-y-1 hover:shadow-soft ${accent.border} ${
        featured ? "lg:grid-cols-[0.95fr_1.05fr]" : ""
      }`}
    >
      <div
        className="project-visual relative min-h-64 overflow-hidden border-b border-black/10 lg:border-b-0 lg:border-r"
        style={{ "--accent-soft": accent.soft } as React.CSSProperties}
      >
        <Image
          src={project.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 48vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
          className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <p className={`text-sm font-bold ${accent.label}`}>{project.timeframe}</p>
          <span className="h-1 w-1 rounded-full bg-black/25" />
          <p className="text-sm text-ink/58">{project.role}</p>
        </div>

        <h3 className="mt-4 text-3xl font-black leading-tight">{project.title}</h3>
        <p className="mt-2 font-serif text-xl leading-7 text-ink/75">
          {project.subtitle}
        </p>
        <p className="mt-4 leading-7 text-ink/70">{project.description}</p>

        <ul className="mt-5 grid gap-2">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm leading-6 text-ink/72">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="border border-black/10 bg-paper px-3 py-1 text-xs font-bold text-ink/70"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-black/15 px-4 py-2 text-sm font-bold transition hover:border-black/35 hover:bg-paper"
            >
              {link.label === "GitHub" ? <Code2 size={16} /> : <ExternalLink size={16} />}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
