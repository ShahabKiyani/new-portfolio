import { Briefcase, MapPin } from "lucide-react";
import { experiences } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Internships, systems work, and leadership with measurable impact."
          description="The site keeps each role concise while making the strongest proof points easy for recruiters to scan."
        />

        <div className="grid gap-4">
          {experiences.map((experience) => (
            <article
              key={`${experience.company}-${experience.role}`}
              className={`grid gap-5 border border-black/10 bg-white p-6 shadow-edge md:grid-cols-[260px_1fr] ${
                experience.featured ? "border-l-[6px] border-l-moss" : ""
              }`}
            >
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-bold text-ember">
                  <Briefcase size={16} />
                  {experience.type}
                </p>
                <h3 className="mt-4 text-2xl font-black leading-tight">
                  {experience.role}
                </h3>
                <p className="mt-2 font-bold text-ink/70">{experience.company}</p>
                <p className="mt-4 text-sm text-ink/60">{experience.dates}</p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-ink/60">
                  <MapPin size={15} />
                  {experience.location}
                </p>
              </div>

              <div>
                <p className="font-serif text-xl leading-8 text-ink/78">
                  {experience.summary}
                </p>
                <ul className="mt-5 grid gap-2">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-6 text-ink/72">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-tide" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-black/10 bg-paper px-3 py-1 text-xs font-bold text-ink/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
