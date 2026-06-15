import { aboutHighlights, profile } from "@/data/site-content";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="pb-24 pt-14">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About"
          title="A builder with engineering depth and people-facing range."
          description={profile.summary}
        />

        <div className="grid gap-3">
          {aboutHighlights.map((highlight, index) => (
            <div
              key={highlight}
              className="grid grid-cols-[44px_1fr] items-start gap-4 border border-black/10 bg-white p-5 shadow-edge"
            >
              <span className="grid size-11 place-items-center bg-moss-soft text-sm font-black text-moss">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="leading-7 text-ink/78">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
