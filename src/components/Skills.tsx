import { skillGroups } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="border-y border-black/10 bg-white/45 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A curated technical toolkit."
          description="Grouped for scanning, with emphasis on the tools that show up in my strongest work."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {skillGroups.map((group) => (
            <article key={group.title} className="border border-black/10 bg-white p-5 shadow-edge">
              <h3 className="text-lg font-black">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-black/10 bg-paper px-3 py-1 text-xs font-bold text-ink/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
